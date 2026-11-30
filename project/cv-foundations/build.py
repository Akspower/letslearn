"""Authoritative companion authoring source. Run native verify.py before this builder."""
import pathlib,json,subprocess,tempfile,hashlib,html
R=pathlib.Path(__file__).resolve().parents[2];report=json.loads((R/'project/cv-foundations/native-results.json').read_text());lessons=[];fixtures=[]
HEADER='#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n'
def block(title,text):return '<h3>'+html.escape(title)+'</h3><p>'+html.escape(text)+'</p>'
def add(topic,id,title,subtitle,prior,quick,sections,practice,answer,cards,quiz,sources,code,steps):
    code=HEADER+'\n'+code.strip()+'\n';file=id.replace('-','_')+'.cpp';(R/'examples'/file).write_text(code)
    with tempfile.TemporaryDirectory() as td:
        exe=pathlib.Path(td)/'run';subprocess.run(['g++','-std=c++17','-O2','-Wall','-Wextra','-pedantic',str(R/'examples'/file),'-o',str(exe)],check=True,capture_output=True,text=True)
        out=subprocess.run([str(exe)],check=True,capture_output=True,text=True,timeout=10).stdout
    intro=''.join(block(a,b) for a,b in sections)
    lab='<div class="callout"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs actual CPU OpenCV filtering, morphology, feature matching and geometric transforms. <a href="native/cv-foundations/README.md">Native lab instructions</a> · <a href="native/cv-foundations/verify.py" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div>'
    practicehtml=block('Predict → modify → verify',practice)+'<details><summary>Worked answer</summary><p>'+answer+'</p></details>'
    trace=dict(id=id+'-trace',title='Follow the checked calculation',file=file,code=code,standard='c++17',note='Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.',output=out,steps=[dict(label=a,detail=b) for a,b in steps],frames=[dict(expression=a,objects=[dict(name='State',detail=b)]) for a,b in steps])
    lessons.append(dict(id=id,number=str(1+len(lessons)),path=3,subject='vision',topic=topic,title=title,subtitle=subtitle,time='30 min',tag='CV · Foundations',keywords=topic+' '+id+' '+title+' '+subtitle,file=file,code=code,quick=block('Recall in one minute',quick),understand=intro,deep=intro+lab+practicehtml,prerequisites=[prior] if prior else [],cards=cards+[[practice,answer]],quiz=dict(q=quiz[0],options=quiz[1],answer=0,why=quiz[2]),sources=sources,scenarios=[trace]))
    fixtures.append(dict(id=id,file=file,standard='c++17',output=out,sha256=hashlib.sha256(code.encode()).hexdigest()))
