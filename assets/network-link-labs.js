/* Vehicle and peripheral observations for the protocol trace panel. */
"use strict";
window.StudioNetworkClosureModels = function ({range,choice,strip,pair,row,note,outcome,hex}) {
  const labs = {
    "net-can-filter":["Arbitrate and decode two frames",[choice("Receiver filter",["Speed · 0x120","Temperature · 0x128","Both IDs"]),range("Budgeted total frames/s",10,600,100)],can],
    "net-uds-reply":["Follow one diagnostic request",[choice("ECU or transport response",["Positive","Pending then positive","Request out of range","No initial reply","Wrong sequence number","Pending then timeout"])],uds],
    "net-service-age":["Follow the gateway handoff",[choice("Observation",["Timely delivery","Discovery offer absent","DDS QoS mismatch","Delayed reliable delivery","Clock relationship unknown"]),range("Maximum age (ms)",0,150,60)],service],
    "net-csi-counters":["Find the first missing camera observation",[choice("One-second observation",["Healthy frame delivery","Sensor does not start","SerDes lock lost","Wrong virtual channel","CRC errors","Host misses dequeues","Exposure trigger skew"])],csi],
    "net-io-boundary":["Locate the peripheral boundary",[choice("Peripheral observation",["UVC bandwidth unavailable","UVC driver absent","PCIe driver absent","PCIe completion without IRQ","I²S short bit clock","BLE notifications off","Wi-Fi without IP","UVC frame received"])],io],
    "net-clock-pairs":["Match camera captures",[choice("Timestamp comparison",["Map capture with offset and drift","Subtract offset only","Compare arrival time"]),range("Pair tolerance (µs)",0,5000,350)],clocks],
    "net-trace-diagnosis":["Read three independent witnesses",[choice("Receiver observation",["Socket overflow","Gap on the path","Capture observer drops","All samples arrive late or fresh","Port mismatch"])],diagnose]
  };
  function can(filter,rate) {
    const idBits=n=>n.toString(2).padStart(11,"0");
    const bitline=id=>'<span class="net-bits" aria-label="identifier bits '+idBits(id)+'">'+Array.from(idBits(id),(b,i)=>i===7?'<mark>'+b+'</mark>':b).join("")+'</span>';
    const signals=(filter!==1?row("0x120 · 34 12","Unsigned little-endian 0x1234 × 0.01 = 46.60 km/h."):"")+
      (filter!==0?row("0x128 · 50","Unsigned 0x50 − 40 = 40 °C."):"");
    return pair("0x120",bitline(0x120))+pair("0x128",bitline(0x128))+note("Read most significant first. The marked bit is 3 from the LSB. Dominant 0 wins for 0x120.")+signals+
      outcome("Assumed bus load "+(100*130*rate/500000).toFixed(2)+"%.")+note("130 occupied bits per frame at 500 kbit/s. Receiver filters leave the on-bus budget unchanged.");
  }
  function uds(mode) {
    let display=row("0 ms · tester → ECU","22 F1 A0 · request a fixture data identifier.");
    const pending=mode===1||mode===5;
    if(pending)display+=row("30 ms · ECU → tester","7F 22 78 · pending. Extended deadline is 130 ms.");
    if(mode===2)return display+row("20 ms · ECU → tester","7F 22 31 · request out of range.")+outcome("Complete negative response.");
    if(mode===3||mode===5)return display+outcome("Final response timed out at "+(pending?130:50)+" ms.");
    display+=row((pending?95:20)+" ms · ECU → tester","10 0B 62 F1 A0 53 45 4E · first frame declares 11 bytes.")+
      row("Tester → ECU","30 00 00 · continue to send, no further block grant, zero minimum separation.")+
      row("ECU → tester",(mode===4?"22":"21")+" 53 4F 52 2D 37 · consecutive frame.");
    return display+(mode===4?outcome("Expected sequence 1, got 2. Discard the assembly."):outcome("62 F1 A0 · SENSOR-7 · positive response."));
  }
  function service(mode,ttl) {
    if(mode===1)return row("SOME/IP-SD","No offer observed during the expected interval.")+outcome("Inspect service discovery before delivery.");
    const upstream=row("SOME/IP-SD","Upstream service offer observed.");
    if(mode===2)return upstream+row("DDS matching","Reader requests reliable; writer offers best effort.")+outcome("Incompatible reliability. No sample delivered.");
    const arrival=mode===3?125:72,age=arrival-40;
    const delivery=row("DDS delivery","Sample received at "+arrival+" ms after local time zero.");
    if(mode===4)return upstream+delivery+outcome("Clock relationship unknown. Capture age is indeterminate.");
    return upstream+delivery+pair("Mapped capture","40 ms")+pair("Capture age",age+" ms")+outcome(age<=ttl?"Accept this sample.":"Stale by "+(age-ttl)+" ms.");
  }
  const counters=[
    [30,30,1,30,0,0,30,40],[30,0,1,0,0,0,0,null],[30,30,0,0,0,0,0,null],[30,30,1,0,30,0,0,40],
    [30,30,1,30,0,3,27,40],[30,30,1,30,0,0,20,40],[30,30,1,30,0,0,30,1900]
  ];
  function csi(mode) {
    const [trigger,start,lock,vc0,vc1,crc,app,skew]=counters[mode];
    const display=strip([["Triggers",trigger],["Starts",start],["VC0",vc0],["VC1",vc1],["Dequeued",app]],"One-second camera counters")+
      pair("SerDes lock",lock?"observed":"lost")+pair("CSI payload CRC errors",crc)+pair("Exposure skew",skew===null?"unavailable":skew+" µs");
    const result=start<trigger?"Check sensor streaming and trigger acceptance.":!lock?"Inspect the SerDes lock interval.":!vc0&&vc1?"Compare VC routing at both ends.":crc?"Inspect payload integrity and correlate bad frames.":app<vc0?"Inspect host buffers and dequeue timing.":skew>500?"Compare trigger-to-exposure timestamps.":"Frames delivered within the skew budget.";
    return display+outcome(result);
  }
  function io(mode) {
    const choices=[
      ["USB descriptors","UVC driver","isochronous bandwidth"],["USB descriptors","UVC driver"],["PCI function","driver bound"],
      ["PCI function","driver bound","DMA completion in ring","interrupt observed"],["I²S word select","bit clock matches slot format"],
      ["BLE connection","GATT characteristic discovered","notifications enabled"],["Wi-Fi associated","IP address configured"],
      ["USB descriptors","UVC driver","isochronous bandwidth","frame dequeued"]
    ];
    const stages=choices[mode];
    return stages.map((step,i)=>row(step,i===stages.length-1&&mode!==7?"First unverified stage":"Observed")).join("")+
      (mode===4?pair("Measured / expected BCLK","1.536 / 3.072 MHz"):"")+
      outcome(mode===7?"Application received a frame.":"Inspect "+stages.at(-1)+".");
  }
  function clocks(mode,tolerance) {
    const pairs=[[1000000,1005400,1012000,1006000],[20000000,20007300,20010000,20010300]];
    let accepted=0;
    const lines=pairs.map(([a,b,ar,br],i)=>{
      const skew=mode===0?Math.round((b-5000)*1000000/1000100)-a:mode===1?b-5000-a:br-ar;
      const pass=Math.abs(skew)<=tolerance;if(pass)accepted++;
      return row("Pair "+(i+1)+" · "+(skew>0?"+":"")+skew+" µs",pass?"Inside tolerance":"Outside tolerance");
    });
    return pair("Reference anchor pair","0 → 1,000,000 µs")+pair("B clock anchor pair","5,000 → 1,005,100 µs")+lines.join("")+
      outcome(accepted+" of 2 pairs admitted.")+note("Skew is B minus A. All fixture timestamps use microseconds. The tolerance includes equality.");
  }
  function diagnose(mode) {
    const full="100 101 102 103 104 105",gap="100 101 · · 104 105";
    const rows=[[full,gap,2,0,5004,12],[gap,gap,0,0,5004,12],[gap,full,0,2,5004,12],[full,full,0,0,5004,85],[full,"none",0,0,5005,null]];
    const [nic,app,socket,observer,port,age]=rows[mode];
    const next=["Inspect receive queue overflow.","Narrow the path between capture points.","The capture observer missed packets.","Inspect age and buffering against 40 ms.","Compare the destination port with the socket bound to 5004."];
    return row("Sender IDs",full)+row("NIC capture IDs",nic)+row("App IDs",app)+pair("Socket / capture drop deltas",socket+" / "+observer)+pair("Destination port / maximum age",port+" / "+(age===null?"unavailable":age+" ms"))+outcome(next[mode]);
  }
  return labs;
};

