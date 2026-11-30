"""One Ethernet IPv4 UDP fixture. No live capture or general packet parser."""
import struct

def checksum(data):
    if len(data)%2:data+=b'\0'
    total=sum(struct.unpack('!'+str(len(data)//2)+'H',data))
    while total>>16:total=(total&65535)+(total>>16)
    return (~total)&65535

def make_capture():
    payload=b'frame=7'
    udp=struct.pack('!HHHH',12345,9000,8+len(payload),0)+payload
    ip=struct.pack('!BBHHHBBH4s4s',0x45,0,20+len(udp),1,0,64,17,0,b'\xc0\x00\x02\x01',b'\xc0\x00\x02\x02')
    ip=ip[:10]+struct.pack('!H',checksum(ip))+ip[12:]
    frame=bytes.fromhex('0200000000020200000000010800')+ip+udp
    header=struct.pack('<IHHIIII',0xa1b2c3d4,2,4,0,0,65535,1)
    return header+struct.pack('<IIII',1,0,len(frame),len(frame))+frame

def parse_capture(data):
    if len(data)<40:raise ValueError('short pcap')
    magic,major,minor,zone,sig,snap,link=struct.unpack('<IHHIIII',data[:24])
    if (magic,major,minor,link)!=(0xa1b2c3d4,2,4,1):raise ValueError('unsupported pcap')
    seconds,microseconds,captured,original=struct.unpack('<IIII',data[24:40])
    if microseconds>=1000000 or captured!=original or captured>snap or len(data)!=40+captured:raise ValueError('truncated/extra packet')
    frame=data[40:]
    if len(frame)<42 or frame[12:14]!=b'\x08\x00':raise ValueError('not fixture Ethernet IPv4')
    ip=frame[14:]
    if ip[0]!=0x45 or checksum(ip[:20])!=0 or ip[9]!=17:raise ValueError('IPv4 header')
    length=struct.unpack('!H',ip[2:4])[0]
    if length!=len(ip) or struct.unpack('!H',ip[6:8])[0]!=0:raise ValueError('length or fragmentation')
    source,destination,size,check=struct.unpack('!HHHH',ip[20:28])
    if size!=len(ip)-20 or size<8 or check!=0:raise ValueError('UDP fixture contract')
    return {'source_port':source,'destination_port':destination,'payload':ip[28:].decode('ascii'),'timestamp_us':seconds*1000000+microseconds}

def can_standard_id(raw):
    if type(raw) is not int or not 0<=raw<=0xffffffff or raw & 0xe0000000 or raw & ~0x7ff:
        raise ValueError('only standard data identifiers supported')
    return raw