add('CV-01','pixel-neighborhoods','A pixel gets meaning from its neighbors.','Coordinates, channels, signed filters, border rules and separable computation.',None,
'Use image[y,x], with x right and y down. Define channel order, stride, output dtype, kernel anchor and border rule. Correlation does not reverse the kernel; convolution does. A rank-one kernel can be evaluated as two 1D filters.',[
('Analogy: a movable measuring stencil','A stencil weighs the brightness under several openings. Move it one pixel and repeat. This explains locality and weights, but not camera physics: values may be gamma-encoded, clipped or noisy. Filtering cannot recover detail that the sensor never measured.'),
('Coordinates, channels and row stride','For an H×W image, integer pixel centers have x in [0,W−1] and y in [0,H−1]. Arrays usually index row y before column x; OpenCV Point uses (x,y), and Size uses (width,height). For interleaved bytes, address = base + y×row_stride + x×channels + channel. A cv::Mat ROI may share a larger parent, so step can exceed width×channels. Read rows through ptr<T>(y), inspect type/continuity and keep the owner alive. A five-pixel-wide crop in a ten-byte parent row still advances ten bytes per row.'),
('Color is an explicit contract','OpenCV color loading commonly returns BGR, while many networks expect RGB. BGR [10,20,30] becomes RGB [30,20,10] without changing dimensions. UYVY and NV12 are packed/subsampled YUV formats, not three independent RGB channels; conversion needs packing, stride, range and color-matrix assumptions. Likewise, averaging gamma-encoded display values differs from averaging linear light. This lab intentionally uses scalar intensity so those concerns are visible boundaries rather than hidden defaults.'),
('Correlation, convolution and anchor','For an odd centered kernel, correlation is O[y,x]=Σ K[j,i] I[y+j−a_y,x+i−a_x]. Convolution reverses both kernel axes before that sum. OpenCV filter2D correlates. A symmetric blur hides this distinction; an asymmetric derivative exposes it. On row [0,1,2,3,4], kernel [−1,0,1] gives center2; reversing gives −2. The anchor is the kernel position aligned with the output. Even kernels require an explicit alignment convention, and changing it shifts the response.'),
('Border rules change the answer','Constant-zero invents zeros outside the frame; replicate extends the edge value; reflect101 mirrors without repeating the boundary sample. At the left edge of [0,1,2,3,4], the derivative is1 for zero/replicate and0 for reflect101. At the right edge it is−3,1,0 respectively. With constant intensity9, a normalized reflected blur preserves9 everywhere, while zero padding darkens boundaries. Choose a border based on the intended signal, not only the appearance of the displayed image.'),
('Preserve signed values','Derivatives can be negative and exceed255. An unsigned-byte output clips these values; converting the clipped result to float cannot recover them. Use a signed/floating intermediate and a separate visualization scale. Normalized blur weights sum to1; derivative weights usually sum to0. Repeated rounding and saturation after each pass may differ from keeping a floating intermediate until the end. Compare implementations under the same dtype, scale, padding and anchor.'),
('Separable filtering','When K=v uᵀ, a horizontal pass with u followed by a vertical pass with v equals the 2D filter under compatible borders and arithmetic. Vectors [1,2,1]/4 form a normalized 3×3 binomial blur. Direct k×k work is approximately k² weighted samples per output; separable work is approximately2k. A 1920×1080 frame with k=7 gives101,606,400 versus29,030,400 weighted samples. Intermediate memory and cache behavior still matter; arithmetic savings are not measured speedup. Arbitrary kernels need not be rank one.'),
('Diagnose before optimizing','Red/blue swapped: inspect channel order. Diagonal corruption after cropping: inspect stride/ownership. Only borders disagree: align border and anchor. Negative edges vanish: inspect output depth before display conversion. Test constants, impulses, ramps and descending steps, including singleton dimensions and noncontiguous ROIs. Use an asymmetric kernel to expose accidental flipping. The OpenCV companion executes these contracts on CPU; the visual and editable C++ demonstrate arithmetic rather than a complete camera capture implementation.')],
'Predict both edge derivatives under all three borders. Reverse the C++ kernel. Explain why a normalized blur preserves a constant only under compatible padding, and why two 1D passes may not be faster on a memory-limited target.',
'For [0,1,2,3,4], left/right are zero:(1,−3), replicate:(1,1), reflect101:(0,0). Reversing the derivative negates every output. Constant-preserving weights sum to1, but zero padding introduces different values near the edge. Two passes reduce arithmetic yet add intermediate memory traffic; only actual target measurements establish speed.',
[['Why use Mat step instead of width?','An ROI can retain the parent row stride.'],['When do correlation and convolution agree?','For the same symmetric kernel, anchor and border rule.'],['Can a byte derivative preserve negative values?','No. Keep a signed or floating intermediate.']],
('A filter differs only at the outer pixels. Inspect first:',['Border and anchor conventions','Model class names','Network packet size'],'Padding and alignment define which samples are combined at a boundary.'),
[['Filtering','https://docs.opencv.org/4.12.0/d4/d86/group__imgproc__filter.html'],['Mat layout','https://docs.opencv.org/4.12.0/d3/d63/classcv_1_1Mat.html'],['Color conversion','https://docs.opencv.org/4.12.0/d8/d01/group__imgproc__color__conversions.html']],r'''
int border_index(int i,int n,int mode) {
    if(i>=0&&i<n) return i;
    if(mode==0) return -1;
    if(mode==1) return std::clamp(i,0,n-1);
    if(n==1) return 0;
    while(i<0||i>=n) i=i<0?-i:2*n-i-2;
    return i;
}
int main() {
    const std::array<double,5> row{0,1,2,3,4};
    const std::array<double,3> kernel{-1,0,1};
    const std::array<std::string,3> names{"zero","replicate","reflect101"};
    for(int mode=0;mode<3;++mode) {
        std::cout<<names[mode];
        for(int x=0;x<5;++x) {
            double sum=0;
            for(int j=0;j<3;++j) {
                int ix=border_index(x+j-1,5,mode);
                if(ix>=0) sum+=row[ix]*kernel[j];
            }
            std::cout<<' '<<sum;
        }
        std::cout<<'\n';
    }
    std::cout<<"direct "<<1920LL*1080*49<<" separable "<<1920LL*1080*14<<'\n';
}
''',[('Extend','Apply the selected boundary rule.'),('Sample','Align the kernel anchor with the output.'),('Accumulate','Preserve signed intermediate values.'),('Compare','Reverse the asymmetric kernel.')])
add('CV-02','edges-and-regions','An edge and an object are different things.','Sobel, Canny, thresholds, morphology and component connectivity.','pixel-neighborhoods',
'Sobel measures signed intensity changes. Canny adds thinning and hysteresis. Thresholding creates a mask; morphology edits shape; components group pixels under a declared connectivity. None of these by itself gives object identity.',[
('Analogy: contours and fenced plots','An edge detector marks where a landscape changes. Connected components count connected plots on a binary map. A thin contour is not a filled region. Brightness boundaries can come from texture, reflections or shadows, so neither a closed contour nor a connected region automatically identifies a physical obstacle.'),
('Sobel and gradient direction','Horizontal Sobel combines [−1,0,1] differences along x with [1,2,1] smoothing along y. It responds strongly at a vertical intensity boundary. On I[y,x]=x, an unnormalized 3×3 Sobel gives interior Gx=8 and Gy=0. Gradient magnitude may use sqrt(Gx²+Gy²); atan2(Gy,Gx) preserves the direction quadrant. Unsigned accumulation loses negative gradients, and atan(Gy/Gx) mishandles zero denominators and quadrants. State derivative scale if interpreting values per pixel.'),
('Canny stages and hysteresis','Explicitly smooth noise, compute gradients, thin responses using nonmaximum suppression along gradient direction, then apply low/high thresholds and hysteresis. Strong candidates seed accepted edges; weaker candidates survive if connected to accepted ones. A chain of weak pixels can remain, while an isolated weak island disappears. Think of a queue walking an eight-neighbor candidate graph. OpenCV Canny does not substitute for your intended Gaussian preprocessing: the companion calls GaussianBlur explicitly. Aperture and L2gradient change the magnitude contract, so thresholds are not universal brightness constants.'),
('Thresholding chooses foreground','OpenCV binary thresholding uses src > threshold: [99,100,101] at100 becomes [0,0,1]. Otsu selects a global threshold by a histogram criterion; adaptive methods use local statistics. These are intensity decisions, not semantic recognition. Foreground polarity matters: reversing a mask changes what erosion removes. Document mask type, value convention and any resize/crop. Use nearest-neighbor for categorical class IDs instead of inventing classes through interpolation.'),
('Erosion, dilation and footprint','For a centered all-ones 3×3 footprint, binary erosion requires all covered samples to be foreground; dilation requires at least one. Grayscale versions use local minimum/maximum. A cross, square or line footprint selects different neighbors. This lab explicitly sets outside pixels to zero. OpenCV morphology uses a special default border value, so the native check passes borderValue=0 to match our rule. A seemingly minor default can change boundary pixels.'),
('Opening and closing','Opening erodes then dilates, removing sufficiently small isolated foreground. Closing dilates then erodes, filling sufficiently small interior gaps. Reversing the order changes the operation. Opening can remove a valid thin lane marking; closing can merge nearby objects. Kernel size and iterations are pixel-scale choices, with different physical effects at different resolution and distance. These operators are useful tools, not universally beneficial cleanup.'),
('Components depend on connectivity','Four-connectivity uses up/down/left/right; eight-connectivity also joins diagonals. Three pixels on the diagonal of a3×3 mask are three foreground components with four-connectivity and one with eight-connectivity. OpenCV includes background label0 in its returned label count. Area, centroid and bounding box describe the current image; label numbers are not persistent track IDs. Frame-to-frame tracking needs association, motion state and lifecycle rules.'),
('Failure diagnosis and validation','Too many edges: inspect noise, texture and preprocessing. Broken contours: inspect contrast and hysteresis before widening everything with dilation. Disappearing small regions: compare width with the footprint. Unexpected merges: check closing and connectivity. Evaluate boundary localization or mask precision/recall according to the task; edge count alone is not accuracy. The reference verifies an explicitly blurred synthetic rectangle and constant-image rejection, plus independent morphology oracles. It makes no road-dataset accuracy claim.')],
'Run the diagonal C++ fixture with4 and8 neighbors. Add the center-left pixel and predict the new counts. Explain why increasing dilation can raise pixel recall while reducing object-count accuracy.',
'The diagonal gives3 and1. Adding center-left joins top-left with center under four-connectivity, leaving bottom-right separate:2 and1. Dilation covers more missed foreground but may merge separate objects, so pixel recall and component-count accuracy can move in different directions.',
[['What is opening?','Erosion followed by dilation.'],['Are Canny thresholds raw intensity thresholds?','No. They depend on derivative magnitude and preprocessing.'],['Why subtract one from OpenCV component label count?','Label0 is background.']],
('Diagonal-only touching pixels form:',['3 components with4 neighbors,1 with8','Always3 components','Always1 component'],'Connectivity is part of the region definition.'),
[['Edge operators','https://docs.opencv.org/4.12.0/dd/d1a/group__imgproc__feature.html'],['Canny','https://docs.opencv.org/4.12.0/da/d22/tutorial_py_canny.html'],['Morphology','https://docs.opencv.org/4.12.0/d4/d86/group__imgproc__filter.html'],['Components','https://docs.opencv.org/4.12.0/d3/dc0/group__imgproc__shape.html']],r'''
using Mask=std::vector<std::vector<int>>;
int components(const Mask& a,bool eight) {
    int h=int(a.size()),w=int(a[0].size()),n=0;
    Mask seen(h,std::vector<int>(w));
    for(int y=0;y<h;++y) for(int x=0;x<w;++x) {
        if(!a[y][x]||seen[y][x]) continue;
        ++n;std::vector<std::array<int,2>> queue{{x,y}};seen[y][x]=1;
        for(std::size_t pos=0;pos<queue.size();++pos) {
            auto p=queue[pos];
            for(int dy=-1;dy<=1;++dy) for(int dx=-1;dx<=1;++dx) {
                if((dx==0&&dy==0)||(!eight&&std::abs(dx)+std::abs(dy)!=1)) continue;
                int nx=p[0]+dx,ny=p[1]+dy;
                if(nx>=0&&nx<w&&ny>=0&&ny<h&&a[ny][nx]&&!seen[ny][nx]) {
                    seen[ny][nx]=1;queue.push_back({nx,ny});
                }
            }
        }
    }
    return n;
}
int main() {
    Mask a{{1,0,0},{0,1,0},{0,0,1}};
    std::cout<<"diagonal "<<components(a,false)<<' '<<components(a,true)<<'\n';
    a[1][0]=1;
    std::cout<<"bridge "<<components(a,false)<<' '<<components(a,true)<<'\n';
    std::cout<<"threshold";for(int v:{99,100,101})std::cout<<' '<<(v>100);
    std::cout<<'\n';
}
''',[('Define','Select the neighborhood.'),('Seed','Visit each unseen foreground region.'),('Mark','Mark before enqueueing to avoid repeated work.'),('Separate','Component labels are not tracking IDs.')])
add('CV-03','features-and-consensus','A similar patch is only a candidate match.','Harris, FAST, ORB, SIFT, distances, ambiguity and RANSAC.','edges-and-regions',
'Detect repeatable points, describe neighborhoods, match with the correct metric, reject ambiguity and verify geometry. Appearance similarity proposes correspondence. RANSAC cannot repair an unsuitable scene model or degenerate geometry.',[
('Analogy: landmarks and witness agreement','A navigator notices landmarks, compares their appearance and checks whether they agree with a map. Repeated identical windows can confuse appearance matching; geometrically consistent witnesses are stronger evidence. This analogy fails when landmarks move independently or the map model is wrong. A large consensus on repetitive texture can still be incorrect.'),
('Detection versus description','A detector chooses locations; a descriptor summarizes each neighborhood. Keypoints can include position, scale, orientation and response. Descriptor row i belongs to keypoint i from that same extraction. Empty detections and short neighbor lists are valid cases: check them before indexing. Carry resize/crop coordinates with every point. A feature at pixel(40,20) in a reduced image is not automatically at that location in the original frame.'),
('Harris: variation in two directions','The structure tensor M contains local sums of Ix², IxIy and Iy². Both eigenvalues small means flat; one large means edge; both large suggests a corner. Harris response is det(M)−k trace(M)². At k=.04, eigenvalues[10,0] give−4 and[10,10] give84. Threshold and suppress local responses after choosing the gradient/window scale. Raw response changes with preprocessing and intensity scale. Harris at a fixed window is not scale invariant; a corner can look like an edge or flat patch after large zoom.'),
('FAST: an intensity ring','FAST compares the center intensity against a ring and looks for a sufficiently long contiguous brighter or darker arc, according to its variant and threshold. Nonmaximum suppression reduces nearby duplicate responses. FAST supplies points; it is not by itself a full invariant descriptor. Larger thresholds reject weak corners but may miss low-contrast detail. The native fixture actually executes OpenCV FAST rather than substituting an algebraic detector count.'),
('ORB versus SIFT','ORB uses multiscale FAST-based detection, orientation and a rotated binary BRIEF-style descriptor. Default WTA_K=2 uses Hamming bit distance; OpenCV WTA_K=3/4 needs Hamming2. SIFT finds Difference-of-Gaussian extrema across scale space, refines location, assigns orientation and forms local gradient histograms. The standard descriptor has128 components; this reference uses default float32 descriptors and L2 distance. Rotation/scale robustness is bounded by blur, sampling, viewpoint and texture. Descriptor size alone does not determine matching quality or latency.'),
('Match distance and ambiguity','Hamming is population count of XOR bits, not Euclidean distance between the numerical byte values. For nearest distances d1,d2, accept d1 < r d2. With4 and5, r=.75 rejects; r=.9 accepts. Equal zero-distance duplicates should fail the strict comparison as ambiguous, without dividing by zero. Cross-check instead requires mutual nearest neighbors. It is a different criterion and neither method proves geometry. Tune thresholds on representative correspondence quality; .75 is an example, not a law.'),
('Robust geometry with RANSAC','Sample a minimal subset, fit a model, measure residuals, retain consensus and refine. A general homography has eight degrees of freedom after removing scale, requiring four nondegenerate correspondences. Collinear or repeated points cannot constrain the full map. The residual threshold is in destination units, often pixels after resizing. Our native fixture contaminates16 correspondences with3 outliers and checks the estimated map on independent points. Checking only fitting residuals would be weaker evidence.'),
('Model limits in surround view','A homography describes a plane or ideal pure camera rotation under compatible camera geometry. Camera translation through a scene with varying depth creates parallax. Vertical vehicles, moving objects, rolling shutter and uncorrected fisheye distortion can violate the model. A successful generic match is not a calibrated bowl projection. Review inlier spread, residuals, extrapolation and geometry, not only green match lines.'),
('RANSAC sampling calculation and failures','Under independent sampling with inlier fraction w and sample size s, N trials succeed with probability1−(1−w^s)^N. Thus N≥log(1−p)/log(1−w^s). With p=.99,w=.5,s=4, ceil gives72; w=.2 needs2876. This idealized count is not runtime: adaptive stopping and degenerate samples matter. Guard w=0,w=1 and invalid inputs. Test blank images, repetitive texture, known transforms and injected outliers. The ORB fixture verifies a known(5,3)-pixel translation, while detector counts are not a comparative benchmark.')],
'Predict ratio decisions for(4,5) at .75 and .9. Why does a low descriptor distance not rescue four collinear homography correspondences? What happens to ideal RANSAC work when inlier fraction falls from.5 to.2?',
'The decisions are reject then accept. Collinear points leave projective geometry underconstrained regardless of appearance. The ideal trial count rises from72 to2876 for99% success with sample size4, showing why early match cleanup matters; these are sampling counts, not timing measurements.',
[['Why not L2 on default ORB bytes?','The descriptor encodes bit comparisons; Hamming counts changed bits.'],['Does lowering ratio threshold accept more?','Usually fewer, because separation from the second match must be stronger.'],['Does high inlier count prove calibration?','No. Check spatial spread, residuals, model suitability and independent points.']],
('Repeated windows have equally good matches. Interpret this as:',['Appearance ambiguity requiring rejection and geometry checks','Proof every match is correct','A reason to skip geometry'],'Similarity proposes correspondence; it does not prove identity.'),
[['Matching','https://docs.opencv.org/4.12.0/dc/dc3/tutorial_py_matcher.html'],['SIFT','https://docs.opencv.org/4.12.0/da/df5/tutorial_py_sift_intro.html'],['FAST','https://docs.opencv.org/4.12.0/df/d0c/tutorial_py_fast.html'],['Homography','https://docs.opencv.org/4.12.0/d9/d0c/group__calib3d.html']],r'''
int hamming(unsigned a,unsigned b) {
    unsigned x=a^b;int n=0;
    while(x) {n+=int(x&1u);x>>=1;}
    return n;
}
int trials(double w,double p,int sample) {
    if(!(w>0&&w<=1&&p>0&&p<1&&sample>0)) return -1;
    if(w==1)return 1;
    return int(std::ceil(std::log1p(-p)/std::log1p(-std::pow(w,sample))));
}
int main() {
    std::cout<<"Hamming "<<hamming(0b10101010u,0b11110000u)<<'\n';
    for(double r:{.75,.9})std::cout<<"ratio "<<r<<' '<<(4<r*5)<<'\n';
    std::cout<<"duplicates "<<(0<.75*0)<<'\n';
    std::cout<<"trials "<<trials(.5,.99,4)<<' '<<trials(.2,.99,4)<<'\n';
    for(auto e:{std::array<double,2>{0,0},{10,0},{10,10}})
        std::cout<<"Harris "<<e[0]*e[1]-.04*std::pow(e[0]+e[1],2)<<'\n';
}
''',[('Measure','Choose the descriptor metric.'),('Reject','Apply the nearest/second-nearest test.'),('Estimate','Calculate ideal trial counts.'),('Validate','Check actual geometric constraints.')])
add('CV-04','inverse-image-maps','Move the coordinates before sampling the image.','Affine/projective transforms, inverse warps, interpolation and invalid regions.','pixel-neighborhoods',
'Point transforms map locations. Image warps sample a destination grid through the inverse map. State matrix direction, axis convention, output size, interpolation and border. Divide homogeneous coordinates by w; reject singular or near-horizon mappings.',[
('Analogy: fill each seat from a seating plan','Each destination seat asks the inverse plan which source position supplies its value. Sending source pixels forward can leave empty seats or collide at one destination. The analogy stops at interpolation: a pixel can blend samples. Warping never invents genuinely unseen scene detail.'),
('Homogeneous coordinates','Use column vectors p=[x,y,1]ᵀ. An affine matrix has last row[0,0,1] and represents translation, rotation, scale, shear or combinations. A projective3×3 H gives[u,v,w]ᵀ=Hp and Euclidean output(u/w,v/w). Multiplying all H entries by the same nonzero scale leaves the mapping unchanged. State source/destination frames, axes and units; the matrix alone does not explain its intended direction.'),
('Affine versus projective geometry','Affine maps preserve parallel lines; projective maps preserve lines but may send parallel lines toward a vanishing point. Neither describes arbitrary nonrigid motion. A homography from a planar calibration target maps that plane, not metric depth for every object. Distortion needs its own model. Ground-plane bird-eye views stretch vertical vehicles because they are off the plane; a bowl projection deliberately changes the assumed surface. Calibration/surround-view lessons will address those models separately.'),
('Composition order','With column vectors, applying A then B gives B A p. Translating(1,1) by(2,1) and then scaling by2 gives(6,4); scaling first then translating gives(4,3). Maintain named chains such as image→normalized ray→ground→display. Inversion reverses order. Crop offsets and resize factors belong in that same chain; adding an offset in the wrong frame produces systematic drift that can look like poor calibration.'),
('Inverse mapping for dense images','Transform point correspondences with the forward matrix. For every destination pixel, use H⁻¹ to locate a source sample, avoiding forward-splat holes. OpenCV warpPerspective normally receives source-to-destination H and inverts it internally. WARP_INVERSE_MAP means the supplied matrix already maps destination to source. Giving an inverse without that flag reverses the intended operation. The native fixture shifts a labeled5×5 grid right2/down1 and verifies equivalent output using the inverse plus the flag.'),
('Interpolation and sampling','Nearest chooses one sample and preserves categorical labels. Bilinear uses the four surrounding samples with weights(1−a)(1−b),a(1−b),(1−a)b,ab. For[[0,10],[20,30]] at x=.25,y=.5, the result is12.5. Cubic uses a wider neighborhood and can overshoot. Interpolation does not automatically prevent aliasing under strong minification; choose appropriate prefiltering. Native implementations may quantize interpolation coefficients, so arbitrary double arithmetic need not be bitwise identical.'),
('Pixel centers, borders and validity','This lab uses integer pixel centers, x right, y down. Other resizing or graphics conventions can use half-pixel offsets or normalized coordinates. The output width/height define the canvas independently of H. Samples outside the source need an explicit border or validity mask. A zero-filled invalid region may look like measured black; keep validity when downstream decisions need that distinction. Never bilinearly interpolate class IDs unless the application explicitly defines how to handle categorical information.'),
('Horizon, singularity and conditioning','Near w=0, projected coordinates grow without bound. Reject or mark them invalid instead of clamping to a plausible pixel. Singular H has no inverse; a nearly singular map amplifies small errors. Four collinear correspondences cannot determine a general homography. Even a numerically valid matrix extrapolates poorly beyond calibration coverage. Check finite results, inverse round trips, coverage, conditioning and independent reprojection error.'),
('Worked mapping and validation','For H=[[1,0,2],[0,1,1],[.1,0,1]], point(2,1) has numerator(4,2), denominator1.2 and output(3.333333,1.666667). At x=−10 the denominator vanishes. The C++ implementation returns an empty optional for invalid points; it does not require exceptions. Validate identity, integer translation, affine equivalence, homogeneous scaling, subpixel weights and inverse point recovery. GPU implementation must preserve these contracts before profiling; these examples execute CPU OpenCV and small arithmetic only.')],
'Predict the mapping of(2,1), the inverse round trip and x=−10 under the example H. Why can a geometrically correct warp still produce false dark regions or invalid segmentation classes?',
'The point maps to(3.333333,1.666667) and its inverse recovers(2,1) within floating tolerance. x=−10 is invalid. Constant-zero borders conflate absent samples with measured black unless validity is retained. Bilinear class-ID interpolation can create nonexistent labels, so use an appropriate categorical policy.',
[['Why inverse image mapping?','Every destination pixel requests its source sample, avoiding holes from forward splatting.'],['Does H×7 change a projected point?','No, after valid homogeneous division.'],['What does WARP_INVERSE_MAP mean?','The supplied matrix already maps destination coordinates to source coordinates.']],
('The denominator is nearly zero. The correct response is:',['Return an invalid sample under a stated tolerance','Clamp to image center','Replace it with one'],'A plausible coordinate would hide a geometry failure.'),
[['Transform API','https://docs.opencv.org/4.12.0/da/d54/group__imgproc__transform.html'],['Calibration geometry','https://docs.opencv.org/4.12.0/d9/d0c/group__calib3d.html'],['Transform tutorial','https://docs.opencv.org/4.12.0/da/d6e/tutorial_py_geometric_transformations.html']],r'''
using Mat=std::array<double,9>;using Point=std::array<double,2>;
std::optional<Point> map(const Mat& h,Point p) {
    double w=h[6]*p[0]+h[7]*p[1]+h[8];
    if(std::abs(w)<1e-10)return std::nullopt;
    return Point{(h[0]*p[0]+h[1]*p[1]+h[2])/w,(h[3]*p[0]+h[4]*p[1]+h[5])/w};
}
std::optional<Mat> inverse(const Mat& a) {
    Mat c{a[4]*a[8]-a[5]*a[7],a[2]*a[7]-a[1]*a[8],a[1]*a[5]-a[2]*a[4],
          a[5]*a[6]-a[3]*a[8],a[0]*a[8]-a[2]*a[6],a[2]*a[3]-a[0]*a[5],
          a[3]*a[7]-a[4]*a[6],a[1]*a[6]-a[0]*a[7],a[0]*a[4]-a[1]*a[3]};
    double det=a[0]*c[0]+a[1]*c[3]+a[2]*c[6];
    if(std::abs(det)<1e-10)return std::nullopt;
    for(double& v:c)v/=det;
    return c;
}
int main() {
    Mat h{1,0,2,0,1,1,.1,0,1};auto q=map(h,{2,1});auto inv=inverse(h);
    if(!q||!inv)return 1;
    auto back=map(*inv,*q);if(!back)return 1;
    std::cout<<std::fixed<<std::setprecision(6);
    std::cout<<"project "<<(*q)[0]<<' '<<(*q)[1]<<'\n';
    std::cout<<"roundtrip "<<(*back)[0]<<' '<<(*back)[1]<<'\n';
    double a=.25,b=.5;
    std::cout<<"bilinear "<<a*(1-b)*10+(1-a)*b*20+a*b*30<<'\n';
    std::cout<<"invalid "<<(!map(h,{-10,0}))<<'\n';
}
''',[('Project','Multiply then divide by homogeneous w.'),('Invert','Check determinant and recover source coordinates.'),('Sample','Use explicit bilinear weights.'),('Reject','Return no coordinate at the projective horizon.')])
(R/'assets/content-cv-foundations.js').write_text('window.STUDIO_DATA.lessons.push(...'+json.dumps(lessons,ensure_ascii=False,indent=2)+');\n')
(R/'assets/content-cv-results.js').write_text('window.STUDIO_CV_RESULTS='+json.dumps(report['observations'],separators=(',',':'))+';\n')
(R/'project/cv-foundations-fixtures.json').write_text(json.dumps(fixtures,indent=2))
print(json.dumps({'lessons':len(lessons),'host_cpp':len(fixtures)}))
