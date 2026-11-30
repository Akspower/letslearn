"""Real headless OpenGL drawing; renderer identity is recorded explicitly."""
import struct,zlib
import numpy as np
import moderngl
VERTEX='''#version 330 core
in vec2 in_pos;
in vec2 in_uv;
uniform mat4 transform;
out vec2 uv;
void main(){gl_Position=transform*vec4(in_pos,0.0,1.0);uv=in_uv;}
'''
FRAGMENT='''#version 330 core
in vec2 uv;
uniform sampler2D source_image;
out vec4 color;
void main(){color=texture(source_image,uv);}
'''
def png(path,rgb):
 h,w,_=rgb.shape
 def chunk(kind,payload):return struct.pack('!I',len(payload))+kind+payload+struct.pack('!I',zlib.crc32(kind+payload)&0xffffffff)
 data=b''.join(b'\0'+row.tobytes() for row in rgb)
 path.write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('!IIBBBBB',w,h,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(data))+chunk(b'IEND',b''))
def experiment(output):
 ctx=moderngl.create_standalone_context(require=330,backend='egl');objects=[];checks=[]
 def check(name,ok):
  if not ok:raise AssertionError(name)
  checks.append(name)
 try:
  try:ctx.program(vertex_shader=VERTEX.replace('gl_Position=','gl_Position= broken +'),fragment_shader=FRAGMENT);raise AssertionError('bad shader accepted')
  except moderngl.Error as e:diagnostic=str(e);check('actual invalid shader rejected',bool(diagnostic))
  (output/'gl-invalid-build.txt').write_text(diagnostic)
  program=ctx.program(vertex_shader=VERTEX,fragment_shader=FRAGMENT);objects.append(program)
  vertices=np.array([[-.5,-.5,0,0],[.5,-.5,1,0],[.5,.5,1,1],[-.5,.5,0,1]],dtype='f4')
  indices=np.array([0,1,2,0,2,3],dtype='u4')
  vbo=ctx.buffer(vertices.tobytes());ebo=ctx.buffer(indices.tobytes());objects.extend([vbo,ebo])
  vao=ctx.vertex_array(program,[(vbo,'2f 2f','in_pos','in_uv')],index_buffer=ebo,index_element_size=4);objects.append(vao)
  pixels=np.array([[[255,0,0,255],[0,255,0,255]],[[0,0,255,255],[255,255,255,255]]],dtype='u1')
  texture=ctx.texture((2,2),4,pixels.tobytes());texture.filter=(moderngl.NEAREST,moderngl.NEAREST);texture.repeat_x=False;texture.repeat_y=False;objects.append(texture)
  color=ctx.texture((64,64),4);fbo=ctx.framebuffer(color_attachments=[color]);objects.extend([color,fbo]);fbo.use();ctx.viewport=(0,0,64,64)
  texture.use(location=0);program['source_image'].value=0
  renders=[]
  for offset,name in [(0,'identity'),(.5,'translated')]:
   transform=np.eye(4,dtype='f4');transform[0,3]=offset
   program['transform'].write(transform.T.copy().tobytes()) # GLSL column-major upload.
   fbo.clear(0,0,0,1);vao.render(mode=moderngl.TRIANGLES)
   image=np.frombuffer(fbo.read(components=4,alignment=1),dtype='u1').reshape(64,64,4).copy()
   if offset==0:
    for x,y,expected in [(24,24,[255,0,0,255]),(40,24,[0,255,0,255]),(24,40,[0,0,255,255]),(40,40,[255,255,255,255])]:check('identity sampled quadrant '+str((x,y)),image[y,x].tolist()==expected)
    check('identity outside geometry stays clear',image[8,8].tolist()==[0,0,0,255])
   else:
    check('translation clears previous left region',image[24,24].tolist()==[0,0,0,255]);check('translation moves red region',image[24,40].tolist()==[255,0,0,255]);check('translation moves green region',image[24,56].tolist()==[0,255,0,255])
   png(output/('gl-'+name+'.png'),image[::-1,:,:3]);renders.append(name)
  check('OpenGL reports no outstanding error',ctx.error=='GL_NO_ERROR')
  return {'checks':checks,'renderer':ctx.info['GL_RENDERER'],'vendor':ctx.info['GL_VENDOR'],'version':ctx.info['GL_VERSION'],'context_backend':'EGL headless','moderngl':moderngl.__version__,'renders':renders,'pixel_origin':'readback bottom-left; PNG flipped to top-left','display_or_browser_tested':False}
 finally:
  for obj in reversed(objects):obj.release()
  ctx.release()
