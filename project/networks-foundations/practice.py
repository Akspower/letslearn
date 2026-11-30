"""Read the shipped captures independently, exercise loopback I/O, and test the seven C++ programs."""
import csv
import hashlib
import importlib.util
import json
import os
import socket
import struct
import subprocess
import tempfile
import closure_practice
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
NATIVE = ROOT / "native/networks-foundations"
CXX = os.environ.get("CXX", "g++")


def packets(name):
    blob = (NATIVE / name).read_bytes()
    assert struct.unpack_from("<IHH", blob) == (0xa1b2c3d4, 2, 4)
    assert struct.unpack_from("<I", blob, 20)[0] == 1
    cursor = 24
    while cursor < len(blob):
        seconds, micros, length, original = struct.unpack_from("<IIII", blob, cursor)
        cursor += 16
        frame = blob[cursor:cursor + length]
        assert len(frame) == length == original and struct.unpack_from("!HH", frame, 12) == (0x8100,20)
        yield seconds*1000 + micros//1000, struct.unpack_from("!H", frame, 16)[0], frame
        cursor += length
    assert cursor == len(blob)


def good_sum(data):
    data += bytes(len(data) % 2)
    value = sum(int.from_bytes(data[i:i+2], "big") for i in range(0,len(data),2))
    return value % 65535 == 0


def datagram(frame):
    ip = frame[18:]
    assert ip[:2] == bytes([0x45,0]) and ip[9] == 17 and good_sum(ip[:20])
    end = int.from_bytes(ip[2:4], "big")
    udp = ip[20:end]
    assert len(udp) == int.from_bytes(udp[4:6], "big")
    assert good_sum(ip[12:20] + bytes([0,17]) + udp[4:6] + udp)
    return udp


