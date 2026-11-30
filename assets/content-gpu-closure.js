window.STUDIO_DATA.lessons.push(...[
  {
    "id": "gl-images-and-framebuffers",
    "number": "1",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-13",
    "title": "Pixels need a storage contract",
    "subtitle": "Find stride, color and attachment mistakes before tuning shaders",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-13 gl-images-and-framebuffers Pixels need a storage contract Find stride, color and attachment mistakes before tuning shaders",
    "file": "gl_images_and_framebuffers.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const int width=5, rows=3, useful=width*3, aligned=(useful+3)/4*4;\n double linear=.5; double encoded=1.055*std::pow(linear,1.0/2.4)-.055;\n std::cout<<\"useful=\"<<useful<<\" stride4=\"<<aligned<<\" allocation=\"<<aligned*rows<<\"\\n\";\n std::cout<<std::fixed<<std::setprecision(6)<<\"linear half encoded=\"<<encoded<<\"\\n\";\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Texture storage, sampler rules and framebuffer attachment roles are separate. A complete FBO can still contain a flipped or wrongly encoded image. Check dimensions, format, row alignment, color space and origin independently.</p>",
    "understand": "<h3>Analogy: a picture, a magnifier and a drawing desk</h3><p>A texture is stored picture data; a sampler is a magnifier choosing how to read it; an FBO is a desk holding the pages you draw into. The analogy stops at cache behavior: sampling may filter multiple texels and rendering can use specialized layouts. In a surround-view pipeline, an NV12 camera frame is not automatically an RGBA texture. Identify plane layout, conversion matrix and range before treating its bytes as colors.</p><h3>Storage and sampling</h3><p>Normalized R8/RGBA8 sampling returns normalized floating values; integer textures need integer samplers and matching operations. Floating-point attachments preserve values outside the display range. Nearest filtering selects a sample; linear filtering interpolates neighboring samples. Minification may use mipmaps, with each level reducing dimensions down to one. A mipmapped minification filter needs a complete relevant mip chain; generating levels from stale base data preserves the wrong picture at every scale. Sampler objects let the same storage use different filtering and wrap rules.</p><h3>Rows, origins and bounds</h3><p>For a tightly packed RGB8 row of width5, useful bytes are15. Default unpack alignment4 advances the next row to a16-byte boundary. Supply real padding or set GL_UNPACK_ALIGNMENT to1; GL_UNPACK_ROW_LENGTH expresses pixels, not bytes. Pack settings govern readback separately. GL conventionally addresses the lower-left of the framebuffer; an image file may label the top row first. Test a four-color corner marker instead of flipping until it looks plausible. Clipping occurs against the clip volume; face culling uses projected winding and its configured front-face convention.</p><h3>Attachments and per-fragment work</h3><p>Attach color images and optional depth/stencil storage to an FBO, select draw/read buffers and inspect framebuffer status. Sampling completeness and FBO completeness are different contracts. Depth testing compares a fragment with stored depth; depth writes are independently controlled. Stencil stores a mask for operations such as excluding a dashboard region. Blending combines source and destination using configured factors: straight alpha uses source-alpha weighting, while premultiplied color usually uses ONE for the source factor. Blending order matters for transparency.</p><h3>Linear light and display encoding</h3><p>sRGB is nonlinear encoding, not another channel order. Decode sRGB texture colors into linear light, perform lighting/blending in linear space, then encode into a suitable sRGB framebuffer when supported and enabled. An average of encoded0 and1 is0.5; the encoded value of a linear-light half intensity is about0.735. Alpha is coverage/opacity and is not sRGB color. A double conversion darkens or brightens the scene even when geometry and stride are correct.</p><h3>Observe a real failure</h3><p>Start with a tiny offscreen target and a known color pattern. Read a few pixels and compare their coordinates and expected values; do not assess only a screenshot. Then add depth, blending and an sRGB target one feature at a time. The native companion checks packed rows, attachment output and computed SSBO values on an identified renderer. Its results say nothing about camera DMA-BUF import or display scanout. For production, use debug labels and frame captures to locate the first boundary where the color contract changes.</p>",
    "deep": "<h3>Analogy: a picture, a magnifier and a drawing desk</h3><p>A texture is stored picture data; a sampler is a magnifier choosing how to read it; an FBO is a desk holding the pages you draw into. The analogy stops at cache behavior: sampling may filter multiple texels and rendering can use specialized layouts. In a surround-view pipeline, an NV12 camera frame is not automatically an RGBA texture. Identify plane layout, conversion matrix and range before treating its bytes as colors.</p><h3>Storage and sampling</h3><p>Normalized R8/RGBA8 sampling returns normalized floating values; integer textures need integer samplers and matching operations. Floating-point attachments preserve values outside the display range. Nearest filtering selects a sample; linear filtering interpolates neighboring samples. Minification may use mipmaps, with each level reducing dimensions down to one. A mipmapped minification filter needs a complete relevant mip chain; generating levels from stale base data preserves the wrong picture at every scale. Sampler objects let the same storage use different filtering and wrap rules.</p><h3>Rows, origins and bounds</h3><p>For a tightly packed RGB8 row of width5, useful bytes are15. Default unpack alignment4 advances the next row to a16-byte boundary. Supply real padding or set GL_UNPACK_ALIGNMENT to1; GL_UNPACK_ROW_LENGTH expresses pixels, not bytes. Pack settings govern readback separately. GL conventionally addresses the lower-left of the framebuffer; an image file may label the top row first. Test a four-color corner marker instead of flipping until it looks plausible. Clipping occurs against the clip volume; face culling uses projected winding and its configured front-face convention.</p><h3>Attachments and per-fragment work</h3><p>Attach color images and optional depth/stencil storage to an FBO, select draw/read buffers and inspect framebuffer status. Sampling completeness and FBO completeness are different contracts. Depth testing compares a fragment with stored depth; depth writes are independently controlled. Stencil stores a mask for operations such as excluding a dashboard region. Blending combines source and destination using configured factors: straight alpha uses source-alpha weighting, while premultiplied color usually uses ONE for the source factor. Blending order matters for transparency.</p><h3>Linear light and display encoding</h3><p>sRGB is nonlinear encoding, not another channel order. Decode sRGB texture colors into linear light, perform lighting/blending in linear space, then encode into a suitable sRGB framebuffer when supported and enabled. An average of encoded0 and1 is0.5; the encoded value of a linear-light half intensity is about0.735. Alpha is coverage/opacity and is not sRGB color. A double conversion darkens or brightens the scene even when geometry and stride are correct.</p><h3>Observe a real failure</h3><p>Start with a tiny offscreen target and a known color pattern. Read a few pixels and compare their coordinates and expected values; do not assess only a screenshot. Then add depth, blending and an sRGB target one feature at a time. The native companion checks packed rows, attachment output and computed SSBO values on an identified renderer. Its results say nothing about camera DMA-BUF import or display scanout. For production, use debug labels and frame captures to locate the first boundary where the color contract changes.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-closure/README.md\">Open the practical companion</a> for OpenGL, shader compilation and Vulkan companions with explicit execution limits. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>Change RGB width from5 to6. Predict default4-byte row stride, tight stride and wasted padding for3 rows. Compare an encoded midpoint with a correctly encoded linear midpoint.</p><details><summary>Worked answer</summary><p>Width6 uses18 useful bytes and20 aligned bytes per row; three padded rows occupy60 bytes versus54 tightly packed. Width5 gives16 and15. The linear midpoint encodes to about0.735357, not0.5. The model counts complete row allocations; a minimal transfer may omit padding after the final row.</p></details><h3>Practical source: gl_lab.py</h3><p>Python/native companion; run outside the browser C++ compiler. The README identifies observed software API checks and unexecuted target work.</p><details><summary>Read the companion gl_lab.py</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>&quot;&quot;&quot;Actual offscreen GL4.3 API checks. Renderer identity is always recorded.&quot;&quot;&quot;\nimport struct, time, statistics\n\ndef run():\n    import moderngl as gl\n    c=gl.create_standalone_context(require=430,backend=&#x27;egl&#x27;);checks=[]\n    def check(name,ok):\n        if not ok:raise AssertionError(name)\n        checks.append(name)\n    objects=[]\n    def keep(o):objects.append(o);return o\n    try:\n        # Odd RGB row widths deliberately exercise pack/unpack alignment.\n        pixels=bytes([255,0,0]*5+[0,255,0]*5)\n        t=keep(c.texture((5,2),3,pixels,alignment=1))\n        check(&#x27;tight RGB upload/readback&#x27;,t.read(alignment=1)==pixels)\n        padded=t.read(alignment=4)\n        check(&#x27;default-style RGB row alignment&#x27;,len(padded)==32 and padded[:15]==pixels[:15] and padded[16:31]==pixels[15:])\n        t.build_mipmaps();check(&#x27;mipmap generation no GL error&#x27;,c.error==&#x27;GL_NO_ERROR&#x27;)\n        out=keep(c.texture((8,8),4));depth=keep(c.depth_renderbuffer((8,8)));f=keep(c.framebuffer([out],depth));f.use();c.viewport=(0,0,8,8)\n        f.clear(.25,.5,.75,1,depth=1);raw=f.read(components=4,alignment=1)\n        check(&#x27;FBO clear pixel oracle&#x27;,all(abs(raw[i]-v)&lt;=1 for i,v in enumerate([64,128,191,255])))\n        p=keep(c.program(vertex_shader=&#x27;&#x27;&#x27;#version 330\n        uniform float z; const vec2 v[3]=vec2[3](vec2(-1,-1),vec2(3,-1),vec2(-1,3));\n        void main(){gl_Position=vec4(v[gl_VertexID],z,1);}&#x27;&#x27;&#x27;,fragment_shader=&#x27;&#x27;&#x27;#version 330\n        uniform vec4 rgba; out vec4 color;void main(){color=rgba;}&#x27;&#x27;&#x27;))\n        vao=keep(c.vertex_array(p,[]))\n        def draw(z,color):p[&#x27;z&#x27;].value=z;p[&#x27;rgba&#x27;].value=color;vao.render(vertices=3)\n        c.enable(gl.DEPTH_TEST);c.depth_func=&#x27;&lt;&#x27;;f.clear(0,0,0,1,depth=1)\n        draw(-.5,(1,0,0,1));draw(.5,(0,1,0,1));r=f.read(components=4)\n        check(&#x27;depth rejects farther draw&#x27;,r[:4]==bytes([255,0,0,255]))\n        c.disable(gl.DEPTH_TEST);c.enable(gl.BLEND);c.blend_func=(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);draw(0,(0,0,1,.5));r=f.read(components=4)\n        check(&#x27;straight-alpha blend&#x27;,abs(r[0]-128)&lt;=1 and r[1]==0 and abs(r[2]-128)&lt;=1)\n        c.disable(gl.BLEND)\n        # PBO path; read() synchronizes here. No asynchronous-speed claim.\n        pbo=keep(c.buffer(reserve=8*8*4));f.read_into(pbo,components=4,alignment=1)\n        check(&#x27;PBO readback equals direct read&#x27;,pbo.read()==f.read(components=4,alignment=1))\n        b=keep(c.buffer(struct.pack(&#x27;&lt;1003I&#x27;,*range(1003))));b.bind_to_storage_buffer(0)\n        shader=keep(c.compute_shader(&#x27;&#x27;&#x27;#version 430\n        layout(local_size_x=64)in;layout(std430,binding=0)buffer B{uint x[];};\n        void main(){uint i=gl_GlobalInvocationID.x;if(i&lt;x.length())x[i]=2u*x[i]+1u;}&#x27;&#x27;&#x27;))\n        shader.run(group_x=16);c.memory_barrier(gl.BUFFER_UPDATE_BARRIER_BIT | gl.SHADER_STORAGE_BARRIER_BIT)\n        vals=struct.unpack(&#x27;&lt;1003I&#x27;,b.read());check(&#x27;compute SSBO uneven affine oracle&#x27;,vals==tuple(2*i+1 for i in range(1003)))\n        # Next consumer is another shader, then host buffer readback.\n        shader.run(group_x=16);c.memory_barrier(gl.SHADER_STORAGE_BARRIER_BIT);shader.run(group_x=16);c.memory_barrier(gl.BUFFER_UPDATE_BARRIER_BIT)\n        vals=struct.unpack(&#x27;&lt;1003I&#x27;,b.read());check(&#x27;compute to compute visibility&#x27;,vals==tuple(8*i+7 for i in range(1003)))\n        # Update after completed readback; compare content without pretending overlap.\n        b.orphan(1003*4);b.write(struct.pack(&#x27;&lt;1003I&#x27;,*range(1003)));check(&#x27;orphan plus update contents&#x27;,b.read()==struct.pack(&#x27;&lt;1003I&#x27;,*range(1003)))\n        check(&#x27;GL no outstanding error&#x27;,c.error==&#x27;GL_NO_ERROR&#x27;)\n        return {&#x27;renderer&#x27;:c.info[&#x27;GL_RENDERER&#x27;],&#x27;version&#x27;:c.info[&#x27;GL_VERSION&#x27;],&#x27;moderngl&#x27;:gl.__version__,&#x27;checks&#x27;:checks,&#x27;boundary&#x27;:&#x27;Actual EGL-headless desktop GL; software renderer when identified as llvmpipe. No GLES, mobile, WSI, DMA-BUF or physical GPU timing claim.&#x27;}\n    finally:\n        for o in reversed(objects):o.release()\n        c.release()\nif __name__==&#x27;__main__&#x27;:\n    import json;print(json.dumps(run(),indent=2))\n</code></pre></details>",
    "prerequisites": [
      "opengl-state-to-pixels"
    ],
    "cards": [
      [
        "Does a complete FBO prove correct color?",
        "No. Completeness validates attachment relationships, not source stride, origin, channel order or color-space intent."
      ],
      [
        "Why do mipmaps help?",
        "They reduce aliasing during minification by sampling prefiltered scales; they cost storage and must match the intended color/filtering process."
      ],
      [
        "Change RGB width from5 to6. Predict default4-byte row stride, tight stride and wasted padding for3 rows. Compare an encoded midpoint with a correctly encoded linear midpoint.",
        "Width6 uses18 useful bytes and20 aligned bytes per row; three padded rows occupy60 bytes versus54 tightly packed. Width5 gives16 and15. The linear midpoint encodes to about0.735357, not0.5. The model counts complete row allocations; a minimal transfer may omit padding after the final row."
      ]
    ],
    "quiz": {
      "q": "Five RGB8 pixels with default unpack alignment4 occupy what row stride?",
      "options": [
        "16 bytes",
        "15 bytes",
        "20 bytes"
      ],
      "answer": 0,
      "why": "Fifteen useful bytes round up to a multiple of4."
    },
    "sources": [
      [
        "OpenGL4.6 specification",
        "https://registry.khronos.org/OpenGL/specs/gl/glspec46.core.pdf"
      ],
      [
        "OpenGL reference pages",
        "https://registry.khronos.org/OpenGL-Refpages/gl4/"
      ],
      [
        "Khronos OpenGL wiki",
        "https://wikis.khronos.org/opengl/Main_Page"
      ]
    ],
    "scenarios": [
      {
        "id": "gl-images-and-framebuffers-trace",
        "title": "Follow the checked calculation",
        "file": "gl_images_and_framebuffers.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const int width=5, rows=3, useful=width*3, aligned=(useful+3)/4*4;\n double linear=.5; double encoded=1.055*std::pow(linear,1.0/2.4)-.055;\n std::cout<<\"useful=\"<<useful<<\" stride4=\"<<aligned<<\" allocation=\"<<aligned*rows<<\"\\n\";\n std::cout<<std::fixed<<std::setprecision(6)<<\"linear half encoded=\"<<encoded<<\"\\n\";\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "useful=15 stride4=16 allocation=48\nlinear half encoded=0.735357\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Texture storage, sampler rules and framebuffer attachment roles are separate. A complete FBO can still contain a flipped or wrongly encoded image. Check dimensions, format, row alignment, color space and origin independently."
          },
          {
            "label": "Change",
            "detail": "Change RGB width from5 to6. Predict default4-byte row stride, tight stride and wasted padding for3 rows. Compare an encoded midpoint with a correctly encoded linear midpoint."
          },
          {
            "label": "Reason",
            "detail": "Width6 uses18 useful bytes and20 aligned bytes per row; three padded rows occupy60 bytes versus54 tightly packed. Width5 gives16 and15. The linear midpoint encodes to about0.735357, not0.5. The model counts complete row allocations; a minimal transfer may omit padding after the final row."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Texture storage, sampler rules and framebuffer attachment roles are separate. A complete FBO can still contain a flipped or wrongly encoded image. Check dimensions, format, row alignment, color space and origin independently."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Change RGB width from5 to6. Predict default4-byte row stride, tight stride and wasted padding for3 rows. Compare an encoded midpoint with a correctly encoded linear midpoint."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Width6 uses18 useful bytes and20 aligned bytes per row; three padded rows occupy60 bytes versus54 tightly packed. Width5 gives16 and15. The linear midpoint encodes to about0.735357, not0.5. The model counts complete row allocations; a minimal transfer may omit padding after the final row."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "gl-streaming-and-compute",
    "number": "2",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-14",
    "title": "Keep buffers moving without reusing them early",
    "subtitle": "Orphaning, rings, PBOs, fences and compute visibility",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-14 gl-streaming-and-compute Keep buffers moving without reusing them early Orphaning, rings, PBOs, fences and compute visibility",
    "file": "gl_streaming_and_compute.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<int,2> owner{{0,1}}; const int frame=2,slot=frame%2;\n std::cout<<\"frame2 before completion=\"<<(owner[slot]<0?\"accepted\":\"blocked\")<<\"\\n\";\n owner[0]=-1;if(owner[slot]<0)owner[slot]=frame;\n std::cout<<\"slot0 owner=\"<<owner[0]<<\" slot1 owner=\"<<owner[1]<<\"\\n\";\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>A ring separates storage reuse from submission. A PBO moves the readback destination into a buffer; it does not guarantee immediate CPU access. Compute writes need the barrier appropriate to the next consumer.</p>",
    "understand": "<h3>Analogy: trays in a kitchen</h3><p>A producer fills trays, the GPU consumes them and a completion token releases each tray for reuse. More trays can absorb jitter but do not make cooking faster. With two slots and three unfinished frames, the next producer must wait, drop work or use another slot. In camera processing, overwriting a live slot creates mixed frames even if every individual memory access is in bounds.</p><h3>Update strategies</h3><p>glBufferSubData can stall when the modified range is still used. Re-specifying mutable storage can allow orphaning: old work retains old storage while later work sees a new allocation, subject to driver behavior. Mapping with invalidation hints communicates discarded contents. Unsynchronized mapping transfers hazard responsibility to the application; it is not permission to race. Persistent mapping requires suitable buffer-storage support. Coherent mapping changes visibility rules but still does not authorize overwriting bytes the GPU is reading.</p><h3>Readback and completion</h3><p>glReadPixels into client memory typically creates an immediate dependency on rendering. With a pixel pack buffer, enqueue readback into a selected slot, place a fence after the work, and map/read only after successful completion. Use a ring to process an older completed slot while a newer frame runs. Check timeout and failure results, and delete fences when finished. glFlush requests submission; glFinish waits for all prior work and often destroys useful overlap. Measure both frame latency and sustainable throughput.</p><h3>Compute and consumer-specific visibility</h3><p>Desktop GL4.3 introduces compute shaders and shader storage buffer objects. Query group counts, invocation and shared-memory limits. Guard the final partial group. Workgroup barriers coordinate participants inside one group; they do not synchronize all groups in a dispatch. After shader storage writes, glMemoryBarrier bits describe later accesses: a later shader-storage read uses GL_SHADER_STORAGE_BARRIER_BIT; buffer read/update operations need GL_BUFFER_UPDATE_BARRIER_BIT; a texture fetch after image writes needs the corresponding texture-fetch barrier. A memory barrier is not a host completion wait.</p><h3>Contexts, threads and sharing</h3><p>A context is current to at most one thread at a time; thread ownership must change through the window-system API. Shared contexts share selected object storage, not all container/state objects. VAOs and FBOs need context-specific handling. Synchronize the producer, flush when required and wait in the consuming context using a supported mechanism. CPU mutexes serialize host calls but do not by themselves express GPU visibility. Prefer one clearly owned render context before introducing a more complex upload context.</p><h3>Find the stall rather than guessing</h3><p>Capture a timeline with CPU API calls, GPU commands and slot identities. Long CPU time in map/readback may be waiting for earlier rendering rather than slow copying. Compare direct readback, PBO immediately mapped and delayed-ring readback under the same image dimensions. Record p50/p95 latency, dropped frames and memory growth. The companion proves output and barrier usage on software GL; it does not rank persistent maps or physical transfer speeds.</p>",
    "deep": "<h3>Analogy: trays in a kitchen</h3><p>A producer fills trays, the GPU consumes them and a completion token releases each tray for reuse. More trays can absorb jitter but do not make cooking faster. With two slots and three unfinished frames, the next producer must wait, drop work or use another slot. In camera processing, overwriting a live slot creates mixed frames even if every individual memory access is in bounds.</p><h3>Update strategies</h3><p>glBufferSubData can stall when the modified range is still used. Re-specifying mutable storage can allow orphaning: old work retains old storage while later work sees a new allocation, subject to driver behavior. Mapping with invalidation hints communicates discarded contents. Unsynchronized mapping transfers hazard responsibility to the application; it is not permission to race. Persistent mapping requires suitable buffer-storage support. Coherent mapping changes visibility rules but still does not authorize overwriting bytes the GPU is reading.</p><h3>Readback and completion</h3><p>glReadPixels into client memory typically creates an immediate dependency on rendering. With a pixel pack buffer, enqueue readback into a selected slot, place a fence after the work, and map/read only after successful completion. Use a ring to process an older completed slot while a newer frame runs. Check timeout and failure results, and delete fences when finished. glFlush requests submission; glFinish waits for all prior work and often destroys useful overlap. Measure both frame latency and sustainable throughput.</p><h3>Compute and consumer-specific visibility</h3><p>Desktop GL4.3 introduces compute shaders and shader storage buffer objects. Query group counts, invocation and shared-memory limits. Guard the final partial group. Workgroup barriers coordinate participants inside one group; they do not synchronize all groups in a dispatch. After shader storage writes, glMemoryBarrier bits describe later accesses: a later shader-storage read uses GL_SHADER_STORAGE_BARRIER_BIT; buffer read/update operations need GL_BUFFER_UPDATE_BARRIER_BIT; a texture fetch after image writes needs the corresponding texture-fetch barrier. A memory barrier is not a host completion wait.</p><h3>Contexts, threads and sharing</h3><p>A context is current to at most one thread at a time; thread ownership must change through the window-system API. Shared contexts share selected object storage, not all container/state objects. VAOs and FBOs need context-specific handling. Synchronize the producer, flush when required and wait in the consuming context using a supported mechanism. CPU mutexes serialize host calls but do not by themselves express GPU visibility. Prefer one clearly owned render context before introducing a more complex upload context.</p><h3>Find the stall rather than guessing</h3><p>Capture a timeline with CPU API calls, GPU commands and slot identities. Long CPU time in map/readback may be waiting for earlier rendering rather than slow copying. Compare direct readback, PBO immediately mapped and delayed-ring readback under the same image dimensions. Record p50/p95 latency, dropped frames and memory growth. The companion proves output and barrier usage on software GL; it does not rank persistent maps or physical transfer speeds.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-closure/README.md\">Open the practical companion</a> for OpenGL, shader compilation and Vulkan companions with explicit execution limits. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>A two-slot ring holds frame0 and frame1. Both are submitted. Try frame2 before completion, then complete frame0 and try again. What changes with three slots?</p><details><summary>Worked answer</summary><p>Frame2 wants slot0 and must be rejected while frame0 owns it. Completion frees slot0, so the same request succeeds. Three slots permit frame2 initially, but frame3 eventually needs slot0; more capacity postpones backpressure rather than removing it.</p></details><h3>Practical source: gl_lab.py</h3><p>Python/native companion; run outside the browser C++ compiler. The README identifies observed software API checks and unexecuted target work.</p><details><summary>Read the companion gl_lab.py</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>&quot;&quot;&quot;Actual offscreen GL4.3 API checks. Renderer identity is always recorded.&quot;&quot;&quot;\nimport struct, time, statistics\n\ndef run():\n    import moderngl as gl\n    c=gl.create_standalone_context(require=430,backend=&#x27;egl&#x27;);checks=[]\n    def check(name,ok):\n        if not ok:raise AssertionError(name)\n        checks.append(name)\n    objects=[]\n    def keep(o):objects.append(o);return o\n    try:\n        # Odd RGB row widths deliberately exercise pack/unpack alignment.\n        pixels=bytes([255,0,0]*5+[0,255,0]*5)\n        t=keep(c.texture((5,2),3,pixels,alignment=1))\n        check(&#x27;tight RGB upload/readback&#x27;,t.read(alignment=1)==pixels)\n        padded=t.read(alignment=4)\n        check(&#x27;default-style RGB row alignment&#x27;,len(padded)==32 and padded[:15]==pixels[:15] and padded[16:31]==pixels[15:])\n        t.build_mipmaps();check(&#x27;mipmap generation no GL error&#x27;,c.error==&#x27;GL_NO_ERROR&#x27;)\n        out=keep(c.texture((8,8),4));depth=keep(c.depth_renderbuffer((8,8)));f=keep(c.framebuffer([out],depth));f.use();c.viewport=(0,0,8,8)\n        f.clear(.25,.5,.75,1,depth=1);raw=f.read(components=4,alignment=1)\n        check(&#x27;FBO clear pixel oracle&#x27;,all(abs(raw[i]-v)&lt;=1 for i,v in enumerate([64,128,191,255])))\n        p=keep(c.program(vertex_shader=&#x27;&#x27;&#x27;#version 330\n        uniform float z; const vec2 v[3]=vec2[3](vec2(-1,-1),vec2(3,-1),vec2(-1,3));\n        void main(){gl_Position=vec4(v[gl_VertexID],z,1);}&#x27;&#x27;&#x27;,fragment_shader=&#x27;&#x27;&#x27;#version 330\n        uniform vec4 rgba; out vec4 color;void main(){color=rgba;}&#x27;&#x27;&#x27;))\n        vao=keep(c.vertex_array(p,[]))\n        def draw(z,color):p[&#x27;z&#x27;].value=z;p[&#x27;rgba&#x27;].value=color;vao.render(vertices=3)\n        c.enable(gl.DEPTH_TEST);c.depth_func=&#x27;&lt;&#x27;;f.clear(0,0,0,1,depth=1)\n        draw(-.5,(1,0,0,1));draw(.5,(0,1,0,1));r=f.read(components=4)\n        check(&#x27;depth rejects farther draw&#x27;,r[:4]==bytes([255,0,0,255]))\n        c.disable(gl.DEPTH_TEST);c.enable(gl.BLEND);c.blend_func=(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);draw(0,(0,0,1,.5));r=f.read(components=4)\n        check(&#x27;straight-alpha blend&#x27;,abs(r[0]-128)&lt;=1 and r[1]==0 and abs(r[2]-128)&lt;=1)\n        c.disable(gl.BLEND)\n        # PBO path; read() synchronizes here. No asynchronous-speed claim.\n        pbo=keep(c.buffer(reserve=8*8*4));f.read_into(pbo,components=4,alignment=1)\n        check(&#x27;PBO readback equals direct read&#x27;,pbo.read()==f.read(components=4,alignment=1))\n        b=keep(c.buffer(struct.pack(&#x27;&lt;1003I&#x27;,*range(1003))));b.bind_to_storage_buffer(0)\n        shader=keep(c.compute_shader(&#x27;&#x27;&#x27;#version 430\n        layout(local_size_x=64)in;layout(std430,binding=0)buffer B{uint x[];};\n        void main(){uint i=gl_GlobalInvocationID.x;if(i&lt;x.length())x[i]=2u*x[i]+1u;}&#x27;&#x27;&#x27;))\n        shader.run(group_x=16);c.memory_barrier(gl.BUFFER_UPDATE_BARRIER_BIT | gl.SHADER_STORAGE_BARRIER_BIT)\n        vals=struct.unpack(&#x27;&lt;1003I&#x27;,b.read());check(&#x27;compute SSBO uneven affine oracle&#x27;,vals==tuple(2*i+1 for i in range(1003)))\n        # Next consumer is another shader, then host buffer readback.\n        shader.run(group_x=16);c.memory_barrier(gl.SHADER_STORAGE_BARRIER_BIT);shader.run(group_x=16);c.memory_barrier(gl.BUFFER_UPDATE_BARRIER_BIT)\n        vals=struct.unpack(&#x27;&lt;1003I&#x27;,b.read());check(&#x27;compute to compute visibility&#x27;,vals==tuple(8*i+7 for i in range(1003)))\n        # Update after completed readback; compare content without pretending overlap.\n        b.orphan(1003*4);b.write(struct.pack(&#x27;&lt;1003I&#x27;,*range(1003)));check(&#x27;orphan plus update contents&#x27;,b.read()==struct.pack(&#x27;&lt;1003I&#x27;,*range(1003)))\n        check(&#x27;GL no outstanding error&#x27;,c.error==&#x27;GL_NO_ERROR&#x27;)\n        return {&#x27;renderer&#x27;:c.info[&#x27;GL_RENDERER&#x27;],&#x27;version&#x27;:c.info[&#x27;GL_VERSION&#x27;],&#x27;moderngl&#x27;:gl.__version__,&#x27;checks&#x27;:checks,&#x27;boundary&#x27;:&#x27;Actual EGL-headless desktop GL; software renderer when identified as llvmpipe. No GLES, mobile, WSI, DMA-BUF or physical GPU timing claim.&#x27;}\n    finally:\n        for o in reversed(objects):o.release()\n        c.release()\nif __name__==&#x27;__main__&#x27;:\n    import json;print(json.dumps(run(),indent=2))\n</code></pre></details>",
    "prerequisites": [
      "gl-images-and-framebuffers"
    ],
    "cards": [
      [
        "Is a PBO automatically asynchronous?",
        "No. Submission can still stall, and mapping before completion can wait. Measure a delayed ring."
      ],
      [
        "Fence versus memory barrier?",
        "A fence represents execution completion; a memory barrier establishes visibility/order for specified subsequent access classes. Both may be necessary."
      ],
      [
        "A two-slot ring holds frame0 and frame1. Both are submitted. Try frame2 before completion, then complete frame0 and try again. What changes with three slots?",
        "Frame2 wants slot0 and must be rejected while frame0 owns it. Completion frees slot0, so the same request succeeds. Three slots permit frame2 initially, but frame3 eventually needs slot0; more capacity postpones backpressure rather than removing it."
      ]
    ],
    "quiz": {
      "q": "Which action safely permits CPU reuse of a submitted ring slot?",
      "options": [
        "Calling glFlush alone",
        "Successful completion of that slot’s required work",
        "A larger buffer name"
      ],
      "answer": 1,
      "why": "Submission is not completion."
    },
    "sources": [
      [
        "OpenGL4.6 specification",
        "https://registry.khronos.org/OpenGL/specs/gl/glspec46.core.pdf"
      ],
      [
        "OpenGL reference pages",
        "https://registry.khronos.org/OpenGL-Refpages/gl4/"
      ],
      [
        "Khronos OpenGL wiki",
        "https://wikis.khronos.org/opengl/Main_Page"
      ]
    ],
    "scenarios": [
      {
        "id": "gl-streaming-and-compute-trace",
        "title": "Follow the checked calculation",
        "file": "gl_streaming_and_compute.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){std::array<int,2> owner{{0,1}}; const int frame=2,slot=frame%2;\n std::cout<<\"frame2 before completion=\"<<(owner[slot]<0?\"accepted\":\"blocked\")<<\"\\n\";\n owner[0]=-1;if(owner[slot]<0)owner[slot]=frame;\n std::cout<<\"slot0 owner=\"<<owner[0]<<\" slot1 owner=\"<<owner[1]<<\"\\n\";\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "frame2 before completion=blocked\nslot0 owner=2 slot1 owner=1\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A ring separates storage reuse from submission. A PBO moves the readback destination into a buffer; it does not guarantee immediate CPU access. Compute writes need the barrier appropriate to the next consumer."
          },
          {
            "label": "Change",
            "detail": "A two-slot ring holds frame0 and frame1. Both are submitted. Try frame2 before completion, then complete frame0 and try again. What changes with three slots?"
          },
          {
            "label": "Reason",
            "detail": "Frame2 wants slot0 and must be rejected while frame0 owns it. Completion frees slot0, so the same request succeeds. Three slots permit frame2 initially, but frame3 eventually needs slot0; more capacity postpones backpressure rather than removing it."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A ring separates storage reuse from submission. A PBO moves the readback destination into a buffer; it does not guarantee immediate CPU access. Compute writes need the barrier appropriate to the next consumer."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A two-slot ring holds frame0 and frame1. Both are submitted. Try frame2 before completion, then complete frame0 and try again. What changes with three slots?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Frame2 wants slot0 and must be rejected while frame0 owns it. Completion frees slot0, so the same request succeeds. Three slots permit frame2 initially, but frame3 eventually needs slot0; more capacity postpones backpressure rather than removing it."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "gles-mobile-contracts",
    "number": "3",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-15",
    "title": "Port the contract, not just the shader text",
    "subtitle": "GLES versions, precision and tile-based bandwidth",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-15 gles-mobile-contracts Port the contract, not just the shader text GLES versions, precision and tile-based bandwidth",
    "file": "gles_mobile_contracts.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const int width=4096;for(int bits:{10,12}){double levels=std::pow(2.0,bits);double u=.3333,q=std::round(u*levels)/levels;\n std::cout<<std::fixed<<std::setprecision(4)<<\"bits=\"<<bits<<\" bound_px=\"<<width/(2*levels)<<\" observed_px=\"<<std::abs(q-u)*width<<\"\\n\";}}\n",
    "quick": "<h3>Recall in one minute</h3><p>GLES3.0 graphics and GLES3.1 compute are different baselines. Query extensions and limits. Tile-based GPUs reward attachment locality; lower precision needs an error budget, not a blanket rule.</p>",
    "understand": "<h3>Analogy: a smaller workshop</h3><p>GLES is a related workshop with its own tools and guarantees, not desktop GL with every expensive feature hidden. GLES2 uses a different shader/version baseline from GLES3. GLES3.1 adds compute and SSBO functionality; an ES3.0 context does not acquire these because the underlying silicon is new. Request the intended context, query the actual version and extensions, and select a tested path.</p><h3>Language and precision</h3><p>Use a matching GLSL ES version directive and required precision declarations. Fragment float precision in ES2 needs particular care; query what is supported. highp, mediump and lowp express precision/range requirements rather than a promise of exact16/32-bit hardware storage on every device. Interpolated texture coordinates for a wide image can lose subpixel detail at insufficient precision. Keep camera projection, depth reconstruction and large accumulated sums high precision until an error study justifies reducing them.</p><h3>A visible numerical experiment</h3><p>Represent a coordinate with a toy10-bit fractional grid: round(u*1024)/1024. Its half-step bound is about0.000488 in normalized coordinates, which becomes2 pixels at4096-pixel width. This is a quantization illustration, not the GLSL mediump specification or a prediction of a particular Adreno core. Compare reference and candidate images using maximum error, edge alignment and task accuracy; a low mean error can hide a badly shifted lane boundary.</p><h3>Tiles and attachment traffic</h3><p>Many mobile designs render tiles using on-chip working storage. Unnecessary full-target loads/stores, repeated FBO switches, wide attachments and overdraw can increase external traffic. Clear attachments when their previous values are unneeded; invalidate/discard contents that will not be used later where the API allows. Keep related rendering together. A partial-screen update may still involve full tiles. The implementation may choose another strategy, so treat bandwidth reasoning as a hypothesis and confirm on the target profiler.</p><h3>Formats and feature negotiation</h3><p>A texture format being sampleable does not imply it is filterable, blendable or color-renderable. Query/check support and FBO completeness for the exact usage. Compressed formats have block dimensions and capability constraints; they are usually useful for assets rather than raw live camera planes. External-image sampling commonly uses a special target and shader extension, not ordinary sampler2D code unchanged. Keep fallback paths explicit, such as supported RGBA conversion when external YUV sampling is absent.</p><h3>Port in narrow steps</h3><p>First port a fixed-color triangle, then a textured quad, then projection math and only then compute. Replace deprecated desktop assumptions, inspect shader compile/link logs, and compare identical known pixels. Record GPU/driver, context/shader versions, enabled extensions and precision queries. Desktop software GL execution cannot certify an ES shader or mobile tiler performance. The supplied ES shader is compiled on an actual Mesa software GLES context, with queried precision and a pbuffer pixel check. Mobile hardware accuracy and performance remain separate target observations.</p>",
    "deep": "<h3>Analogy: a smaller workshop</h3><p>GLES is a related workshop with its own tools and guarantees, not desktop GL with every expensive feature hidden. GLES2 uses a different shader/version baseline from GLES3. GLES3.1 adds compute and SSBO functionality; an ES3.0 context does not acquire these because the underlying silicon is new. Request the intended context, query the actual version and extensions, and select a tested path.</p><h3>Language and precision</h3><p>Use a matching GLSL ES version directive and required precision declarations. Fragment float precision in ES2 needs particular care; query what is supported. highp, mediump and lowp express precision/range requirements rather than a promise of exact16/32-bit hardware storage on every device. Interpolated texture coordinates for a wide image can lose subpixel detail at insufficient precision. Keep camera projection, depth reconstruction and large accumulated sums high precision until an error study justifies reducing them.</p><h3>A visible numerical experiment</h3><p>Represent a coordinate with a toy10-bit fractional grid: round(u*1024)/1024. Its half-step bound is about0.000488 in normalized coordinates, which becomes2 pixels at4096-pixel width. This is a quantization illustration, not the GLSL mediump specification or a prediction of a particular Adreno core. Compare reference and candidate images using maximum error, edge alignment and task accuracy; a low mean error can hide a badly shifted lane boundary.</p><h3>Tiles and attachment traffic</h3><p>Many mobile designs render tiles using on-chip working storage. Unnecessary full-target loads/stores, repeated FBO switches, wide attachments and overdraw can increase external traffic. Clear attachments when their previous values are unneeded; invalidate/discard contents that will not be used later where the API allows. Keep related rendering together. A partial-screen update may still involve full tiles. The implementation may choose another strategy, so treat bandwidth reasoning as a hypothesis and confirm on the target profiler.</p><h3>Formats and feature negotiation</h3><p>A texture format being sampleable does not imply it is filterable, blendable or color-renderable. Query/check support and FBO completeness for the exact usage. Compressed formats have block dimensions and capability constraints; they are usually useful for assets rather than raw live camera planes. External-image sampling commonly uses a special target and shader extension, not ordinary sampler2D code unchanged. Keep fallback paths explicit, such as supported RGBA conversion when external YUV sampling is absent.</p><h3>Port in narrow steps</h3><p>First port a fixed-color triangle, then a textured quad, then projection math and only then compute. Replace deprecated desktop assumptions, inspect shader compile/link logs, and compare identical known pixels. Record GPU/driver, context/shader versions, enabled extensions and precision queries. Desktop software GL execution cannot certify an ES shader or mobile tiler performance. The supplied ES shader is compiled on an actual Mesa software GLES context, with queried precision and a pbuffer pixel check. Mobile hardware accuracy and performance remain separate target observations.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-closure/README.md\">Open the practical companion</a> for OpenGL, shader compilation and Vulkan companions with explicit execution limits. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>Change the toy fractional precision from10 to12 bits for width4096. Compute the worst coordinate error in pixels and distinguish this bound from a real shader measurement.</p><details><summary>Worked answer</summary><p>The half-step bound is4096/(2*2^10)=2 pixels, and0.5 pixels at12 bits. Actual shader errors include floating arithmetic, interpolation and sampling, and the toy fixed-point model is not a GLSL precision guarantee.</p></details><h3>Practical source: egl_es_lab.py</h3><p>Python/native companion; run outside the browser C++ compiler. The README identifies observed software API checks and unexecuted target work.</p><details><summary>Read the companion egl_es_lab.py</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>&quot;&quot;&quot;Actual EGL pbuffer + OpenGL ES context; no window/DMA-BUF import.&quot;&quot;&quot;\nimport ctypes as C, pathlib\n\ndef run():\n    egl=C.CDLL(&#x27;libEGL.so.1&#x27;);I=C.c_int;P=C.c_void_p;U=C.c_uint\n    def api(name,restype,args):\n        f=getattr(egl,name);f.restype=restype;f.argtypes=args;return f\n    getproc=api(&#x27;eglGetProcAddress&#x27;,P,[C.c_char_p])\n    def proc(name,restype,args):\n        addr=getproc(name.encode())\n        if not addr:raise RuntimeError(&#x27;Missing &#x27;+name)\n        return C.CFUNCTYPE(restype,*args)(addr)\n    getdisplay=proc(&#x27;eglGetPlatformDisplayEXT&#x27;,P,[U,P,C.POINTER(I)])\n    d=getdisplay(0x31DD,None,None)\n    initialize=api(&#x27;eglInitialize&#x27;,U,[P,C.POINTER(I),C.POINTER(I)])\n    major=I();minor=I()\n    if not initialize(d,C.byref(major),C.byref(minor)):raise RuntimeError(&#x27;EGL initialize failed&#x27;)\n    checks=[];context=None;surface=None\n    def check(name,ok):\n        if not ok:raise AssertionError(name)\n        checks.append(name)\n    destroyC=api(&#x27;eglDestroyContext&#x27;,U,[P,P]);destroyS=api(&#x27;eglDestroySurface&#x27;,U,[P,P]);make=api(&#x27;eglMakeCurrent&#x27;,U,[P,P,P,P])\n    try:\n        query=api(&#x27;eglQueryString&#x27;,C.c_char_p,[P,I]);extensions=query(d,0x3055).decode()\n        bind=api(&#x27;eglBindAPI&#x27;,U,[U]);check(&#x27;EGL binds ES API&#x27;,bind(0x30A0)==1)\n        attrs=(I*13)(0x3033,1,0x3040,0x40,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3038)\n        config=P();count=I();choose=api(&#x27;eglChooseConfig&#x27;,U,[P,C.POINTER(I),C.POINTER(P),I,C.POINTER(I)])\n        check(&#x27;EGL ES3 pbuffer config&#x27;,choose(d,attrs,C.byref(config),1,C.byref(count))==1 and count.value&gt;0)\n        surface=api(&#x27;eglCreatePbufferSurface&#x27;,P,[P,P,C.POINTER(I)])(d,config,(I*5)(0x3057,4,0x3056,4,0x3038))\n        context=api(&#x27;eglCreateContext&#x27;,P,[P,P,P,C.POINTER(I)])(d,config,None,(I*3)(0x3098,3,0x3038))\n        check(&#x27;EGL pbuffer and ES3 context&#x27;,bool(surface and context))\n        check(&#x27;EGL context current&#x27;,make(d,surface,surface,context)==1)\n        string=proc(&#x27;glGetString&#x27;,C.c_char_p,[U]);version=string(0x1F02).decode();renderer=string(0x1F01).decode()\n        check(&#x27;actual ES version string&#x27;,&#x27;OpenGL ES 3&#x27; in version)\n        clearcolor=proc(&#x27;glClearColor&#x27;,None,[C.c_float]*4);clear=proc(&#x27;glClear&#x27;,None,[U]);read=proc(&#x27;glReadPixels&#x27;,None,[I,I,I,I,U,U,P])\n        clearcolor(1,0,.5,1);clear(0x4000);data=(C.c_ubyte*4)();read(0,0,1,1,0x1908,0x1401,data)\n        check(&#x27;ES pbuffer pixel oracle&#x27;,data[0]==255 and data[1]==0 and abs(data[2]-128)&lt;=1 and data[3]==255)\n        create=proc(&#x27;glCreateShader&#x27;,U,[U]);source=proc(&#x27;glShaderSource&#x27;,None,[U,I,C.POINTER(C.c_char_p),C.POINTER(I)]);compile_=proc(&#x27;glCompileShader&#x27;,None,[U]);get=proc(&#x27;glGetShaderiv&#x27;,None,[U,U,C.POINTER(I)]);delete=proc(&#x27;glDeleteShader&#x27;,None,[U])\n        shader=create(0x8B30)\n        try:\n            text=pathlib.Path(__file__).with_name(&#x27;mobile.frag&#x27;).read_bytes();ptr=C.c_char_p(text);source(shader,1,C.byref(ptr),None);compile_(shader);ok=I();get(shader,0x8B81,C.byref(ok));check(&#x27;actual GLSL ES300 fragment compilation&#x27;,ok.value==1)\n        finally:delete(shader)\n        ranges=(I*2)();bits=I();proc(&#x27;glGetShaderPrecisionFormat&#x27;,None,[U,U,C.POINTER(I),C.POINTER(I)])(0x8B30,0x8DF1,ranges,C.byref(bits))\n        check(&#x27;fragment mediump precision queried&#x27;,bits.value&gt;=10)\n        check(&#x27;ES no outstanding error&#x27;,proc(&#x27;glGetError&#x27;,U,[])()==0)\n        return {&#x27;egl_version&#x27;:f&#x27;{major.value}.{minor.value}&#x27;,&#x27;version&#x27;:version,&#x27;renderer&#x27;:renderer,&#x27;mediump&#x27;:{&#x27;range&#x27;:list(ranges),&#x27;precision&#x27;:bits.value},&#x27;dma_buf_import_advertised&#x27;:&#x27;EGL_EXT_image_dma_buf_import&#x27; in extensions.split(),&#x27;checks&#x27;:checks,&#x27;boundary&#x27;:&#x27;Actual Mesa software ES and EGL pbuffer, no mobile GPU/window/EGLImage/DMA-BUF/fence import.&#x27;}\n    finally:\n        make(d,None,None,None)\n        if context:destroyC(d,context)\n        if surface:destroyS(d,surface)\n        api(&#x27;eglTerminate&#x27;,U,[P])(d)\nif __name__==&#x27;__main__&#x27;:\n    import json;print(json.dumps(run(),indent=2))\n</code></pre></details>",
    "prerequisites": [
      "gl-streaming-and-compute"
    ],
    "cards": [
      [
        "Does mediump always mean IEEE binary16?",
        "No. It specifies minimum precision/range behavior within the GLSL ES contract; implementation details and operations differ."
      ],
      [
        "Why can an extra render pass hurt mobile power?",
        "It may force attachment stores/reloads outside tile storage, increasing memory traffic. Measure on the device."
      ],
      [
        "Change the toy fractional precision from10 to12 bits for width4096. Compute the worst coordinate error in pixels and distinguish this bound from a real shader measurement.",
        "The half-step bound is4096/(2*2^10)=2 pixels, and0.5 pixels at12 bits. Actual shader errors include floating arithmetic, interpolation and sampling, and the toy fixed-point model is not a GLSL precision guarantee."
      ]
    ],
    "quiz": {
      "q": "A GLES3.0 context can always run GLES3.1 compute shaders?",
      "options": [
        "Yes, if it is a mobile GPU",
        "Yes, with mediump",
        "No; the required version/features must be supported"
      ],
      "answer": 2,
      "why": "Context capabilities determine legal functionality."
    },
    "sources": [
      [
        "OpenGL ES3.2 specification",
        "https://registry.khronos.org/OpenGL/specs/es/3.2/es_spec_3.2.pdf"
      ],
      [
        "GLSL ES3.20 specification",
        "https://registry.khronos.org/OpenGL/specs/es/3.2/GLSL_ES_Specification_3.20.pdf"
      ],
      [
        "Arm graphics development",
        "https://developer.arm.com/graphics"
      ]
    ],
    "scenarios": [
      {
        "id": "gles-mobile-contracts-trace",
        "title": "Follow the checked calculation",
        "file": "gles_mobile_contracts.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const int width=4096;for(int bits:{10,12}){double levels=std::pow(2.0,bits);double u=.3333,q=std::round(u*levels)/levels;\n std::cout<<std::fixed<<std::setprecision(4)<<\"bits=\"<<bits<<\" bound_px=\"<<width/(2*levels)<<\" observed_px=\"<<std::abs(q-u)*width<<\"\\n\";}}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "bits=10 bound_px=2.0000 observed_px=1.1968\nbits=12 bound_px=0.5000 observed_px=0.1968\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "GLES3.0 graphics and GLES3.1 compute are different baselines. Query extensions and limits. Tile-based GPUs reward attachment locality; lower precision needs an error budget, not a blanket rule."
          },
          {
            "label": "Change",
            "detail": "Change the toy fractional precision from10 to12 bits for width4096. Compute the worst coordinate error in pixels and distinguish this bound from a real shader measurement."
          },
          {
            "label": "Reason",
            "detail": "The half-step bound is4096/(2*2^10)=2 pixels, and0.5 pixels at12 bits. Actual shader errors include floating arithmetic, interpolation and sampling, and the toy fixed-point model is not a GLSL precision guarantee."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "GLES3.0 graphics and GLES3.1 compute are different baselines. Query extensions and limits. Tile-based GPUs reward attachment locality; lower precision needs an error budget, not a blanket rule."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Change the toy fractional precision from10 to12 bits for width4096. Compute the worst coordinate error in pixels and distinguish this bound from a real shader measurement."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The half-step bound is4096/(2*2^10)=2 pixels, and0.5 pixels at12 bits. Actual shader errors include floating arithmetic, interpolation and sampling, and the toy fixed-point model is not a GLSL precision guarantee."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "egl-images-and-ownership",
    "number": "4",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-16",
    "title": "Connect rendering to surfaces and camera buffers",
    "subtitle": "Contexts, EGLImage, DMA-BUF metadata and fence lifetimes",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-16 egl-images-and-ownership Connect rendering to surfaces and camera buffers Contexts, EGLImage, DMA-BUF metadata and fence lifetimes",
    "file": "egl_images_and_ownership.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const std::size_t w=640,h=480,pitch=672;const auto uv=pitch*h,end=uv+pitch*(h/2);\n std::cout<<\"linear NV12 valid=\"<<(w%2==0&&h%2==0&&pitch>=w)<<\"\\n\";\n std::cout<<\"Y offset=0 UV offset=\"<<uv<<\" allocation=\"<<end<<\"\\n\";\n std::cout<<\"producer FD ownership retained; completion tracked separately\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>EGL connects APIs to displays, contexts and surfaces. An EGLImage shares an image representation; it is not a completion signal. A DMA-BUF import needs exact planes, pitch, offsets, format and supported modifiers.</p>",
    "understand": "<h3>Analogy: an adapter and a receipt</h3><p>EGL is an adapter between an API and a native platform; an EGLImage is a shared reference to storage, while a fence is a receipt saying work reached a point. The adapter does not convert arbitrary pixels into a supported format. The receipt does not define who owns an FD. Keep capabilities, memory identity, ownership and completion in separate columns.</p><h3>Create the right connection</h3><p>Obtain an EGLDisplay through a supported native/platform route, initialize it and inspect version/extensions. Select a configuration matching the renderable API, surface type and buffer requirements; bind the intended client API before context creation. A window surface targets a native window, a pbuffer provides offscreen storage, and a surfaceless context requires the appropriate core/extension support. A surfaceless context has no default framebuffer to draw into: use an FBO. Check each result and EGL error; never continue with a null handle.</p><h3>A camera import descriptor</h3><p>A Linux DMA-BUF import describes logical width/height, DRM fourcc, and each plane’s FD, byte offset and pitch. NV12 typically has luma and interleaved chroma planes; they may share one allocation/FD or use separate ones. A DRM modifier describes layout such as tiling/compression and cannot be guessed from the fourcc. Query supported formats/modifiers when the extension exists. Color range, matrix and chroma siting remain essential interpretation metadata. EGL_EXT_image_dma_buf_import does not give ownership of the supplied FDs to EGL.</p><h3>Image sibling lifetime</h3><p>Create the EGLImage with the correct target/context arguments, then use a supported image-target API to associate a GL texture or renderbuffer. Retain the backing storage for all required users and follow API-specific lifetime rules; destroying the EGLImage handle is not equivalent to freeing all siblings or requeueing the camera buffer. An FD is a process handle, not a stable image ID across close/reuse. Track camera slot/generation and refcounts or explicit consumers separately.</p><h3>Completion crosses the boundary too</h3><p>Camera completion precedes renderer access; renderer/CUDA completion precedes returning the buffer to capture. EGL fence sync can represent submitted client work. Native-fence FD support is a separate extension with specific import/export ownership rules; a successful import may consume an FD in APIs where that is documented. Implicit DMA-BUF synchronization and explicit fences are different contracts. Do not assume that creating an EGLImage waits for the camera or that a CPU mutex waits for GPU work.</p><h3>Bring-up ladder</h3><p>Start with a known RGBA allocation and a single consumer. Log every plane attribute and negotiated capability; compare a known pixel pattern. Add camera buffers only after format and lifetime handling are correct. Then add CUDA or another consumer with a separate completion edge. The model below validates linear NV12 plane spans only; it cannot validate a tiled modifier, import support or physical cache coherency. The target worksheet in the companion records those missing observations explicitly.</p>",
    "deep": "<h3>Analogy: an adapter and a receipt</h3><p>EGL is an adapter between an API and a native platform; an EGLImage is a shared reference to storage, while a fence is a receipt saying work reached a point. The adapter does not convert arbitrary pixels into a supported format. The receipt does not define who owns an FD. Keep capabilities, memory identity, ownership and completion in separate columns.</p><h3>Create the right connection</h3><p>Obtain an EGLDisplay through a supported native/platform route, initialize it and inspect version/extensions. Select a configuration matching the renderable API, surface type and buffer requirements; bind the intended client API before context creation. A window surface targets a native window, a pbuffer provides offscreen storage, and a surfaceless context requires the appropriate core/extension support. A surfaceless context has no default framebuffer to draw into: use an FBO. Check each result and EGL error; never continue with a null handle.</p><h3>A camera import descriptor</h3><p>A Linux DMA-BUF import describes logical width/height, DRM fourcc, and each plane’s FD, byte offset and pitch. NV12 typically has luma and interleaved chroma planes; they may share one allocation/FD or use separate ones. A DRM modifier describes layout such as tiling/compression and cannot be guessed from the fourcc. Query supported formats/modifiers when the extension exists. Color range, matrix and chroma siting remain essential interpretation metadata. EGL_EXT_image_dma_buf_import does not give ownership of the supplied FDs to EGL.</p><h3>Image sibling lifetime</h3><p>Create the EGLImage with the correct target/context arguments, then use a supported image-target API to associate a GL texture or renderbuffer. Retain the backing storage for all required users and follow API-specific lifetime rules; destroying the EGLImage handle is not equivalent to freeing all siblings or requeueing the camera buffer. An FD is a process handle, not a stable image ID across close/reuse. Track camera slot/generation and refcounts or explicit consumers separately.</p><h3>Completion crosses the boundary too</h3><p>Camera completion precedes renderer access; renderer/CUDA completion precedes returning the buffer to capture. EGL fence sync can represent submitted client work. Native-fence FD support is a separate extension with specific import/export ownership rules; a successful import may consume an FD in APIs where that is documented. Implicit DMA-BUF synchronization and explicit fences are different contracts. Do not assume that creating an EGLImage waits for the camera or that a CPU mutex waits for GPU work.</p><h3>Bring-up ladder</h3><p>Start with a known RGBA allocation and a single consumer. Log every plane attribute and negotiated capability; compare a known pixel pattern. Add camera buffers only after format and lifetime handling are correct. Then add CUDA or another consumer with a separate completion edge. The model below validates linear NV12 plane spans only; it cannot validate a tiled modifier, import support or physical cache coherency. The target worksheet in the companion records those missing observations explicitly.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-closure/README.md\">Open the practical companion</a> for OpenGL, shader compilation and Vulkan companions with explicit execution limits. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>For640×480 linear NV12 with pitch672, compute the luma allocation and UV end offset when UV starts immediately after luma. Would pitch640 be a valid description of that actual allocation?</p><details><summary>Worked answer</summary><p>Luma occupies672*480=322560 bytes; UV has240 rows and ends at483840 bytes. Describing pitch640 silently points later rows at the wrong bytes even though the logical width is640. Offsets and pitch must come from the producer, not be reconstructed from width.</p></details><h3>Practical source: egl_es_lab.py</h3><p>Python/native companion; run outside the browser C++ compiler. The README identifies observed software API checks and unexecuted target work.</p><details><summary>Read the companion egl_es_lab.py</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>&quot;&quot;&quot;Actual EGL pbuffer + OpenGL ES context; no window/DMA-BUF import.&quot;&quot;&quot;\nimport ctypes as C, pathlib\n\ndef run():\n    egl=C.CDLL(&#x27;libEGL.so.1&#x27;);I=C.c_int;P=C.c_void_p;U=C.c_uint\n    def api(name,restype,args):\n        f=getattr(egl,name);f.restype=restype;f.argtypes=args;return f\n    getproc=api(&#x27;eglGetProcAddress&#x27;,P,[C.c_char_p])\n    def proc(name,restype,args):\n        addr=getproc(name.encode())\n        if not addr:raise RuntimeError(&#x27;Missing &#x27;+name)\n        return C.CFUNCTYPE(restype,*args)(addr)\n    getdisplay=proc(&#x27;eglGetPlatformDisplayEXT&#x27;,P,[U,P,C.POINTER(I)])\n    d=getdisplay(0x31DD,None,None)\n    initialize=api(&#x27;eglInitialize&#x27;,U,[P,C.POINTER(I),C.POINTER(I)])\n    major=I();minor=I()\n    if not initialize(d,C.byref(major),C.byref(minor)):raise RuntimeError(&#x27;EGL initialize failed&#x27;)\n    checks=[];context=None;surface=None\n    def check(name,ok):\n        if not ok:raise AssertionError(name)\n        checks.append(name)\n    destroyC=api(&#x27;eglDestroyContext&#x27;,U,[P,P]);destroyS=api(&#x27;eglDestroySurface&#x27;,U,[P,P]);make=api(&#x27;eglMakeCurrent&#x27;,U,[P,P,P,P])\n    try:\n        query=api(&#x27;eglQueryString&#x27;,C.c_char_p,[P,I]);extensions=query(d,0x3055).decode()\n        bind=api(&#x27;eglBindAPI&#x27;,U,[U]);check(&#x27;EGL binds ES API&#x27;,bind(0x30A0)==1)\n        attrs=(I*13)(0x3033,1,0x3040,0x40,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3038)\n        config=P();count=I();choose=api(&#x27;eglChooseConfig&#x27;,U,[P,C.POINTER(I),C.POINTER(P),I,C.POINTER(I)])\n        check(&#x27;EGL ES3 pbuffer config&#x27;,choose(d,attrs,C.byref(config),1,C.byref(count))==1 and count.value&gt;0)\n        surface=api(&#x27;eglCreatePbufferSurface&#x27;,P,[P,P,C.POINTER(I)])(d,config,(I*5)(0x3057,4,0x3056,4,0x3038))\n        context=api(&#x27;eglCreateContext&#x27;,P,[P,P,P,C.POINTER(I)])(d,config,None,(I*3)(0x3098,3,0x3038))\n        check(&#x27;EGL pbuffer and ES3 context&#x27;,bool(surface and context))\n        check(&#x27;EGL context current&#x27;,make(d,surface,surface,context)==1)\n        string=proc(&#x27;glGetString&#x27;,C.c_char_p,[U]);version=string(0x1F02).decode();renderer=string(0x1F01).decode()\n        check(&#x27;actual ES version string&#x27;,&#x27;OpenGL ES 3&#x27; in version)\n        clearcolor=proc(&#x27;glClearColor&#x27;,None,[C.c_float]*4);clear=proc(&#x27;glClear&#x27;,None,[U]);read=proc(&#x27;glReadPixels&#x27;,None,[I,I,I,I,U,U,P])\n        clearcolor(1,0,.5,1);clear(0x4000);data=(C.c_ubyte*4)();read(0,0,1,1,0x1908,0x1401,data)\n        check(&#x27;ES pbuffer pixel oracle&#x27;,data[0]==255 and data[1]==0 and abs(data[2]-128)&lt;=1 and data[3]==255)\n        create=proc(&#x27;glCreateShader&#x27;,U,[U]);source=proc(&#x27;glShaderSource&#x27;,None,[U,I,C.POINTER(C.c_char_p),C.POINTER(I)]);compile_=proc(&#x27;glCompileShader&#x27;,None,[U]);get=proc(&#x27;glGetShaderiv&#x27;,None,[U,U,C.POINTER(I)]);delete=proc(&#x27;glDeleteShader&#x27;,None,[U])\n        shader=create(0x8B30)\n        try:\n            text=pathlib.Path(__file__).with_name(&#x27;mobile.frag&#x27;).read_bytes();ptr=C.c_char_p(text);source(shader,1,C.byref(ptr),None);compile_(shader);ok=I();get(shader,0x8B81,C.byref(ok));check(&#x27;actual GLSL ES300 fragment compilation&#x27;,ok.value==1)\n        finally:delete(shader)\n        ranges=(I*2)();bits=I();proc(&#x27;glGetShaderPrecisionFormat&#x27;,None,[U,U,C.POINTER(I),C.POINTER(I)])(0x8B30,0x8DF1,ranges,C.byref(bits))\n        check(&#x27;fragment mediump precision queried&#x27;,bits.value&gt;=10)\n        check(&#x27;ES no outstanding error&#x27;,proc(&#x27;glGetError&#x27;,U,[])()==0)\n        return {&#x27;egl_version&#x27;:f&#x27;{major.value}.{minor.value}&#x27;,&#x27;version&#x27;:version,&#x27;renderer&#x27;:renderer,&#x27;mediump&#x27;:{&#x27;range&#x27;:list(ranges),&#x27;precision&#x27;:bits.value},&#x27;dma_buf_import_advertised&#x27;:&#x27;EGL_EXT_image_dma_buf_import&#x27; in extensions.split(),&#x27;checks&#x27;:checks,&#x27;boundary&#x27;:&#x27;Actual Mesa software ES and EGL pbuffer, no mobile GPU/window/EGLImage/DMA-BUF/fence import.&#x27;}\n    finally:\n        make(d,None,None,None)\n        if context:destroyC(d,context)\n        if surface:destroyS(d,surface)\n        api(&#x27;eglTerminate&#x27;,U,[P])(d)\nif __name__==&#x27;__main__&#x27;:\n    import json;print(json.dumps(run(),indent=2))\n</code></pre></details>",
    "prerequisites": [
      "gles-mobile-contracts"
    ],
    "cards": [
      [
        "Does EGLImage creation synchronize a producer?",
        "No. Establish the required producer completion and consumer visibility separately."
      ],
      [
        "Is a fourcc enough to import a camera buffer?",
        "No. Dimensions, all plane handles/offsets/pitches and supported layout modifiers are also required, plus color interpretation."
      ],
      [
        "For640×480 linear NV12 with pitch672, compute the luma allocation and UV end offset when UV starts immediately after luma. Would pitch640 be a valid description of that actual allocation?",
        "Luma occupies672*480=322560 bytes; UV has240 rows and ends at483840 bytes. Describing pitch640 silently points later rows at the wrong bytes even though the logical width is640. Offsets and pitch must come from the producer, not be reconstructed from width."
      ]
    ],
    "quiz": {
      "q": "Which import attribute can be safely derived from width alone for an arbitrary camera buffer?",
      "options": [
        "None of pitch, plane offsets or modifier",
        "Pitch is always width",
        "Modifier is always linear"
      ],
      "answer": 0,
      "why": "Producer allocation metadata is authoritative."
    },
    "sources": [
      [
        "EGL1.5 specification",
        "https://registry.khronos.org/EGL/specs/eglspec.1.5.pdf"
      ],
      [
        "DMA-BUF import contract",
        "https://registry.khronos.org/EGL/extensions/EXT/EGL_EXT_image_dma_buf_import.txt"
      ],
      [
        "DMA-BUF modifiers",
        "https://registry.khronos.org/EGL/extensions/EXT/EGL_EXT_image_dma_buf_import_modifiers.txt"
      ]
    ],
    "scenarios": [
      {
        "id": "egl-images-and-ownership-trace",
        "title": "Follow the checked calculation",
        "file": "egl_images_and_ownership.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const std::size_t w=640,h=480,pitch=672;const auto uv=pitch*h,end=uv+pitch*(h/2);\n std::cout<<\"linear NV12 valid=\"<<(w%2==0&&h%2==0&&pitch>=w)<<\"\\n\";\n std::cout<<\"Y offset=0 UV offset=\"<<uv<<\" allocation=\"<<end<<\"\\n\";\n std::cout<<\"producer FD ownership retained; completion tracked separately\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "linear NV12 valid=1\nY offset=0 UV offset=322560 allocation=483840\nproducer FD ownership retained; completion tracked separately\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "EGL connects APIs to displays, contexts and surfaces. An EGLImage shares an image representation; it is not a completion signal. A DMA-BUF import needs exact planes, pitch, offsets, format and supported modifiers."
          },
          {
            "label": "Change",
            "detail": "For640×480 linear NV12 with pitch672, compute the luma allocation and UV end offset when UV starts immediately after luma. Would pitch640 be a valid description of that actual allocation?"
          },
          {
            "label": "Reason",
            "detail": "Luma occupies672*480=322560 bytes; UV has240 rows and ends at483840 bytes. Describing pitch640 silently points later rows at the wrong bytes even though the logical width is640. Offsets and pitch must come from the producer, not be reconstructed from width."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "EGL connects APIs to displays, contexts and surfaces. An EGLImage shares an image representation; it is not a completion signal. A DMA-BUF import needs exact planes, pitch, offsets, format and supported modifiers."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "For640×480 linear NV12 with pitch672, compute the luma allocation and UV end offset when UV starts immediately after luma. Would pitch640 be a valid description of that actual allocation?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Luma occupies672*480=322560 bytes; UV has240 rows and ends at483840 bytes. Describing pitch640 silently points later rows at the wrong bytes even though the logical width is640. Offsets and pitch must come from the producer, not be reconstructed from width."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vulkan-device-and-command-contract",
    "number": "5",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-17",
    "title": "Make Vulkan ownership explicit",
    "subtitle": "Select capabilities, record commands and retain resources until completion",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-17 vulkan-device-and-command-contract Make Vulkan ownership explicit Select capabilities, record commands and retain resources until completion",
    "file": "vulkan_device_and_command_contract.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){struct Family{bool compute;int requested;};std::array<Family,3> f{{{true,1},{false,1},{true,0}}};const int pool=0;\n for(int i=0;i<3;++i)std::cout<<\"family=\"<<i<<\" compatible=\"<<(f[i].compute&&f[i].requested>0&&i==pool)<<\"\\n\";\n std::string state=\"executable\";state=\"pending\";std::cout<<\"reset while \"<<state<<\"=\"<<(state!=\"pending\")<<\"\\n\";\n state=\"executable\";std::cout<<\"after completion reset=\"<<(state!=\"pending\")<<\"\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Instance discovery, physical-device capability checks and logical-device enablement are separate. Commands belong to pools tied to queue families. Submitted resources remain alive until their work completes.</p>",
    "understand": "<h3>Analogy: a factory work order</h3><p>A physical device describes a factory, the logical device opens selected departments, a queue accepts work orders and command buffers contain instructions. A department existing does not mean it was enabled in your contract. The analogy does not imply queues run on physically independent engines; several queues may share hardware. For a preprocessing kernel, start with one compute-capable queue before chasing asynchronous overlap.</p><h3>Discover before creating</h3><p>Enumerate instance extensions/layers and request only available, required ones. Create an instance with an API version compatible with the loader and target. Enumerate physical devices and inspect properties, features, limits, memory and queue families. Prefer suitability over device name: a queue must support the intended commands, a buffer size must fit limits, and optional features must be queried and explicitly enabled. Graphics queues do not automatically imply presentation support for a particular surface.</p><h3>Queues and host synchronization</h3><p>Request queue counts and priorities within advertised family limits. Command pools belong to one family; their buffers submit to compatible queues. Vulkan places external synchronization requirements on many host-side objects: do not record/reset one pool concurrently from multiple threads without the required protection. A common scalable design uses a separate pool per recording thread and in-flight frame. More queues do not guarantee lower latency; first measure the single-queue baseline.</p><h3>Record, submit, retire</h3><p>Allocate a command buffer, begin recording, bind necessary objects, record commands and end. Submission makes the buffer pending. Do not reset/free pending buffers, their pool or resources still used by them. Wait for an associated fence or another valid completion mechanism, then recycle. A one-time-submit hint describes intended use, not automatic cleanup. A reusable command buffer still refers to specific objects and state; changing descriptor contents can affect its safety and behavior.</p><h3>Validation and failure handling</h3><p>Enable VK_LAYER_KHRONOS_validation when installed, attach a debug messenger where supported, and use synchronization validation for dependency mistakes. Check VkResult values and retain diagnostic identifiers with reproducing input. Validation catches many contract violations but cannot prove an algorithm computes the correct answer or that a data race absent from the model is impossible. Deliberate invalid specimens belong in an isolated diagnostic run; do not rely on undefined results as an oracle.</p><h3>Smallest useful application</h3><p>The companion compiles an original compute shader, discovers a compute queue, allocates a storage buffer, creates its descriptor and pipeline, dispatches an uneven input and compares all results with a CPU reference. It requests a conservative Vulkan1.0 core path. This environment has no usable Vulkan driver, so shader compilation and host models are observed separately from target submission. The run instructions include validation and cleanup; a target run must record the actual device and messages before claiming success.</p>",
    "deep": "<h3>Analogy: a factory work order</h3><p>A physical device describes a factory, the logical device opens selected departments, a queue accepts work orders and command buffers contain instructions. A department existing does not mean it was enabled in your contract. The analogy does not imply queues run on physically independent engines; several queues may share hardware. For a preprocessing kernel, start with one compute-capable queue before chasing asynchronous overlap.</p><h3>Discover before creating</h3><p>Enumerate instance extensions/layers and request only available, required ones. Create an instance with an API version compatible with the loader and target. Enumerate physical devices and inspect properties, features, limits, memory and queue families. Prefer suitability over device name: a queue must support the intended commands, a buffer size must fit limits, and optional features must be queried and explicitly enabled. Graphics queues do not automatically imply presentation support for a particular surface.</p><h3>Queues and host synchronization</h3><p>Request queue counts and priorities within advertised family limits. Command pools belong to one family; their buffers submit to compatible queues. Vulkan places external synchronization requirements on many host-side objects: do not record/reset one pool concurrently from multiple threads without the required protection. A common scalable design uses a separate pool per recording thread and in-flight frame. More queues do not guarantee lower latency; first measure the single-queue baseline.</p><h3>Record, submit, retire</h3><p>Allocate a command buffer, begin recording, bind necessary objects, record commands and end. Submission makes the buffer pending. Do not reset/free pending buffers, their pool or resources still used by them. Wait for an associated fence or another valid completion mechanism, then recycle. A one-time-submit hint describes intended use, not automatic cleanup. A reusable command buffer still refers to specific objects and state; changing descriptor contents can affect its safety and behavior.</p><h3>Validation and failure handling</h3><p>Enable VK_LAYER_KHRONOS_validation when installed, attach a debug messenger where supported, and use synchronization validation for dependency mistakes. Check VkResult values and retain diagnostic identifiers with reproducing input. Validation catches many contract violations but cannot prove an algorithm computes the correct answer or that a data race absent from the model is impossible. Deliberate invalid specimens belong in an isolated diagnostic run; do not rely on undefined results as an oracle.</p><h3>Smallest useful application</h3><p>The companion compiles an original compute shader, discovers a compute queue, allocates a storage buffer, creates its descriptor and pipeline, dispatches an uneven input and compares all results with a CPU reference. It requests a conservative Vulkan1.0 core path. This environment has no usable Vulkan driver, so shader compilation and host models are observed separately from target submission. The run instructions include validation and cleanup; a target run must record the actual device and messages before claiming success.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-closure/README.md\">Open the practical companion</a> for OpenGL, shader compilation and Vulkan companions with explicit execution limits. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>List families:0 graphics+compute with one queue,1 transfer-only with one queue,2 compute-only with zero requested queues. Which can run the current compute command buffer if its pool belongs to family0?</p><details><summary>Worked answer</summary><p>Only a queue from family0 is compatible with that pool, assuming it was created and supports compute. Family1 lacks compute. Family2 would need a created queue and command buffer from a pool for family2; a family label is not interchangeable.</p></details><h3>Practical source: vulkan_compute.py</h3><p>Python/native companion; run outside the browser C++ compiler. The README identifies observed software API checks and unexecuted target work.</p><details><summary>Read the companion vulkan_compute.py</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>&quot;&quot;&quot;Target companion: Vulkan1.0 compute with coherent host-visible storage.\nThis file is source-reviewed but device execution is unavailable in the authored\ncheckpoint. Install vulkan Python bindings, shaderc and a usable Vulkan ICD.\nUse --validation only when VK_LAYER_KHRONOS_validation is installed. Layer logs\nare emitted by the layer; retain stderr. The default path does not claim validation.\n&quot;&quot;&quot;\nimport pathlib,struct,sys,json\nfrom shader_compile import compile_shader\n\ndef run(validation=False):\n    import vulkan as v\n    compiled=compile_shader(pathlib.Path(__file__).with_name(&#x27;affine.comp&#x27;).read_text())\n    if compiled[&#x27;status&#x27;]:raise RuntimeError(compiled[&#x27;log&#x27;])\n    layers=[x.layerName for x in v.vkEnumerateInstanceLayerProperties()]\n    if validation and &#x27;VK_LAYER_KHRONOS_validation&#x27; not in layers:raise RuntimeError(&#x27;Requested validation layer unavailable&#x27;)\n    instance=v.vkCreateInstance(v.VkInstanceCreateInfo(pApplicationInfo=v.VkApplicationInfo(pApplicationName=&#x27;Fieldwork affine&#x27;,apiVersion=v.VK_MAKE_VERSION(1,0,0)),ppEnabledLayerNames=[&#x27;VK_LAYER_KHRONOS_validation&#x27;] if validation else []),None)\n    cleanup=[];device=None\n    try:\n        chosen=None\n        for physical in v.vkEnumeratePhysicalDevices(instance):\n            for index,q in enumerate(v.vkGetPhysicalDeviceQueueFamilyProperties(physical)):\n                if q.queueCount and q.queueFlags&amp;v.VK_QUEUE_COMPUTE_BIT:chosen=(physical,index);break\n            if chosen:break\n        if not chosen:raise RuntimeError(&#x27;No compute queue&#x27;)\n        physical,family=chosen;props=v.vkGetPhysicalDeviceProperties(physical)\n        device=v.vkCreateDevice(physical,v.VkDeviceCreateInfo(pQueueCreateInfos=[v.VkDeviceQueueCreateInfo(queueFamilyIndex=family,queueCount=1,pQueuePriorities=[1.0])]),None)\n        queue=v.vkGetDeviceQueue(device,family,0)\n        n=1003;size=n*4\n        buffer=v.vkCreateBuffer(device,v.VkBufferCreateInfo(size=size,usage=v.VK_BUFFER_USAGE_STORAGE_BUFFER_BIT,sharingMode=v.VK_SHARING_MODE_EXCLUSIVE),None)\n        req=v.vkGetBufferMemoryRequirements(device,buffer);memprops=v.vkGetPhysicalDeviceMemoryProperties(physical)\n        flags=v.VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT|v.VK_MEMORY_PROPERTY_HOST_COHERENT_BIT\n        typ=next((i for i in range(memprops.memoryTypeCount) if req.memoryTypeBits&amp;(1&lt;&lt;i) and memprops.memoryTypes[i].propertyFlags&amp;flags==flags),None)\n        if typ is None:\n            v.vkDestroyBuffer(device,buffer,None);raise RuntimeError(&#x27;Companion requires coherent host-visible storage; implement documented non-coherent fallback for other targets&#x27;)\n        memory=v.vkAllocateMemory(device,v.VkMemoryAllocateInfo(allocationSize=req.size,memoryTypeIndex=typ),None)\n        cleanup.append(lambda:v.vkFreeMemory(device,memory,None));cleanup.append(lambda:v.vkDestroyBuffer(device,buffer,None))\n        v.vkBindBufferMemory(device,buffer,memory,0)\n        mapped=v.vkMapMemory(device,memory,0,size,0);mapped[:]=struct.pack(&#x27;&lt;%dI&#x27;%n,*range(n));v.vkUnmapMemory(device,memory)\n        layout=v.vkCreateDescriptorSetLayout(device,v.VkDescriptorSetLayoutCreateInfo(pBindings=[v.VkDescriptorSetLayoutBinding(binding=0,descriptorType=v.VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,descriptorCount=1,stageFlags=v.VK_SHADER_STAGE_COMPUTE_BIT)]),None);cleanup.append(lambda:v.vkDestroyDescriptorSetLayout(device,layout,None))\n        pool=v.vkCreateDescriptorPool(device,v.VkDescriptorPoolCreateInfo(maxSets=1,pPoolSizes=[v.VkDescriptorPoolSize(type=v.VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,descriptorCount=1)]),None);cleanup.append(lambda:v.vkDestroyDescriptorPool(device,pool,None))\n        desc=v.vkAllocateDescriptorSets(device,v.VkDescriptorSetAllocateInfo(descriptorPool=pool,pSetLayouts=[layout]))[0]\n        v.vkUpdateDescriptorSets(device,1,[v.VkWriteDescriptorSet(dstSet=desc,dstBinding=0,descriptorCount=1,descriptorType=v.VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,pBufferInfo=[v.VkDescriptorBufferInfo(buffer=buffer,offset=0,range=size)])],0,None)\n        pl=v.vkCreatePipelineLayout(device,v.VkPipelineLayoutCreateInfo(pSetLayouts=[layout]),None);cleanup.append(lambda:v.vkDestroyPipelineLayout(device,pl,None))\n        spv=compiled[&#x27;spirv&#x27;];module=v.vkCreateShaderModule(device,v.VkShaderModuleCreateInfo(codeSize=len(spv),pCode=spv),None);cleanup.append(lambda:v.vkDestroyShaderModule(device,module,None))\n        pipe=v.vkCreateComputePipelines(device,v.VK_NULL_HANDLE,1,[v.VkComputePipelineCreateInfo(stage=v.VkPipelineShaderStageCreateInfo(stage=v.VK_SHADER_STAGE_COMPUTE_BIT,module=module,pName=&#x27;main&#x27;),layout=pl)],None)[0];cleanup.append(lambda:v.vkDestroyPipeline(device,pipe,None))\n        cp=v.vkCreateCommandPool(device,v.VkCommandPoolCreateInfo(queueFamilyIndex=family),None);cleanup.append(lambda:v.vkDestroyCommandPool(device,cp,None))\n        cmd=v.vkAllocateCommandBuffers(device,v.VkCommandBufferAllocateInfo(commandPool=cp,level=v.VK_COMMAND_BUFFER_LEVEL_PRIMARY,commandBufferCount=1))[0]\n        v.vkBeginCommandBuffer(cmd,v.VkCommandBufferBeginInfo(flags=v.VK_COMMAND_BUFFER_USAGE_ONE_TIME_SUBMIT_BIT))\n        v.vkCmdBindPipeline(cmd,v.VK_PIPELINE_BIND_POINT_COMPUTE,pipe);v.vkCmdBindDescriptorSets(cmd,v.VK_PIPELINE_BIND_POINT_COMPUTE,pl,0,1,[desc],0,None)\n        v.vkCmdDispatch(cmd,(n+63)//64,1,1)\n        barrier=v.VkMemoryBarrier(srcAccessMask=v.VK_ACCESS_SHADER_WRITE_BIT,dstAccessMask=v.VK_ACCESS_HOST_READ_BIT)\n        v.vkCmdPipelineBarrier(cmd,v.VK_PIPELINE_STAGE_COMPUTE_SHADER_BIT,v.VK_PIPELINE_STAGE_HOST_BIT,0,1,[barrier],0,None,0,None)\n        v.vkEndCommandBuffer(cmd)\n        fence=v.vkCreateFence(device,v.VkFenceCreateInfo(),None);cleanup.append(lambda:v.vkDestroyFence(device,fence,None))\n        v.vkQueueSubmit(queue,1,[v.VkSubmitInfo(pCommandBuffers=[cmd])],fence);v.vkWaitForFences(device,1,[fence],True,10_000_000_000)\n        mapped=v.vkMapMemory(device,memory,0,size,0);observed=struct.unpack(&#x27;&lt;%dI&#x27;%n,bytes(mapped));v.vkUnmapMemory(device,memory)\n        assert observed==tuple(2*i+1 for i in range(n))\n        return {&#x27;device&#x27;:props.deviceName,&#x27;elements&#x27;:n,&#x27;output&#x27;:&#x27;all values match2*i+1&#x27;,&#x27;validation_requested&#x27;:validation,&#x27;boundary&#x27;:&#x27;compute only; no presentation/external-memory/performance assertion&#x27;}\n    finally:\n        if device:\n            v.vkDeviceWaitIdle(device)\n            for release in reversed(cleanup):release()\n            v.vkDestroyDevice(device,None)\n        v.vkDestroyInstance(instance,None)\nif __name__==&#x27;__main__&#x27;:print(json.dumps(run(&#x27;--validation&#x27; in sys.argv),indent=2))\n</code></pre></details>",
    "prerequisites": [
      "egl-images-and-ownership"
    ],
    "cards": [
      [
        "Can I free a buffer just after vkQueueSubmit returns?",
        "No. Submission is asynchronous; retain every referenced resource until its last use completes."
      ],
      [
        "Does validation prove numerical correctness?",
        "No. Compare known outputs independently and exercise boundaries."
      ],
      [
        "List families:0 graphics+compute with one queue,1 transfer-only with one queue,2 compute-only with zero requested queues. Which can run the current compute command buffer if its pool belongs to family0?",
        "Only a queue from family0 is compatible with that pool, assuming it was created and supports compute. Family1 lacks compute. Family2 would need a created queue and command buffer from a pool for family2; a family label is not interchangeable."
      ]
    ],
    "quiz": {
      "q": "A command buffer allocated from family0 can be submitted to family1 merely because both support compute?",
      "options": [
        "Yes; after a CPU mutex lock",
        "No; pool and queue-family compatibility matters",
        "Yes; all compute queues are interchangeable"
      ],
      "answer": 1,
      "why": "Command pools bind command buffers to a queue family."
    },
    "sources": [
      [
        "Vulkan specification",
        "https://docs.vulkan.org/spec/latest/"
      ],
      [
        "Vulkan Guide",
        "https://docs.vulkan.org/guide/latest/"
      ],
      [
        "Vulkan samples",
        "https://github.com/KhronosGroup/Vulkan-Samples"
      ]
    ],
    "scenarios": [
      {
        "id": "vulkan-device-and-command-contract-trace",
        "title": "Follow the checked calculation",
        "file": "vulkan_device_and_command_contract.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){struct Family{bool compute;int requested;};std::array<Family,3> f{{{true,1},{false,1},{true,0}}};const int pool=0;\n for(int i=0;i<3;++i)std::cout<<\"family=\"<<i<<\" compatible=\"<<(f[i].compute&&f[i].requested>0&&i==pool)<<\"\\n\";\n std::string state=\"executable\";state=\"pending\";std::cout<<\"reset while \"<<state<<\"=\"<<(state!=\"pending\")<<\"\\n\";\n state=\"executable\";std::cout<<\"after completion reset=\"<<(state!=\"pending\")<<\"\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "family=0 compatible=1\nfamily=1 compatible=0\nfamily=2 compatible=0\nreset while pending=0\nafter completion reset=1\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Instance discovery, physical-device capability checks and logical-device enablement are separate. Commands belong to pools tied to queue families. Submitted resources remain alive until their work completes."
          },
          {
            "label": "Change",
            "detail": "List families:0 graphics+compute with one queue,1 transfer-only with one queue,2 compute-only with zero requested queues. Which can run the current compute command buffer if its pool belongs to family0?"
          },
          {
            "label": "Reason",
            "detail": "Only a queue from family0 is compatible with that pool, assuming it was created and supports compute. Family1 lacks compute. Family2 would need a created queue and command buffer from a pool for family2; a family label is not interchangeable."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Instance discovery, physical-device capability checks and logical-device enablement are separate. Commands belong to pools tied to queue families. Submitted resources remain alive until their work completes."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "List families:0 graphics+compute with one queue,1 transfer-only with one queue,2 compute-only with zero requested queues. Which can run the current compute command buffer if its pool belongs to family0?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Only a queue from family0 is compatible with that pool, assuming it was created and supports compute. Family1 lacks compute. Family2 would need a created queue and command buffer from a pool for family2; a family label is not interchangeable."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vulkan-memory-and-image-contract",
    "number": "6",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-18",
    "title": "Separate resource handles from memory",
    "subtitle": "Requirements, memory types, staging and non-coherent atom alignment",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-18 vulkan-memory-and-image-contract Separate resource handles from memory Requirements, memory types, staging and non-coherent atom alignment",
    "file": "vulkan_memory_and_image_contract.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const std::size_t atom=64,start=70,length=100;auto lo=start/atom*atom,hi=(start+length+atom-1)/atom*atom;\n std::cout<<\"flush [\"<<lo<<\",\"<<hi<<\") bytes=\"<<hi-lo<<\"\\n\";\n const std::size_t cursor=17,alignment=64,size=100;auto offset=(cursor+alignment-1)/alignment*alignment;\n std::cout<<\"bind offset=\"<<offset<<\" end=\"<<offset+size<<\"\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>A buffer/image describes use; allocation supplies bytes. Select an allowed memory type with required properties, honor alignment and synchronize visibility. Host coherent removes explicit cache maintenance, not execution dependencies.</p>",
    "understand": "<h3>Analogy: a lease and a warehouse</h3><p>A VkBuffer is a lease describing size and usage; VkDeviceMemory is warehouse space. Binding connects them at a permitted offset. Two leases pointing at overlapping storage can conflict even if their handles differ. A memory heap is a capacity domain; memory types describe access properties and refer to heaps. Do not assume type index0 or that device-local memory is always unmappable.</p><h3>Requirements and suballocation</h3><p>Create the resource with intended usage flags, query size/alignment/memoryTypeBits, choose a compatible type and allocate enough storage. Align each binding offset to that resource’s requirements. Dedicated-allocation requirements and buffer-image granularity can constrain packing; an arbitrary bump allocator is not sufficient for all mixed resources. Prefer pooled suballocation to thousands of small device allocations. Check budgets where supported and handle allocation failure; advertised heap size is not all available to your process.</p><h3>Host visibility and coherency</h3><p>HOST_VISIBLE permits mapping; HOST_COHERENT makes explicit flush/invalidate unnecessary for the covered host/device memory-domain operations. Neither property eliminates races or GPU completion requirements. On non-coherent memory, flush written host ranges before consumption and invalidate device-written ranges after completion before host reads. Range offsets must align to nonCoherentAtomSize; size must meet the atom rule or reach the allocation end as specified. Keep neighboring independently used data out of shared atoms unless you coordinate their accesses.</p><h3>Staging versus unified memory</h3><p>Discrete GPUs commonly benefit from staging uploads into device-local buffers/images, with transfer usage flags and dependencies. On a unified-memory system a type can be both HOST_VISIBLE and DEVICE_LOCAL, potentially avoiding a copy. That still shares bandwidth and cache resources and may not be the fastest path for every workload. A camera buffer import is another contract entirely: an exported DMA-BUF is not automatically equivalent to a newly allocated Vulkan buffer.</p><h3>Images are not flat byte arrays</h3><p>Images have dimensions, format, samples, tiling and usage. Optimal tiling is implementation-defined; map-and-row-index assumptions are invalid. Upload through a staging buffer with a copy region that describes texel layout and transition the image to layouts suitable for transfer and later use. Linear images have queried subresource layouts and restricted capabilities. UNDEFINED as an old layout discards prior contents; it is appropriate only when preserving them is unnecessary. Image layout transitions do not convert YUV into RGB.</p><h3>Read back with a complete chain</h3><p>For a compute-written host-visible buffer, establish shader-write to host-read dependency, wait for completion, invalidate if non-coherent, and only then read. For a device-local image, transition/copy into a host-visible staging resource with the correct barriers first. Test a nonzero binding offset, uneven lengths and an adjacent sentinel region. A CPU span checker catches your offset arithmetic but cannot establish driver coherency; actual device output is separate evidence.</p>",
    "deep": "<h3>Analogy: a lease and a warehouse</h3><p>A VkBuffer is a lease describing size and usage; VkDeviceMemory is warehouse space. Binding connects them at a permitted offset. Two leases pointing at overlapping storage can conflict even if their handles differ. A memory heap is a capacity domain; memory types describe access properties and refer to heaps. Do not assume type index0 or that device-local memory is always unmappable.</p><h3>Requirements and suballocation</h3><p>Create the resource with intended usage flags, query size/alignment/memoryTypeBits, choose a compatible type and allocate enough storage. Align each binding offset to that resource’s requirements. Dedicated-allocation requirements and buffer-image granularity can constrain packing; an arbitrary bump allocator is not sufficient for all mixed resources. Prefer pooled suballocation to thousands of small device allocations. Check budgets where supported and handle allocation failure; advertised heap size is not all available to your process.</p><h3>Host visibility and coherency</h3><p>HOST_VISIBLE permits mapping; HOST_COHERENT makes explicit flush/invalidate unnecessary for the covered host/device memory-domain operations. Neither property eliminates races or GPU completion requirements. On non-coherent memory, flush written host ranges before consumption and invalidate device-written ranges after completion before host reads. Range offsets must align to nonCoherentAtomSize; size must meet the atom rule or reach the allocation end as specified. Keep neighboring independently used data out of shared atoms unless you coordinate their accesses.</p><h3>Staging versus unified memory</h3><p>Discrete GPUs commonly benefit from staging uploads into device-local buffers/images, with transfer usage flags and dependencies. On a unified-memory system a type can be both HOST_VISIBLE and DEVICE_LOCAL, potentially avoiding a copy. That still shares bandwidth and cache resources and may not be the fastest path for every workload. A camera buffer import is another contract entirely: an exported DMA-BUF is not automatically equivalent to a newly allocated Vulkan buffer.</p><h3>Images are not flat byte arrays</h3><p>Images have dimensions, format, samples, tiling and usage. Optimal tiling is implementation-defined; map-and-row-index assumptions are invalid. Upload through a staging buffer with a copy region that describes texel layout and transition the image to layouts suitable for transfer and later use. Linear images have queried subresource layouts and restricted capabilities. UNDEFINED as an old layout discards prior contents; it is appropriate only when preserving them is unnecessary. Image layout transitions do not convert YUV into RGB.</p><h3>Read back with a complete chain</h3><p>For a compute-written host-visible buffer, establish shader-write to host-read dependency, wait for completion, invalidate if non-coherent, and only then read. For a device-local image, transition/copy into a host-visible staging resource with the correct barriers first. Test a nonzero binding offset, uneven lengths and an adjacent sentinel region. A CPU span checker catches your offset arithmetic but cannot establish driver coherency; actual device output is separate evidence.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-closure/README.md\">Open the practical companion</a> for OpenGL, shader compilation and Vulkan companions with explicit execution limits. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>A non-coherent allocation is1024 bytes with atom64. You wrote bytes70 through169 inclusive. Calculate a valid flush interval. Then place a100-byte resource after offset17 with alignment64.</p><details><summary>Worked answer</summary><p>Flush [64,192),128 bytes, covering the write [70,170). Binding starts at64 and ends164, assuming allocation size/type and other packing rules also permit it. The simple example ignores buffer-image granularity and dedicated allocation constraints, which a general allocator must include.</p></details><h3>Practical source: vulkan_compute.py</h3><p>Python/native companion; run outside the browser C++ compiler. The README identifies observed software API checks and unexecuted target work.</p><details><summary>Read the companion vulkan_compute.py</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>&quot;&quot;&quot;Target companion: Vulkan1.0 compute with coherent host-visible storage.\nThis file is source-reviewed but device execution is unavailable in the authored\ncheckpoint. Install vulkan Python bindings, shaderc and a usable Vulkan ICD.\nUse --validation only when VK_LAYER_KHRONOS_validation is installed. Layer logs\nare emitted by the layer; retain stderr. The default path does not claim validation.\n&quot;&quot;&quot;\nimport pathlib,struct,sys,json\nfrom shader_compile import compile_shader\n\ndef run(validation=False):\n    import vulkan as v\n    compiled=compile_shader(pathlib.Path(__file__).with_name(&#x27;affine.comp&#x27;).read_text())\n    if compiled[&#x27;status&#x27;]:raise RuntimeError(compiled[&#x27;log&#x27;])\n    layers=[x.layerName for x in v.vkEnumerateInstanceLayerProperties()]\n    if validation and &#x27;VK_LAYER_KHRONOS_validation&#x27; not in layers:raise RuntimeError(&#x27;Requested validation layer unavailable&#x27;)\n    instance=v.vkCreateInstance(v.VkInstanceCreateInfo(pApplicationInfo=v.VkApplicationInfo(pApplicationName=&#x27;Fieldwork affine&#x27;,apiVersion=v.VK_MAKE_VERSION(1,0,0)),ppEnabledLayerNames=[&#x27;VK_LAYER_KHRONOS_validation&#x27;] if validation else []),None)\n    cleanup=[];device=None\n    try:\n        chosen=None\n        for physical in v.vkEnumeratePhysicalDevices(instance):\n            for index,q in enumerate(v.vkGetPhysicalDeviceQueueFamilyProperties(physical)):\n                if q.queueCount and q.queueFlags&amp;v.VK_QUEUE_COMPUTE_BIT:chosen=(physical,index);break\n            if chosen:break\n        if not chosen:raise RuntimeError(&#x27;No compute queue&#x27;)\n        physical,family=chosen;props=v.vkGetPhysicalDeviceProperties(physical)\n        device=v.vkCreateDevice(physical,v.VkDeviceCreateInfo(pQueueCreateInfos=[v.VkDeviceQueueCreateInfo(queueFamilyIndex=family,queueCount=1,pQueuePriorities=[1.0])]),None)\n        queue=v.vkGetDeviceQueue(device,family,0)\n        n=1003;size=n*4\n        buffer=v.vkCreateBuffer(device,v.VkBufferCreateInfo(size=size,usage=v.VK_BUFFER_USAGE_STORAGE_BUFFER_BIT,sharingMode=v.VK_SHARING_MODE_EXCLUSIVE),None)\n        req=v.vkGetBufferMemoryRequirements(device,buffer);memprops=v.vkGetPhysicalDeviceMemoryProperties(physical)\n        flags=v.VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT|v.VK_MEMORY_PROPERTY_HOST_COHERENT_BIT\n        typ=next((i for i in range(memprops.memoryTypeCount) if req.memoryTypeBits&amp;(1&lt;&lt;i) and memprops.memoryTypes[i].propertyFlags&amp;flags==flags),None)\n        if typ is None:\n            v.vkDestroyBuffer(device,buffer,None);raise RuntimeError(&#x27;Companion requires coherent host-visible storage; implement documented non-coherent fallback for other targets&#x27;)\n        memory=v.vkAllocateMemory(device,v.VkMemoryAllocateInfo(allocationSize=req.size,memoryTypeIndex=typ),None)\n        cleanup.append(lambda:v.vkFreeMemory(device,memory,None));cleanup.append(lambda:v.vkDestroyBuffer(device,buffer,None))\n        v.vkBindBufferMemory(device,buffer,memory,0)\n        mapped=v.vkMapMemory(device,memory,0,size,0);mapped[:]=struct.pack(&#x27;&lt;%dI&#x27;%n,*range(n));v.vkUnmapMemory(device,memory)\n        layout=v.vkCreateDescriptorSetLayout(device,v.VkDescriptorSetLayoutCreateInfo(pBindings=[v.VkDescriptorSetLayoutBinding(binding=0,descriptorType=v.VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,descriptorCount=1,stageFlags=v.VK_SHADER_STAGE_COMPUTE_BIT)]),None);cleanup.append(lambda:v.vkDestroyDescriptorSetLayout(device,layout,None))\n        pool=v.vkCreateDescriptorPool(device,v.VkDescriptorPoolCreateInfo(maxSets=1,pPoolSizes=[v.VkDescriptorPoolSize(type=v.VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,descriptorCount=1)]),None);cleanup.append(lambda:v.vkDestroyDescriptorPool(device,pool,None))\n        desc=v.vkAllocateDescriptorSets(device,v.VkDescriptorSetAllocateInfo(descriptorPool=pool,pSetLayouts=[layout]))[0]\n        v.vkUpdateDescriptorSets(device,1,[v.VkWriteDescriptorSet(dstSet=desc,dstBinding=0,descriptorCount=1,descriptorType=v.VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,pBufferInfo=[v.VkDescriptorBufferInfo(buffer=buffer,offset=0,range=size)])],0,None)\n        pl=v.vkCreatePipelineLayout(device,v.VkPipelineLayoutCreateInfo(pSetLayouts=[layout]),None);cleanup.append(lambda:v.vkDestroyPipelineLayout(device,pl,None))\n        spv=compiled[&#x27;spirv&#x27;];module=v.vkCreateShaderModule(device,v.VkShaderModuleCreateInfo(codeSize=len(spv),pCode=spv),None);cleanup.append(lambda:v.vkDestroyShaderModule(device,module,None))\n        pipe=v.vkCreateComputePipelines(device,v.VK_NULL_HANDLE,1,[v.VkComputePipelineCreateInfo(stage=v.VkPipelineShaderStageCreateInfo(stage=v.VK_SHADER_STAGE_COMPUTE_BIT,module=module,pName=&#x27;main&#x27;),layout=pl)],None)[0];cleanup.append(lambda:v.vkDestroyPipeline(device,pipe,None))\n        cp=v.vkCreateCommandPool(device,v.VkCommandPoolCreateInfo(queueFamilyIndex=family),None);cleanup.append(lambda:v.vkDestroyCommandPool(device,cp,None))\n        cmd=v.vkAllocateCommandBuffers(device,v.VkCommandBufferAllocateInfo(commandPool=cp,level=v.VK_COMMAND_BUFFER_LEVEL_PRIMARY,commandBufferCount=1))[0]\n        v.vkBeginCommandBuffer(cmd,v.VkCommandBufferBeginInfo(flags=v.VK_COMMAND_BUFFER_USAGE_ONE_TIME_SUBMIT_BIT))\n        v.vkCmdBindPipeline(cmd,v.VK_PIPELINE_BIND_POINT_COMPUTE,pipe);v.vkCmdBindDescriptorSets(cmd,v.VK_PIPELINE_BIND_POINT_COMPUTE,pl,0,1,[desc],0,None)\n        v.vkCmdDispatch(cmd,(n+63)//64,1,1)\n        barrier=v.VkMemoryBarrier(srcAccessMask=v.VK_ACCESS_SHADER_WRITE_BIT,dstAccessMask=v.VK_ACCESS_HOST_READ_BIT)\n        v.vkCmdPipelineBarrier(cmd,v.VK_PIPELINE_STAGE_COMPUTE_SHADER_BIT,v.VK_PIPELINE_STAGE_HOST_BIT,0,1,[barrier],0,None,0,None)\n        v.vkEndCommandBuffer(cmd)\n        fence=v.vkCreateFence(device,v.VkFenceCreateInfo(),None);cleanup.append(lambda:v.vkDestroyFence(device,fence,None))\n        v.vkQueueSubmit(queue,1,[v.VkSubmitInfo(pCommandBuffers=[cmd])],fence);v.vkWaitForFences(device,1,[fence],True,10_000_000_000)\n        mapped=v.vkMapMemory(device,memory,0,size,0);observed=struct.unpack(&#x27;&lt;%dI&#x27;%n,bytes(mapped));v.vkUnmapMemory(device,memory)\n        assert observed==tuple(2*i+1 for i in range(n))\n        return {&#x27;device&#x27;:props.deviceName,&#x27;elements&#x27;:n,&#x27;output&#x27;:&#x27;all values match2*i+1&#x27;,&#x27;validation_requested&#x27;:validation,&#x27;boundary&#x27;:&#x27;compute only; no presentation/external-memory/performance assertion&#x27;}\n    finally:\n        if device:\n            v.vkDeviceWaitIdle(device)\n            for release in reversed(cleanup):release()\n            v.vkDestroyDevice(device,None)\n        v.vkDestroyInstance(instance,None)\nif __name__==&#x27;__main__&#x27;:print(json.dumps(run(&#x27;--validation&#x27; in sys.argv),indent=2))\n</code></pre></details>",
    "prerequisites": [
      "vulkan-device-and-command-contract"
    ],
    "cards": [
      [
        "Does coherent mean simultaneously writable?",
        "No. Coherency and execution ownership are different; concurrent conflicting accesses still require synchronization."
      ],
      [
        "Can an optimal-tiled image use width times bytes-per-pixel as row pitch?",
        "No. Its implementation-defined layout is not a host row contract. Use a staging copy or a supported queried linear layout."
      ],
      [
        "A non-coherent allocation is1024 bytes with atom64. You wrote bytes70 through169 inclusive. Calculate a valid flush interval. Then place a100-byte resource after offset17 with alignment64.",
        "Flush [64,192),128 bytes, covering the write [70,170). Binding starts at64 and ends164, assuming allocation size/type and other packing rules also permit it. The simple example ignores buffer-image granularity and dedicated allocation constraints, which a general allocator must include."
      ]
    ],
    "quiz": {
      "q": "What does HOST_COHERENT remove for ordinary mapped memory accesses?",
      "options": [
        "All synchronization",
        "Memory-type compatibility checks",
        "Required explicit flush/invalidate, not completion waits"
      ],
      "answer": 2,
      "why": "Coherency is not an ownership or execution guarantee."
    },
    "sources": [
      [
        "Vulkan specification",
        "https://docs.vulkan.org/spec/latest/"
      ],
      [
        "Vulkan Guide",
        "https://docs.vulkan.org/guide/latest/"
      ],
      [
        "Vulkan samples",
        "https://github.com/KhronosGroup/Vulkan-Samples"
      ]
    ],
    "scenarios": [
      {
        "id": "vulkan-memory-and-image-contract-trace",
        "title": "Follow the checked calculation",
        "file": "vulkan_memory_and_image_contract.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){const std::size_t atom=64,start=70,length=100;auto lo=start/atom*atom,hi=(start+length+atom-1)/atom*atom;\n std::cout<<\"flush [\"<<lo<<\",\"<<hi<<\") bytes=\"<<hi-lo<<\"\\n\";\n const std::size_t cursor=17,alignment=64,size=100;auto offset=(cursor+alignment-1)/alignment*alignment;\n std::cout<<\"bind offset=\"<<offset<<\" end=\"<<offset+size<<\"\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "flush [64,192) bytes=128\nbind offset=64 end=164\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A buffer/image describes use; allocation supplies bytes. Select an allowed memory type with required properties, honor alignment and synchronize visibility. Host coherent removes explicit cache maintenance, not execution dependencies."
          },
          {
            "label": "Change",
            "detail": "A non-coherent allocation is1024 bytes with atom64. You wrote bytes70 through169 inclusive. Calculate a valid flush interval. Then place a100-byte resource after offset17 with alignment64."
          },
          {
            "label": "Reason",
            "detail": "Flush [64,192),128 bytes, covering the write [70,170). Binding starts at64 and ends164, assuming allocation size/type and other packing rules also permit it. The simple example ignores buffer-image granularity and dedicated allocation constraints, which a general allocator must include."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A buffer/image describes use; allocation supplies bytes. Select an allowed memory type with required properties, honor alignment and synchronize visibility. Host coherent removes explicit cache maintenance, not execution dependencies."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A non-coherent allocation is1024 bytes with atom64. You wrote bytes70 through169 inclusive. Calculate a valid flush interval. Then place a100-byte resource after offset17 with alignment64."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Flush [64,192),128 bytes, covering the write [70,170). Binding starts at64 and ends164, assuming allocation size/type and other packing rules also permit it. The simple example ignores buffer-image granularity and dedicated allocation constraints, which a general allocator must include."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vulkan-shaders-and-bindings",
    "number": "7",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-19",
    "title": "Make shader and host agree byte for byte",
    "subtitle": "SPIR-V, descriptor layouts, constants and pipeline compatibility",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-19 vulkan-shaders-and-bindings Make shader and host agree byte for byte SPIR-V, descriptor layouts, constants and pipeline compatibility",
    "file": "vulkan_shaders_and_bindings.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){struct Binding{int set,binding,type;};const Binding shader{0,0,1};\n for(const Binding host:std::array<Binding,2>{{{0,0,1},{0,0,2}}})std::cout<<\"host type=\"<<host.type<<\" compatible=\"<<(host.set==shader.set&&host.binding==shader.binding&&host.type==shader.type)<<\"\\n\";\n const int n=1003,local=64,groups=(n+local-1)/local;std::cout<<\"groups=\"<<groups<<\" guarded=\"<<groups*local-n<<\"\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>A shader binary is only one part of a pipeline. Descriptor set/binding/type, buffer ranges, byte layout and enabled features must match. Push constants vary commands; specialization constants select pipeline-time choices.</p>",
    "understand": "<h3>Analogy: plugs with typed pins</h3><p>A shader binding is a typed socket; a descriptor points it at a resource. Matching the socket number while wiring the wrong type is still wrong. SPIR-V is an intermediate program, not a portable GPU machine-code blob guaranteeing identical speed. Validate its environment/capabilities and use a driver compatible with its requirements.</p><h3>Compile and inspect</h3><p>Write GLSL with explicit set/binding declarations and compile to SPIR-V for the intended Vulkan environment. Keep compiler version, flags and diagnostics. Shader compilation can succeed even when the application later supplies an incompatible pipeline layout. Reflection or careful source inspection can list entry points, resource bindings, push-constant ranges and specialization IDs. The companion uses shaderc to compile both a valid uneven-length kernel and an intentionally invalid source, retaining actual diagnostics.</p><h3>Descriptor anatomy</h3><p>A descriptor set layout declares bindings, descriptor types/counts and stage visibility. A pool provides capacity for allocated sets. Write descriptors with a live resource and valid range; then bind sets using a compatible pipeline layout. An array at binding0 has multiple array elements, unlike separate bindings0 and1. Dynamic buffer offsets have device-specific alignment constraints. Do not update descriptors still used by pending work unless the precise enabled update-after-bind rules permit it.</p><h3>Byte layouts and constants</h3><p>Uniform and storage blocks follow specified alignment/layout rules, not an arbitrary C++ struct layout. A vec3 can introduce padding; arrays may have a stride greater than element size. Use explicit offsets/reflection and static assertions in host code, and keep serialized data contracts clear. Push constants provide small command-updated values within queried limits and declared stage/range coverage. Specialization constants are supplied when creating the pipeline; changing one usually means a different pipeline, not simply writing another buffer value.</p><h3>Compute and graphics pipelines</h3><p>A compute pipeline needs a shader entry point and compatible pipeline layout. Dispatch group counts multiply the shader’s local size; guard padded invocations. A graphics pipeline also ties vertex input, topology, rasterization, multisampling, depth/stencil and blending to render-target expectations. Traditional render passes describe attachment/subpass relationships; dynamic rendering removes render-pass objects when supported/enabled, but does not remove image layout, format, lifetime or synchronization obligations.</p><h3>Deliberate mismatch experiment</h3><p>Keep the provided shader at set0 binding0 storage buffer. Change only the host descriptor type to uniform buffer in an isolated validation-enabled run and retain the reported diagnostic; do not trust resulting pixels. Restore the correct type and compare every output with2*x+1. Then vary a legal local size and confirm the final partial group is guarded. A successful SPIR-V compile is reported separately from a successful pipeline creation/device dispatch; this workspace cannot currently establish the latter.</p>",
    "deep": "<h3>Analogy: plugs with typed pins</h3><p>A shader binding is a typed socket; a descriptor points it at a resource. Matching the socket number while wiring the wrong type is still wrong. SPIR-V is an intermediate program, not a portable GPU machine-code blob guaranteeing identical speed. Validate its environment/capabilities and use a driver compatible with its requirements.</p><h3>Compile and inspect</h3><p>Write GLSL with explicit set/binding declarations and compile to SPIR-V for the intended Vulkan environment. Keep compiler version, flags and diagnostics. Shader compilation can succeed even when the application later supplies an incompatible pipeline layout. Reflection or careful source inspection can list entry points, resource bindings, push-constant ranges and specialization IDs. The companion uses shaderc to compile both a valid uneven-length kernel and an intentionally invalid source, retaining actual diagnostics.</p><h3>Descriptor anatomy</h3><p>A descriptor set layout declares bindings, descriptor types/counts and stage visibility. A pool provides capacity for allocated sets. Write descriptors with a live resource and valid range; then bind sets using a compatible pipeline layout. An array at binding0 has multiple array elements, unlike separate bindings0 and1. Dynamic buffer offsets have device-specific alignment constraints. Do not update descriptors still used by pending work unless the precise enabled update-after-bind rules permit it.</p><h3>Byte layouts and constants</h3><p>Uniform and storage blocks follow specified alignment/layout rules, not an arbitrary C++ struct layout. A vec3 can introduce padding; arrays may have a stride greater than element size. Use explicit offsets/reflection and static assertions in host code, and keep serialized data contracts clear. Push constants provide small command-updated values within queried limits and declared stage/range coverage. Specialization constants are supplied when creating the pipeline; changing one usually means a different pipeline, not simply writing another buffer value.</p><h3>Compute and graphics pipelines</h3><p>A compute pipeline needs a shader entry point and compatible pipeline layout. Dispatch group counts multiply the shader’s local size; guard padded invocations. A graphics pipeline also ties vertex input, topology, rasterization, multisampling, depth/stencil and blending to render-target expectations. Traditional render passes describe attachment/subpass relationships; dynamic rendering removes render-pass objects when supported/enabled, but does not remove image layout, format, lifetime or synchronization obligations.</p><h3>Deliberate mismatch experiment</h3><p>Keep the provided shader at set0 binding0 storage buffer. Change only the host descriptor type to uniform buffer in an isolated validation-enabled run and retain the reported diagnostic; do not trust resulting pixels. Restore the correct type and compare every output with2*x+1. Then vary a legal local size and confirm the final partial group is guarded. A successful SPIR-V compile is reported separately from a successful pipeline creation/device dispatch; this workspace cannot currently establish the latter.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-closure/README.md\">Open the practical companion</a> for OpenGL, shader compilation and Vulkan companions with explicit execution limits. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>A shader declares set0/binding0 storage-buffer and a four-byte push constant visible to compute. Compare a matching host layout with one declaring uniform-buffer. Does compiling the shader detect the host mismatch?</p><details><summary>Worked answer</summary><p>The storage-buffer host layout matches; the uniform-buffer layout does not. Shader compilation sees no host layout, so it cannot catch this application mismatch. Pipeline/interface validation and an actual device run are required. Push-constant stage and range must also cover the shader use.</p></details><h3>Practical source: shader_compile.py</h3><p>Python/native companion; run outside the browser C++ compiler. The README identifies observed software API checks and unexecuted target work.</p><details><summary>Read the companion shader_compile.py</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>&quot;&quot;&quot;Compile original Vulkan GLSL through installed shaderc; no GPU needed.&quot;&quot;&quot;\nimport ctypes as C, pathlib, struct\n\ndef compile_shader(source):\n    lib=C.CDLL(&#x27;libshaderc.so.1&#x27;)\n    def fn(name,result,args):\n        f=getattr(lib,name);f.restype=result;f.argtypes=args;return f\n    init=fn(&#x27;shaderc_compiler_initialize&#x27;,C.c_void_p,[])\n    release=fn(&#x27;shaderc_compiler_release&#x27;,None,[C.c_void_p])\n    compile_=fn(&#x27;shaderc_compile_into_spv&#x27;,C.c_void_p,[C.c_void_p,C.c_char_p,C.c_size_t,C.c_int,C.c_char_p,C.c_char_p,C.c_void_p])\n    status=fn(&#x27;shaderc_result_get_compilation_status&#x27;,C.c_int,[C.c_void_p])\n    error=fn(&#x27;shaderc_result_get_error_message&#x27;,C.c_char_p,[C.c_void_p])\n    length=fn(&#x27;shaderc_result_get_length&#x27;,C.c_size_t,[C.c_void_p])\n    data=fn(&#x27;shaderc_result_get_bytes&#x27;,C.c_void_p,[C.c_void_p])\n    free=fn(&#x27;shaderc_result_release&#x27;,None,[C.c_void_p])\n    compiler=init()\n    if not compiler:raise RuntimeError(&#x27;shaderc init failed&#x27;)\n    result=None\n    try:\n        src=source.encode();result=compile_(compiler,src,len(src),2,b&#x27;affine.comp&#x27;,b&#x27;main&#x27;,None)\n        if not result:raise RuntimeError(&#x27;shaderc compile returned null&#x27;)\n        code=status(result);log=(error(result) or b&#x27;&#x27;).decode()\n        blob=C.string_at(data(result),length(result)) if code==0 else b&#x27;&#x27;\n        return {&#x27;status&#x27;:code,&#x27;log&#x27;:log,&#x27;spirv&#x27;:blob}\n    finally:\n        if result:free(result)\n        release(compiler)\n\nif __name__==&#x27;__main__&#x27;:\n    p=pathlib.Path(__file__).with_name(&#x27;affine.comp&#x27;);r=compile_shader(p.read_text())\n    if r[&#x27;status&#x27;]:raise SystemExit(r[&#x27;log&#x27;])\n    assert struct.unpack_from(&#x27;&lt;I&#x27;,r[&#x27;spirv&#x27;])[0]==0x07230203\n    p.with_suffix(&#x27;.spv&#x27;).write_bytes(r[&#x27;spirv&#x27;]);print(&#x27;Compiled&#x27;,len(r[&#x27;spirv&#x27;]),&#x27;SPIR-V bytes; no device execution implied&#x27;)\n</code></pre></details>",
    "prerequisites": [
      "vulkan-memory-and-image-contract"
    ],
    "cards": [
      [
        "Push versus specialization constant?",
        "Push constants are recorded command data; specialization values help build a pipeline variant."
      ],
      [
        "Can I serialize a C++ struct directly?",
        "Only after verifying each offset, alignment, array stride and representation against the shader contract."
      ],
      [
        "A shader declares set0/binding0 storage-buffer and a four-byte push constant visible to compute. Compare a matching host layout with one declaring uniform-buffer. Does compiling the shader detect the host mismatch?",
        "The storage-buffer host layout matches; the uniform-buffer layout does not. Shader compilation sees no host layout, so it cannot catch this application mismatch. Pipeline/interface validation and an actual device run are required. Push-constant stage and range must also cover the shader use."
      ]
    ],
    "quiz": {
      "q": "Can successful SPIR-V compilation prove the host descriptors match?",
      "options": [
        "No; the compiler did not see the host bindings",
        "Yes; binary format proves all resource contracts",
        "Yes; if binding numbers match"
      ],
      "answer": 0,
      "why": "Type, stage, range and layout compatibility are application responsibilities."
    },
    "sources": [
      [
        "Vulkan specification",
        "https://docs.vulkan.org/spec/latest/"
      ],
      [
        "Vulkan Guide",
        "https://docs.vulkan.org/guide/latest/"
      ],
      [
        "Vulkan samples",
        "https://github.com/KhronosGroup/Vulkan-Samples"
      ]
    ],
    "scenarios": [
      {
        "id": "vulkan-shaders-and-bindings-trace",
        "title": "Follow the checked calculation",
        "file": "vulkan_shaders_and_bindings.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){struct Binding{int set,binding,type;};const Binding shader{0,0,1};\n for(const Binding host:std::array<Binding,2>{{{0,0,1},{0,0,2}}})std::cout<<\"host type=\"<<host.type<<\" compatible=\"<<(host.set==shader.set&&host.binding==shader.binding&&host.type==shader.type)<<\"\\n\";\n const int n=1003,local=64,groups=(n+local-1)/local;std::cout<<\"groups=\"<<groups<<\" guarded=\"<<groups*local-n<<\"\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "host type=1 compatible=1\nhost type=2 compatible=0\ngroups=16 guarded=21\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "A shader binary is only one part of a pipeline. Descriptor set/binding/type, buffer ranges, byte layout and enabled features must match. Push constants vary commands; specialization constants select pipeline-time choices."
          },
          {
            "label": "Change",
            "detail": "A shader declares set0/binding0 storage-buffer and a four-byte push constant visible to compute. Compare a matching host layout with one declaring uniform-buffer. Does compiling the shader detect the host mismatch?"
          },
          {
            "label": "Reason",
            "detail": "The storage-buffer host layout matches; the uniform-buffer layout does not. Shader compilation sees no host layout, so it cannot catch this application mismatch. Pipeline/interface validation and an actual device run are required. Push-constant stage and range must also cover the shader use."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "A shader binary is only one part of a pipeline. Descriptor set/binding/type, buffer ranges, byte layout and enabled features must match. Push constants vary commands; specialization constants select pipeline-time choices."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A shader declares set0/binding0 storage-buffer and a four-byte push constant visible to compute. Compare a matching host layout with one declaring uniform-buffer. Does compiling the shader detect the host mismatch?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The storage-buffer host layout matches; the uniform-buffer layout does not. Shader compilation sees no host layout, so it cannot catch this application mismatch. Pipeline/interface validation and an actual device run are required. Push-constant stage and range must also cover the shader use."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vulkan-dependencies-and-visibility",
    "number": "8",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-20",
    "title": "Describe the exact producer and consumer",
    "subtitle": "Stage/access scopes, layouts, semaphores and queue-family transfer",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-20 vulkan-dependencies-and-visibility Describe the exact producer and consumer Stage/access scopes, layouts, semaphores and queue-family transfer",
    "file": "vulkan_dependencies_and_visibility.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){enum Stage{compute,vertex};enum Access{shaderRead,vertexRead};\n auto covers=[](Stage s,Access a){return s==vertex&&a==vertexRead;};\n std::cout<<\"wrong consumer scopes=\"<<covers(compute,shaderRead)<<\"\\n\";\n std::cout<<\"vertex consumer scopes=\"<<covers(vertex,vertexRead)<<\"\\n\";\n for(bool transfer:{false,true})std::cout<<\"cross-family ownership valid=\"<<transfer<<\"\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Execution order and memory visibility are separate. Name the writer, reader, resource range and scopes. Use barriers within a queue, semaphore dependencies across queues, and ownership transfer where required.</p>",
    "understand": "<h3>Analogy: finished writing versus readable delivery</h3><p>A producer can finish writing a document while its updated copy is still not visible to the reader. An execution dependency orders activities; a memory dependency makes the relevant writes available and visible to the intended accesses. This is an analogy for API memory rules, not a literal cache-flush implementation prescription. Commands recorded in order do not make every later access automatically safe.</p><h3>A concrete compute chain</h3><p>Dispatch A writes an SSBO, then dispatch B reads it. A dependency must cover compute-shader writes as source and compute-shader reads as destination for the overlapping bytes. With synchronization2, use COMPUTE_SHADER and SHADER_WRITE to COMPUTE_SHADER and SHADER_READ in a suitable memory/buffer barrier. The classic Vulkan1.0 barrier spells the same intent through stage parameters and access masks. A compute-write to vertex-fetch consumer needs vertex-input and vertex-attribute-read scope instead; copying the previous masks blindly is wrong.</p><h3>Images and layouts</h3><p>An image barrier additionally describes subresources and old/new layouts. Track mip levels and array layers separately when their use differs. Transition transfer-written data to a shader-readable layout with the right dependency before sampling. GENERAL is flexible but not a magic synchronization state. UNDEFINED discards previous content and cannot preserve an earlier pass. Layout tracking must follow actual command execution, including branches and queue ownership, rather than just the latest host variable assignment.</p><h3>Queues, semaphores and ownership</h3><p>Binary semaphores connect device submissions with signal/wait operations. Timeline semaphores use monotonically increasing values and can support host waits when available/enabled; a value represents an agreed completion milestone, not a frame number automatically. For exclusive resources moving between different queue families, pair release/acquire ownership barriers and establish the inter-queue dependency. Queues in the same family avoid that ownership transfer, but still need dependencies for conflicting access. Concurrent sharing changes ownership rules, not data hazards.</p><h3>Fences and events</h3><p>Fences let the host observe completion of submitted work and safely recycle resources. Reset a fence only when a new submission will signal it, and do not confuse a submission fence with presentation completion. Events support splitting dependencies within the allowed queue scope; they are not replacements for cross-queue semaphores. Synchronization2 is core in Vulkan1.3 and has an extension path; negotiate it rather than using its structures against a1.0-only setup.</p><h3>Repair with two independent oracles</h3><p>Run a deliberately missing dependency under synchronization validation on a target and capture its message. Restore the narrow correct scopes, then compare output to an independent CPU reference across odd sizes and repeated runs. Silence from validation alone is insufficient, and seemingly correct output without a dependency may be accidental. The browser model evaluates an explicit hazard contract; it does not recreate GPU scheduling or guarantee the defective version visibly fails.</p>",
    "deep": "<h3>Analogy: finished writing versus readable delivery</h3><p>A producer can finish writing a document while its updated copy is still not visible to the reader. An execution dependency orders activities; a memory dependency makes the relevant writes available and visible to the intended accesses. This is an analogy for API memory rules, not a literal cache-flush implementation prescription. Commands recorded in order do not make every later access automatically safe.</p><h3>A concrete compute chain</h3><p>Dispatch A writes an SSBO, then dispatch B reads it. A dependency must cover compute-shader writes as source and compute-shader reads as destination for the overlapping bytes. With synchronization2, use COMPUTE_SHADER and SHADER_WRITE to COMPUTE_SHADER and SHADER_READ in a suitable memory/buffer barrier. The classic Vulkan1.0 barrier spells the same intent through stage parameters and access masks. A compute-write to vertex-fetch consumer needs vertex-input and vertex-attribute-read scope instead; copying the previous masks blindly is wrong.</p><h3>Images and layouts</h3><p>An image barrier additionally describes subresources and old/new layouts. Track mip levels and array layers separately when their use differs. Transition transfer-written data to a shader-readable layout with the right dependency before sampling. GENERAL is flexible but not a magic synchronization state. UNDEFINED discards previous content and cannot preserve an earlier pass. Layout tracking must follow actual command execution, including branches and queue ownership, rather than just the latest host variable assignment.</p><h3>Queues, semaphores and ownership</h3><p>Binary semaphores connect device submissions with signal/wait operations. Timeline semaphores use monotonically increasing values and can support host waits when available/enabled; a value represents an agreed completion milestone, not a frame number automatically. For exclusive resources moving between different queue families, pair release/acquire ownership barriers and establish the inter-queue dependency. Queues in the same family avoid that ownership transfer, but still need dependencies for conflicting access. Concurrent sharing changes ownership rules, not data hazards.</p><h3>Fences and events</h3><p>Fences let the host observe completion of submitted work and safely recycle resources. Reset a fence only when a new submission will signal it, and do not confuse a submission fence with presentation completion. Events support splitting dependencies within the allowed queue scope; they are not replacements for cross-queue semaphores. Synchronization2 is core in Vulkan1.3 and has an extension path; negotiate it rather than using its structures against a1.0-only setup.</p><h3>Repair with two independent oracles</h3><p>Run a deliberately missing dependency under synchronization validation on a target and capture its message. Restore the narrow correct scopes, then compare output to an independent CPU reference across odd sizes and repeated runs. Silence from validation alone is insufficient, and seemingly correct output without a dependency may be accidental. The browser model evaluates an explicit hazard contract; it does not recreate GPU scheduling or guarantee the defective version visibly fails.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-closure/README.md\">Open the practical companion</a> for OpenGL, shader compilation and Vulkan companions with explicit execution limits. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>Producer compute writes a buffer. The next command reads it as vertex attributes. Compare COMPUTE→COMPUTE/SHADER_READ with COMPUTE→VERTEX_INPUT/VERTEX_ATTRIBUTE_READ. Is either sufficient across exclusive queue families without ownership transfer?</p><details><summary>Worked answer</summary><p>The second describes the actual consumer; the first misses vertex input. If different queue families own an exclusive resource, neither scope pair alone replaces the required release/acquire transfer and inter-queue dependency. Same-family queues still need inter-queue ordering.</p></details><h3>Practical source: vulkan_compute.py</h3><p>Python/native companion; run outside the browser C++ compiler. The README identifies observed software API checks and unexecuted target work.</p><details><summary>Read the companion vulkan_compute.py</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>&quot;&quot;&quot;Target companion: Vulkan1.0 compute with coherent host-visible storage.\nThis file is source-reviewed but device execution is unavailable in the authored\ncheckpoint. Install vulkan Python bindings, shaderc and a usable Vulkan ICD.\nUse --validation only when VK_LAYER_KHRONOS_validation is installed. Layer logs\nare emitted by the layer; retain stderr. The default path does not claim validation.\n&quot;&quot;&quot;\nimport pathlib,struct,sys,json\nfrom shader_compile import compile_shader\n\ndef run(validation=False):\n    import vulkan as v\n    compiled=compile_shader(pathlib.Path(__file__).with_name(&#x27;affine.comp&#x27;).read_text())\n    if compiled[&#x27;status&#x27;]:raise RuntimeError(compiled[&#x27;log&#x27;])\n    layers=[x.layerName for x in v.vkEnumerateInstanceLayerProperties()]\n    if validation and &#x27;VK_LAYER_KHRONOS_validation&#x27; not in layers:raise RuntimeError(&#x27;Requested validation layer unavailable&#x27;)\n    instance=v.vkCreateInstance(v.VkInstanceCreateInfo(pApplicationInfo=v.VkApplicationInfo(pApplicationName=&#x27;Fieldwork affine&#x27;,apiVersion=v.VK_MAKE_VERSION(1,0,0)),ppEnabledLayerNames=[&#x27;VK_LAYER_KHRONOS_validation&#x27;] if validation else []),None)\n    cleanup=[];device=None\n    try:\n        chosen=None\n        for physical in v.vkEnumeratePhysicalDevices(instance):\n            for index,q in enumerate(v.vkGetPhysicalDeviceQueueFamilyProperties(physical)):\n                if q.queueCount and q.queueFlags&amp;v.VK_QUEUE_COMPUTE_BIT:chosen=(physical,index);break\n            if chosen:break\n        if not chosen:raise RuntimeError(&#x27;No compute queue&#x27;)\n        physical,family=chosen;props=v.vkGetPhysicalDeviceProperties(physical)\n        device=v.vkCreateDevice(physical,v.VkDeviceCreateInfo(pQueueCreateInfos=[v.VkDeviceQueueCreateInfo(queueFamilyIndex=family,queueCount=1,pQueuePriorities=[1.0])]),None)\n        queue=v.vkGetDeviceQueue(device,family,0)\n        n=1003;size=n*4\n        buffer=v.vkCreateBuffer(device,v.VkBufferCreateInfo(size=size,usage=v.VK_BUFFER_USAGE_STORAGE_BUFFER_BIT,sharingMode=v.VK_SHARING_MODE_EXCLUSIVE),None)\n        req=v.vkGetBufferMemoryRequirements(device,buffer);memprops=v.vkGetPhysicalDeviceMemoryProperties(physical)\n        flags=v.VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT|v.VK_MEMORY_PROPERTY_HOST_COHERENT_BIT\n        typ=next((i for i in range(memprops.memoryTypeCount) if req.memoryTypeBits&amp;(1&lt;&lt;i) and memprops.memoryTypes[i].propertyFlags&amp;flags==flags),None)\n        if typ is None:\n            v.vkDestroyBuffer(device,buffer,None);raise RuntimeError(&#x27;Companion requires coherent host-visible storage; implement documented non-coherent fallback for other targets&#x27;)\n        memory=v.vkAllocateMemory(device,v.VkMemoryAllocateInfo(allocationSize=req.size,memoryTypeIndex=typ),None)\n        cleanup.append(lambda:v.vkFreeMemory(device,memory,None));cleanup.append(lambda:v.vkDestroyBuffer(device,buffer,None))\n        v.vkBindBufferMemory(device,buffer,memory,0)\n        mapped=v.vkMapMemory(device,memory,0,size,0);mapped[:]=struct.pack(&#x27;&lt;%dI&#x27;%n,*range(n));v.vkUnmapMemory(device,memory)\n        layout=v.vkCreateDescriptorSetLayout(device,v.VkDescriptorSetLayoutCreateInfo(pBindings=[v.VkDescriptorSetLayoutBinding(binding=0,descriptorType=v.VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,descriptorCount=1,stageFlags=v.VK_SHADER_STAGE_COMPUTE_BIT)]),None);cleanup.append(lambda:v.vkDestroyDescriptorSetLayout(device,layout,None))\n        pool=v.vkCreateDescriptorPool(device,v.VkDescriptorPoolCreateInfo(maxSets=1,pPoolSizes=[v.VkDescriptorPoolSize(type=v.VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,descriptorCount=1)]),None);cleanup.append(lambda:v.vkDestroyDescriptorPool(device,pool,None))\n        desc=v.vkAllocateDescriptorSets(device,v.VkDescriptorSetAllocateInfo(descriptorPool=pool,pSetLayouts=[layout]))[0]\n        v.vkUpdateDescriptorSets(device,1,[v.VkWriteDescriptorSet(dstSet=desc,dstBinding=0,descriptorCount=1,descriptorType=v.VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,pBufferInfo=[v.VkDescriptorBufferInfo(buffer=buffer,offset=0,range=size)])],0,None)\n        pl=v.vkCreatePipelineLayout(device,v.VkPipelineLayoutCreateInfo(pSetLayouts=[layout]),None);cleanup.append(lambda:v.vkDestroyPipelineLayout(device,pl,None))\n        spv=compiled[&#x27;spirv&#x27;];module=v.vkCreateShaderModule(device,v.VkShaderModuleCreateInfo(codeSize=len(spv),pCode=spv),None);cleanup.append(lambda:v.vkDestroyShaderModule(device,module,None))\n        pipe=v.vkCreateComputePipelines(device,v.VK_NULL_HANDLE,1,[v.VkComputePipelineCreateInfo(stage=v.VkPipelineShaderStageCreateInfo(stage=v.VK_SHADER_STAGE_COMPUTE_BIT,module=module,pName=&#x27;main&#x27;),layout=pl)],None)[0];cleanup.append(lambda:v.vkDestroyPipeline(device,pipe,None))\n        cp=v.vkCreateCommandPool(device,v.VkCommandPoolCreateInfo(queueFamilyIndex=family),None);cleanup.append(lambda:v.vkDestroyCommandPool(device,cp,None))\n        cmd=v.vkAllocateCommandBuffers(device,v.VkCommandBufferAllocateInfo(commandPool=cp,level=v.VK_COMMAND_BUFFER_LEVEL_PRIMARY,commandBufferCount=1))[0]\n        v.vkBeginCommandBuffer(cmd,v.VkCommandBufferBeginInfo(flags=v.VK_COMMAND_BUFFER_USAGE_ONE_TIME_SUBMIT_BIT))\n        v.vkCmdBindPipeline(cmd,v.VK_PIPELINE_BIND_POINT_COMPUTE,pipe);v.vkCmdBindDescriptorSets(cmd,v.VK_PIPELINE_BIND_POINT_COMPUTE,pl,0,1,[desc],0,None)\n        v.vkCmdDispatch(cmd,(n+63)//64,1,1)\n        barrier=v.VkMemoryBarrier(srcAccessMask=v.VK_ACCESS_SHADER_WRITE_BIT,dstAccessMask=v.VK_ACCESS_HOST_READ_BIT)\n        v.vkCmdPipelineBarrier(cmd,v.VK_PIPELINE_STAGE_COMPUTE_SHADER_BIT,v.VK_PIPELINE_STAGE_HOST_BIT,0,1,[barrier],0,None,0,None)\n        v.vkEndCommandBuffer(cmd)\n        fence=v.vkCreateFence(device,v.VkFenceCreateInfo(),None);cleanup.append(lambda:v.vkDestroyFence(device,fence,None))\n        v.vkQueueSubmit(queue,1,[v.VkSubmitInfo(pCommandBuffers=[cmd])],fence);v.vkWaitForFences(device,1,[fence],True,10_000_000_000)\n        mapped=v.vkMapMemory(device,memory,0,size,0);observed=struct.unpack(&#x27;&lt;%dI&#x27;%n,bytes(mapped));v.vkUnmapMemory(device,memory)\n        assert observed==tuple(2*i+1 for i in range(n))\n        return {&#x27;device&#x27;:props.deviceName,&#x27;elements&#x27;:n,&#x27;output&#x27;:&#x27;all values match2*i+1&#x27;,&#x27;validation_requested&#x27;:validation,&#x27;boundary&#x27;:&#x27;compute only; no presentation/external-memory/performance assertion&#x27;}\n    finally:\n        if device:\n            v.vkDeviceWaitIdle(device)\n            for release in reversed(cleanup):release()\n            v.vkDestroyDevice(device,None)\n        v.vkDestroyInstance(instance,None)\nif __name__==&#x27;__main__&#x27;:print(json.dumps(run(&#x27;--validation&#x27; in sys.argv),indent=2))\n</code></pre></details>",
    "prerequisites": [
      "vulkan-shaders-and-bindings"
    ],
    "cards": [
      [
        "Why not ALL_COMMANDS for everything?",
        "It may be correct with suitable access scopes but can serialize independent work and hide a poorly understood dependency. Measure after correctness."
      ],
      [
        "Does a layout transition change pixel format?",
        "No. It changes allowed usage/layout state; conversion requires an explicit operation."
      ],
      [
        "Producer compute writes a buffer. The next command reads it as vertex attributes. Compare COMPUTE→COMPUTE/SHADER_READ with COMPUTE→VERTEX_INPUT/VERTEX_ATTRIBUTE_READ. Is either sufficient across exclusive queue families without ownership transfer?",
        "The second describes the actual consumer; the first misses vertex input. If different queue families own an exclusive resource, neither scope pair alone replaces the required release/acquire transfer and inter-queue dependency. Same-family queues still need inter-queue ordering."
      ]
    ],
    "quiz": {
      "q": "Which destination describes a buffer next consumed as vertex attributes?",
      "options": [
        "Host read",
        "Vertex input and vertex attribute read",
        "Compute shader and shader read"
      ],
      "answer": 1,
      "why": "Destination scopes must cover the real consumer."
    },
    "sources": [
      [
        "Vulkan specification",
        "https://docs.vulkan.org/spec/latest/"
      ],
      [
        "Vulkan Guide",
        "https://docs.vulkan.org/guide/latest/"
      ],
      [
        "Vulkan samples",
        "https://github.com/KhronosGroup/Vulkan-Samples"
      ]
    ],
    "scenarios": [
      {
        "id": "vulkan-dependencies-and-visibility-trace",
        "title": "Follow the checked calculation",
        "file": "vulkan_dependencies_and_visibility.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){enum Stage{compute,vertex};enum Access{shaderRead,vertexRead};\n auto covers=[](Stage s,Access a){return s==vertex&&a==vertexRead;};\n std::cout<<\"wrong consumer scopes=\"<<covers(compute,shaderRead)<<\"\\n\";\n std::cout<<\"vertex consumer scopes=\"<<covers(vertex,vertexRead)<<\"\\n\";\n for(bool transfer:{false,true})std::cout<<\"cross-family ownership valid=\"<<transfer<<\"\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "wrong consumer scopes=0\nvertex consumer scopes=1\ncross-family ownership valid=0\ncross-family ownership valid=1\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Execution order and memory visibility are separate. Name the writer, reader, resource range and scopes. Use barriers within a queue, semaphore dependencies across queues, and ownership transfer where required."
          },
          {
            "label": "Change",
            "detail": "Producer compute writes a buffer. The next command reads it as vertex attributes. Compare COMPUTE→COMPUTE/SHADER_READ with COMPUTE→VERTEX_INPUT/VERTEX_ATTRIBUTE_READ. Is either sufficient across exclusive queue families without ownership transfer?"
          },
          {
            "label": "Reason",
            "detail": "The second describes the actual consumer; the first misses vertex input. If different queue families own an exclusive resource, neither scope pair alone replaces the required release/acquire transfer and inter-queue dependency. Same-family queues still need inter-queue ordering."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Execution order and memory visibility are separate. Name the writer, reader, resource range and scopes. Use barriers within a queue, semaphore dependencies across queues, and ownership transfer where required."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Producer compute writes a buffer. The next command reads it as vertex attributes. Compare COMPUTE→COMPUTE/SHADER_READ with COMPUTE→VERTEX_INPUT/VERTEX_ATTRIBUTE_READ. Is either sufficient across exclusive queue families without ownership transfer?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "The second describes the actual consumer; the first misses vertex input. If different queue families own an exclusive resource, neither scope pair alone replaces the required release/acquire transfer and inter-queue dependency. Same-family queues still need inter-queue ordering."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vulkan-frames-and-presentation",
    "number": "9",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-21",
    "title": "A frame slot is not a swapchain image",
    "subtitle": "Acquire/present lifetimes, resize and trustworthy timing",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-21 vulkan-frames-and-presentation A frame slot is not a swapchain image Acquire/present lifetimes, resize and trustworthy timing",
    "file": "vulkan_frames_and_presentation.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){bool fenceSignaled=true;bool acquired=false;if(acquired)fenceSignaled=false;\n std::cout<<\"out-of-date retains signaled fence=\"<<fenceSignaled<<\"\\n\";\n const unsigned start=250,end=10,bits=8;unsigned ticks=(end-start)&((1u<<bits)-1);\n std::cout<<\"ticks=\"<<ticks<<\" elapsed_ns=\"<<ticks*2<<\"\\n\";\n std::array<int,3> presentOwner{{-1,-1,-1}};int image=2;presentOwner[image]=0;\n std::cout<<\"frame0 owns present semaphore for image=\"<<image<<\"\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Keep CPU frame slots, acquired image indices and presentation completion distinct. Rebuild size-dependent resources safely. GPU timestamps measure a device interval, not camera-to-display latency.</p>",
    "understand": "<h3>Analogy: tickets and seats</h3><p>A frame slot is a reusable work ticket; a swapchain image is a seat the presentation system lends you. Ticket number modulo two does not tell you which of three seats is available. Acquiring returns an image index and a completion mechanism; only then can you use that image through a valid wait. Offscreen rendering removes acquisition/presentation, but keeps image lifetime, layouts and completion requirements.</p><h3>The frame loop</h3><p>Wait for the current frame slot’s previous submission to complete. Acquire a swapchain image and handle success, suboptimal and out-of-date results. Record commands for the acquired image, waiting on acquire at an appropriate stage, then signal completion for presentation. Transition the image into its required present layout and submit presentation with its wait semaphore. Limit frames in flight deliberately: more queued work can improve utilization while increasing latency and storage.</p><h3>Two kinds of reuse</h3><p>A submission fence proves completion of its submitted commands, not automatically that presentation has finished waiting on its semaphore. A useful core pattern associates render-finished/present-wait semaphores with swapchain images and reuses them only after reacquiring the image and completing the acquire wait. Use documented presentation-completion extensions when available. Keep per-frame command buffers/fences separate from per-image presentation resources; mixing the indices causes intermittent reuse errors.</p><h3>Resize without a deadlock</h3><p>A resized or minimized window can require a new swapchain extent and dependent views/depth targets/pipelines where relevant. If extent is zero, defer drawing until a valid size exists. If acquisition returns out-of-date, rebuild without resetting a frame fence that no submission will signal. Retire old resources only after all relevant rendering/presentation users finish using a supported mechanism. A simple tutorial may wait idle conservatively; production can retire generations more selectively once correctness is established.</p><h3>Timing the intended interval</h3><p>Timestamp queries require queue-family support and a nonzero timestampValidBits. Convert ticks using timestampPeriod and handle the valid-bit wrap interval. Retrieve results only when available, or deliberately wait and label that wait. Choose stages that bound the intended GPU work. Do not subtract device timestamps from host clocks without a documented calibrated relationship. End-to-end latency needs capture timestamp, queueing, processing, compositor/display timing and consistent frame identity.</p><h3>A reproducible frame experiment</h3><p>On a target window, repeatedly resize, minimize/restore and run multiple frames in flight under validation while checking unique frame colors or IDs. Exercise acquisition failure before fence reset. The supplied executable C++ simulates that state machine and a wrapping timestamp counter; it is not a WSI run. This headless environment cannot establish swapchain resize/presentation correctness. Retain that target checklist rather than quietly treating offscreen rendering as equivalent.</p>",
    "deep": "<h3>Analogy: tickets and seats</h3><p>A frame slot is a reusable work ticket; a swapchain image is a seat the presentation system lends you. Ticket number modulo two does not tell you which of three seats is available. Acquiring returns an image index and a completion mechanism; only then can you use that image through a valid wait. Offscreen rendering removes acquisition/presentation, but keeps image lifetime, layouts and completion requirements.</p><h3>The frame loop</h3><p>Wait for the current frame slot’s previous submission to complete. Acquire a swapchain image and handle success, suboptimal and out-of-date results. Record commands for the acquired image, waiting on acquire at an appropriate stage, then signal completion for presentation. Transition the image into its required present layout and submit presentation with its wait semaphore. Limit frames in flight deliberately: more queued work can improve utilization while increasing latency and storage.</p><h3>Two kinds of reuse</h3><p>A submission fence proves completion of its submitted commands, not automatically that presentation has finished waiting on its semaphore. A useful core pattern associates render-finished/present-wait semaphores with swapchain images and reuses them only after reacquiring the image and completing the acquire wait. Use documented presentation-completion extensions when available. Keep per-frame command buffers/fences separate from per-image presentation resources; mixing the indices causes intermittent reuse errors.</p><h3>Resize without a deadlock</h3><p>A resized or minimized window can require a new swapchain extent and dependent views/depth targets/pipelines where relevant. If extent is zero, defer drawing until a valid size exists. If acquisition returns out-of-date, rebuild without resetting a frame fence that no submission will signal. Retire old resources only after all relevant rendering/presentation users finish using a supported mechanism. A simple tutorial may wait idle conservatively; production can retire generations more selectively once correctness is established.</p><h3>Timing the intended interval</h3><p>Timestamp queries require queue-family support and a nonzero timestampValidBits. Convert ticks using timestampPeriod and handle the valid-bit wrap interval. Retrieve results only when available, or deliberately wait and label that wait. Choose stages that bound the intended GPU work. Do not subtract device timestamps from host clocks without a documented calibrated relationship. End-to-end latency needs capture timestamp, queueing, processing, compositor/display timing and consistent frame identity.</p><h3>A reproducible frame experiment</h3><p>On a target window, repeatedly resize, minimize/restore and run multiple frames in flight under validation while checking unique frame colors or IDs. Exercise acquisition failure before fence reset. The supplied executable C++ simulates that state machine and a wrapping timestamp counter; it is not a WSI run. This headless environment cannot establish swapchain resize/presentation correctness. Retain that target checklist rather than quietly treating offscreen rendering as equivalent.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-closure/README.md\">Open the practical companion</a> for OpenGL, shader compilation and Vulkan companions with explicit execution limits. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>Frame0 fence is signaled. Acquire returns out-of-date. Should the fence be reset? For an8-bit timestamp counter, start250 and end10 at2ns per tick, calculate elapsed time assuming one wrap at most.</p><details><summary>Worked answer</summary><p>Do not reset unless a following submission will signal the fence; otherwise the next wait can hang. Modular difference is16 ticks, or32ns. Multiple wraps cannot be distinguished from these two samples alone.</p></details><h3>Target worksheet</h3><p>Python/native companion; run outside the browser C++ compiler. The README identifies observed software API checks and unexecuted target work.</p><details><summary>Read the companion README.md</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code># GPU graphics, Vulkan and HPC practical companion\n\nThe browser workbench executes twelve portable C++ contract/calculation models. The interactive diagrams are separate models, not GPU execution. This folder supplies actual API exercises and a target worksheet connecting them to camera/perception systems.\n\n## What ran at this checkpoint\n\n- **11 actual desktop OpenGL checks** on Mesa llvmpipe: odd-width RGB pack/unpack, mipmap generation, FBO output, depth rejection, alpha blending, PBO readback, uneven SSBO compute, compute-to-compute barrier and buffer orphan/update.\n- **9 actual EGL/OpenGL ES checks** on Mesa llvmpipe: EGL1.5 pbuffer/context, ES3.2 identity, known clear/readback pixel, actual GLSL ES300 fragment compilation and precision query.\n- **3 actual shaderc checks**: valid Vulkan GLSL compilation, SPIR-V magic and deliberate invalid-source rejection. A valid binary does not prove a compatible Vulkan pipeline/descriptor setup.\n- **21 host checks**, including numerical/layout boundaries and six independently checked CPU benchmark trials. Python timing is not a GPU benchmark.\n- `vulkan_compute.py` was attempted and failed at instance creation with **VkErrorIncompatibleDriver**. No device dispatch or validation-layer success is claimed. Its downstream host API path is source-reviewed, not execution-verified.\n\nAll 44 passing checks, implementation identities, source hashes and limits are in `../../project/gpu-closure/native-results.json`. Original GLSL and actual invalid-source diagnostic/SPIR-V are retained. A reported DMA-BUF extension is only a capability observation: no import was attempted.\n\n## Reproduce the observed software APIs\n\nUse an isolated environment. System requirements: EGL with a headless Mesa software renderer, a GLES3-capable implementation and `libshaderc.so.1`. Those system libraries and third-party wheels are not bundled.\n\n```bash\npython3 -m venv /tmp/fieldwork-gpu-env\n/tmp/fieldwork-gpu-env/bin/pip install moderngl==5.13.0 vulkan==1.3.275.1\n/tmp/fieldwork-gpu-env/bin/python native/gpu-closure/verify.py\n```\n\nRun from the website root. The verification script refreshes evidence files, so retain old evidence if comparing machines. This run used Python3.12.14, ModernGL5.13.0/glcontext3.1.0, Mesa25.0.7 and LLVM19.1.7 llvmpipe. It does not install system drivers, modify boards or publish anything.\n\nIndividual scripts:\n\n```bash\npython native/gpu-closure/gl_lab.py\npython native/gpu-closure/egl_es_lab.py\npython native/gpu-closure/shader_compile.py\n# On a machine with a usable Vulkan ICD:\npython native/gpu-closure/vulkan_compute.py\n# Only if the Khronos validation layer is installed:\npython native/gpu-closure/vulkan_compute.py --validation 2&gt;vulkan-validation.log\n```\n\nThe Vulkan companion deliberately uses Vulkan1.0 compute, a storage buffer, one descriptor binding and coherent host-visible memory. If that memory type is unavailable it rejects the configuration rather than silently treating non-coherent memory as coherent. Extend it using the flush/invalidate lesson. It compiles GLSL at runtime, runs 1003 values and expects `2*i+1` at every position. Cleanup waits for device completion and destroys dependent objects before backing allocations. Add a debug messenger and synchronization-validation configuration for richer target diagnostics; merely requesting a layer is not a clean-log certification.\n\n## Predict → modify → compare\n\n| Group | Meaningful change | Independent observation | Boundary |\n|---|---|---|---|\n| GPUX-13 | RGB width5→6, alignment1→4; reverse a row intentionally | Expected row bytes15/16 versus18/20; compare colored corners | Actual desktop GL pack/readback; no camera import |\n| GPUX-14 | Dispatch1003 values with64 invocations/group; chain two writes | Every output equals the CPU formula; final padding cannot write | GL SSBO/barrier executed; no async-readback speed claim |\n| GPUX-15 | Port a shader to ES300 and query mediump | Compile log plus reported range/precision; compare pixel error on mobile later | Actual software ES shader compile; no mobile power result |\n| GPUX-16 | Change NV12 plane pitch and offset in the model | Span must fit producer allocation; log actual attributes on a target | EGL pbuffer executed; image/native fence import not executed |\n| GPUX-17 | Request a missing queue capability or unavailable layer | Explicit rejection; retain validation messages on a usable ICD | Current Vulkan instance creation failed |\n| GPUX-18 | Use a nonzero aligned binding; add non-coherent fallback | Correct first/last values and sentinels after flush/wait/invalidate | Target Vulkan required |\n| GPUX-19 | Deliberately change storage descriptor to uniform in isolated run | Validation/interface diagnostic; restore and check all outputs | Shaderc valid/invalid compilation actually checked |\n| GPUX-20 | Add a second compute consumer and required write→read barrier | Synchronization validation plus independent final output | GL analogue executed; Vulkan target required |\n| GPUX-21 | Resize/minimize with2 frame slots and3 swapchain images | No stranded reset fence; no pending semaphore/resource reuse | Host state model only; WSI target required |\n| GPUX-22 | Separate cold pipeline creation from warm frames | Accuracy first, then median/tail wall and device intervals | Cost model plus CPU benchmark, no Vulkan speed claim |\n| GPUX-23 | Introduce a missing completion edge or wrong modifier | Reject handoff; record each import and ownership result | Four-contract model only; board/driver needed |\n| GPUX-24 | Vary workers/batch/NUMA placement and precision | Speedup, bytes, accuracy and joules/result under same boundary | CPU benchmark executed; distributed/power work target-only |\n\nDo not execute deliberately invalid Vulkan code in a production workload. A missing synchronization edge is undefined behavior; apparently correct output is not proof that it is safe. Keep the known-correct path for comparison.\n\n## Target worksheet: camera → GPU → display/inference\n\nFill with observed values, not assumed board marketing specifications.\n\n1. Record board/module/carrier, OS/BSP, GPU/driver/toolkit, API and shader versions, enabled extensions/features and exact source revision.\n2. Record camera width/height, fourcc, color matrix/range/chroma siting and timestamps with clock domain.\n3. For every plane record exporter, owned FD, offset, pitch, allocation size and modifier. Keep buffer-slot generation separate from the numeric FD.\n4. Query the consumer&#x27;s supported handle type, usage, format and modifiers. Keep a known-correct copy fallback.\n5. Record FD ownership before/after each import and the exact specification rule. EGL DMA-BUF import retains caller FD ownership; other API handle imports can differ.\n6. Name the producer completion object and the consumer wait. An import success is not a wait.\n7. Record EGLImage siblings, CUDA mapped-frame representation or Vulkan image layout/queue ownership, as applicable.\n8. Keep all resources alive until every consumer completes. Identify the last-use signal permitting V4L2 requeue.\n9. Check a four-corner pattern and known YUV colors before running live perception. Compare stride/origin/range conversions.\n10. Compare every numerical output against a CPU reference or accepted tolerance, including odd sizes, borders, empty work and final partial groups.\n11. Run validation/debug tooling for the actual APIs; retain diagnostic identifiers and zero-error logs after fixes. A log-free run is separate from algorithm correctness.\n12. For WSI, exercise resize/minimize/out-of-date acquisition, two frame slots and a different swapchain image count. Keep submit fences separate from presentation completion.\n13. Measure cold setup, warm CPU submission, device interval, copies/conversions and capture-to-result/display latency separately.\n14. Record repeated median/tail, dropped frames, memory use, accuracy and thermal state. Add measured energy only with a named instrument/source and interval.\n15. For HPC, record affinity/NUMA placement, operation/byte definitions, network/device topology and communication boundaries; compare fixed and scaled workloads separately.\n16. Replace each outstanding target item with actual evidence or retain it as unexecuted. Do not convert software-renderer results into physical GPU, zero-copy, mobile or distributed-performance claims.\n</code></pre></details>",
    "prerequisites": [
      "vulkan-dependencies-and-visibility"
    ],
    "cards": [
      [
        "Does a submit fence permit reusing every present semaphore?",
        "No. Presentation has its own lifetime; use per-image reuse after a suitable acquire wait or a documented completion mechanism."
      ],
      [
        "Why can triple buffering increase latency?",
        "Additional queued work can keep the device busy while making a frame wait longer before display."
      ],
      [
        "Frame0 fence is signaled. Acquire returns out-of-date. Should the fence be reset? For an8-bit timestamp counter, start250 and end10 at2ns per tick, calculate elapsed time assuming one wrap at most.",
        "Do not reset unless a following submission will signal the fence; otherwise the next wait can hang. Modular difference is16 ticks, or32ns. Multiple wraps cannot be distinguished from these two samples alone."
      ]
    ],
    "quiz": {
      "q": "Acquire returns out-of-date before any submission. What is safest for the frame fence?",
      "options": [
        "Reset it immediately and wait next frame",
        "Treat the failed acquire as GPU completion",
        "Keep it signaled until a real submission is ready"
      ],
      "answer": 2,
      "why": "Resetting without a future signal can deadlock the frame loop."
    },
    "sources": [
      [
        "Vulkan specification",
        "https://docs.vulkan.org/spec/latest/"
      ],
      [
        "Vulkan Guide",
        "https://docs.vulkan.org/guide/latest/"
      ],
      [
        "Vulkan samples",
        "https://github.com/KhronosGroup/Vulkan-Samples"
      ],
      [
        "Presentation semaphore reuse",
        "https://docs.vulkan.org/guide/latest/swapchain_semaphore_reuse.html"
      ]
    ],
    "scenarios": [
      {
        "id": "vulkan-frames-and-presentation-trace",
        "title": "Follow the checked calculation",
        "file": "vulkan_frames_and_presentation.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){bool fenceSignaled=true;bool acquired=false;if(acquired)fenceSignaled=false;\n std::cout<<\"out-of-date retains signaled fence=\"<<fenceSignaled<<\"\\n\";\n const unsigned start=250,end=10,bits=8;unsigned ticks=(end-start)&((1u<<bits)-1);\n std::cout<<\"ticks=\"<<ticks<<\" elapsed_ns=\"<<ticks*2<<\"\\n\";\n std::array<int,3> presentOwner{{-1,-1,-1}};int image=2;presentOwner[image]=0;\n std::cout<<\"frame0 owns present semaphore for image=\"<<image<<\"\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "out-of-date retains signaled fence=1\nticks=16 elapsed_ns=32\nframe0 owns present semaphore for image=2\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Keep CPU frame slots, acquired image indices and presentation completion distinct. Rebuild size-dependent resources safely. GPU timestamps measure a device interval, not camera-to-display latency."
          },
          {
            "label": "Change",
            "detail": "Frame0 fence is signaled. Acquire returns out-of-date. Should the fence be reset? For an8-bit timestamp counter, start250 and end10 at2ns per tick, calculate elapsed time assuming one wrap at most."
          },
          {
            "label": "Reason",
            "detail": "Do not reset unless a following submission will signal the fence; otherwise the next wait can hang. Modular difference is16 ticks, or32ns. Multiple wraps cannot be distinguished from these two samples alone."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Keep CPU frame slots, acquired image indices and presentation completion distinct. Rebuild size-dependent resources safely. GPU timestamps measure a device interval, not camera-to-display latency."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "Frame0 fence is signaled. Acquire returns out-of-date. Should the fence be reset? For an8-bit timestamp counter, start250 and end10 at2ns per tick, calculate elapsed time assuming one wrap at most."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Do not reset unless a following submission will signal the fence; otherwise the next wait can hang. Modular difference is16 ticks, or32ns. Multiple wraps cannot be distinguished from these two samples alone."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vulkan-performance-and-portability",
    "number": "10",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-22",
    "title": "Tune a measured bottleneck",
    "subtitle": "Pipeline caches, descriptors, command reuse and feature fallbacks",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-22 vulkan-performance-and-portability Tune a measured bottleneck Pipeline caches, descriptors, command reuse and feature fallbacks",
    "file": "vulkan_performance_and_portability.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){for(int n:{10,40,100})std::cout<<std::fixed<<std::setprecision(1)<<\"frames=\"<<n<<\" baseline_ms=\"<<2.2*n<<\" candidate_ms=\"<<20+1.7*n<<\"\\n\";\n std::vector<double> samples{2.4,2.0,2.1,8.0,2.2};std::sort(samples.begin(),samples.end());\n std::cout<<\"illustrative median_ms=\"<<samples[samples.size()/2]<<\" max_ms=\"<<samples.back()<<\"\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Explicit control creates opportunities and responsibilities, not automatic speed. Separate cold setup, warm processing, transfer, queueing and end-to-end latency. Feature fallbacks must preserve correctness before performance comparisons.</p>",
    "understand": "<h3>Analogy: managing a restaurant</h3><p>Owning the schedule can remove waste, but writing every work order manually may cost more than the old system. Vulkan can reduce driver-side overhead when an application organizes work well; a tiny workload can still be dominated by setup, submission and synchronization. Compare equal image dimensions, algorithm and accuracy, not API labels.</p><h3>Pipeline work and cache identity</h3><p>Pipeline creation may compile and optimize device-specific code. Precreate likely variants and use pipeline caches to reduce repeated setup where supported. Cache blobs have implementation compatibility information; retain device/driver identity and reject incompatible data through documented rules. A cache is not portable machine code. Measure cold creation, warmed cache creation and steady execution separately, and handle empty/corrupt/incompatible cache inputs safely.</p><h3>Allocation and descriptor strategy</h3><p>Allocate reusable resources in pools, use appropriately sized descriptor pools and avoid rewriting unchanged descriptors every draw. Dynamic offsets can reduce descriptor churn but introduce alignment/range rules. Bindless/descriptor-indexing features require exact capability/feature negotiation and can have nonuniform indexing constraints. Do not use an advanced feature simply to avoid designing resource lifetimes; a smaller predictable descriptor scheme may be easier to validate and faster for an embedded workload.</p><h3>Command reuse and synchronization</h3><p>Reuse command buffers when their referenced state remains suitable and their pending state allows it. Secondary buffers can distribute recording but add management/driver overhead. Keep dependency scopes as narrow as correctness permits and avoid queue/device idle in the hot loop. Dedicated transfer queues can overlap work only if the hardware and dependencies permit; ownership transfer and extra submissions may outweigh the benefit for small images. Record CPU submission and GPU execution independently.</p><h3>Portability is a tested path matrix</h3><p>Query versions, extensions, feature structures, limits, format usage and queue properties. Enabling an extension name alone does not enable every associated feature. Keep a conservative baseline and explicit alternatives, such as classic render passes when dynamic rendering is unavailable or staged upload when direct mapping is unsuitable. On translation layers, additional portability-subset requirements may apply. Record the exact target/BSP/driver and re-evaluate assumptions when it changes.</p><h3>Benchmark with an accuracy guard</h3><p>Warm up, run repeated trials, compare outputs against a reference before accepting timings, and report median/tail plus units, batch size and transfer boundary. Keep optimization candidates individually selectable. The C++ example compares supplied illustrative samples and amortized setup, not this machine’s GPU speed. The native OpenGL timing observation is separately identified and cannot justify a Vulkan speed claim. Use the target worksheet to connect each claimed improvement to an observed bottleneck and correct output.</p>",
    "deep": "<h3>Analogy: managing a restaurant</h3><p>Owning the schedule can remove waste, but writing every work order manually may cost more than the old system. Vulkan can reduce driver-side overhead when an application organizes work well; a tiny workload can still be dominated by setup, submission and synchronization. Compare equal image dimensions, algorithm and accuracy, not API labels.</p><h3>Pipeline work and cache identity</h3><p>Pipeline creation may compile and optimize device-specific code. Precreate likely variants and use pipeline caches to reduce repeated setup where supported. Cache blobs have implementation compatibility information; retain device/driver identity and reject incompatible data through documented rules. A cache is not portable machine code. Measure cold creation, warmed cache creation and steady execution separately, and handle empty/corrupt/incompatible cache inputs safely.</p><h3>Allocation and descriptor strategy</h3><p>Allocate reusable resources in pools, use appropriately sized descriptor pools and avoid rewriting unchanged descriptors every draw. Dynamic offsets can reduce descriptor churn but introduce alignment/range rules. Bindless/descriptor-indexing features require exact capability/feature negotiation and can have nonuniform indexing constraints. Do not use an advanced feature simply to avoid designing resource lifetimes; a smaller predictable descriptor scheme may be easier to validate and faster for an embedded workload.</p><h3>Command reuse and synchronization</h3><p>Reuse command buffers when their referenced state remains suitable and their pending state allows it. Secondary buffers can distribute recording but add management/driver overhead. Keep dependency scopes as narrow as correctness permits and avoid queue/device idle in the hot loop. Dedicated transfer queues can overlap work only if the hardware and dependencies permit; ownership transfer and extra submissions may outweigh the benefit for small images. Record CPU submission and GPU execution independently.</p><h3>Portability is a tested path matrix</h3><p>Query versions, extensions, feature structures, limits, format usage and queue properties. Enabling an extension name alone does not enable every associated feature. Keep a conservative baseline and explicit alternatives, such as classic render passes when dynamic rendering is unavailable or staged upload when direct mapping is unsuitable. On translation layers, additional portability-subset requirements may apply. Record the exact target/BSP/driver and re-evaluate assumptions when it changes.</p><h3>Benchmark with an accuracy guard</h3><p>Warm up, run repeated trials, compare outputs against a reference before accepting timings, and report median/tail plus units, batch size and transfer boundary. Keep optimization candidates individually selectable. The C++ example compares supplied illustrative samples and amortized setup, not this machine’s GPU speed. The native OpenGL timing observation is separately identified and cannot justify a Vulkan speed claim. Use the target worksheet to connect each claimed improvement to an observed bottleneck and correct output.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-closure/README.md\">Open the practical companion</a> for OpenGL, shader compilation and Vulkan companions with explicit execution limits. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>A pipeline takes20ms to create. Warm per-frame work drops from2ms to1.5ms, with a further0.2ms transfer in both paths. Calculate total time for10 and100 frames, assuming the old path has zero setup. At what count does the new path break even?</p><details><summary>Worked answer</summary><p>Old total is2.2N; new is20+1.7N milliseconds. At10 frames:22 versus37ms. At100:220 versus190ms. Equality isN=40; more than40 frames benefits under these assumptions. Queueing, overlap and tail latency are omitted and require measurement.</p></details><h3>Target worksheet</h3><p>Python/native companion; run outside the browser C++ compiler. The README identifies observed software API checks and unexecuted target work.</p><details><summary>Read the companion README.md</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code># GPU graphics, Vulkan and HPC practical companion\n\nThe browser workbench executes twelve portable C++ contract/calculation models. The interactive diagrams are separate models, not GPU execution. This folder supplies actual API exercises and a target worksheet connecting them to camera/perception systems.\n\n## What ran at this checkpoint\n\n- **11 actual desktop OpenGL checks** on Mesa llvmpipe: odd-width RGB pack/unpack, mipmap generation, FBO output, depth rejection, alpha blending, PBO readback, uneven SSBO compute, compute-to-compute barrier and buffer orphan/update.\n- **9 actual EGL/OpenGL ES checks** on Mesa llvmpipe: EGL1.5 pbuffer/context, ES3.2 identity, known clear/readback pixel, actual GLSL ES300 fragment compilation and precision query.\n- **3 actual shaderc checks**: valid Vulkan GLSL compilation, SPIR-V magic and deliberate invalid-source rejection. A valid binary does not prove a compatible Vulkan pipeline/descriptor setup.\n- **21 host checks**, including numerical/layout boundaries and six independently checked CPU benchmark trials. Python timing is not a GPU benchmark.\n- `vulkan_compute.py` was attempted and failed at instance creation with **VkErrorIncompatibleDriver**. No device dispatch or validation-layer success is claimed. Its downstream host API path is source-reviewed, not execution-verified.\n\nAll 44 passing checks, implementation identities, source hashes and limits are in `../../project/gpu-closure/native-results.json`. Original GLSL and actual invalid-source diagnostic/SPIR-V are retained. A reported DMA-BUF extension is only a capability observation: no import was attempted.\n\n## Reproduce the observed software APIs\n\nUse an isolated environment. System requirements: EGL with a headless Mesa software renderer, a GLES3-capable implementation and `libshaderc.so.1`. Those system libraries and third-party wheels are not bundled.\n\n```bash\npython3 -m venv /tmp/fieldwork-gpu-env\n/tmp/fieldwork-gpu-env/bin/pip install moderngl==5.13.0 vulkan==1.3.275.1\n/tmp/fieldwork-gpu-env/bin/python native/gpu-closure/verify.py\n```\n\nRun from the website root. The verification script refreshes evidence files, so retain old evidence if comparing machines. This run used Python3.12.14, ModernGL5.13.0/glcontext3.1.0, Mesa25.0.7 and LLVM19.1.7 llvmpipe. It does not install system drivers, modify boards or publish anything.\n\nIndividual scripts:\n\n```bash\npython native/gpu-closure/gl_lab.py\npython native/gpu-closure/egl_es_lab.py\npython native/gpu-closure/shader_compile.py\n# On a machine with a usable Vulkan ICD:\npython native/gpu-closure/vulkan_compute.py\n# Only if the Khronos validation layer is installed:\npython native/gpu-closure/vulkan_compute.py --validation 2&gt;vulkan-validation.log\n```\n\nThe Vulkan companion deliberately uses Vulkan1.0 compute, a storage buffer, one descriptor binding and coherent host-visible memory. If that memory type is unavailable it rejects the configuration rather than silently treating non-coherent memory as coherent. Extend it using the flush/invalidate lesson. It compiles GLSL at runtime, runs 1003 values and expects `2*i+1` at every position. Cleanup waits for device completion and destroys dependent objects before backing allocations. Add a debug messenger and synchronization-validation configuration for richer target diagnostics; merely requesting a layer is not a clean-log certification.\n\n## Predict → modify → compare\n\n| Group | Meaningful change | Independent observation | Boundary |\n|---|---|---|---|\n| GPUX-13 | RGB width5→6, alignment1→4; reverse a row intentionally | Expected row bytes15/16 versus18/20; compare colored corners | Actual desktop GL pack/readback; no camera import |\n| GPUX-14 | Dispatch1003 values with64 invocations/group; chain two writes | Every output equals the CPU formula; final padding cannot write | GL SSBO/barrier executed; no async-readback speed claim |\n| GPUX-15 | Port a shader to ES300 and query mediump | Compile log plus reported range/precision; compare pixel error on mobile later | Actual software ES shader compile; no mobile power result |\n| GPUX-16 | Change NV12 plane pitch and offset in the model | Span must fit producer allocation; log actual attributes on a target | EGL pbuffer executed; image/native fence import not executed |\n| GPUX-17 | Request a missing queue capability or unavailable layer | Explicit rejection; retain validation messages on a usable ICD | Current Vulkan instance creation failed |\n| GPUX-18 | Use a nonzero aligned binding; add non-coherent fallback | Correct first/last values and sentinels after flush/wait/invalidate | Target Vulkan required |\n| GPUX-19 | Deliberately change storage descriptor to uniform in isolated run | Validation/interface diagnostic; restore and check all outputs | Shaderc valid/invalid compilation actually checked |\n| GPUX-20 | Add a second compute consumer and required write→read barrier | Synchronization validation plus independent final output | GL analogue executed; Vulkan target required |\n| GPUX-21 | Resize/minimize with2 frame slots and3 swapchain images | No stranded reset fence; no pending semaphore/resource reuse | Host state model only; WSI target required |\n| GPUX-22 | Separate cold pipeline creation from warm frames | Accuracy first, then median/tail wall and device intervals | Cost model plus CPU benchmark, no Vulkan speed claim |\n| GPUX-23 | Introduce a missing completion edge or wrong modifier | Reject handoff; record each import and ownership result | Four-contract model only; board/driver needed |\n| GPUX-24 | Vary workers/batch/NUMA placement and precision | Speedup, bytes, accuracy and joules/result under same boundary | CPU benchmark executed; distributed/power work target-only |\n\nDo not execute deliberately invalid Vulkan code in a production workload. A missing synchronization edge is undefined behavior; apparently correct output is not proof that it is safe. Keep the known-correct path for comparison.\n\n## Target worksheet: camera → GPU → display/inference\n\nFill with observed values, not assumed board marketing specifications.\n\n1. Record board/module/carrier, OS/BSP, GPU/driver/toolkit, API and shader versions, enabled extensions/features and exact source revision.\n2. Record camera width/height, fourcc, color matrix/range/chroma siting and timestamps with clock domain.\n3. For every plane record exporter, owned FD, offset, pitch, allocation size and modifier. Keep buffer-slot generation separate from the numeric FD.\n4. Query the consumer&#x27;s supported handle type, usage, format and modifiers. Keep a known-correct copy fallback.\n5. Record FD ownership before/after each import and the exact specification rule. EGL DMA-BUF import retains caller FD ownership; other API handle imports can differ.\n6. Name the producer completion object and the consumer wait. An import success is not a wait.\n7. Record EGLImage siblings, CUDA mapped-frame representation or Vulkan image layout/queue ownership, as applicable.\n8. Keep all resources alive until every consumer completes. Identify the last-use signal permitting V4L2 requeue.\n9. Check a four-corner pattern and known YUV colors before running live perception. Compare stride/origin/range conversions.\n10. Compare every numerical output against a CPU reference or accepted tolerance, including odd sizes, borders, empty work and final partial groups.\n11. Run validation/debug tooling for the actual APIs; retain diagnostic identifiers and zero-error logs after fixes. A log-free run is separate from algorithm correctness.\n12. For WSI, exercise resize/minimize/out-of-date acquisition, two frame slots and a different swapchain image count. Keep submit fences separate from presentation completion.\n13. Measure cold setup, warm CPU submission, device interval, copies/conversions and capture-to-result/display latency separately.\n14. Record repeated median/tail, dropped frames, memory use, accuracy and thermal state. Add measured energy only with a named instrument/source and interval.\n15. For HPC, record affinity/NUMA placement, operation/byte definitions, network/device topology and communication boundaries; compare fixed and scaled workloads separately.\n16. Replace each outstanding target item with actual evidence or retain it as unexecuted. Do not convert software-renderer results into physical GPU, zero-copy, mobile or distributed-performance claims.\n</code></pre></details>",
    "prerequisites": [
      "vulkan-frames-and-presentation"
    ],
    "cards": [
      [
        "Can I compare cache-warm new code against cold old code?",
        "Only if that is the stated real scenario; otherwise it confounds the optimization with warm-up."
      ],
      [
        "Why can a transfer queue hurt?",
        "Extra submissions, synchronization and ownership transfers may exceed useful overlap, especially for small work."
      ],
      [
        "A pipeline takes20ms to create. Warm per-frame work drops from2ms to1.5ms, with a further0.2ms transfer in both paths. Calculate total time for10 and100 frames, assuming the old path has zero setup. At what count does the new path break even?",
        "Old total is2.2N; new is20+1.7N milliseconds. At10 frames:22 versus37ms. At100:220 versus190ms. Equality isN=40; more than40 frames benefits under these assumptions. Queueing, overlap and tail latency are omitted and require measurement."
      ]
    ],
    "quiz": {
      "q": "Which comparison isolates a steady-state optimization?",
      "options": [
        "Equal input/accuracy and matching warm-up and timing boundaries",
        "New warm cache against old cold setup without disclosure",
        "Only the fastest observed trial"
      ],
      "answer": 0,
      "why": "Control input, correctness, warm-up and measurement scope."
    },
    "sources": [
      [
        "Vulkan specification",
        "https://docs.vulkan.org/spec/latest/"
      ],
      [
        "Vulkan Guide",
        "https://docs.vulkan.org/guide/latest/"
      ],
      [
        "Vulkan samples",
        "https://github.com/KhronosGroup/Vulkan-Samples"
      ]
    ],
    "scenarios": [
      {
        "id": "vulkan-performance-and-portability-trace",
        "title": "Follow the checked calculation",
        "file": "vulkan_performance_and_portability.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){for(int n:{10,40,100})std::cout<<std::fixed<<std::setprecision(1)<<\"frames=\"<<n<<\" baseline_ms=\"<<2.2*n<<\" candidate_ms=\"<<20+1.7*n<<\"\\n\";\n std::vector<double> samples{2.4,2.0,2.1,8.0,2.2};std::sort(samples.begin(),samples.end());\n std::cout<<\"illustrative median_ms=\"<<samples[samples.size()/2]<<\" max_ms=\"<<samples.back()<<\"\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "frames=10 baseline_ms=22.0 candidate_ms=37.0\nframes=40 baseline_ms=88.0 candidate_ms=88.0\nframes=100 baseline_ms=220.0 candidate_ms=190.0\nillustrative median_ms=2.2 max_ms=8.0\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Explicit control creates opportunities and responsibilities, not automatic speed. Separate cold setup, warm processing, transfer, queueing and end-to-end latency. Feature fallbacks must preserve correctness before performance comparisons."
          },
          {
            "label": "Change",
            "detail": "A pipeline takes20ms to create. Warm per-frame work drops from2ms to1.5ms, with a further0.2ms transfer in both paths. Calculate total time for10 and100 frames, assuming the old path has zero setup. At what count does the new path break even?"
          },
          {
            "label": "Reason",
            "detail": "Old total is2.2N; new is20+1.7N milliseconds. At10 frames:22 versus37ms. At100:220 versus190ms. Equality isN=40; more than40 frames benefits under these assumptions. Queueing, overlap and tail latency are omitted and require measurement."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Explicit control creates opportunities and responsibilities, not automatic speed. Separate cold setup, warm processing, transfer, queueing and end-to-end latency. Feature fallbacks must preserve correctness before performance comparisons."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A pipeline takes20ms to create. Warm per-frame work drops from2ms to1.5ms, with a further0.2ms transfer in both paths. Calculate total time for10 and100 frames, assuming the old path has zero setup. At what count does the new path break even?"
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Old total is2.2N; new is20+1.7N milliseconds. At10 frames:22 versus37ms. At100:220 versus190ms. Equality isN=40; more than40 frames benefits under these assumptions. Queueing, overlap and tail latency are omitted and require measurement."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cross-api-memory-and-fences",
    "number": "11",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-23",
    "title": "Zero-copy needs four contracts",
    "subtitle": "Capabilities, format/layout, ownership and completion at every boundary",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-23 cross-api-memory-and-fences Zero-copy needs four contracts Capabilities, format/layout, ownership and completion at every boundary",
    "file": "cross_api_memory_and_fences.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){struct Contract{bool capability,layout,ownership,completion;};\n for(const auto c:std::array<Contract,3>{{{true,true,true,false},{true,false,true,true},{true,true,true,true}}})\n std::cout<<\"handoff=\"<<(c.capability&&c.layout&&c.ownership&&c.completion)<<\"\\n\";\n const std::uint64_t bytes=1920ull*1080*4;std::cout<<\"frame_bytes=\"<<bytes<<\" copy_bytes_per_s=\"<<bytes*2*30<<\"\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Shared memory is not shared synchronization. For each boundary, prove compatible handle type/device, format/layout, lifetime and completion. Count remaining conversions and copies explicitly.</p>",
    "understand": "<h3>Analogy: a shared notebook</h3><p>Two teams can hold the same notebook and still read half-written pages or disagree about what its columns mean. Memory sharing solves identity; layout defines interpretation; ownership defines who may modify/free; synchronization defines when the next access is valid. Zero-copy is a property of a particular path and measurement boundary, not a universal property of a board or FD.</p><h3>Build a capability matrix</h3><p>For each producer→consumer pair record device identity, handle type, external-memory import/export support, format, modifier, dimensions/strides and required usage. Vulkan external memory and semaphore support have separate queries and handle types. OpenCL external-memory/semaphore features are extensions, not universal core guarantees. GL/EGL image sharing and CUDA graphics or external-resource APIs have different supported combinations. An exported handle from one path is not automatically acceptable to every other API.</p><h3>Camera to EGL to CUDA</h3><p>For an Orin pipeline, obtain actual V4L2 plane descriptors and completion, import through a supported EGL path, then use the documented CUDA/EGL or graphics interop mechanism for that platform. Query whether the CUDA frame is a pointer/pitch representation or an array and use the appropriate access operation. Do not reinterpret a tiled image as a packed pointer. Keep camera buffer ownership until every CUDA/render consumer completes; only then requeue it. Exact support depends on format, allocation exporter, driver and JetPack/BSP, so use target evidence.</p><h3>External memory and synchronization</h3><p>Importing memory can have dedicated-allocation and size/alignment requirements, and some APIs consume an imported FD while others retain caller ownership. Record the rule for the exact handle and API; duplicate a handle only when its semantics permit and close each owned handle once. External semaphores/fences carry completion with their own import/export and temporary/permanent payload rules. Queue-family external ownership and image layouts may also need transitions. A host mutex cannot replace these device dependencies.</p><h3>Find the hidden cost</h3><p>Even when allocation bytes are shared, the consumer may need color conversion, detiling, synchronization or cache maintenance. A camera NV12→RGBA→NCHW FP16 preprocessing path can perform substantial memory traffic without a CPU memcpy. Count each read/write and identify which operations are fused. Compare a known-correct copy path with the shared path using identical frames, accuracy and timestamp boundaries. Track p95 latency, bandwidth and memory pressure, not only kernel duration.</p><h3>Failure diagnosis and fallback</h3><p>Wrong colors suggest range/matrix/plane order; diagonal tearing suggests stride/layout; intermittent old frames suggest completion or premature reuse; import failure suggests capability/usage/modifier mismatch. Use a tiny known pattern, log slot generation and retain the copy fallback. The model below blocks handoff until all four contracts hold and computes logical RGBA traffic. It does not perform DMA-BUF import or claim physical zero-copy; the worksheet asks for actual handle and fence observations on the target.</p>",
    "deep": "<h3>Analogy: a shared notebook</h3><p>Two teams can hold the same notebook and still read half-written pages or disagree about what its columns mean. Memory sharing solves identity; layout defines interpretation; ownership defines who may modify/free; synchronization defines when the next access is valid. Zero-copy is a property of a particular path and measurement boundary, not a universal property of a board or FD.</p><h3>Build a capability matrix</h3><p>For each producer→consumer pair record device identity, handle type, external-memory import/export support, format, modifier, dimensions/strides and required usage. Vulkan external memory and semaphore support have separate queries and handle types. OpenCL external-memory/semaphore features are extensions, not universal core guarantees. GL/EGL image sharing and CUDA graphics or external-resource APIs have different supported combinations. An exported handle from one path is not automatically acceptable to every other API.</p><h3>Camera to EGL to CUDA</h3><p>For an Orin pipeline, obtain actual V4L2 plane descriptors and completion, import through a supported EGL path, then use the documented CUDA/EGL or graphics interop mechanism for that platform. Query whether the CUDA frame is a pointer/pitch representation or an array and use the appropriate access operation. Do not reinterpret a tiled image as a packed pointer. Keep camera buffer ownership until every CUDA/render consumer completes; only then requeue it. Exact support depends on format, allocation exporter, driver and JetPack/BSP, so use target evidence.</p><h3>External memory and synchronization</h3><p>Importing memory can have dedicated-allocation and size/alignment requirements, and some APIs consume an imported FD while others retain caller ownership. Record the rule for the exact handle and API; duplicate a handle only when its semantics permit and close each owned handle once. External semaphores/fences carry completion with their own import/export and temporary/permanent payload rules. Queue-family external ownership and image layouts may also need transitions. A host mutex cannot replace these device dependencies.</p><h3>Find the hidden cost</h3><p>Even when allocation bytes are shared, the consumer may need color conversion, detiling, synchronization or cache maintenance. A camera NV12→RGBA→NCHW FP16 preprocessing path can perform substantial memory traffic without a CPU memcpy. Count each read/write and identify which operations are fused. Compare a known-correct copy path with the shared path using identical frames, accuracy and timestamp boundaries. Track p95 latency, bandwidth and memory pressure, not only kernel duration.</p><h3>Failure diagnosis and fallback</h3><p>Wrong colors suggest range/matrix/plane order; diagonal tearing suggests stride/layout; intermittent old frames suggest completion or premature reuse; import failure suggests capability/usage/modifier mismatch. Use a tiny known pattern, log slot generation and retain the copy fallback. The model below blocks handoff until all four contracts hold and computes logical RGBA traffic. It does not perform DMA-BUF import or claim physical zero-copy; the worksheet asks for actual handle and fence observations on the target.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-closure/README.md\">Open the practical companion</a> for OpenGL, shader compilation and Vulkan companions with explicit execution limits. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>A1920×1080 RGBA8 frame is processed at30fps. One extra full copy reads and writes it. Compute traffic, then explain why removing that copy still does not prove an entire NV12-to-network pipeline is zero-copy.</p><details><summary>Worked answer</summary><p>Frame size is8,294,400 bytes. One read plus one write at30fps is497,664,000 bytes/s, about497.7MB/s decimal, excluding bus/cache overhead. Color conversion, layout transformation, tensor packing or downstream copies can remain; define and measure each boundary.</p></details><h3>Target worksheet</h3><p>Python/native companion; run outside the browser C++ compiler. The README identifies observed software API checks and unexecuted target work.</p><details><summary>Read the companion README.md</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code># GPU graphics, Vulkan and HPC practical companion\n\nThe browser workbench executes twelve portable C++ contract/calculation models. The interactive diagrams are separate models, not GPU execution. This folder supplies actual API exercises and a target worksheet connecting them to camera/perception systems.\n\n## What ran at this checkpoint\n\n- **11 actual desktop OpenGL checks** on Mesa llvmpipe: odd-width RGB pack/unpack, mipmap generation, FBO output, depth rejection, alpha blending, PBO readback, uneven SSBO compute, compute-to-compute barrier and buffer orphan/update.\n- **9 actual EGL/OpenGL ES checks** on Mesa llvmpipe: EGL1.5 pbuffer/context, ES3.2 identity, known clear/readback pixel, actual GLSL ES300 fragment compilation and precision query.\n- **3 actual shaderc checks**: valid Vulkan GLSL compilation, SPIR-V magic and deliberate invalid-source rejection. A valid binary does not prove a compatible Vulkan pipeline/descriptor setup.\n- **21 host checks**, including numerical/layout boundaries and six independently checked CPU benchmark trials. Python timing is not a GPU benchmark.\n- `vulkan_compute.py` was attempted and failed at instance creation with **VkErrorIncompatibleDriver**. No device dispatch or validation-layer success is claimed. Its downstream host API path is source-reviewed, not execution-verified.\n\nAll 44 passing checks, implementation identities, source hashes and limits are in `../../project/gpu-closure/native-results.json`. Original GLSL and actual invalid-source diagnostic/SPIR-V are retained. A reported DMA-BUF extension is only a capability observation: no import was attempted.\n\n## Reproduce the observed software APIs\n\nUse an isolated environment. System requirements: EGL with a headless Mesa software renderer, a GLES3-capable implementation and `libshaderc.so.1`. Those system libraries and third-party wheels are not bundled.\n\n```bash\npython3 -m venv /tmp/fieldwork-gpu-env\n/tmp/fieldwork-gpu-env/bin/pip install moderngl==5.13.0 vulkan==1.3.275.1\n/tmp/fieldwork-gpu-env/bin/python native/gpu-closure/verify.py\n```\n\nRun from the website root. The verification script refreshes evidence files, so retain old evidence if comparing machines. This run used Python3.12.14, ModernGL5.13.0/glcontext3.1.0, Mesa25.0.7 and LLVM19.1.7 llvmpipe. It does not install system drivers, modify boards or publish anything.\n\nIndividual scripts:\n\n```bash\npython native/gpu-closure/gl_lab.py\npython native/gpu-closure/egl_es_lab.py\npython native/gpu-closure/shader_compile.py\n# On a machine with a usable Vulkan ICD:\npython native/gpu-closure/vulkan_compute.py\n# Only if the Khronos validation layer is installed:\npython native/gpu-closure/vulkan_compute.py --validation 2&gt;vulkan-validation.log\n```\n\nThe Vulkan companion deliberately uses Vulkan1.0 compute, a storage buffer, one descriptor binding and coherent host-visible memory. If that memory type is unavailable it rejects the configuration rather than silently treating non-coherent memory as coherent. Extend it using the flush/invalidate lesson. It compiles GLSL at runtime, runs 1003 values and expects `2*i+1` at every position. Cleanup waits for device completion and destroys dependent objects before backing allocations. Add a debug messenger and synchronization-validation configuration for richer target diagnostics; merely requesting a layer is not a clean-log certification.\n\n## Predict → modify → compare\n\n| Group | Meaningful change | Independent observation | Boundary |\n|---|---|---|---|\n| GPUX-13 | RGB width5→6, alignment1→4; reverse a row intentionally | Expected row bytes15/16 versus18/20; compare colored corners | Actual desktop GL pack/readback; no camera import |\n| GPUX-14 | Dispatch1003 values with64 invocations/group; chain two writes | Every output equals the CPU formula; final padding cannot write | GL SSBO/barrier executed; no async-readback speed claim |\n| GPUX-15 | Port a shader to ES300 and query mediump | Compile log plus reported range/precision; compare pixel error on mobile later | Actual software ES shader compile; no mobile power result |\n| GPUX-16 | Change NV12 plane pitch and offset in the model | Span must fit producer allocation; log actual attributes on a target | EGL pbuffer executed; image/native fence import not executed |\n| GPUX-17 | Request a missing queue capability or unavailable layer | Explicit rejection; retain validation messages on a usable ICD | Current Vulkan instance creation failed |\n| GPUX-18 | Use a nonzero aligned binding; add non-coherent fallback | Correct first/last values and sentinels after flush/wait/invalidate | Target Vulkan required |\n| GPUX-19 | Deliberately change storage descriptor to uniform in isolated run | Validation/interface diagnostic; restore and check all outputs | Shaderc valid/invalid compilation actually checked |\n| GPUX-20 | Add a second compute consumer and required write→read barrier | Synchronization validation plus independent final output | GL analogue executed; Vulkan target required |\n| GPUX-21 | Resize/minimize with2 frame slots and3 swapchain images | No stranded reset fence; no pending semaphore/resource reuse | Host state model only; WSI target required |\n| GPUX-22 | Separate cold pipeline creation from warm frames | Accuracy first, then median/tail wall and device intervals | Cost model plus CPU benchmark, no Vulkan speed claim |\n| GPUX-23 | Introduce a missing completion edge or wrong modifier | Reject handoff; record each import and ownership result | Four-contract model only; board/driver needed |\n| GPUX-24 | Vary workers/batch/NUMA placement and precision | Speedup, bytes, accuracy and joules/result under same boundary | CPU benchmark executed; distributed/power work target-only |\n\nDo not execute deliberately invalid Vulkan code in a production workload. A missing synchronization edge is undefined behavior; apparently correct output is not proof that it is safe. Keep the known-correct path for comparison.\n\n## Target worksheet: camera → GPU → display/inference\n\nFill with observed values, not assumed board marketing specifications.\n\n1. Record board/module/carrier, OS/BSP, GPU/driver/toolkit, API and shader versions, enabled extensions/features and exact source revision.\n2. Record camera width/height, fourcc, color matrix/range/chroma siting and timestamps with clock domain.\n3. For every plane record exporter, owned FD, offset, pitch, allocation size and modifier. Keep buffer-slot generation separate from the numeric FD.\n4. Query the consumer&#x27;s supported handle type, usage, format and modifiers. Keep a known-correct copy fallback.\n5. Record FD ownership before/after each import and the exact specification rule. EGL DMA-BUF import retains caller FD ownership; other API handle imports can differ.\n6. Name the producer completion object and the consumer wait. An import success is not a wait.\n7. Record EGLImage siblings, CUDA mapped-frame representation or Vulkan image layout/queue ownership, as applicable.\n8. Keep all resources alive until every consumer completes. Identify the last-use signal permitting V4L2 requeue.\n9. Check a four-corner pattern and known YUV colors before running live perception. Compare stride/origin/range conversions.\n10. Compare every numerical output against a CPU reference or accepted tolerance, including odd sizes, borders, empty work and final partial groups.\n11. Run validation/debug tooling for the actual APIs; retain diagnostic identifiers and zero-error logs after fixes. A log-free run is separate from algorithm correctness.\n12. For WSI, exercise resize/minimize/out-of-date acquisition, two frame slots and a different swapchain image count. Keep submit fences separate from presentation completion.\n13. Measure cold setup, warm CPU submission, device interval, copies/conversions and capture-to-result/display latency separately.\n14. Record repeated median/tail, dropped frames, memory use, accuracy and thermal state. Add measured energy only with a named instrument/source and interval.\n15. For HPC, record affinity/NUMA placement, operation/byte definitions, network/device topology and communication boundaries; compare fixed and scaled workloads separately.\n16. Replace each outstanding target item with actual evidence or retain it as unexecuted. Do not convert software-renderer results into physical GPU, zero-copy, mobile or distributed-performance claims.\n</code></pre></details>",
    "prerequisites": [
      "vulkan-performance-and-portability"
    ],
    "cards": [
      [
        "Can I close any FD immediately after import?",
        "Only according to that exact API/handle ownership contract; import semantics differ."
      ],
      [
        "What should a zero-copy claim include?",
        "The precise endpoints, shared allocation/handle evidence, supported layout, synchronization, remaining transformations and measurement boundary."
      ],
      [
        "A1920×1080 RGBA8 frame is processed at30fps. One extra full copy reads and writes it. Compute traffic, then explain why removing that copy still does not prove an entire NV12-to-network pipeline is zero-copy.",
        "Frame size is8,294,400 bytes. One read plus one write at30fps is497,664,000 bytes/s, about497.7MB/s decimal, excluding bus/cache overhead. Color conversion, layout transformation, tensor packing or downstream copies can remain; define and measure each boundary."
      ]
    ],
    "quiz": {
      "q": "A memory handle imported successfully. What is still required before consuming producer output?",
      "options": [
        "Only a CPU mutex",
        "Valid format/lifetime plus producer completion and visibility",
        "Nothing; import always waits"
      ],
      "answer": 1,
      "why": "Sharing storage does not establish every usage and synchronization contract."
    },
    "sources": [
      [
        "EGL1.5 specification",
        "https://registry.khronos.org/EGL/specs/eglspec.1.5.pdf"
      ],
      [
        "DMA-BUF import contract",
        "https://registry.khronos.org/EGL/extensions/EXT/EGL_EXT_image_dma_buf_import.txt"
      ],
      [
        "DMA-BUF modifiers",
        "https://registry.khronos.org/EGL/extensions/EXT/EGL_EXT_image_dma_buf_import_modifiers.txt"
      ],
      [
        "CUDA runtime graphics interop",
        "https://docs.nvidia.com/cuda/cuda-runtime-api/group__CUDART__INTEROP.html"
      ],
      [
        "Vulkan external memory",
        "https://docs.vulkan.org/guide/latest/extensions/external.html"
      ]
    ],
    "scenarios": [
      {
        "id": "cross-api-memory-and-fences-trace",
        "title": "Follow the checked calculation",
        "file": "cross_api_memory_and_fences.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){struct Contract{bool capability,layout,ownership,completion;};\n for(const auto c:std::array<Contract,3>{{{true,true,true,false},{true,false,true,true},{true,true,true,true}}})\n std::cout<<\"handoff=\"<<(c.capability&&c.layout&&c.ownership&&c.completion)<<\"\\n\";\n const std::uint64_t bytes=1920ull*1080*4;std::cout<<\"frame_bytes=\"<<bytes<<\" copy_bytes_per_s=\"<<bytes*2*30<<\"\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "handoff=0\nhandoff=0\nhandoff=1\nframe_bytes=8294400 copy_bytes_per_s=497664000\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Shared memory is not shared synchronization. For each boundary, prove compatible handle type/device, format/layout, lifetime and completion. Count remaining conversions and copies explicitly."
          },
          {
            "label": "Change",
            "detail": "A1920×1080 RGBA8 frame is processed at30fps. One extra full copy reads and writes it. Compute traffic, then explain why removing that copy still does not prove an entire NV12-to-network pipeline is zero-copy."
          },
          {
            "label": "Reason",
            "detail": "Frame size is8,294,400 bytes. One read plus one write at30fps is497,664,000 bytes/s, about497.7MB/s decimal, excluding bus/cache overhead. Color conversion, layout transformation, tensor packing or downstream copies can remain; define and measure each boundary."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Shared memory is not shared synchronization. For each boundary, prove compatible handle type/device, format/layout, lifetime and completion. Count remaining conversions and copies explicitly."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "A1920×1080 RGBA8 frame is processed at30fps. One extra full copy reads and writes it. Compute traffic, then explain why removing that copy still does not prove an entire NV12-to-network pipeline is zero-copy."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Frame size is8,294,400 bytes. One read plus one write at30fps is497,664,000 bytes/s, about497.7MB/s decimal, excluding bus/cache overhead. Color conversion, layout transformation, tensor packing or downstream copies can remain; define and measure each boundary."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "hpc-scaling-and-efficiency",
    "number": "12",
    "path": 4,
    "subject": "gpu",
    "topic": "GPUX-24",
    "title": "Scale useful work, not just device count",
    "subtitle": "Roofline, NUMA, vectorization, distributed costs and energy",
    "time": "30 min",
    "tag": "GPU · Execution and memory",
    "keywords": "GPUX-24 hpc-scaling-and-efficiency Scale useful work, not just device count Roofline, NUMA, vectorization, distributed costs and energy",
    "file": "hpc_scaling_and_efficiency.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double s=.1,n=8,intensity=2,bandwidth=100,peak=1000;\n std::cout<<std::fixed<<std::setprecision(6)<<\"amdahl=\"<<1/(s+(1-s)/n)<<\" gustafson=\"<<n-s*(n-1)<<\"\\n\";\n std::cout<<\"roofline_Gops_s=\"<<std::min(peak,intensity*bandwidth)<<\"\\n\";\n std::cout<<\"J_per_result_A=\"<<80.0/200<<\" B=\"<<100.0/300<<\"\\n\";}\n",
    "quick": "<h3>Recall in one minute</h3><p>Arithmetic intensity bounds a workload against compute and bandwidth ceilings. Amdahl bounds fixed-work speedup; Gustafson describes scaled work. Include communication, accuracy, tail latency and joules per useful result.</p>",
    "understand": "<h3>Analogy: workers and a narrow doorway</h3><p>Adding workers helps only while work and supplies reach them. A serial preparation desk, shared memory channel or network can become the doorway. The analogy misses overlap and heterogeneous stages, so write a measured timeline and a simple model before extrapolating. In ADAS, a faster batch throughput can still violate a single-frame deadline.</p><h3>Roofline with units</h3><p>Arithmetic intensity is useful operations divided by bytes moved across a named memory boundary. A bandwidth ceiling B multiplied by intensity I gives an operations-per-second ceiling; attainable performance is bounded by min(peak compute,B*I). Counting source loads is not the same as measuring DRAM bytes because caches reuse data. Precision, tensor-core eligibility, sparsity assumptions and operation counting affect peak claims. Raise intensity through reuse/fusion only if added storage, synchronization and accuracy tradeoffs remain acceptable.</p><h3>Amdahl and Gustafson</h3><p>With fixed serial fraction s and ideal speedup N of the rest, Amdahl gives1/(s+(1-s)/N). At s=0.1 and N=8, the ceiling is about4.706, not8. The infinite-N limit is10. Gustafson instead scales parallel work while keeping elapsed time roughly fixed; with serial fraction alpha measured in that scaled run, scaled speedup is N-alpha*(N-1). These are different workload questions, not contradictory laws or predictions that include all communication.</p><h3>CPU locality and vectorization</h3><p>On NUMA systems, first-touch allocation and thread placement influence which memory controller serves data. Pinning without matching memory placement can increase remote accesses. Use contiguous structure-of-arrays where it helps vector loads, verify alignment and aliasing assumptions, and inspect compiler vectorization reports. Reductions may change floating-point summation order. Compare against an accuracy tolerance and distribution, not exact equality blindly. On embedded unified memory, CPU and accelerators can still contend for shared bandwidth and power.</p><h3>Multiple devices and distributed work</h3><p>Data parallelism replicates a model and exchanges gradients or results; model/pipeline parallelism splits work and introduces transfers/dependencies between stages. Halo exchanges and collectives such as all-reduce have latency and bandwidth costs determined by topology and message size. Overlap communication only when independent work exists and buffers are safe. A second GPU may increase memory capacity without doubling throughput. Distributed benchmarks need per-rank configuration, synchronization boundaries and a failure/retry strategy.</p><h3>Efficiency and an honest benchmark</h3><p>Record hardware/driver/toolchain, affinity/NUMA policy, dataset, precision, batch size, warm-up, repeated wall time and output accuracy. For energy, integrate measured power over a defined interval or multiply average power by interval only when that average is meaningful. Joules/result is watts divided by results/second; a higher-power device can use less energy per result when sufficiently faster. Check thermal steady state and tail deadlines. The companion performs a host benchmark with a checksum, while the editable model uses explicit hypothetical ceilings rather than invented hardware performance.</p>",
    "deep": "<h3>Analogy: workers and a narrow doorway</h3><p>Adding workers helps only while work and supplies reach them. A serial preparation desk, shared memory channel or network can become the doorway. The analogy misses overlap and heterogeneous stages, so write a measured timeline and a simple model before extrapolating. In ADAS, a faster batch throughput can still violate a single-frame deadline.</p><h3>Roofline with units</h3><p>Arithmetic intensity is useful operations divided by bytes moved across a named memory boundary. A bandwidth ceiling B multiplied by intensity I gives an operations-per-second ceiling; attainable performance is bounded by min(peak compute,B*I). Counting source loads is not the same as measuring DRAM bytes because caches reuse data. Precision, tensor-core eligibility, sparsity assumptions and operation counting affect peak claims. Raise intensity through reuse/fusion only if added storage, synchronization and accuracy tradeoffs remain acceptable.</p><h3>Amdahl and Gustafson</h3><p>With fixed serial fraction s and ideal speedup N of the rest, Amdahl gives1/(s+(1-s)/N). At s=0.1 and N=8, the ceiling is about4.706, not8. The infinite-N limit is10. Gustafson instead scales parallel work while keeping elapsed time roughly fixed; with serial fraction alpha measured in that scaled run, scaled speedup is N-alpha*(N-1). These are different workload questions, not contradictory laws or predictions that include all communication.</p><h3>CPU locality and vectorization</h3><p>On NUMA systems, first-touch allocation and thread placement influence which memory controller serves data. Pinning without matching memory placement can increase remote accesses. Use contiguous structure-of-arrays where it helps vector loads, verify alignment and aliasing assumptions, and inspect compiler vectorization reports. Reductions may change floating-point summation order. Compare against an accuracy tolerance and distribution, not exact equality blindly. On embedded unified memory, CPU and accelerators can still contend for shared bandwidth and power.</p><h3>Multiple devices and distributed work</h3><p>Data parallelism replicates a model and exchanges gradients or results; model/pipeline parallelism splits work and introduces transfers/dependencies between stages. Halo exchanges and collectives such as all-reduce have latency and bandwidth costs determined by topology and message size. Overlap communication only when independent work exists and buffers are safe. A second GPU may increase memory capacity without doubling throughput. Distributed benchmarks need per-rank configuration, synchronization boundaries and a failure/retry strategy.</p><h3>Efficiency and an honest benchmark</h3><p>Record hardware/driver/toolchain, affinity/NUMA policy, dataset, precision, batch size, warm-up, repeated wall time and output accuracy. For energy, integrate measured power over a defined interval or multiply average power by interval only when that average is meaningful. Joules/result is watts divided by results/second; a higher-power device can use less energy per result when sufficiently faster. Check thermal steady state and tail deadlines. The companion performs a host benchmark with a checksum, while the editable model uses explicit hypothetical ceilings rather than invented hardware performance.</p><div class=\"callout\"><strong>From a model to an observation</strong><p>The editable C++ below runs a portable model. <a href=\"native/gpu-closure/README.md\">Open the practical companion</a> for OpenGL, shader compilation and Vulkan companions with explicit execution limits. The browser executes portable C++ models. Native results identify CPU/software implementations separately from physical GPUs.</p></div><h3>Predict → modify → verify</h3><p>With s=0.1 and8 workers calculate Amdahl speedup. A workload has intensity2 operations/byte, bandwidth100GB/s and peak1000GFLOP/s. Find the roofline bound. Compare200 results/s at80W with300 results/s at100W.</p><details><summary>Worked answer</summary><p>Speedup is4.705882. The memory ceiling is200Goperations/s, below peak1000, so the bound is200 under consistent operation definitions. Energy is0.4 versus0.333333 joules/result. The second is more energy-efficient but still needs deadline and accuracy checks.</p></details><h3>Practical source: verify.py</h3><p>Python/native companion; run outside the browser C++ compiler. The README identifies observed software API checks and unexecuted target work.</p><details><summary>Read the companion verify.py</summary><pre style=\"overflow:auto;max-width:100%;white-space:pre\"><code>&quot;&quot;&quot;Focused evidence; CPU contracts and real API/compiler checks are distinguished.&quot;&quot;&quot;\nimport pathlib,json,hashlib,platform,struct,subprocess,time,statistics,math\nfrom shader_compile import compile_shader\nfrom gl_lab import run as gl_run\nfrom egl_es_lab import run as es_run\nR=pathlib.Path(__file__).resolve().parents[2];N=pathlib.Path(__file__).parent;checks=[]\ndef check(name,ok):\n    if not ok:raise AssertionError(name)\n    checks.append(name)\n# Independent boundary oracles, not substitute GPU execution.\ncheck(&#x27;RGB width5 alignment4&#x27;,(5*3+3)//4*4==16)\ncheck(&#x27;RGB width6 alignment4&#x27;,(6*3+3)//4*4==20)\ncheck(&#x27;sRGB half light&#x27;,abs(1.055*.5**(1/2.4)-.055-.735356983)&lt;1e-8)\ncheck(&#x27;10-bit coordinate bound&#x27;,4096/(2*2**10)==2)\ncheck(&#x27;12-bit coordinate bound&#x27;,4096/(2*2**12)==.5)\ncheck(&#x27;NV12 padded allocation&#x27;,672*720==483840)\ncheck(&#x27;noncoherent lower bound&#x27;,70//64*64==64)\ncheck(&#x27;noncoherent upper bound&#x27;,math.ceil((70+100)/64)*64==192)\ncheck(&#x27;uneven dispatch domain&#x27;,math.ceil(1003/64)*64-1003==21)\ncheck(&#x27;one-wrap timestamp&#x27;,((10-250)&amp;255)*2==32)\ncheck(&#x27;copy traffic&#x27;,1920*1080*4*2*30==497664000)\ncheck(&#x27;Amdahl fixed workload&#x27;,abs(1/(.1+.9/8)-4.705882352941177)&lt;1e-12)\ncheck(&#x27;roofline bandwidth bound&#x27;,min(1000,2*100)==200)\ncheck(&#x27;setup break-even&#x27;,20/(2.2-1.7)&gt;39.99999 and 20/(2.2-1.7)&lt;40.00001)\ncheck(&#x27;energy comparison&#x27;,100/300&lt;80/200)\n# Host benchmark has independently checked sum; these are Python CPU timings.\nvalues=list(range(20000));expected=20000**2;samples=[]\nfor _ in range(6):\n    start=time.perf_counter_ns();out=[2*x+1 for x in values];duration=time.perf_counter_ns()-start\n    check(&#x27;CPU affine checksum run&#x27;+str(len(samples)),sum(out)==expected)\n    samples.append(duration/1e6)\ncompiled=compile_shader((N/&#x27;affine.comp&#x27;).read_text());check(&#x27;shaderc valid Vulkan GLSL&#x27;,compiled[&#x27;status&#x27;]==0)\ncheck(&#x27;SPIR-V binary magic&#x27;,struct.unpack_from(&#x27;&lt;I&#x27;,compiled[&#x27;spirv&#x27;])[0]==0x07230203)\n(R/&#x27;project/gpu-closure/affine.spv&#x27;).write_bytes(compiled[&#x27;spirv&#x27;])\nbad=compile_shader(&#x27;#version 450\\nthis is not valid GLSL;&#x27;);check(&#x27;shaderc deliberate invalid shader&#x27;,bad[&#x27;status&#x27;]!=0 and bool(bad[&#x27;log&#x27;]))\n(R/&#x27;project/gpu-closure/shader-invalid-build.txt&#x27;).write_text(bad[&#x27;log&#x27;])\ngl=gl_run();es=es_run()\nchecks+=[&#x27;OpenGL: &#x27;+x for x in gl[&#x27;checks&#x27;]]+[&#x27;GLES/EGL: &#x27;+x for x in es[&#x27;checks&#x27;]]\n# Attempt the actual target companion, retaining a failed capability result as NOT EXECUTED.\nresult=subprocess.run([__import__(&#x27;sys&#x27;).executable,str(N/&#x27;vulkan_compute.py&#x27;)],capture_output=True,text=True,timeout=30)\nif result.returncode==0:\n    vk={&#x27;executed&#x27;:True,&#x27;observation&#x27;:json.loads(result.stdout)}\nelse:\n    (R/&#x27;project/gpu-closure/vulkan-attempt.txt&#x27;).write_text(result.stderr)\n    vk={&#x27;executed&#x27;:False,&#x27;returncode&#x27;:result.returncode,&#x27;reason&#x27;:result.stderr.strip().splitlines()[-1] if result.stderr.strip() else &#x27;No diagnostic&#x27;}\n# No passed device-execution check is counted for a failed Vulkan attempt.\nrecord={&#x27;passed&#x27;:len(checks),&#x27;checks&#x27;:checks,&#x27;environment&#x27;:{&#x27;python&#x27;:platform.python_version(),&#x27;platform&#x27;:platform.platform()},&#x27;observations&#x27;:{&#x27;opengl&#x27;:gl,&#x27;gles_egl&#x27;:es,&#x27;shaderc&#x27;:{&#x27;compiled_bytes&#x27;:len(compiled[&#x27;spirv&#x27;]),&#x27;invalid_status&#x27;:bad[&#x27;status&#x27;]},&#x27;vulkan&#x27;:vk,&#x27;host_benchmark&#x27;:{&#x27;kind&#x27;:&#x27;Python CPU, warm first trial excluded&#x27;,&#x27;elements&#x27;:20000,&#x27;trials_ms&#x27;:samples[1:],&#x27;median_ms&#x27;:statistics.median(samples[1:]),&#x27;checksum&#x27;:expected,&#x27;gpu_speedup_claim&#x27;:False}},&#x27;not_executed&#x27;:[&#x27;Physical GPU and mobile tiler timing&#x27;,&#x27;CUDA tools/device execution&#x27;,&#x27;DMA-BUF/EGLImage/external-memory/fence import&#x27;,&#x27;Vulkan device dispatch/validation layers and WSI resize/presentation&#x27; if not vk[&#x27;executed&#x27;] else &#x27;Vulkan WSI/external-memory/presentation&#x27;,&#x27;Multi-GPU/distributed/NUMA/power measurements&#x27;,&#x27;Broad browser/offline/release checks&#x27;],&#x27;source_hashes&#x27;:{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in N.iterdir() if p.suffix in [&#x27;.py&#x27;,&#x27;.comp&#x27;,&#x27;.frag&#x27;,&#x27;.md&#x27;]}}\n(R/&#x27;project/gpu-closure/native-results.json&#x27;).write_text(json.dumps(record,indent=2));print(json.dumps(record,indent=2))\n</code></pre></details>",
    "prerequisites": [
      "cross-api-memory-and-fences"
    ],
    "cards": [
      [
        "Why can a memory-bound kernel ignore added FLOPs capacity?",
        "Its relevant byte traffic limits useful operations; improve reuse or bandwidth before expecting compute scaling."
      ],
      [
        "Amdahl versus Gustafson?",
        "Fixed total work versus scaled parallel work; identify which workload is being held constant."
      ],
      [
        "With s=0.1 and8 workers calculate Amdahl speedup. A workload has intensity2 operations/byte, bandwidth100GB/s and peak1000GFLOP/s. Find the roofline bound. Compare200 results/s at80W with300 results/s at100W.",
        "Speedup is4.705882. The memory ceiling is200Goperations/s, below peak1000, so the bound is200 under consistent operation definitions. Energy is0.4 versus0.333333 joules/result. The second is more energy-efficient but still needs deadline and accuracy checks."
      ]
    ],
    "quiz": {
      "q": "At2 operations/byte and100GB/s, ignoring other limits, the memory ceiling is?",
      "options": [
        "50Goperations/s",
        "1000Goperations/s",
        "200Goperations/s"
      ],
      "answer": 2,
      "why": "Multiply intensity by bandwidth and keep operation/byte units consistent."
    },
    "sources": [
      [
        "NERSC roofline performance model",
        "https://docs.nersc.gov/tools/performance/roofline/"
      ],
      [
        "OpenMP specification",
        "https://www.openmp.org/specifications/"
      ],
      [
        "MPI standards",
        "https://www.mpi-forum.org/docs/"
      ],
      [
        "CUDA best practices",
        "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/"
      ]
    ],
    "scenarios": [
      {
        "id": "hpc-scaling-and-efficiency-trace",
        "title": "Follow the checked calculation",
        "file": "hpc_scaling_and_efficiency.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n#include <memory>\n#include <stdexcept>\n#include <utility>\n#include <deque>\n#include <cstdint>\n#include <sstream>\n\nint main(){double s=.1,n=8,intensity=2,bandwidth=100,peak=1000;\n std::cout<<std::fixed<<std::setprecision(6)<<\"amdahl=\"<<1/(s+(1-s)/n)<<\" gustafson=\"<<n-s*(n-1)<<\"\\n\";\n std::cout<<\"roofline_Gops_s=\"<<std::min(peak,intensity*bandwidth)<<\"\\n\";\n std::cout<<\"J_per_result_A=\"<<80.0/200<<\" B=\"<<100.0/300<<\"\\n\";}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "amdahl=4.705882 gustafson=7.300000\nroofline_Gops_s=200.000000\nJ_per_result_A=0.400000 B=0.333333\n",
        "steps": [
          {
            "label": "Contract",
            "detail": "Arithmetic intensity bounds a workload against compute and bandwidth ceilings. Amdahl bounds fixed-work speedup; Gustafson describes scaled work. Include communication, accuracy, tail latency and joules per useful result."
          },
          {
            "label": "Change",
            "detail": "With s=0.1 and8 workers calculate Amdahl speedup. A workload has intensity2 operations/byte, bandwidth100GB/s and peak1000GFLOP/s. Find the roofline bound. Compare200 results/s at80W with300 results/s at100W."
          },
          {
            "label": "Reason",
            "detail": "Speedup is4.705882. The memory ceiling is200Goperations/s, below peak1000, so the bound is200 under consistent operation definitions. Energy is0.4 versus0.333333 joules/result. The second is more energy-efficient but still needs deadline and accuracy checks."
          },
          {
            "label": "Boundary",
            "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
          }
        ],
        "frames": [
          {
            "expression": "Contract",
            "objects": [
              {
                "name": "State",
                "detail": "Arithmetic intensity bounds a workload against compute and bandwidth ceilings. Amdahl bounds fixed-work speedup; Gustafson describes scaled work. Include communication, accuracy, tail latency and joules per useful result."
              }
            ]
          },
          {
            "expression": "Change",
            "objects": [
              {
                "name": "State",
                "detail": "With s=0.1 and8 workers calculate Amdahl speedup. A workload has intensity2 operations/byte, bandwidth100GB/s and peak1000GFLOP/s. Find the roofline bound. Compare200 results/s at80W with300 results/s at100W."
              }
            ]
          },
          {
            "expression": "Reason",
            "objects": [
              {
                "name": "State",
                "detail": "Speedup is4.705882. The memory ceiling is200Goperations/s, below peak1000, so the bound is200 under consistent operation definitions. Energy is0.4 versus0.333333 joules/result. The second is more energy-efficient but still needs deadline and accuracy checks."
              }
            ]
          },
          {
            "expression": "Boundary",
            "objects": [
              {
                "name": "State",
                "detail": "Real portable C++ output; physical measurements, OS tracing and GPU/video APIs require the separate companion environment."
              }
            ]
          }
        ]
      }
    ]
  }
]);
