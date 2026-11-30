"""Actual offscreen GL4.3 API checks. Renderer identity is always recorded."""
import struct, time, statistics

def run():
    import moderngl as gl
    c=gl.create_standalone_context(require=430,backend='egl');checks=[]
    def check(name,ok):
        if not ok:raise AssertionError(name)
        checks.append(name)
    objects=[]
    def keep(o):objects.append(o);return o
    try:
        # Odd RGB row widths deliberately exercise pack/unpack alignment.
        pixels=bytes([255,0,0]*5+[0,255,0]*5)
        t=keep(c.texture((5,2),3,pixels,alignment=1))
        check('tight RGB upload/readback',t.read(alignment=1)==pixels)
        padded=t.read(alignment=4)
        check('default-style RGB row alignment',len(padded)==32 and padded[:15]==pixels[:15] and padded[16:31]==pixels[15:])
        t.build_mipmaps();check('mipmap generation no GL error',c.error=='GL_NO_ERROR')
        out=keep(c.texture((8,8),4));depth=keep(c.depth_renderbuffer((8,8)));f=keep(c.framebuffer([out],depth));f.use();c.viewport=(0,0,8,8)
        f.clear(.25,.5,.75,1,depth=1);raw=f.read(components=4,alignment=1)
        check('FBO clear pixel oracle',all(abs(raw[i]-v)<=1 for i,v in enumerate([64,128,191,255])))
        p=keep(c.program(vertex_shader='''#version 330
        uniform float z; const vec2 v[3]=vec2[3](vec2(-1,-1),vec2(3,-1),vec2(-1,3));
        void main(){gl_Position=vec4(v[gl_VertexID],z,1);}''',fragment_shader='''#version 330
        uniform vec4 rgba; out vec4 color;void main(){color=rgba;}'''))
        vao=keep(c.vertex_array(p,[]))
        def draw(z,color):p['z'].value=z;p['rgba'].value=color;vao.render(vertices=3)
        c.enable(gl.DEPTH_TEST);c.depth_func='<';f.clear(0,0,0,1,depth=1)
        draw(-.5,(1,0,0,1));draw(.5,(0,1,0,1));r=f.read(components=4)
        check('depth rejects farther draw',r[:4]==bytes([255,0,0,255]))
        c.disable(gl.DEPTH_TEST);c.enable(gl.BLEND);c.blend_func=(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);draw(0,(0,0,1,.5));r=f.read(components=4)
        check('straight-alpha blend',abs(r[0]-128)<=1 and r[1]==0 and abs(r[2]-128)<=1)
        c.disable(gl.BLEND)
        # PBO path; read() synchronizes here. No asynchronous-speed claim.
        pbo=keep(c.buffer(reserve=8*8*4));f.read_into(pbo,components=4,alignment=1)
        check('PBO readback equals direct read',pbo.read()==f.read(components=4,alignment=1))
        b=keep(c.buffer(struct.pack('<1003I',*range(1003))));b.bind_to_storage_buffer(0)
        shader=keep(c.compute_shader('''#version 430
        layout(local_size_x=64)in;layout(std430,binding=0)buffer B{uint x[];};
        void main(){uint i=gl_GlobalInvocationID.x;if(i<x.length())x[i]=2u*x[i]+1u;}'''))
        shader.run(group_x=16);c.memory_barrier(gl.BUFFER_UPDATE_BARRIER_BIT | gl.SHADER_STORAGE_BARRIER_BIT)
        vals=struct.unpack('<1003I',b.read());check('compute SSBO uneven affine oracle',vals==tuple(2*i+1 for i in range(1003)))
        # Next consumer is another shader, then host buffer readback.
        shader.run(group_x=16);c.memory_barrier(gl.SHADER_STORAGE_BARRIER_BIT);shader.run(group_x=16);c.memory_barrier(gl.BUFFER_UPDATE_BARRIER_BIT)
        vals=struct.unpack('<1003I',b.read());check('compute to compute visibility',vals==tuple(8*i+7 for i in range(1003)))
        # Update after completed readback; compare content without pretending overlap.
        b.orphan(1003*4);b.write(struct.pack('<1003I',*range(1003)));check('orphan plus update contents',b.read()==struct.pack('<1003I',*range(1003)))
        check('GL no outstanding error',c.error=='GL_NO_ERROR')
        return {'renderer':c.info['GL_RENDERER'],'version':c.info['GL_VERSION'],'moderngl':gl.__version__,'checks':checks,'boundary':'Actual EGL-headless desktop GL; software renderer when identified as llvmpipe. No GLES, mobile, WSI, DMA-BUF or physical GPU timing claim.'}
    finally:
        for o in reversed(objects):o.release()
        c.release()
if __name__=='__main__':
    import json;print(json.dumps(run(),indent=2))
