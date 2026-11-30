"""Compile original Vulkan GLSL through installed shaderc; no GPU needed."""
import ctypes as C, pathlib, struct

def compile_shader(source):
    lib=C.CDLL('libshaderc.so.1')
    def fn(name,result,args):
        f=getattr(lib,name);f.restype=result;f.argtypes=args;return f
    init=fn('shaderc_compiler_initialize',C.c_void_p,[])
    release=fn('shaderc_compiler_release',None,[C.c_void_p])
    compile_=fn('shaderc_compile_into_spv',C.c_void_p,[C.c_void_p,C.c_char_p,C.c_size_t,C.c_int,C.c_char_p,C.c_char_p,C.c_void_p])
    status=fn('shaderc_result_get_compilation_status',C.c_int,[C.c_void_p])
    error=fn('shaderc_result_get_error_message',C.c_char_p,[C.c_void_p])
    length=fn('shaderc_result_get_length',C.c_size_t,[C.c_void_p])
    data=fn('shaderc_result_get_bytes',C.c_void_p,[C.c_void_p])
    free=fn('shaderc_result_release',None,[C.c_void_p])
    compiler=init()
    if not compiler:raise RuntimeError('shaderc init failed')
    result=None
    try:
        src=source.encode();result=compile_(compiler,src,len(src),2,b'affine.comp',b'main',None)
        if not result:raise RuntimeError('shaderc compile returned null')
        code=status(result);log=(error(result) or b'').decode()
        blob=C.string_at(data(result),length(result)) if code==0 else b''
        return {'status':code,'log':log,'spirv':blob}
    finally:
        if result:free(result)
        release(compiler)

if __name__=='__main__':
    p=pathlib.Path(__file__).with_name('affine.comp');r=compile_shader(p.read_text())
    if r['status']:raise SystemExit(r['log'])
    assert struct.unpack_from('<I',r['spirv'])[0]==0x07230203
    p.with_suffix('.spv').write_bytes(r['spirv']);print('Compiled',len(r['spirv']),'SPIR-V bytes; no device execution implied')
