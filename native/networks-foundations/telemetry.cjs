// Optional developer exercise. Install pinned packages from the companion README.
"use strict";
const assert = require("node:assert/strict");
const net = require("node:net");
const {once} = require("node:events");
const aedes = require("aedes");
const mqtt = require("mqtt");

async function run() {
  const broker = aedes();
  const server = net.createServer(broker.handle);
  const clients = new Set(), checks = [];
  const topic = "lab/camera/7";
  const check = (value, label) => {assert.ok(value,label);checks.push(label);};
  async function connect(clientId, clean) {
    const client = await mqtt.connectAsync("mqtt://127.0.0.1:"+server.address().port, {
      clientId,clean,protocolVersion:4,reconnectPeriod:0,connectTimeout:2500
    });
    clients.add(client);
    return client;
  }
  async function stop(client) {
    await client.endAsync();clients.delete(client);
  }
  // Register immediately so replayed publications arriving with CONNACK are captured.
  function inbox(client) {
    const pending=[], buffered=[];
    client.on("message",(topic,payload,packet)=>{
      const message={topic,id:JSON.parse(payload.toString()).id,retained:packet.retain};
      if(pending.length)pending.shift()(message);else buffered.push(message);
    });
    return () => buffered.length?Promise.resolve(buffered.shift()):new Promise(resolve=>pending.push(resolve));
  }
  const elapsed = setTimeout(()=>{console.error("MQTT exercise exceeded its deadline");process.exit(1);},12000);
  try {
    server.listen(0,"127.0.0.1");
    await once(server,"listening");
    const sender = await connect("camera",true);
    let saved = await connect("monitor",false);
    const receive = inbox(saved);
    await saved.subscribeAsync(topic,{qos:1});
    const send = (id,retain=false) => sender.publishAsync(topic,JSON.stringify({id}),{qos:1,retain});
    await send(41,true);
    await send(41);
    const first=await receive(), duplicate=await receive();
    check(first.id===41 && duplicate.id===41 && new Set([first.id,duplicate.id]).size===1,"two publishes, one application identity");
    await stop(saved);
    await send(42);
    // Use manualConnect to attach handlers before restoring the persistent session.
    const restored=mqtt.connect("mqtt://127.0.0.1:"+server.address().port,{
      clientId:"monitor",clean:false,protocolVersion:4,manualConnect:true,reconnectPeriod:0,connectTimeout:2500
    });
    clients.add(restored);
    const offline=inbox(restored),connected=once(restored,"connect");
    restored.connect();
    const [ack]=await connected;
    check(ack.sessionPresent && (await offline()).id===42,"persistent subscription receives offline QoS 1 event");
    const fresh=await connect("new-display",true), snapshot=inbox(fresh);
    await fresh.subscribeAsync(topic,{qos:1});
    const retained=await snapshot();
    check(retained.retained && retained.id===41,"new clean subscription receives retained state");
    return checks;
  } finally {
    for(const client of clients)await client.endAsync(true);
    await new Promise(resolve=>server.close(resolve));
    await new Promise(resolve=>broker.close(resolve));
    clearTimeout(elapsed);
  }
}
if(require.main===module)run().then(checks=>console.log(JSON.stringify(checks))).catch(error=>{console.error(error);process.exitCode=1;});

