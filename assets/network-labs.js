/* The wire models run entirely in the browser. C++ execution lives in the separate workbench. */
(() => {
  "use strict";
  const range = (label, min, max, value) => ({ label, min, max, value });
  const choice = (label, options) => ({ label, options, value: 0 });
  const labs = {
    "net-wire-budget": ["Ethernet byte budget", [range("Application payload (bytes)",1,1500,1200),range("Packets queued ahead",0,8,2)], wire],
    "net-next-hop": ["Follow the next hop", [choice("Camera configuration",["Routed logger","Wrong /24 prefix","Wrong VLAN","Missing default route","Local peer"])], route],
    "net-stream-framing": ["Read the TCP byte stream", [range("Maximum bytes per read",1,7,2),choice("End of stream",["Complete stream","Cut the last byte"])], stream],
    "net-socket-record": ["Inspect the wire record", [choice("Received buffer",["Valid record","Flip a payload bit","Truncate the CRC","Unknown version","Swap length bytes","Append an extra byte"])], record],
    "net-telemetry-events": ["Replay the telemetry session", [choice("Reconnect policy",["Resume saved session","Clean session","Clean with retained state"]),range("Freshness limit (ms)",0,300,100)], telemetry],
    "net-video-playout": ["Schedule three video frames", [range("Capture-to-display target (ms)",10,100,50),choice("Last frame",["Both fragments","Omit end fragment"])], video],
    "net-serial-traces": ["Decode a sampled logic trace", [choice("Captured signals",["UART · 8E1","UART · parity bit flipped","UART · stop held low","SPI · rising samples","SPI · after falling edge","I²C · address ACK","I²C · address NACK","I²C · clock stretched","GPIO · rising edges"])], serial]
  };

  const hex = n => n.toString(16).toUpperCase().padStart(2,"0");
  const pair = (label, value) => '<div class="net-pair"><span>'+label+'</span><strong>'+value+'</strong></div>';
  const strip = (cells, label) => '<div class="net-strip" role="group" aria-label="'+label+'">'+cells.map(([name,value])=>'<span><small>'+name+'</small><b>'+value+'</b></span>').join("")+'</div>';
  const note = s => '<p class="net-explain">'+s+'</p>';
  const row = (lead, rest) => '<div class="net-row"><strong>'+lead+'</strong><span>'+rest+'</span></div>';
  const outcome = s => '<p class="net-outcome">'+s+'</p>';
  function wire(payload, queued) {
    const ip=payload+28, mac=Math.max(64,14+ip+4), slot=mac+20;
    const overhead=strip([["IPv4","20 B"],["UDP","8 B"],["Payload",payload+" B"]],"IP packet components");
    if(ip>1500) return overhead+outcome("IP packet "+ip+" B exceeds the 1,500 B MTU.")+note("DF is set. This packet cannot use this link as formed. Reduce the payload to 1,472 bytes or less.");
    const pad=mac-(18+ip);
    const airtime='<div class="net-airtime" aria-hidden="true"><i style="flex:'+payload+'"></i><i style="flex:'+(slot-payload-12)+'"></i><i style="flex:12"></i></div>';
    return overhead+airtime+note("Time in one slot: payload, protocol and framing, then the idle gap.")+pair("Padding inside the frame",pad+" B")+pair("MAC frame / occupied slot",mac+" B / "+slot+" byte-times")+
      pair("Slot at 100 Mbit/s",(slot*0.08).toFixed(2)+" µs")+pair("Application goodput",(100*payload/slot).toFixed(2)+" Mbit/s")+
      outcome("Last FCS arrives at "+((queued*slot+slot-12)*0.08+500).toFixed(2)+" µs.")+
      note("Includes "+queued+" queued slots and 500 µs of propagation. The next idle gap begins after this FCS.");
  }
  function route(mode) {
    const prefix=mode===1?24:25, last=mode===4?42:200;
    const onLink=(10 & (prefix===25?128:0))===(last & (prefix===25?128:0));
    const target=onLink?last:1;
    const head=pair("Source","192.0.2.10/"+prefix)+pair("Destination","192.0.2."+last)+pair("Observed VLAN",mode===2?30:20);
    if(mode===3) return head+row("Route lookup","No matching destination or default route.")+outcome("No ARP sent. There is no next hop.");
    const request=row("1 · ARP request","Who has 192.0.2."+target+"? Sent to ff:ff:ff:ff:ff:ff.");
    if(mode===1||mode===2) return head+request+row("2 · No reply",mode===1?"The /24 declares the remote logger local.":"The gateway is on VLAN 20.")+outcome("No UDP frame transmitted.");
    return head+request+row("2 · ARP reply",(onLink?"Peer .42":"Gateway .1")+" supplies its link address.")+
      row("3 · UDP frame","Destination MAC belongs to the "+(onLink?"peer":"gateway")+"; destination IP is 192.0.2."+last+".")+outcome(onLink?"Delivered on this LAN.":"Sent to the router for forwarding.");
  }
  function stream(size, cut) {
    const bytes=[3,67,65,77,2,79,75]; if(cut) bytes.pop();
    let needed=0,body="",count=0,view="";
    for(let start=0;start<bytes.length;start+=size) {
      const part=bytes.slice(start,start+size),events=[];
      for(const byte of part) {
        if(!needed) {needed=byte;body="";}
        else {body+=String.fromCharCode(byte);if(body.length===needed){events.push("emit "+body);needed=0;body="";}}
      }
      const state=needed?"waiting for "+(needed-body.length)+" more":"at record boundary";
      view+=row("Read "+(++count)+" · "+part.map(hex).join(" "),events.concat(state).join(" · "));
    }
    return view+outcome(needed?"EOF inside record. Discard the incomplete body.":"EOF on boundary. Emitted CAM and OK.");
  }
  function crc8(bytes) {
    let crc=0;
    for(const byte of bytes) {crc^=byte;for(let bit=0;bit<8;bit++) crc=((crc<<1)^((crc&128)?7:0))&255;}
    return crc;
  }
  function record(mode) {
    const bytes=[1,0,3,67,65,77,130];
    switch(mode){case 1:bytes[4]^=1;break;case 2:bytes.pop();break;case 3:bytes[0]=2;break;case 4:bytes[1]=3;bytes[2]=0;break;case 5:bytes.push(0);break;}
    const length=bytes[1]*256+bytes[2];
    const fields=strip(bytes.map((b,i)=>[["Ver","Len H","Len L","Data","Data","Data","CRC","Extra"][i],hex(b)]),"Received bytes in hexadecimal");
    let verdict,detail;
    if(bytes[0]!==1){verdict="Unsupported version";detail="Version 1 is the only defined layout.";}
    else if(length>8){verdict="Length exceeds 8";detail="Bound the declared length before allocating a buffer.";}
    else if(bytes.length<length+4){verdict="Truncated record";detail="The buffer ends before the expected CRC.";}
    else if(bytes.length>length+4){verdict="Trailing bytes";detail="This decoder expects exactly one record per buffer.";}
    else {const calculated=crc8(bytes.slice(0,-1));verdict=calculated===bytes.at(-1)?"Accepted":"CRC mismatch";detail="Calculated CRC 0x"+hex(calculated)+", received 0x"+hex(bytes.at(-1))+".";}
    return fields+pair("Declared payload",length+" B")+pair("Received buffer",bytes.length+" B")+outcome(verdict)+note(detail);
  }
  function telemetry(mode, ttl) {
    const deliveries=[[40,0,10],[41,40,50],[41,40,80]],seen=new Set();
    if(mode===0)deliveries.push([42,100,260]);
    if(mode===2)deliveries.push([41,40,245,true]);
    deliveries.push([43,240,270]);
    let count=0;
    const lines=deliveries.map(([seq,captured,arrived,snapshot])=>{
      const age=arrived-captured;let result;
      if(snapshot) result=age>ttl?"stale snapshot":"state snapshot";
      else if(seen.has(seq)) result="duplicate";
      else {seen.add(seq);result=age>ttl?"stale":"new event";if(result==="new event")count++;}
      return row("Event "+seq+" · "+arrived+" ms",result+" · captured "+captured+" ms · age "+age+" ms");
    });
    return lines.join("")+outcome(count+" unique fresh "+(count===1?"event":"events")+" emitted.")+note("Freshness uses capture time. A retained state snapshot never increments the event counter.");
  }
  function video(delay,omit) {
    const anchor=0xfffff000,arrivals=[[12,20],[75,98],[113,108]];
    let shown=0;
    const frames=arrivals.map(([a,b],i)=>{
      const stamp=(anchor+i*3600)>>>0,capture=((stamp-anchor)>>>0)/90,deadline=capture+delay;
      const ready=Math.max(a,b)+5,complete=!(omit&&i===2);
      const verdict=!complete?"missing end fragment":ready>deadline?"late by "+(ready-deadline)+" ms":"display at "+deadline+" ms";
      if(complete&&ready<=deadline)shown++;
      const marker=(kind,ms)=>'<i class="net-time-'+kind+'" style="left:'+(100*ms/180)+'%"></i>';
      const rail='<div class="net-time-rail" aria-hidden="true">'+marker("capture",capture)+(complete?marker("ready",ready):"")+marker("deadline",deadline)+'</div>';
      return row("Frame "+i+" · "+verdict,"RTP 0x"+hex(stamp).padStart(8,"0")+" · capture "+capture+" · arrivals "+a+" / "+(complete?b:"—")+" · ready "+(complete?ready:"—")+" · deadline "+deadline+" ms")+rail;
    });
    return note("Time from 0 to 180 ms on each line. Circle = capture, square = ready, vertical tick = deadline.")+frames.join("")+outcome(shown+" of 3 frames displayed.")+note("Times share the fixture clock. Decode costs 5 ms after the final required arrival. A displayed frame is "+delay+" ms old.");
  }
  function waveform(bits,label) {
    const step=20, width=bits.length*step+4;
    let path="M2 "+(bits[0]?6:26);
    bits.forEach((value,i)=>{path+=" V"+(value?6:26)+" H"+(2+(i+1)*step);});
    return '<figure class="net-wave"><svg role="img" aria-label="'+label+'" viewBox="0 0 '+width+' 32"><path d="'+path+'" fill="none" stroke="currentColor" stroke-width="2.5"/></svg><figcaption>'+label+' · '+bits.join(" ")+'</figcaption></figure>';
  }
  function serial(mode) {
    if(mode<=2) {
      const bits=[0,1,1,0,0,1,0,1,0,mode===1?1:0,mode===2?0:1];
      const value=bits.slice(1,9).reduce((n,b,i)=>n+(b<<i),0);
      const parity=bits.slice(1,10).reduce((a,b)=>a^b,0);
      return waveform(bits,"RX sampled once per bit")+pair("Fields","Start · eight LSB-first · parity · stop")+outcome("UART 0x"+hex(value)+" · parity "+(parity?"error":"OK")+" · stop "+(bits[10]?"OK":"error"))+note("8E1 at 115,200 baud occupies eleven bit periods, about 95.49 µs.");
    }
    if(mode<=4) {
      const bits=mode===3?[1,0,1,0,0,1,1,0]:[0,1,0,0,1,1,0,0];
      return waveform(bits,mode===3?"MOSI at rising edges":"MOSI sampled after falling edges")+pair("Reference mode","CPOL 0 · CPHA 0 · CS low")+outcome("Decoded SPI byte 0x"+hex(bits.reduce((n,b)=>2*n+b,0)))+note(mode===3?"The leading edge is the valid sampling edge.":"These post-edge values belong to this trace. Other peripherals can produce different wrong-edge results.");
    }
    if(mode<=7) {
      const bits=[1,0,0,1,0,0,0,0,mode===6?1:0];
      return waveform(bits,"SDA on nine SCL-high samples")+pair("Address byte","0x90 · seven-bit address 0x48 · write")+pair("Extra SCL low time",mode===7?"5 µs":"0 µs")+outcome("Ninth sample "+(bits[8]?"high · NACK":"low · ACK"))+note("Samples are indexed by clock pulse. The stretch length appears in the timing readout.");
    }
    return waveform([0,1,1,0,1],"GPIO sampled levels")+outcome("Two rising edges · final level high")+note("The repeated high sample is the same assertion. Edge count and present level answer different questions.");
  }

  function panel(id) {
    const [title,controls]=labs[id];
    const form=controls.map((c,i)=>{
      const key=id+"-control-"+i;
      const input=c.options?'<select id="'+key+'">'+c.options.map((o,n)=>'<option value="'+n+'">'+o+'</option>').join("")+'</select>':'<input id="'+key+'" type="range" min="'+c.min+'" max="'+c.max+'" value="'+c.value+'">';
      return '<div class="net-control"><label for="'+key+'">'+c.label+(c.options?'':' <output for="'+key+'">'+c.value+'</output>')+'</label>'+input+'</div>';
    }).join("");
    return '<section class="lab-panel" data-network-lab="'+id+'"><div class="lab-header"><div><p class="eyebrow">Interactive trace</p><h2>'+title+'</h2></div></div><div class="lab-content">'+form+'<div class="net-view" aria-live="polite" aria-atomic="true">'+labs[id][2](...controls.map(c=>c.value))+'</div></div></section>';
  }
  function update(root) {
    const values=Array.from(root.querySelectorAll("input,select"),el=>{
      const display=el.parentElement.querySelector("output");if(display)display.textContent=el.value;
      return Number(el.value);
    });
    root.querySelector(".net-view").innerHTML=labs[root.dataset.networkLab][2](...values);
  }
  function onControl(event) {
    const root=event.target.closest?.("[data-network-lab]");
    if(root&&event.target.matches("input,select"))update(root);
  }
  Object.assign(labs, window.StudioNetworkClosureModels({range,choice,strip,pair,row,note,outcome,hex}));
  window.StudioNetworkLabs={supports:id=>Object.hasOwn(labs,id),panel,updateAll:()=>document.querySelectorAll("[data-network-lab]").forEach(update)};
  if(typeof document!=="undefined"){document.addEventListener("input",onControl);document.addEventListener("change",onControl);}
})();

