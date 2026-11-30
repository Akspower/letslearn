"""Loopback-only educational HTTP service. No TLS/durability/cloud compatibility.
State is private to each test server; token roles are supplied at construction.
"""
from http.server import BaseHTTPRequestHandler, HTTPServer
import hashlib, json, re
from contracts import validate_sample

MAX_BODY=4096

def make_server(tokens):
    objects, events = {}, {}
    state = {'transient_remaining':0,'requests':0}
    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *args):
            pass  # Never print bearer tokens or payloads.
        def reply(self, status, payload):
            encoded = json.dumps(payload,allow_nan=False).encode()
            self.send_response(status)
            self.send_header('Content-Type','application/json')
            self.send_header('Content-Length',str(len(encoded)))
            self.end_headers()
            self.wfile.write(encoded)
        def authorized(self, write=False):
            role = tokens.get(self.headers.get('Authorization',''))
            if role is None:
                self.reply(401,{'error':'unauthorized'})
                return False
            if write and role != 'write':
                self.reply(403,{'error':'forbidden'})
                return False
            return True
        def body(self):
            if self.headers.get('Transfer-Encoding'):
                raise ValueError('transfer encoding unsupported')
            raw = self.headers.get('Content-Length','')
            if not raw.isdecimal() or not 0 <= int(raw) <= MAX_BODY:
                raise ValueError('invalid body length')
            self.connection.settimeout(2)
            result = self.rfile.read(int(raw))
            if len(result) != int(raw):
                raise ValueError('short body')
            return result
        def do_GET(self):
            state['requests'] += 1
            if self.path == '/health':
                return self.reply(200,{'alive':True})
            if not self.authorized():
                return
            key = self.path.removeprefix('/objects/')
            if not self.path.startswith('/objects/') or key not in objects:
                return self.reply(404,{'error':'missing'})
            self.reply(200,{'hex':objects[key].hex(),'sha256':key})
        def do_PUT(self):
            state['requests'] += 1
            if not self.authorized(write=True):
                return
            try:
                key = self.path.removeprefix('/objects/')
                if not self.path.startswith('/objects/') or not re.fullmatch('[0-9a-f]{64}',key):
                    raise ValueError('invalid object key')
                data = self.body()
                if hashlib.sha256(data).hexdigest() != key:
                    raise ValueError('content hash mismatch')
                if state['transient_remaining']:
                    state['transient_remaining'] -= 1
                    return self.reply(503,{'error':'injected transient'})
                exists = key in objects
                objects[key] = data
                self.reply(200 if exists else 201,{'sha256':key})
            except (ValueError,OSError) as error:
                self.reply(400,{'error':str(error)})
        def do_POST(self):
            state['requests'] += 1
            if not self.authorized(write=True):
                return
            if self.path != '/telemetry':
                return self.reply(404,{'error':'missing'})
            try:
                if self.headers.get('Content-Type') != 'application/json':
                    raise ValueError('expected application/json')
                value = json.loads(self.body())
                sample = validate_sample(value)
                eid = value.get('event_id')
                if value.get('schema') != 1 or not isinstance(eid,str) or not re.fullmatch('[A-Za-z0-9_-]{1,64}',eid):
                    raise ValueError('invalid schema/event id')
                event = {'schema':1,'event_id':eid,'seq':sample.seq,'timestamp_ms':sample.timestamp_ms}
                if eid in events:
                    return self.reply(200 if events[eid] == event else 409,{'duplicate':True})
                events[eid] = event
                self.reply(201,{'accepted':eid})
            except (ValueError,TypeError,OSError) as error:
                self.reply(400,{'error':str(error)})
    server = HTTPServer(('127.0.0.1',0),Handler)
    return server,state