def inspect_captures():
    rows = list(packets("routed.pcap"))
    assert [k for _,k,_ in rows] == [0x0806,0x0806,0x0800]
    query,reply,ip = [f for _,_,f in rows]
    assert query[:6] == bytes([255])*6 and query[24:26] == b"\0\x01"
    assert socket.inet_ntoa(query[42:46]) == "192.0.2.1"
    assert reply[24:26] == b"\0\x02" and ip[:6] == reply[6:12]
    assert socket.inet_ntoa(ip[34:38]) == "192.0.2.200" and datagram(ip)[8:] == b"camera=7"
    broken = list(packets("wrong-prefix.pcap"))
    assert len(broken)==1 and socket.inet_ntoa(broken[0][2][42:46]) == "192.0.2.200"
    trace = []
    for ms,kind,frame in packets("video-rtp.pcap"):
        assert kind == 0x0800
        udp = datagram(frame)
        assert int.from_bytes(udp[2:4], "big") == 5004
        first,pt,sequence,stamp,ssrc = struct.unpack_from("!BBHII", udp, 8)
        indicator, header = udp[20:22]
        assert first == 128 and pt & 127 == 96 and ssrc == 0x1001
        assert (indicator & 31) == 28 and (header & 31)==1
        assert bool(header & 0x40) == bool(pt & 128)
        trace.append((ms,sequence,((stamp-0xfffff000)%2**32)//90,header>>6))
    assert trace == [(12,65532,0,2),(20,65533,0,1),(75,65534,40,2),(98,65535,40,1),(108,1,80,1),(113,0,80,2)]
    # Send these actual packets within this process and parse the received RTP header.
    with socket.socket(type=socket.SOCK_DGRAM) as rx, socket.socket(type=socket.SOCK_DGRAM) as tx:
        rx.bind(("127.0.0.1",0));rx.settimeout(2)
        for _,_,frame in packets("video-rtp.pcap"):
            wire=datagram(frame)[8:];tx.sendto(wire,rx.getsockname())
            assert rx.recv(256) == wire
    return ["VLAN 20 ARP request, reply and gateway MAC with remote IP", "wrong-prefix unresolved ARP target",
            "IPv4 and UDP checksums", "RTP reorder and sequence/timestamp wrap", "six RTP datagrams received on loopback"]


def inspect_serial():
    with (NATIVE / "serial-traces.csv").open() as file: rows=list(csv.DictReader(file))
    levels={i:[int(r["level"]) for r in rows if int(r["case"])==i] for i in range(9)}
    for i in (0,1,2):
        b=levels[i]
        assert len(b)==11 and sum(bit<<n for n,bit in enumerate(b[1:9]))==83
        assert (sum(b[1:10])%2,b[-1]) == [(0,1),(1,1),(0,0)][i]
    value=lambda bits: int("".join(map(str,bits)),2)
    assert [value(levels[i]) for i in (3,4)]==[0xA6,0x4C]
    assert [(value(levels[i][:8])>>1,levels[i][8]) for i in (5,6,7)]==[(72,0),(72,1),(72,0)]
    assert sum(int(r["extra_scl_low_us"]) for r in rows if r["case"]=="7")==5
    assert sum(a==0 and b==1 for a,b in zip(levels[8],levels[8][1:]))==2
    return ["nine recorded level sequences and the stretch interval"]


def cases():
    """Expected observable values are independent of program output."""
    c = {"net_wire_budget":[("12 0","MAC frame 64 B, slot 84 byte-times"),("1472 0","IP bytes 1500"),("1473 0","exceeds MTU with DF set"),("1200 0","last FCS arrives 600.32 us")],
         "net_next_hop":[("0","ARP target 192.0.2.1\nreply from gateway"),("1","ARP target 192.0.2.200\nno reply on camera LAN"),("2","no reply on VLAN 30"),("3","no matching route; no ARP sent"),("4","ARP target 192.0.2.42\nreply from peer")],
         "net_record_crc":[(str(i),s) for i,s in enumerate(("accepted","CRC mismatch","truncated record","unsupported version","length exceeds 8","trailing bytes"))],
         "net_stream_frames":[], "net_telemetry_delivery":[], "net_video_playout":[], "net_serial_trace":[]}
    for size in range(1,8):
        for cut in (0,1):
            records="record CAM\n"+("" if cut else "record OK\n"); n=7-cut
            c["net_stream_frames"].append((f"{size} {cut}",records+f"reads {(n+size-1)//size}\nEOF "+("inside record" if cut else "on boundary")))
    for mode in (0,1,2):
        for ttl in (0,10,100,159,160,205,300):
            expected=sum(age<=ttl for age in ([10,10,160,30] if mode==0 else [10,10,30]))
            c["net_telemetry_delivery"].append((f"{mode} {ttl}",f"events {expected}\n"))
    for delay in (10,25,38,50,62,63,70,100):
        for omit in (0,1):
            shown=sum(cost<=delay for cost in ([25,63] if omit else [25,63,38]))
            c["net_video_playout"].append((f"{delay} {omit}",f"displayed {shown}/3"))
    serial=["UART 0x53, parity ok, stop ok","UART 0x53, parity error, stop ok","UART 0x53, parity ok, stop error","SPI 0xA6","SPI 0x4C","I2C address 0x48 write ACK, extra SCL low 0 us","I2C address 0x48 write NACK, extra SCL low 0 us","I2C address 0x48 write ACK, extra SCL low 5 us","GPIO rising edges 2, final level 1"]
    c["net_serial_trace"]=[(str(i),value) for i,value in enumerate(serial)]
    c.update(closure_practice.cases())
    return c


def audit():
    fixtures=json.loads((HERE.parent/"networks-foundations-fixtures.json").read_text())
    spec=importlib.util.spec_from_file_location("loopback",NATIVE/"loopback.py")
    module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
    results={"compiler":subprocess.check_output([CXX,"--version"],text=True).splitlines()[0],
             "pcap":inspect_captures(),"bus":inspect_serial(),"vehicle_and_links":closure_practice.verify(),"sockets":module.verify(),"programs":[]}
    mqtt=subprocess.run(["node",NATIVE/"telemetry.cjs"],check=True,capture_output=True,text=True,timeout=20)
    results["mqtt"]=json.loads(mqtt.stdout)
    with tempfile.TemporaryDirectory() as tmp:
        for fixture in fixtures:
            file=ROOT/"examples"/fixture["file"]; exe=Path(tmp)/file.stem
            subprocess.run([CXX,"-std=c++17","-Wall","-Wextra","-Werror","-O2",file,"-o",exe],check=True)
            default=subprocess.run([exe],input="",capture_output=True,text=True,check=True).stdout
            assert default==fixture["output"]
            evidence=[]
            for stdin, expected in cases()[file.stem]:
                run=subprocess.run([exe],input=stdin,capture_output=True,text=True,timeout=2,check=True)
                assert expected in run.stdout, (file.name,stdin,expected,run.stdout)
                evidence.append({"stdin":stdin,"verified":expected,"stdout":run.stdout})
            bad=subprocess.run([exe],input="-1",capture_output=True,text=True)
            assert bad.returncode!=0
            results["programs"].append({"file":file.name,"sha256":hashlib.sha256(file.read_bytes()).hexdigest(),"default":default,"cases":evidence,"invalid_input_exit":bad.returncode})
    (HERE/"host-results.json").write_text(json.dumps(results,indent=2)+"\n")
    print(len(results["programs"]),"programs,",sum(len(r["cases"]) for r in results["programs"]),"changed inputs")


if __name__=="__main__":
    audit()

