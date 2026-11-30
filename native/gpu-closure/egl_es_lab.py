"""Actual EGL pbuffer + OpenGL ES context; no window/DMA-BUF import."""
import ctypes as C, pathlib

def run():
    egl=C.CDLL('libEGL.so.1');I=C.c_int;P=C.c_void_p;U=C.c_uint
    def api(name,restype,args):
        f=getattr(egl,name);f.restype=restype;f.argtypes=args;return f
    getproc=api('eglGetProcAddress',P,[C.c_char_p])
    def proc(name,restype,args):
        addr=getproc(name.encode())
        if not addr:raise RuntimeError('Missing '+name)
        return C.CFUNCTYPE(restype,*args)(addr)
    getdisplay=proc('eglGetPlatformDisplayEXT',P,[U,P,C.POINTER(I)])
    d=getdisplay(0x31DD,None,None)
    initialize=api('eglInitialize',U,[P,C.POINTER(I),C.POINTER(I)])
    major=I();minor=I()
    if not initialize(d,C.byref(major),C.byref(minor)):raise RuntimeError('EGL initialize failed')
    checks=[];context=None;surface=None
    def check(name,ok):
        if not ok:raise AssertionError(name)
        checks.append(name)
    destroyC=api('eglDestroyContext',U,[P,P]);destroyS=api('eglDestroySurface',U,[P,P]);make=api('eglMakeCurrent',U,[P,P,P,P])
    try:
        query=api('eglQueryString',C.c_char_p,[P,I]);extensions=query(d,0x3055).decode()
        bind=api('eglBindAPI',U,[U]);check('EGL binds ES API',bind(0x30A0)==1)
        attrs=(I*13)(0x3033,1,0x3040,0x40,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3038)
        config=P();count=I();choose=api('eglChooseConfig',U,[P,C.POINTER(I),C.POINTER(P),I,C.POINTER(I)])
        check('EGL ES3 pbuffer config',choose(d,attrs,C.byref(config),1,C.byref(count))==1 and count.value>0)
        surface=api('eglCreatePbufferSurface',P,[P,P,C.POINTER(I)])(d,config,(I*5)(0x3057,4,0x3056,4,0x3038))
        context=api('eglCreateContext',P,[P,P,P,C.POINTER(I)])(d,config,None,(I*3)(0x3098,3,0x3038))
        check('EGL pbuffer and ES3 context',bool(surface and context))
        check('EGL context current',make(d,surface,surface,context)==1)
        string=proc('glGetString',C.c_char_p,[U]);version=string(0x1F02).decode();renderer=string(0x1F01).decode()
        check('actual ES version string','OpenGL ES 3' in version)
        clearcolor=proc('glClearColor',None,[C.c_float]*4);clear=proc('glClear',None,[U]);read=proc('glReadPixels',None,[I,I,I,I,U,U,P])
        clearcolor(1,0,.5,1);clear(0x4000);data=(C.c_ubyte*4)();read(0,0,1,1,0x1908,0x1401,data)
        check('ES pbuffer pixel oracle',data[0]==255 and data[1]==0 and abs(data[2]-128)<=1 and data[3]==255)
        create=proc('glCreateShader',U,[U]);source=proc('glShaderSource',None,[U,I,C.POINTER(C.c_char_p),C.POINTER(I)]);compile_=proc('glCompileShader',None,[U]);get=proc('glGetShaderiv',None,[U,U,C.POINTER(I)]);delete=proc('glDeleteShader',None,[U])
        shader=create(0x8B30)
        try:
            text=pathlib.Path(__file__).with_name('mobile.frag').read_bytes();ptr=C.c_char_p(text);source(shader,1,C.byref(ptr),None);compile_(shader);ok=I();get(shader,0x8B81,C.byref(ok));check('actual GLSL ES300 fragment compilation',ok.value==1)
        finally:delete(shader)
        ranges=(I*2)();bits=I();proc('glGetShaderPrecisionFormat',None,[U,U,C.POINTER(I),C.POINTER(I)])(0x8B30,0x8DF1,ranges,C.byref(bits))
        check('fragment mediump precision queried',bits.value>=10)
        check('ES no outstanding error',proc('glGetError',U,[])()==0)
        return {'egl_version':f'{major.value}.{minor.value}','version':version,'renderer':renderer,'mediump':{'range':list(ranges),'precision':bits.value},'dma_buf_import_advertised':'EGL_EXT_image_dma_buf_import' in extensions.split(),'checks':checks,'boundary':'Actual Mesa software ES and EGL pbuffer, no mobile GPU/window/EGLImage/DMA-BUF/fence import.'}
    finally:
        make(d,None,None,None)
        if context:destroyC(d,context)
        if surface:destroyS(d,surface)
        api('eglTerminate',U,[P])(d)
if __name__=='__main__':
    import json;print(json.dumps(run(),indent=2))
