(function(){
window.STUDIO_DATA.lessons.push(...[
  {
    "id": "pixel-formats",
    "number": "13",
    "path": 2,
    "subject": "camera",
    "topic": "ISP-04",
    "title": "The bytes need a contract.",
    "subtitle": "Trace RGB, UYVY and NV12 samples, then separate memory layout from color meaning.",
    "time": "35 min",
    "tag": "Camera · Image contracts",
    "keywords": "ISP-04 UYVY YUYV NV12 NV21 RGB BGR chroma subsampling planes stride pitch range BT601 BT709 ROI DMA-BUF color",
    "file": "pixel_formats.cpp",
    "quick": "<h2>Five questions before reading a frame</h2><p><strong>Which format? Which plane? Which pitch? Which color convention? Which owner?</strong> Think of an image as a warehouse: the address finds a box, while its label tells you what the contents mean. A correct address with the wrong label still gives the wrong result.</p><div class=\"table-wrap\"><table><tr><th>8-bit format</th><th>Visible bytes for even W,H</th><th>Sharing</th></tr><tr><td>RGB</td><td>3WH</td><td>Three channel samples per pixel</td></tr><tr><td>UYVY</td><td>2WH</td><td>U,Y0,V,Y1; chroma shared horizontally</td></tr><tr><td>NV12</td><td>1.5WH</td><td>Full Y plane, interleaved UV plane at half width/height in chroma pairs</td></tr></table></div><p>These are visible payload counts, not universal allocation sizes. Row padding, plane alignment and tiling change storage. Y′CbCr conversion also needs matrix and range metadata.</p>",
    "understand": "<h2>Start with one pixel, not a whole API</h2><p>Our synthetic image is 4×4. Coordinates are zero-based, x increases right and y down. The byte diagram labels each stored sample and marks the bytes needed for your selected pixel. Padding is deliberately visible. None of the byte labels is a physical device address.</p><h3>Interleaved RGB: three neighboring samples</h3><p>With RGB8 and pitch 14, pixel (2,1) starts at byte 1×14+2×3=20. Its channels occupy 20,21,22. BGR has a different channel interpretation even though its size and addressing pattern look identical. RGBA adds another component. A row stride measured in bytes must not be passed to an API expecting element strides.</p><h3>UYVY: two pixels in one four-byte group</h3><p>In the group U,Y0,V,Y1, x=0 and x=1 have separate luma but the same chroma pair. The group start is y×pitch+4×floor(x/2); the selected luma is at group+1+2×(x mod 2). At pitch 10, pixel (2,1) uses Y at 15, U at 14 and V at 16. Confusing UYVY with YUYV produces plausible byte counts and very wrong colors.</p><h3>NV12: two logical planes</h3><p>Our linear NV12 example gives both planes pitch 6. The Y plane occupies 24 bytes including padding; UV begins at byte 24 and has two rows. Pixel (2,1) reads Y at 8, U at 26 and V at 27. Pixel (3,0) shares that chroma pair. There are 24 visible bytes but 36 allocated bytes.</p><p>For this bounded layout, Y offset=y×Ypitch+x, and UV offset=UVbase+floor(y/2)×UVpitch+2×floor(x/2). Our lab deliberately requires even dimensions. For a real device, use the format's negotiated dimensions, offsets, pitches and allocated lengths. Do not generalize this linear formula to tiled NV12, packed RAW or a format with different bit placement.</p><h3>Color is another contract</h3><p>Y′ is a luma signal derived from nonlinear RGB components; it is not interchangeable with linear-light luminance. U/V here mean Cb/Cr. For the lesson's 8-bit limited-range conversion, normalize Y′ with (Y−16)/219 and chroma with (C−128)/224. The full-range mode uses Y/255 and (C−128)/255. Neutral chroma is 128 in this model.</p><p>Switching BT.601 to BT.709 changes the matrix. Switching limited to full changes the scale and offset. Neither switch alone performs a complete color-space conversion, including transfer functions and primaries. The swatch clips and rounds only at display output; it is an arithmetic demonstration, not a color-managed reference monitor.</p><h3>Run a controlled failure</h3><ol><li>Read the NV12 offsets by hand, then check the lab.</li><li>Set padding to zero and compare allocation sizes.</li><li>Select adjacent pixels and watch which chroma addresses stay shared.</li><li>Set Y=16, U=V=128: limited range displays black; full range does not.</li><li>Run the C++ program. Change its selected coordinate and explain which addresses should change before running again.</li></ol>",
    "deep": "<h2>From a byte buffer to a production interface</h2><p>Carry format, per-plane base/length/pitch, dimensions, crop origin, color metadata, timestamp and lifetime/completion information together. V4L2's single/multi-planar API distinction is not simply the number of color components. A format can contain multiple color planes in one contiguous allocation; non-contiguous variants such as NV12M need separate plane descriptions. A DMA-BUF file descriptor is an allocation handle, not proof that the CPU can dereference a linear pointer or that the GPU has finished writing.</p><h3>Crop without losing chroma phase</h3><p>An RGB ROI can offset its origin while keeping the parent pitch. For subsampled chroma, an odd x/y crop may begin between the chroma sample positions assumed by a naïve new NV12 view. Preserve the original origin and chroma siting, or explicitly resample into a new agreed representation. Even-aligned crops simplify the teaching layout. Simply rounding every origin down silently shifts the crop's color information.</p><h3>Conversion and normalization are different</h3><p>Decode the sample layout, reconstruct chroma under the chosen convention, convert color, resize/crop, order channels, then apply the model's numeric transform and tensor packing. Operations may be fused into one implementation, but their logical contract remains. The next tensor lesson shows (byte/255−mean)/std. A model trained on a different range or order needs that exact preprocessing, not whichever normalization seems standard.</p><h3>Ownership and optimization</h3><p>Keep the captured allocation alive until its last reader completes. A zero-copy import can remove a transport copy while a color conversion still writes a distinct tensor. Fuse conversion, normalization and packing only after a readable reference agrees on channel values, border rules and rounding. Measure end-to-end latency and memory traffic on the actual target; fewer source lines or allocations are not a speed measurement.</p><h3>Tests that catch real image bugs</h3><p>Use black/white/neutral chroma, saturated samples, distinct row/column ramps, different U/V values, nonzero padding and boundary coordinates. Reject short planes and out-of-range reads. Check padding sentinels separately from visible pixels. Compare the first diverging stage: decoded samples → RGB → resized values → model tensor. A final model confidence alone cannot diagnose a format bug.</p><p><strong>Interview:</strong> “Why is the image green?” Check channel order, U/V order, matrix/range, pitch and crop phase. “Why is only the second row wrong?” Inspect row stride before tuning the network. This lesson covers linear 8-bit teaching formats; full ISP tuning and hardware-specific surfaces remain separate topics.</p><p><a href=\"#/learn/tensor-layout\">Continue the image-to-model path: Shape is not storage. →</a></p>",
    "quiz": {
      "q": "In our 4×4 NV12 frame, Y pitch=UV pitch=6 and UV base=24. Which bytes supply pixel (2,1)?",
      "options": [
        "Y=8, U=26, V=27",
        "Y=6, U=20, V=21",
        "Y=8, U=32, V=33"
      ],
      "answer": 0,
      "why": "Y is 1×6+2=8. Chroma row floor(1/2)=0 and pair floor(2/2)=1 give 24+0×6+2=26 and 27."
    },
    "cards": [
      [
        "Why does 1.5WH not always equal NV12 allocation size?",
        "It counts visible 8-bit samples for the even-size layout. Pitch, plane alignment and format-specific storage can require more bytes."
      ],
      [
        "UYVY versus YUYV?",
        "Both can be packed 4:2:2, but component byte order differs. Never infer the order from the total size."
      ],
      [
        "Does NV12 specify BT.601 or BT.709?",
        "The sample layout does not by itself fully specify color interpretation. Read matrix, range and transfer metadata."
      ],
      [
        "What must an ROI preserve?",
        "Parent stride, owner/lifetime, valid extent and correct origin; subsampled chroma additionally needs its phase/siting handled."
      ],
      [
        "Does zero-copy mean no conversion?",
        "No. Sharing/importing an allocation and transforming its samples are different operations."
      ]
    ],
    "sources": [
      [
        "Linux: packed YUV formats",
        "https://docs.kernel.org/userspace-api/media/v4l/pixfmt-packed-yuv.html"
      ],
      [
        "Linux: planar YUV formats",
        "https://docs.kernel.org/userspace-api/media/v4l/pixfmt-yuv-planar.html"
      ],
      [
        "Linux: color metadata",
        "https://docs.kernel.org/userspace-api/media/v4l/colorspaces-defs.html"
      ],
      [
        "Linux: color encoding details",
        "https://docs.kernel.org/userspace-api/media/v4l/colorspaces-details.html"
      ]
    ],
    "prerequisites": [
      "buffer-layout",
      "gpu-handoff"
    ],
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <cstddef>\n#include <iostream>\n#include <vector>\n\n// Deliberately bounded, linear 8-bit NV12; not a tiled/DMA buffer API.\nstruct NV12View {\n    const std::vector<unsigned char>& bytes;\n    std::size_t width, height, y_pitch, uv_pitch, uv_base;\n    bool valid() const {\n        // Tiny educational bounds make the subsequent arithmetic bounded.\n        if (!width || !height || width > 4096 || height > 4096 || width % 2 || height % 2)\n            return false;\n        if (y_pitch < width || uv_pitch < width || y_pitch > 8192 || uv_pitch > 8192)\n            return false;\n        if (uv_base < height * y_pitch || uv_base > bytes.size()) return false;\n        return height / 2 * uv_pitch <= bytes.size() - uv_base;\n    }\n    bool sample(std::size_t x, std::size_t y, std::array<int,3>& out) const {\n        if (!valid() || x >= width || y >= height) return false;\n        const auto yi = y * y_pitch + x;\n        const auto ci = uv_base + (y / 2) * uv_pitch + 2 * (x / 2);\n        out = {bytes[yi], bytes[ci], bytes[ci+1]};\n        return true;\n    }\n};\nstd::array<int,3> bt601_limited(int y, int u, int v) {\n    const double yy = (y - 16) / 219.0, cb = (u - 128) / 224.0, cr = (v - 128) / 224.0;\n    const double r = yy + 1.402 * cr, b = yy + 1.772 * cb;\n    const double g = (yy - .299 * r - .114 * b) / .587;\n    auto byte = [](double x) { return static_cast<int>(std::lround(std::clamp(x * 255, 0.0, 255.0))); };\n    return {byte(r), byte(g), byte(b)};\n}\nint main() {\n    constexpr std::size_t width=4, height=4, pitch=6, uv_base=pitch*height;\n    std::vector<unsigned char> bytes(uv_base+pitch*(height/2), 238);\n    for (std::size_t y=0; y<height; ++y)\n        for (std::size_t x=0; x<width; ++x) bytes[y*pitch+x]=100;\n    for (std::size_t y=0; y<height/2; ++y)\n        for (std::size_t x=0; x<width; x+=2) {\n            bytes[uv_base+y*pitch+x]=90; bytes[uv_base+y*pitch+x+1]=180;\n        }\n    NV12View frame{bytes,width,height,pitch,pitch,uv_base};\n    std::array<int,3> a{},b{};\n    if (!frame.sample(2,1,a) || !frame.sample(3,0,b)) return 1;\n    const auto rgb=bt601_limited(a[0],a[1],a[2]);\n    std::cout << \"NV12 offsets \" << 1*pitch+2 << ' ' << uv_base+2 << ' ' << uv_base+3 << '\\n';\n    std::cout << \"YUV \" << a[0] << ' ' << a[1] << ' ' << a[2] << '\\n';\n    std::cout << \"RGB \" << rgb[0] << ' ' << rgb[1] << ' ' << rgb[2] << '\\n';\n    std::cout << \"shared chroma \" << std::boolalpha << (a[1]==b[1] && a[2]==b[2]) << '\\n';\n    // UYVY pair = U,Y0,V,Y1. Both pixels share U/V; their luma differs.\n    const std::array<int,4> uyvy{90,100,180,120};\n    std::cout << \"UYVY luma \" << uyvy[1] << ' ' << uyvy[3] << '\\n';\n    auto invalid=frame; invalid.uv_base=bytes.size();\n    std::cout << \"bad plane rejected \" << !invalid.valid() << '\\n';\n    std::cout << \"bad coordinate rejected \" << !frame.sample(4,0,a) << '\\n';\n    bool padding=true;\n    for (std::size_t row=0; row<6; ++row) for(std::size_t i=4;i<pitch;++i) padding=padding && bytes[row*pitch+i]==238;\n    std::cout << \"padding unchanged \" << padding << '\\n';\n    return frame.valid() && !invalid.valid() && padding ? 0 : 1;\n}\n"
  },
  {
    "id": "tensor-layout",
    "number": "14",
    "path": 3,
    "subject": "ai",
    "topic": "AI-01",
    "title": "Shape is not storage.",
    "subtitle": "Separate axes, addresses, values and device placement before debugging an inference input.",
    "time": "35 min",
    "tag": "AI · From pixels to operators",
    "keywords": "AI-01 tensor shape rank dtype device NCHW NHWC transpose reshape contiguous strides view broadcast normalization channel mean standard deviation",
    "file": "tensor_layout.cpp",
    "quick": "<h2>A tensor has more than a shape</h2><p>Write down <strong>axis meanings, dimensions, dtype, strides, device and ownership</strong>. Think of a spreadsheet whose labels and walking order can change independently of its cells. The analogy explains indexing; a real tensor may also live on a device or use a specialized storage format.</p><pre><code>NCHW contiguous: offset = ((n*C + c)*H + y)*W + x\nNHWC contiguous: offset = ((n*H + y)*W + x)*C + c\nGeneral strided view: offset = base_offset + sum(index[i] * stride[i])</code></pre><p>These strides count elements. Multiply by element size only when calculating byte addresses. Reshape changes a shape interpretation; it does not mean “transpose channels.”</p>",
    "understand": "<h2>Name each axis</h2><p>A scalar has rank 0 and one value; a vector rank 1; a matrix rank 2. Tensor rank is the number of axes, not matrix rank in linear algebra. Shape [2,3,4] has rank 3 and 24 elements. A dimension of length one still contributes an axis. “Batch” says which examples share one call; “channel” says which features are stored at a spatial location. A video might use N,T,C,H,W, but there is no universal rule that axis 1 must be time.</p><h3>One six-pixel image</h3><p>Our source is H=2, W=3, C=3 RGB. Pixel (1,0) has channels [25,85,145]. In HWC storage its red sample is element 3. In contiguous CHW it becomes element 1. A reshape-only interpretation reads source[1]=80, proving that matching element counts is insufficient.</p><p>Use the lab's layout switch: the selected channel value stays the same while its address changes. Switch RGB/BGR: the source channel changes. Switch normalization off to inspect raw values. The lab displays each array in linear storage order; rows in that drawing are not necessarily image rows.</p><h3>Shape and stride together</h3><p>Contiguous [N,C,H,W]=[1,3,2,3] has element strides [18,6,3,1]. Contiguous [1,2,3,3] NHWC has [18,9,3,1]. A 2×3 row-major matrix has strides [3,1]. A transpose view can have shape [3,2] and strides [1,3] over the same six elements. Its coordinate (2,1) reaches element 5. The C++ example changes a value through that borrowed view and observes the original storage change.</p><h3>Views versus new storage</h3><p>In PyTorch, transpose/permute views can share storage while becoming non-contiguous. A contiguous materialization may copy. reshape may return a view or copy, so do not use its name as an ownership test. Inspect stride/contiguity and the relevant API contract. In plain C++, the lesson's lambda is a deliberately bounded borrowed view; it does not retain its array owner after scope exit.</p><h3>Normalize the intended channel</h3><p>The example uses (v/255−mean[c])/std[c], with invented means [.5,.4,.3] and stds [.25,.2,.1]. Red 25 becomes about −1.607843. Those are demonstration constants. Training/export metadata must determine real constants, order, dtype and whether normalization is already in the model. Some library APIs express scaling as (input−mean)×scale; use the mean's units correctly when translating formulas.</p><h3>Broadcasting can succeed and still be wrong</h3><p>Common array broadcasting aligns trailing axes. Compatible lengths are equal or one; missing leading axes act as length one. For NCHW, a per-channel mean should have shape [1,C,1,1]. A bare [C] vector aligns to W. If W=C=3, the operation can succeed but subtract a different mean from each column. Test a tensor whose dimensions and values expose this mistake.</p>",
    "deep": "<h2>Memory and numeric type are separate constraints</h2><p>Element count times bytes per element estimates a contiguous payload, not every allocator/workspace cost. A [1,3,480,640] tensor has 921,600 elements: FP32 uses 3,686,400 payload bytes; FP16 uses 1,843,200. Quantized INT8 needs a scale/zero-point interpretation; casting a float to a byte is not a complete quantizer. Host and device tensors with identical shapes need explicit access/transfer/synchronization contracts.</p><h3>Axis operations without mystery</h3><div class=\"table-wrap\"><table><tr><th>Operation</th><th>Question</th><th>Common mistake</th></tr><tr><td>reshape</td><td>How are elements grouped into dimensions?</td><td>Expecting it to reorder HWC into CHW</td></tr><tr><td>transpose / permute</td><td>Which axis is named first, second…?</td><td>Assuming the result is physically contiguous</td></tr><tr><td>unsqueeze / squeeze</td><td>Add/remove a length-one axis?</td><td>Dropping the batch or channel axis unintentionally</td></tr><tr><td>broadcast</td><td>Which singleton values repeat logically?</td><td>Normalizing width instead of channels</td></tr><tr><td>copy / contiguous materialization</td><td>Do we need a new storage layout?</td><td>Hiding an expensive copy in every frame</td></tr></table></div><p>A broadcast can be represented using zero strides: many logical indices then refer to the same stored value. Arbitrary in-place writes through overlapping views are not a safe substitute for allocating distinct output. The UI's strides are conventional contiguous strides; it does not claim to visualize every framework memory format.</p><h3>Design a preprocessing oracle</h3><p>Create a tiny RGB ramp with distinct channel values. Check source byte order, crop/resize result, channel permutation, normalization and output stride separately. Then compare the complete produced tensor against a reference using maximum absolute error and a justified tolerance. Test equal-sized axes as well as unequal-sized axes: an accidental broadcast can hide behind equality. Check whether the network expects NCHW logical axes even when an implementation chooses channels-last physical storage.</p><h3>Optimize with a measurable contract</h3><p>One fused conversion can write each output element once. Start with explicit loops like the example, then replace them with supported vectorized/library/device code and compare every output. Include preprocessing and transfers in a real latency measurement; optimizing only the network while inserting a hidden reorder can lose the gain.</p><p><strong>Interview:</strong> a tensor's shape tells you which coordinates exist; its strides tell you where they map; its dtype tells you how to interpret the stored bits. Device, ownership and completion tell you whether the current consumer may read them. These are complementary facts.</p><p><a href=\"#/learn/convolution\">Continue the image-to-model path: A filter is a repeated calculation. →</a></p>",
    "quiz": {
      "q": "A tensor is NCHW [1,3,2,3]. What happens when a length-3 mean vector is broadcast using trailing-axis rules?",
      "options": [
        "It necessarily normalizes the three channels.",
        "It aligns with width and may silently normalize columns.",
        "It must fail because rank differs."
      ],
      "answer": 1,
      "why": "Trailing alignment pairs the vector with W=3. Use a channel-shaped mean such as [1,3,1,1] and test values, not just dimensions."
    },
    "cards": [
      [
        "Rank versus size?",
        "Rank is the number of axes. Size/numel is their product; a rank-0 scalar still contains one value."
      ],
      [
        "Is reshape an HWC→CHW conversion?",
        "No. A shape reinterpretation does not perform the required axis permutation and contiguous reorder."
      ],
      [
        "Can a transpose share storage?",
        "Yes. A strided view can swap axis interpretation without moving values; it may be non-contiguous."
      ],
      [
        "NCHW per-channel normalization shape?",
        "[1,C,1,1], under trailing-axis broadcasting. [C] aligns to width."
      ],
      [
        "Why inspect dtype and device?",
        "Shape alone neither gives the byte size/numeric interpretation nor guarantees host-readable storage."
      ],
      [
        "Does a view keep data alive?",
        "That depends on its framework/owner contract. A raw C++ borrowed view does not extend the owner’s lifetime."
      ]
    ],
    "sources": [
      [
        "PyTorch: tensor views",
        "https://docs.pytorch.org/docs/2.15/tensor_view.html"
      ],
      [
        "PyTorch: broadcasting",
        "https://docs.pytorch.org/docs/2.15/notes/broadcasting.html"
      ],
      [
        "OpenCV: DNN preprocessing API",
        "https://docs.opencv.org/4.13.0/d6/d0f/group__dnn.html"
      ]
    ],
    "prerequisites": [
      "pixel-formats"
    ],
    "code": "#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\nint main() {\n    constexpr int H=2,W=3,C=3;\n    std::array<double,H*W*C> hwc{},chw{};\n    for(int y=0;y<H;++y) for(int x=0;x<W;++x) for(int c=0;c<C;++c)\n        hwc[(y*W+x)*C+c]=20+60*c+20*y+5*x;\n    // A permutation copies into this new contiguous buffer; reshaping does not.\n    for(int y=0;y<H;++y) for(int x=0;x<W;++x) for(int c=0;c<C;++c)\n        chw[(c*H+y)*W+x]=hwc[(y*W+x)*C+c];\n    constexpr int y=0,x=1,c=0;\n    const int from=(y*W+x)*C+c, to=(c*H+y)*W+x;\n    std::cout << \"source \" << from << \" destination \" << to << '\\n';\n    std::cout << \"correct \" << chw[to] << \" reshape-only \" << hwc[to] << '\\n';\n    const std::array<double,3> mean{.5,.4,.3},stddev{.25,.2,.1};\n    std::cout << std::fixed << std::setprecision(3);\n    std::cout << \"normalized \" << (chw[to]/255.0-mean[c])/stddev[c] << '\\n';\n    // Borrowed transpose of a 2x3 matrix: shape 3x2, strides 1,3.\n    std::array<int,6> storage{0,1,2,3,4,5};\n    auto transposed = [&](int row,int col)->int& { return storage[row+3*col]; };\n    std::cout << \"transpose(2,1) \" << transposed(2,1) << '\\n';\n    transposed(1,0)=99;\n    std::cout << \"alias changed storage[1] \" << storage[1] << '\\n';\n    // NCHW [1,3,2,3]: a length-3 trailing vector aligns to W, not C.\n    constexpr int channel=1,column=2;\n    std::cout << \"channel mean \" << mean[channel] << \" wrong trailing mean \" << mean[column] << '\\n';\n    bool same=true;\n    for(int yy=0;yy<H;++yy) for(int xx=0;xx<W;++xx) for(int cc=0;cc<C;++cc)\n        same=same && chw[(cc*H+yy)*W+xx]==hwc[(yy*W+xx)*C+cc];\n    std::cout << \"permutation preserved values \" << std::boolalpha << same << '\\n';\n    return same && storage[1]==99 ? 0 : 1;\n}\n"
  },
  {
    "id": "convolution",
    "number": "15",
    "path": 3,
    "subject": "ai",
    "topic": "AI-18",
    "title": "A filter is a repeated calculation.",
    "subtitle": "Inspect each multiply–accumulate, then change stride, dilation, channels and groups.",
    "time": "35 min",
    "tag": "AI · From pixels to operators",
    "keywords": "AI-18 convolution correlation kernel stride padding dilation grouped depthwise pointwise separable receptive field MAC parameter 1D 2D 3D",
    "file": "convolution.cpp",
    "quick": "<h2>Learn the window once</h2><p>A filter is like a small stencil you repeatedly place over a signal. Multiply matching samples and weights, add across the kernel and connected input channels, then optionally add a bias. A filter bank repeats this with different weights to produce output channels. The stencil analogy does not mean each output is an independent learned parameter: weights are shared across positions.</p><pre><code>effective_kernel = dilation * (kernel_size - 1) + 1\noutput = floor((input + pad_before + pad_after - effective_kernel) / stride) + 1\nweights = Cout * (Cin / groups) * Kh * Kw\nMACs = N * Hout * Wout * weights   // dense count, no bias additions</code></pre><p>Apply the shape formula separately to each spatial axis. Check that groups divides both channel counts. “Convolution” layers commonly implement cross-correlation, without flipping the spatial kernel.</p>",
    "understand": "<h2>One output is a dot product</h2><p>Choose one output cell in the experiment. The footprint shows its input coordinates. The step control exposes every sample, weight, product and running sum. A zero-padding sample contributes zero. A dilated kernel leaves gaps between sampled positions; the gaps do not add trainable weights. Input values and weights are intentionally tiny fixed patterns, so arithmetic stays inspectable.</p><h3>Stride, padding and dilation ask different questions</h3><p>Stride determines how far the next output window moves. Padding extends the coordinate domain around the original signal. Dilation determines spacing between the kernel's own taps. A 3-tap kernel with dilation 2 spans 5 positions while retaining only 3 taps. In 2D a 3×3 dilated kernel spans a 5×5 footprint but uses 9 spatial weights per connected input channel.</p><p>For H=W=5, K=3, dilation=1, padding=1 per side and stride=2: output=floor((5+2−3)/2)+1=3. With Cin=Cout=4 and groups=2, there are 4×2×3×3=72 weights and 3×3×72=648 dense MACs at batch one. The supplied C++ source uses this case. The interactive lab starts at a smaller two-channel stride-one case; its controls and metrics state its own configuration.</p><h3>Channels are reductions, not spatial directions</h3><p>For an ordinary dense convolution, each output channel combines all input channels. The kernel tensor has one spatial kernel for each connected input/output-channel pair. The same output pixel can therefore combine multiple input feature maps. It is incorrect to count only K×K multiplications when Cin is larger than one.</p><h3>Groups partition connectivity</h3><p>Groups=1 is dense connectivity. Groups=2 splits input and output channels into two disjoint sets. An output in one group cannot read the other group's input channels. The native example changes input channel zero and checks that the other group's output is unchanged. Set groups equal to Cin and Cout equal to a multiple of Cin for a depthwise convolution; the multiplier controls how many output channels each input channel produces.</p><h3>Pointwise and separable operations</h3><p>A dense 1×1 convolution mixes channels at each position. It can change channel count and, with stride, spatial sampling. Depthwise followed by pointwise convolution separates spatial filtering from channel mixing. With Cin=32, Cout=64, K=3 and multiplier one, dense weights=18,432; depthwise+pointwise weights=288+2,048=2,336, ignoring biases. This changes the parameterization and does not represent every dense kernel exactly. Fewer MACs do not guarantee lower device latency.</p><h3>Correlation versus mathematical convolution</h3><p>Cross-correlation uses the kernel in its listed order. Mathematical convolution reverses it along each convolved axis. Symmetric kernels can hide the difference. Test an asymmetric kernel or an impulse. Learned layers can learn either orientation, but replacing a fixed filter without respecting orientation can change the result.</p>",
    "deep": "<h2>Use the same reasoning in 1D and 3D</h2><p>For a waveform [N,C,L], slide along L and sum over connected channels and kernel taps. For a volume/video [N,C,D,H,W], add a depth/time loop and a Kd factor to the weight count. Cin is still a feature axis, not an extra spatial dimension. A causal 1D filter needs asymmetric padding chosen to avoid future samples; a generic symmetric “same” pad is not automatically causal.</p><h3>“Same” needs an explicit convention</h3><p>Valid uses no padding. For a common SAME rule, target output is ceil(input/stride). Total pad=max((output−1)×stride+effective_kernel−input,0). Odd padding cannot be divided equally: SAME_UPPER puts the extra element at the end, SAME_LOWER at the beginning. Record the model operator/version and actual pad tuple. Our lab uses explicit equal padding and floor output sizing; it is not silently selecting a framework's SAME mode.</p><h3>Receptive field and jump</h3><p>For a sequential stack, start with receptive span r=1 and sample jump j=1. A layer updates r←r+(Keff−1)×j, then j←j×stride. A 3×3 stride-two layer gives r=3,j=2. A following 3×3 stride-one layer gives r=7,j=2. Dilation increases the span through Keff. This is the theoretical footprint; gaps, boundaries and learned influence can make effective information coverage different. Skip branches require aligning their coordinate origins as well as sizes.</p><h3>Two meanings of separable</h3><p>A spatially separable 2D kernel can factor into a column and row filter, reducing a K×K spatial operation to K+K taps per appropriate channel path. For example, the outer product [1,2,1]ᵀ[1,2,1] yields a separable smoothing kernel. This is different from depthwise separable convolution, which factors spatial filtering and channel mixing. Do not treat the two names as identical architecture claims.</p><h3>Correctness before kernel speed</h3><p>Check a scalar reference on impulses, all-ones input, asymmetric kernels, uneven sizes, boundary padding, dilation and grouped channel isolation. Compare actual tensor axes, not just flattened arrays. The step table and the separate C++ loops are numerical teaching implementations. They do not execute CUDA, cuDNN, OpenCL or TensorRT. Native libraries may use transformed algorithms, fused operations and different accumulation order.</p><p>With floating point, select a tolerance that reflects precision and operation count; exact equality is appropriate only for cases where the arithmetic warrants it. Benchmark warm-up, allocation, copies, batch size and synchronization consistently. Parameter count, FLOP convention and measured latency are different quantities: one MAC is often reported as two FLOPs, but state your counting rule.</p><p><strong>Interview:</strong> derive output shape from the last valid window start; derive weights from channel connectivity; derive MACs by multiplying work per output by output count. This reconstructs the formulas instead of memorizing disconnected numbers.</p><p><a href=\"#/learn/pooling\">Continue the image-to-model path: Choose what survives a window. →</a></p>",
    "quiz": {
      "q": "Cin=4, Cout=4, groups=2 and a 3×3 kernel without bias: how many weights?",
      "options": [
        "36",
        "72",
        "144"
      ],
      "answer": 1,
      "why": "Each output channel connects to Cin/groups=2 input channels. Four outputs × two inputs × nine spatial taps = 72."
    },
    "cards": [
      [
        "Stride versus dilation?",
        "Stride moves output-window origins. Dilation spaces the taps within one kernel."
      ],
      [
        "Effective size for K=3,D=2?",
        "2×(3−1)+1=5. The kernel still has three taps per spatial axis."
      ],
      [
        "Depthwise versus pointwise?",
        "Depthwise filters each input channel separately (possibly with a multiplier). Dense pointwise 1×1 mixes channels."
      ],
      [
        "Parameter count with groups?",
        "Cout×(Cin/groups)×Kh×Kw; add Cout if there is one bias per output channel."
      ],
      [
        "Does SAME always preserve input dimensions?",
        "With stride greater than one, a common SAME rule targets ceil(input/stride). Padding placement remains part of the contract."
      ],
      [
        "Does fewer MACs prove faster inference?",
        "No. Memory traffic, scheduling, fusion, operator support and hardware utilization also matter."
      ]
    ],
    "sources": [
      [
        "ONNX: Conv operator and versions",
        "https://onnx.ai/onnx/operators/onnx__Conv.html"
      ],
      [
        "PyTorch: Conv2d cross-correlation and connectivity",
        "https://docs.pytorch.org/docs/2.15/generated/torch.nn.Conv2d.html"
      ],
      [
        "Dumoulin & Visin: convolution arithmetic",
        "https://arxiv.org/abs/1603.07285"
      ]
    ],
    "prerequisites": [
      "tensor-layout",
      "network"
    ],
    "code": "#include <algorithm>\n#include <iostream>\n#include <numeric>\n#include <vector>\nstruct Shape { int h=5,w=5,ci=4,co=4,k=3,s=2,d=1,p=1,g=2; };\nbool convolve(const std::vector<int>& x, const Shape& a, std::vector<int>& out) {\n    // Small explicit limits keep this teaching implementation's integer arithmetic safe.\n    if(a.h<1||a.h>12||a.w<1||a.w>12||a.ci<1||a.ci>8||a.co<1||a.co>8||\n       a.k<1||a.k>5||a.s<1||a.s>4||a.d<1||a.d>3||a.p<0||a.p>3||a.g<1||\n       a.ci%a.g||a.co%a.g||x.size()!=static_cast<std::size_t>(a.ci*a.h*a.w)) return false;\n    if (!std::all_of(x.begin(), x.end(), [](int v){ return v >= -100 && v <= 100; })) return false;\n    const int effective=a.d*(a.k-1)+1;\n    if(a.h+2*a.p<effective || a.w+2*a.p<effective) return false;\n    const int oh=(a.h+2*a.p-effective)/a.s+1,ow=(a.w+2*a.p-effective)/a.s+1;\n    out.assign(a.co*oh*ow,0);\n    for(int o=0;o<a.co;++o) for(int y=0;y<oh;++y) for(int xx=0;xx<ow;++xx) {\n        int sum=0, first=(o/(a.co/a.g))*(a.ci/a.g);\n        for(int c=first;c<first+a.ci/a.g;++c) for(int ky=0;ky<a.k;++ky) for(int kx=0;kx<a.k;++kx) {\n            const int iy=y*a.s-a.p+ky*a.d,ix=xx*a.s-a.p+kx*a.d;\n            if(iy<0||iy>=a.h||ix<0||ix>=a.w) continue;\n            const int weight=(o+(c-first)+ky+kx)%3-1;\n            sum+=x[(c*a.h+iy)*a.w+ix]*weight; // cross-correlation: no spatial flip\n        }\n        out[(o*oh+y)*ow+xx]=sum;\n    }\n    return true;\n}\nint main() {\n    Shape a;\n    std::vector<int> x(a.ci*a.h*a.w),out,changed;\n    for(std::size_t i=0;i<x.size();++i) x[i]=static_cast<int>(i%9)-4;\n    if(!convolve(x,a,out)) return 1;\n    const int effective=a.d*(a.k-1)+1,oh=(a.h+2*a.p-effective)/a.s+1,ow=(a.w+2*a.p-effective)/a.s+1;\n    const int weights=a.co*(a.ci/a.g)*a.k*a.k;\n    std::cout << \"output \" << a.co << ' ' << oh << ' ' << ow << '\\n';\n    std::cout << \"weights \" << weights << \" dense MACs \" << weights*oh*ow << '\\n';\n    std::cout << \"first channel\";\n    for(int i=0;i<oh*ow;++i) std::cout << ' ' << out[i];\n    std::cout << '\\n';\n    for(int i=0;i<a.h*a.w;++i) x[i]+=5; // perturb only input channel 0\n    if(!convolve(x,a,changed)) return 1;\n    bool isolated=std::equal(out.begin()+(a.co/a.g)*oh*ow,out.end(),changed.begin()+(a.co/a.g)*oh*ow);\n    std::cout << \"other group unchanged \" << std::boolalpha << isolated << '\\n';\n    auto bad=a;bad.g=3;\n    std::cout << \"bad group rejected \" << !convolve(x,bad,changed) << '\\n';\n    return isolated ? 0 : 1;\n}\n"
  },
  {
    "id": "pooling",
    "number": "16",
    "path": 3,
    "subject": "ai",
    "topic": "AI-19",
    "title": "Choose what survives a window.",
    "subtitle": "Compare max, mean and min; trace gradients, ties, padding and adaptive windows.",
    "time": "35 min",
    "tag": "AI · From pixels to operators",
    "keywords": "AI-19 max average min global adaptive pooling backward gradient ties indices unpool Lp stochastic pooling padding count include pad",
    "file": "pooling.cpp",
    "quick": "<h2>Pooling is a lossy summary</h2><p>Imagine reporting one number from each neighborhood. Max reports the strongest response; average reports the mean; min reports the smallest. These answer different questions and discard different information. Pooling usually has no learned filter weights, but its window and stride still change geometry.</p><pre><code>max: keep an extremum; route gradient to a selected winner\naverage: sum values / declared denominator; distribute gradient\nglobal average: average all spatial positions per example/channel\nadaptive: derive windows from a requested output shape</code></pre><p>Never initialize a max reduction to zero when inputs may be negative. Padding is not automatically a real zero-valued sample for every reduction.</p>",
    "understand": "<h2>A four-number example you can check</h2><p>The first 2×2 window contains [−4,−2,−3,6]. Its maximum is 6, minimum −4 and average −0.75. Switch the operation in the lab without changing the input. The output grid lets you select a different window; the gradient grid answers how that selected output changes when each input changes.</p><h3>Backward routing</h3><p>With a unique max winner and upstream gradient 1, that winner receives 1 and other inputs receive 0. For average over four real values, each receives 1/4. With upstream gradient g, multiply those contributions by g. If overlapping windows use the same input, the full backward pass adds contributions from every output; the lab intentionally isolates one output so you can see one contribution.</p><h3>Ties are a real boundary</h3><p>Equal maxima form a nondifferentiable point. This model chooses the first row-major winner using a strict greater-than comparison. Another implementation's tie/index rules must be checked rather than assumed. Finite-difference gradient checks should avoid ties when validating the unique-winner derivative. Min routes analogously to a minimum; it is included for comparison rather than presented as a default CNN design choice.</p><h3>Padding changes a denominator</h3><p>At a top-left padded 2×2 window containing just real value −4, average excluding padding is −4/1=−4. Including three zero pad values gives −4/4=−1. The valid input gradient is correspondingly 1 or 1/4. Max should keep −4 when padding is excluded (equivalently use negative infinity in the appropriate mathematical model); treating padding as zero would invent a larger value.</p><h3>Global pooling</h3><p>Global average collapses each H×W feature map to one number per channel and example. It does not normally average across batch or channel. It can feed a classifier while supporting different spatial sizes. It loses location information: two images with rearranged but equal channel values can have the same global average. This is a tradeoff, not an automatic substitute for spatial features in localization tasks.</p><h3>Adaptive windows</h3><p>Choose target side 3 for a 4×4 input. Along one axis our adaptive rule uses start=floor(i×4/3) and end=ceil((i+1)×4/3), giving [0,2), [1,3), [2,4). Adjacent windows overlap. Setting target one gives global pooling. “Adaptive” fixes the output geometry; it does not mean the pooling weights are trained. The fixed-kernel controls are inactive in meaning while the lab is in adaptive mode.</p>",
    "deep": "<h2>Keep the information-loss argument concrete</h2><p>Max-pool indices record where selected values came from. An unpool operation can scatter those retained values back to recorded positions and fill other positions under its contract. It cannot recover all discarded values. The C++ example reconstructs zero at an original −4 position. Repeated indices from overlapping windows also require an explicit collision rule; unpooling is not a general inverse.</p><h3>Output rounding is part of the operator</h3><p>The ordinary floor formula matches convolution geometry with the pooling kernel and its supported dilation. A ceil mode may add an edge window, but windows beginning entirely in right/bottom padding can be excluded. Read the exact operator version instead of changing floor to ceil and assuming all border behavior follows. This lab deliberately implements floor sizing, dilation one and explicit symmetric padding; it does not emulate every framework mode.</p><h3>Other summaries and their limits</h3><p>An Lp summary measures a norm-like magnitude over a window; for example, (sum |x|<sup>p</sup>)<sup>1/p</sup>. Some definitions average before taking the root, so state the normalization. Large p emphasizes large magnitudes. Signed-value handling and zero derivatives need an explicit definition. Stochastic pooling can sample a position with probabilities proportional to nonnegative activations; a zero total needs a fallback. Its stochastic training path and deterministic inference approximation must be specified. Neither is the same as randomly dropping arbitrary tensor values.</p><h3>Pooling versus strided convolution</h3><div class=\"table-wrap\"><table><tr><th>Operation</th><th>Weights</th><th>What changes?</th></tr><tr><td>Max / average pooling</td><td>No learned filter bank</td><td>Summarizes each window, usually per channel</td></tr><tr><td>Strided convolution</td><td>Learned kernel</td><td>Filters, mixes connected channels and subsamples</td></tr><tr><td>Antialiased downsampling</td><td>Declared low-pass filter</td><td>Reduces high frequencies before sampling more sparsely</td></tr></table></div><p>Pooling does not guarantee translation invariance. A one-pixel shift can move a feature across a window boundary and change the result. Average pooling supplies a box-filter effect under a particular geometry, but this is not an ideal low-pass filter for every reduction. The next lesson makes aliasing visible.</p><h3>Verification and use</h3><p>Use all-negative windows, exact ties, one-element windows, border padding, non-divisible adaptive targets and overlapping windows. Verify average gradients by finite differences and max/min gradients away from ties. Check indices and axis order independently from values. For a deployed network, preserve the model's average denominator and output-size rules through export and optimization.</p><p><strong>Interview:</strong> explain the selected output, the information that is lost, the gradient recipient and the border contract. Those four facts distinguish a usable understanding from merely naming max pooling.</p><p><a href=\"#/learn/resampling\">Continue the image-to-model path: Fewer pixels can tell a different story. →</a></p>",
    "quiz": {
      "q": "A padded average-pool window has one real value −4 and three padding positions. What are exclude-padding and include-padding outputs?",
      "options": [
        "−4 and −1",
        "−1 and −4",
        "0 and −4"
      ],
      "answer": 0,
      "why": "Excluding padding divides by one real sample. Including the three zero padding positions divides by four. A max reduction must not invent a zero winner here."
    },
    "cards": [
      [
        "Max pooling gradient?",
        "For a unique winner, route upstream gradient to that input; add contributions if several windows share it."
      ],
      [
        "What happens at a tie?",
        "Max/min is nondifferentiable there. State the implementation’s winner/index convention; this lab uses first row-major."
      ],
      [
        "Average include-padding effect?",
        "The denominator can include padded positions, reducing valid-input contributions at the border."
      ],
      [
        "Is max unpool an inverse?",
        "No. Indices allow sparse placement of retained values, but discarded values remain unknown."
      ],
      [
        "What is adaptive pooling?",
        "It derives window boundaries from a requested output shape; windows can overlap."
      ],
      [
        "Does pooling ensure shift invariance?",
        "No. A shift can change which window contains a feature and which values are summarized."
      ]
    ],
    "sources": [
      [
        "ONNX: AveragePool",
        "https://onnx.ai/onnx/operators/onnx__AveragePool.html"
      ],
      [
        "ONNX: MaxPool",
        "https://onnx.ai/onnx/operators/onnx__MaxPool.html"
      ],
      [
        "PyTorch: AdaptiveAvgPool2d",
        "https://docs.pytorch.org/docs/2.15/generated/torch.nn.AdaptiveAvgPool2d.html"
      ],
      [
        "Zeiler & Fergus: stochastic pooling research",
        "https://arxiv.org/abs/1301.3557"
      ]
    ],
    "prerequisites": [
      "convolution"
    ],
    "code": "#include <array>\n#include <iomanip>\n#include <iostream>\nint main() {\n    const std::array<double,16> x{-4,-2,-2,-5,-3,6,6,-1,-8,2,4,3,-7,-6,1,0};\n    std::array<double,4> maxima{},averages{};\n    std::array<int,4> indices{};\n    for(int oy=0;oy<2;++oy) for(int ox=0;ox<2;++ox) {\n        const int out=oy*2+ox; int best=(2*oy)*4+2*ox; double sum=0;\n        for(int ky=0;ky<2;++ky) for(int kx=0;kx<2;++kx) {\n            const int i=(2*oy+ky)*4+2*ox+kx;\n            if(x[i]>x[best]) best=i; // strict > keeps the first row-major tie\n            sum+=x[i];\n        }\n        maxima[out]=x[best];indices[out]=best;averages[out]=sum/4;\n    }\n    std::cout << \"max\";for(auto v:maxima) std::cout << ' ' << v;std::cout << '\\n';\n    std::cout << \"indices\";for(auto v:indices) std::cout << ' ' << v;std::cout << '\\n';\n    std::cout << std::fixed << std::setprecision(2);\n    std::cout << \"average\";for(auto v:averages) std::cout << ' ' << v;std::cout << '\\n';\n    // Corner 2x2 window with top/left padding contains one real sample x[0].\n    std::cout << \"corner avg exclude \" << x[0] << \" include \" << x[0]/4 << '\\n';\n    std::cout << \"corner max \" << x[0] << \" wrong zero-pad max \" << 0 << '\\n';\n    std::array<double,16> grad{};grad[indices[0]]=1;\n    std::cout << \"selected max gradient index \" << indices[0] << \" value \" << grad[indices[0]] << '\\n';\n    // Unpool scatters selected values; discarded information cannot be recovered.\n    std::array<double,16> sparse{};\n    for(int i=0;i<4;++i) sparse[indices[i]]=maxima[i];\n    std::cout << \"unpool original[0] \" << x[0] << \" reconstructed[0] \" << sparse[0] << '\\n';\n    // Adaptive output length 3 from input length 4: floor start, ceil end.\n    std::cout << \"adaptive intervals\";\n    for(int i=0;i<3;++i) std::cout << \" [\" << i*4/3 << ',' << ((i+1)*4+2)/3 << ')';\n    std::cout << '\\n';\n    return indices[0]==5 && maxima[0]==6 ? 0 : 1;\n}\n"
  },
  {
    "id": "resampling",
    "number": "17",
    "path": 3,
    "subject": "ai",
    "topic": "AI-20",
    "title": "Fewer pixels can tell a different story.",
    "subtitle": "See aliasing, compare coordinate conventions, and carry resize metadata back to detections.",
    "time": "35 min",
    "tag": "AI · From pixels to operators",
    "keywords": "AI-20 resize resampling nearest bilinear bicubic area antialias aliasing Nyquist half pixel align corners letterbox transposed convolution pixel shuffle",
    "file": "resampling.cpp",
    "quick": "<h2>Resizing has two separate decisions</h2><p><strong>Where do output samples look in the source, and how do they combine nearby values?</strong> Think of photographing a striped fence with fewer pixels: the stripes can vanish or become a false wider pattern. Interpolation supplies values at chosen coordinates; antialiasing controls what frequencies survive downsampling.</p><pre><code>asymmetric source coordinate = destination / scale\nhalf-pixel source coordinate = (destination + 0.5) / scale - 0.5\nalign-corners = destination * (input_size - 1) / (output_size - 1)</code></pre><p>The last formula needs a defined size-one special case. Nearest also needs a rounding rule. Matching only output dimensions does not establish matching preprocessing.</p>",
    "understand": "<h2>Make aliasing impossible to overlook</h2><p>The lab begins with a 6×6 alternating checkerboard. Select every second row and column using asymmetric/floor nearest sampling and all output values become zero. Shift the checkerboard by one pixel and they all become one. Both inputs have mean 0.5. Averaging each exact 2×2 block yields 0.5 in both cases. The new constant pattern is created by sampling, not by a change in the scene.</p><h3>Sampling and frequency</h3><p>For an ideally band-limited signal, reconstruction requires a sampling rate above twice its highest frequency, with appropriate reconstruction assumptions. A sampled image is already finite and affected by optics, sensor response and noise. Before reducing sample density, suppress content above the new representable band. A practical filter has a transition band and a sharpness/aliasing tradeoff; saying “use bilinear” is not a complete frequency specification.</p><h3>Nearest, bilinear, bicubic and area</h3><p>Nearest chooses one sample and is useful for categorical labels when its coordinate/rounding rule matches the task. Bilinear combines the four surrounding 2D samples with separable linear weights. Bicubic uses a wider cubic neighborhood with a parameter/border convention and can overshoot. Area-style reduction integrates/averages source support; the exact footprint matters for non-integer ratios. Our area demonstration is intentionally only exact 6×6→3×3 box averaging.</p><p>For the exact 2× checkerboard reduction, half-pixel bilinear also yields 0.5. This special alignment does not make unfiltered bilinear adequate for arbitrarily large reductions. Our 6→9 upsampling option shows interpolation without creating new independent scene detail.</p><h3>Half-pixel coordinates by hand</h3><p>At destination x=1 in a 6→9 resize, scale=1.5, so half-pixel source x=(1.5/1.5)−0.5=0.5. Bilinear takes equal weights from source positions zero and one along that axis. For the first destination sample, the coordinate can be negative; the lab clamps each boundary neighbor. Other border modes can produce different results.</p><h3>Letterbox is resize plus padding</h3><p>A 640×480 image fitted into 640×640 retains a 640×480 resized image and adds 80 rows above and below. A source edge-coordinate box [100,50,300,200] becomes [100,130,300,280]. Recover the source by subtracting the padding and dividing by the recorded x/y resize factors. The C++ example prints this round trip.</p><p>When resized integer dimensions are rounded, store the actual rw/w and rh/h ratios, plus left/top padding, rather than reconstructing everything later from a nominal scale. Clip boxes only under an explicit output-coordinate contract. Crop offsets, distortion correction and orientation changes must also be included in a real transform chain.</p>",
    "deep": "<h2>Upsampling blocks are different operators</h2><p>A transposed convolution is the transpose of the corresponding linear convolution mapping under specified shapes and boundaries, not an inverse that restores lost information. One useful construction inserts spaces between samples and applies a learned filter with a defined alignment. Uneven overlap can produce checkerboard artifacts. Output padding selects among shape possibilities in relevant APIs; it is not a command to append meaningful predicted content.</p><p>Resize-convolution first applies an explicit resize and then a learned convolution. This separates geometric sampling from filtering, but changes the architecture. Pixel shuffle rearranges channels into spatial positions: [N,C×r²,H,W] becomes [N,C,rH,rW] for a 2D scale r under a specified index order. It does not itself create values or learn interpolation. A preceding convolution can learn the values that will be rearranged.</p><h3>Keep labels and image values distinct</h3><p>Interpolating class IDs can invent nonexistent labels; nearest is often appropriate for hard label maps, while probability maps may have different interpolation and renormalization needs. Depth, masks, flow and keypoints each carry their own geometric/value conventions. Resizing an optical-flow field requires scaling displacement units as well as moving samples.</p><h3>Debugging a detector shifted by a few pixels</h3><p>Check resize coordinate mode, nearest rounding, crop origin, integer rounding of resized dimensions, asymmetric padding and continuous-edge versus pixel-center box conventions. Compare a coordinate grid and synthetic boxes before interpreting real detections. Use impulses and checkerboards to expose alignment and aliasing differences, then check task accuracy on representative data.</p><h3>What is implemented here</h3><p>The interactive and C++ exercises cover a bounded resize/aliasing demonstration and a letterbox round trip. Bicubic, general-ratio area filtering, transposed convolution and pixel shuffle are explained as connections; their full executable operator labs remain follow-on work in AI-20. No measured image-quality or device-performance claim is made.</p><p><strong>Interview:</strong> upsampling increases the number of stored samples; it does not by itself recover scene information removed by earlier sampling. Downsampling changes the representable frequency band, so coordinate and filter contracts both matter.</p>",
    "quiz": {
      "q": "Why does a one-pixel checkerboard shift change nearest 2× downsampling from all zeros to all ones?",
      "options": [
        "The original image mean changed.",
        "The sparse sampling selects a different phase of an unresolved pattern.",
        "Nearest always adds brightness."
      ],
      "answer": 1,
      "why": "Both source patterns have mean 0.5. Sampling every second position selects one phase, aliasing the high-frequency checkerboard into a constant."
    },
    "cards": [
      [
        "Interpolation versus antialiasing?",
        "Interpolation combines samples at chosen coordinates. Antialiasing suppresses frequencies that would fold into false patterns after downsampling."
      ],
      [
        "Why record actual letterbox metadata?",
        "Integer resize rounding and asymmetric padding can make a reconstructed nominal transform differ from the one used."
      ],
      [
        "Is transposed convolution an inverse?",
        "No. It is a transposed linear mapping under a shape contract; lost information is not generally recoverable."
      ],
      [
        "What does pixel shuffle do?",
        "It rearranges channel values into spatial positions according to a defined mapping; it does not itself learn or synthesize values."
      ],
      [
        "Can bilinear resize a hard class-ID mask safely?",
        "It can invent intermediate IDs. Choose a rule that preserves the target’s semantics, usually nearest for hard labels."
      ]
    ],
    "sources": [
      [
        "ONNX: Resize coordinate and filtering modes",
        "https://onnx.ai/onnx/operators/onnx__Resize.html"
      ],
      [
        "Dumoulin & Visin: transposed convolution arithmetic",
        "https://arxiv.org/abs/1603.07285"
      ],
      [
        "Shi et al.: sub-pixel convolution research",
        "https://arxiv.org/abs/1609.05158"
      ]
    ],
    "prerequisites": [
      "pooling",
      "camera"
    ],
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\nint main() {\n    constexpr int phase=0; // change to 1: nearest aliases to the opposite constant\n    std::array<double,36> x{};\n    for(int y=0;y<6;++y) for(int c=0;c<6;++c) x[y*6+c]=(y+c+phase)%2;\n    double near_sum=0,area_sum=0;\n    for(int y=0;y<3;++y) for(int c=0;c<3;++c) {\n        near_sum+=x[(2*y)*6+2*c];\n        area_sum+=(x[2*y*6+2*c]+x[2*y*6+2*c+1]+x[(2*y+1)*6+2*c]+x[(2*y+1)*6+2*c+1])/4;\n    }\n    std::cout << std::fixed << std::setprecision(3);\n    std::cout << \"nearest mean \" << near_sum/9 << \" area mean \" << area_sum/9 << '\\n';\n    const double src=(1+.5)*6/9-.5; // destination x=1 for 6 -> 9 half-pixel resize\n    std::cout << \"half-pixel source x \" << src << '\\n';\n    // Explicit letterbox contract; boxes use continuous edge coordinates.\n    const int w=640,h=480,dw=640,dh=640;\n    const double r=std::min(double(dw)/w,double(dh)/h);\n    const int rw=static_cast<int>(std::lround(w*r)),rh=static_cast<int>(std::lround(h*r));\n    const int left=(dw-rw)/2,top=(dh-rh)/2;\n    const double sx=double(rw)/w,sy=double(rh)/h;\n    const double x0=100,y0=50,x1=300,y1=200;\n    const std::array<double,4> box{x0*sx+left,y0*sy+top,x1*sx+left,y1*sy+top};\n    std::cout << \"resized \" << rw << ' ' << rh << \" padding \" << left << ' ' << top << '\\n';\n    std::cout << \"model box\";for(auto v:box) std::cout << ' ' << v;std::cout << '\\n';\n    std::cout << \"original box \" << (box[0]-left)/sx << ' ' << (box[1]-top)/sy << ' ' << (box[2]-left)/sx << ' ' << (box[3]-top)/sy << '\\n';\n    return std::abs(area_sum/9-.5)<1e-12 ? 0 : 1;\n}\n"
  }
]);
})();
