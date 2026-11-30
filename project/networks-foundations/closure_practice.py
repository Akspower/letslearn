"""Independent checks for the supplied vehicle traces. Additional tools are development-only."""
import csv
from fractions import Fraction
from pathlib import Path
import can
import cantools
import dpkt
from udsoncan import Response

DATA=Path(__file__).resolve().parents[2]/"native/networks-foundations"


def cases():
    return {
        "net_can_filter":[("0 100","speed 46.60 km/h"),("1 100","temperature 40 C"),("2 100","speed 46.60 km/h\ntemperature 40 C"),("2 200","budget 5.20%"),("0 600","budget 15.60%")],
        "net_uds_reply":[("0","positive 62 F1 A0: SENSOR-7"),("1","pending at 30 ms; deadline 130 ms"),("2","negative 7F 22 31"),("3","timeout at 50 ms"),("4","sequence error; discard assembly"),("5","timeout at 130 ms")],
        "net_service_age":[("0 32","capture age 32 ms; accept"),("0 31","32 ms; stale"),("1 60","service offer absent"),("2 60","reliability incompatible"),("3 60","85 ms; stale"),("3 85","85 ms; accept"),("4 150","age indeterminate")],
        "net_csi_counters":[(str(i),s) for i,s in enumerate(("within skew budget","check sensor streaming","inspect SerDes lock","check VC routing","inspect CSI payload","inspect host buffers","compare trigger-to-exposure"))],
        "net_io_boundary":[(str(i),s) for i,s in enumerate(("unverified: isochronous bandwidth","unverified: UVC driver","unverified: driver bound","unverified: interrupt observed","required BCLK 3072000 Hz, measured 1536000 Hz","unverified: notifications enabled","unverified: IP address configured","application received a frame"))],
        "net_clock_pairs":[("0 299","admitted 0/2"),("0 300","admitted 2/2"),("1 350","admitted 0/2"),("1 400","admitted 1/2"),("1 2300","admitted 2/2"),("2 350","admitted 1/2")],
        "net_trace_diagnosis":[(str(i),s) for i,s in enumerate(("receive queue overflow","gap between observation points","capture observer missed","investigate age and buffering","destination with bound socket"))]
    }


def readcsv(name):
    with (DATA/name).open() as f:return list(csv.DictReader(f))


def verify():
    dbc=cantools.database.load_file(DATA/"vehicle.dbc");values=[]
    with can.Bus(interface="virtual",channel="fieldwork-course-private") as sender, can.Bus(interface="virtual",channel="fieldwork-course-private") as receiver:
        for frame in can.LogReader(str(DATA/"vehicle.log")):
            sender.send(frame);delivered=receiver.recv(timeout=1)
            assert delivered and not delivered.is_extended_id
            values.append(dbc.decode_message(delivered.arbitration_id,delivered.data))
    assert values==[{"Speed":46.6},{"Temperature":40}]
    parsed=[]
    for line in (DATA/"diagnostic.txt").read_text().splitlines():
        if line[:1].isdigit():
            fields=line.split()
            byte_fields=[]
            for word in fields[4:]:
                if len(word)!=2 or not all(c in "0123456789ABCDEF" for c in word):break
                byte_fields.append(int(word,16))
            parsed.append(bytes(byte_fields))
    sf,pending,ff,fc,cf=parsed
    assert sf==bytes.fromhex("03 22 F1 A0") and fc==bytes.fromhex("30 00 00")
    assert ff[0]>>4==1 and cf[0]==0x21
    body=ff[2:]+cf[1:]
    assert len(body)==((ff[0]&15)<<8|ff[1])
    report=Response.from_payload(body);waiting=Response.from_payload(pending[1:])
    refused=Response.from_payload(bytes.fromhex("7f2231"))
    assert report.valid and report.positive and report.data[:2]==sf[2:] and report.data[2:]==b"SENSOR-7"
    assert waiting.valid and not waiting.positive and waiting.code==0x78 and refused.valid and refused.code==0x31
    rows=readcsv("clock-pairs.csv");p,q=rows[:2]
    b=lambda r:int(r["b_local_us"]);a=lambda r:int(r["a_ref_us"])
    slope=Fraction(a(q)-a(p),b(q)-b(p))
    skews=[round((b(r)-b(p))*slope)+a(p)-a(r) for r in rows[2:]]
    assert skews==[300,300] and [int(r["arrival_b_us"])-int(r["arrival_a_us"]) for r in rows[2:]]==[-6000,300]
    assert 1920*1080*30*4*10==2488320000 and 48000*2*32==3072000
    camera={r["case"]:r for r in readcsv("camera-intervals.csv")}
    assert int(camera["routing"]["vc1_starts"])==30 and not int(camera["routing"]["vc0_starts"])
    assert int(camera["integrity"]["payload_crc_errors"])==3 and int(camera["host"]["dequeued"])==20
    assert int(camera["trigger"]["exposure_skew_us"])>500
    trace=readcsv("observations.csv")
    def sequence(name):
        with (DATA/name).open("rb") as stream:
            return [int.from_bytes(dpkt.ethernet.Ethernet(frame).data.data.data[:2],"big") for _,frame in dpkt.pcap.Reader(stream)]
    assert sequence("sender.pcap")==[100,101,102,103,104,105]
    assert sequence("receiver-gap.pcap")==list(map(int,trace[1]["nic_ids"].split()))
    assert trace[2]["app_ids"]==trace[2]["sent_ids"] and int(trace[2]["capture_drop_delta"])==2
    assert int(trace[4]["dest_port"])!=5004 and int(trace[3]["max_age_ms"])>40
    return ["python-can virtual bus delivery with independent cantools DBC decode",
            "udsoncan positive, negative and response-pending decode over reconstructed bytes",
            "two-anchor clock conversion using exact rational arithmetic",
            "CSI interval counters, RAW10 payload budget and I2S slot clock",
            "dpkt decode of sender and receiver sequence captures, observer and port distinctions"]

