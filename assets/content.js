window.STUDIO_DATA = {
  version: "0.1.0",
  date: "2026-11-02",
  lessons: [
    {
      id: "ownership",
      number: "01",
      path: 1,
      title: "A frame has one owner.",
      subtitle:
        "Understand lifetime, borrowing and transfer—then connect them to camera buffers and asynchronous GPU work.",
      time: "18 min",
      tag: "C++ · Memory",
      keywords:
        "RAII unique_ptr lifetime move semantics destructor ownership DMA-BUF frame borrow zero copy",
      file: "frame_ownership.cpp",
      quick:
        '<h2>The rule to carry with you</h2><p>An owner is responsible for releasing a resource. A borrower can use it only while that resource is valid. Passing an address alone does not describe either contract.</p><div class="callout"><strong>Think of a camera frame as borrowed equipment.</strong> A colleague can inspect it without taking responsibility for returning it. Transferring responsibility is a different operation.</div><ul><li><code>const Frame&amp;</code>: borrowed read access in this example.</li><li><code>std::unique_ptr&lt;Frame&gt;</code>: one owner of a heap-allocated Frame.</li><li><code>std::move(frame)</code>: permits a move; the receiving unique_ptr performs the transfer.</li><li>Destruction of the final owner releases the Frame.</li></ul><p>After a successful unique_ptr move, the source is empty. Dereferencing it is invalid. The Frame itself has not been moved to a new address.</p><h3>Interview answer</h3><p>RAII ties resource release to an owning object\'s lifetime. It handles normal scope exit and stack unwinding, but asynchronous device work still needs an explicit completion and lifetime contract.</p>',
      understand:
        "<h2>Access and responsibility are different</h2><p>Imagine checking a camera out of an equipment room. You are responsible for returning it. A teammate looks through the viewfinder: that is borrowing. Handing over the checkout record transfers ownership. The camera does not physically change just because the person responsible changes.</p><p>This analogy explains responsibility, but C++ also has precise lifetime, aliasing and synchronization rules. A pointer's address cannot tell you whether its object still exists.</p><h3>1. Acquire a resource</h3><p>The example creates a Frame with <code>std::make_unique</code>. It returns an owning handle. The Frame constructor runs once and records <code>acquire frame 7</code>.</p><h3>2. Borrow it for inspection</h3><p><code>inspect(const Frame&amp;)</code> receives a reference. In this program it neither owns nor destroys the Frame, and it does not retain the reference after returning. The original unique_ptr remains responsible for cleanup.</p><h3>3. Transfer ownership</h3><p><code>consume(std::move(frame))</code> constructs the function's unique_ptr parameter from the caller's handle. The caller becomes empty; the parameter becomes the owner. The address of the managed Frame stays the same.</p><div class=\"callout\"><strong>std::move is a cast.</strong> It makes an expression eligible for move-aware overloads. The selected move constructor or assignment operator performs any transfer. Other types may have different moved-from guarantees.</div><h3>4. Release at scope exit</h3><p>When consume returns, its parameter is destroyed. Its default deleter deletes the Frame, so the Frame destructor runs before the final line in main. This is why the output order matters.</p><pre>acquire frame 7\ninspect frame 7\nconsume frame 7\nrelease frame 7\nsource empty: true</pre><h3>Try three small changes</h3><ol><li>Change the frame number. Predict which output lines change.</li><li>Remove std::move at the call site. Read the real compiler error: unique_ptr copying is disabled.</li><li>Add another inspect before the transfer. Explain why it remains legal. Do not dereference frame after it becomes empty.</li></ol><h3>Where your camera pipeline changes the problem</h3><p>A V4L2 buffer is usually reused by a capture system. Returning it to the queue too early can let the next capture overwrite data while preprocessing or inference is still reading it. A well-behaved C++ destructor alone does not tell you when GPU work has finished.</p><p>The buffer owner needs to hold the resource until every relevant consumer is finished, then return it using the correct API. Record who owns the buffer, who can access it and which event or fence proves completion.</p>",
      deep: '<h2>Ownership is a protocol</h2><p>For a resource, write down acquisition, legal users, release operation and completion condition. For a file descriptor, release may be close. For a camera queue slot, it may be returning a buffer. For device memory, release depends on its allocator and outstanding work.</p><div class="table-wrap"><table><thead><tr><th>Question</th><th>What to record</th></tr></thead><tbody><tr><td>Who releases it?</td><td>The owning wrapper or service.</td></tr><tr><td>Who borrows it?</td><td>Functions, threads, devices and the end of each borrow.</td></tr><tr><td>What proves completion?</td><td>A synchronous return, future, event or fence with a defined contract.</td></tr><tr><td>Can it be reused?</td><td>Only after ownership and completion rules allow it.</td></tr></tbody></table></div><h3>Object lifetime versus storage</h3><p>Storage can exist before an object is constructed and after it is destroyed. A camera buffer can remain allocated across many frames. The logical frame associated with that storage changes when capture reuses it. An unchanged pointer is therefore not proof that it still contains your original frame.</p><h3>Borrowing across asynchronous work</h3><p>Passing a raw pointer to an asynchronous operation does not usually extend its lifetime. A capture of a reference in a callback does not either. Keep an owner alive until the operation\'s actual completion signal, and define cancellation and shutdown behavior.</p><h3>Why shared ownership is not a universal fix</h3><p>A shared_ptr can keep a managed object alive while owners remain. It does not automatically synchronize accesses to the object, wait for device completion or implement a camera queue\'s requeue policy. Its reference-count traffic also has a cost. Choose ownership to match the pipeline instead of adding it after a lifetime bug.</p><h3>DMA-BUF needs a richer contract</h3><p>A DMA-BUF file descriptor enables a buffer-sharing path between participating subsystems. It does not by itself guarantee compatible image formats, cache visibility or readiness for reuse. Device completion and CPU/device access rules must follow the target APIs. Native board labs will verify these details separately.</p><h3>Failure investigation</h3><ol><li>Assign a frame ID and log acquisition, dispatch, completion and reuse.</li><li>Look for a reuse event that precedes the last consumer\'s completion.</li><li>Temporarily serialize the relevant boundary to test the hypothesis.</li><li>Implement the proper ownership/completion protocol, then restore concurrency.</li><li>Add stress and shutdown tests that exercise delayed consumers.</li></ol><div class="callout warn"><strong>Output prediction boundary:</strong> the supplied program has a defined sequential trace. A use-after-free program does not have one portable expected output, even if a particular run prints something plausible.</div>',
      sources: [
        ["C++ working draft: unique_ptr", "https://eel.is/c++draft/unique.ptr"],
        [
          "Linux DMA-BUF sharing and synchronization",
          "https://docs.kernel.org/driver-api/dma-buf.html",
        ],
      ],
      quiz: {
        q: "What happens to the managed Frame when unique_ptr ownership moves into consume?",
        options: [
          "The Frame is copied to a new address.",
          "The owning handle changes; the managed Frame stays at its address.",
          "The Frame is immediately destroyed at std::move.",
        ],
        answer: 1,
        why: "The unique_ptr move transfers the pointer and deleter state. std::move itself is a cast; it does not move the Frame object.",
      },
      cards: [
        [
          "Does std::move move an object?",
          "It casts an expression to an xvalue. A selected move operation may then transfer resources.",
        ],
        [
          "Can a borrowed reference keep an object alive?",
          "An ordinary function parameter reference does not extend an existing object’s lifetime. Its owner must outlive the borrow.",
        ],
        [
          "Does RAII prove a GPU has finished reading a buffer?",
          "No. The ownership protocol must incorporate the relevant completion event or fence before release/reuse.",
        ],
      ],
      code: "#include <iostream>\n#include <memory>\n#include <utility>\n\nstruct Frame {\n    int id;\n    explicit Frame(int number) : id(number) {\n        std::cout << \"acquire frame \" << id << '\\n';\n    }\n    ~Frame() { std::cout << \"release frame \" << id << '\\n'; }\n};\n\nvoid inspect(const Frame& frame) { // borrow; no ownership transfer\n    std::cout << \"inspect frame \" << frame.id << '\\n';\n}\n\nvoid consume(std::unique_ptr<Frame> item) { // take ownership\n    std::cout << \"consume frame \" << item->id << '\\n';\n} // item's destructor releases the Frame\n\nint main() {\n    auto frame = std::make_unique<Frame>(7);\n    inspect(*frame);\n    consume(std::move(frame));\n    std::cout << std::boolalpha << \"source empty: \" << !frame << '\\n';\n}\n",
    },
    {
      id: "camera",
      number: "02",
      path: 2,
      title: "Focal length changes your view.",
      subtitle:
        "Connect sensor size, projection and field of view. Change the geometry and see which assumptions matter.",
      time: "16 min",
      tag: "Camera · Geometry",
      keywords:
        "optics pinhole focal length FOV sensor projection fisheye rectilinear equidistant calibration",
      file: "camera_fov.cpp",
      quick:
        '<h2>Two dimensions set the ideal field of view</h2><p>For a rectilinear pinhole model, use the active sensor dimension s and focal length f in the same units.</p><div class="equation">FOV = 2 atan(s / 2f)</div><ul><li>Larger sensor width at fixed focal length gives a wider horizontal FOV.</li><li>Longer focal length at fixed sensor width gives a narrower FOV.</li><li>Resolution in pixels is not the same as physical sensor size.</li><li>Fisheye models use different angle-to-radius relationships.</li></ul><p>For s = 6.4 mm and f = 4 mm: horizontal FOV ≈ 77.32°. On a forward plane 10 m away, the ideal horizontal coverage is 16 m.</p><div class="callout">A wider view covers more of the scene. With a fixed output pixel count, it also spreads those pixels over more scene width.</div>',
      understand:
        '<h2>Imagine a window onto the world</h2><p>A wider window reveals more of a scene. Moving your viewpoint farther from that window narrows the angle it occupies. In a pinhole camera, sensor width and focal length play analogous geometric roles. A real lens additionally has focus, aperture and distortion effects that the pinhole model does not represent.</p><h3>Build the right triangle</h3><p>Take the optical axis through the middle of the sensor. Half the sensor width is opposite the half-angle. The focal length is adjacent. Therefore tan(FOV/2) = (s/2)/f. Apply atan and double the result.</p><div class="equation">tan(θ/2) = s / (2f)<br>θ = 2 atan(s / (2f))</div><p>Both s and f must use the same length units. The atan function returns radians in the C++ example. Convert to degrees only for display.</p><h3>A complete numerical example</h3><p>With a 6.4 mm active width and a 4 mm focal length, s/(2f) = 0.8. The half-angle is about 38.66°, so the total is 77.32°. At a perpendicular plane D = 10 m in front of the camera, W = 2D tan(θ/2) = 16 m.</p><p>Change the focal length to 8 mm. The angular view becomes about 43.60°, and coverage at 10 m becomes 8 m. The same scene occupies more of the sensor.</p><h3>Three things to try</h3><ol><li>Double focal length. Check the angle and scene width separately; angles do not halve exactly.</li><li>Double both sensor width and focal length. Explain why the FOV stays the same.</li><li>Keep the camera fixed and double distance. The FOV stays constant while coverage on the plane doubles.</li></ol><h3>Why fisheye requires another model</h3><p>The rectilinear relation between image radius r and ray angle α is r = f tan(α). An ideal equidistant fisheye uses r = fα. The lab switches between those two mathematical models. Neither is a substitute for the calibrated projection of your actual camera.</p><p>When a modeled angular view reaches or exceeds 180°, one finite plane in front of the camera cannot describe all visible rays. The lab marks forward-plane width as undefined in that case.</p>',
      deep: '<h2>Physical focal length and calibrated fx are different representations</h2><p>The FOV example uses millimetres. Computer vision often uses focal lengths fx and fy in pixels, together with a principal point cx, cy. For an ideal centered image, horizontal FOV = 2 atan(image_width_px / (2fx)). A shifted principal point gives unequal left/right angles, whose sum replaces that symmetric formula.</p><h3>Projection and coordinate conventions</h3><div class="equation">u = fx X/Z + cx<br>v = fy Y/Z + cy</div><p>These equations assume a declared pinhole camera coordinate frame and points with positive depth Z. The calibration matrix alone does not express lens distortion, rolling-shutter timing or the pose of a second camera.</p><h3>Cropping and resizing</h3><p>A crop changes the active region and principal point. A resize changes focal lengths expressed in pixels and image coordinates. Cropping and resizing cannot be treated as the same operation. Keep a record of crop origin, output scale and the order of preprocessing transforms.</p><h3>What the toy geometry leaves out</h3><ul><li>Lens distortion and the fitted fisheye model.</li><li>Focus changes, lens breathing, tolerances and active sensor cropping.</li><li>Image stabilization or other dynamic transformations.</li><li>Occlusion, nonplanar geometry, exposure and motion blur.</li></ul><h3>How this reaches surround view</h3><p>Every output pixel in a remap needs a well-defined source ray or coordinate. A ground-plane mapping is valid for the assumed plane; elevated objects can stretch or duplicate across seams. A bowl projection introduces a different scene surface, but it still needs the camera model, extrinsics and a clear convention for the mapping direction.</p><h3>Verification</h3><p>Check projection on synthetic points with known coordinates. Check that inverse/forward transformations agree within expected numerical error where the inverse is valid. Validate calibration on held-out images, inspect spatial error patterns and test the actual crop/resize pipeline. A low scalar reprojection error alone does not establish every part of a surround-view system.</p><div class="callout">For a formula card, remember the triangle and units. This lets you reconstruct the expression and recognize where its assumptions fail.</div>',
      sources: [
        [
          "OpenCV camera calibration and 3D reconstruction",
          "https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html",
        ],
        [
          "OpenCV fisheye model",
          "https://docs.opencv.org/4.x/db/d58/group__calib3d__fisheye.html",
        ],
      ],
      quiz: {
        q: "You double sensor width and focal length together. What happens to ideal rectilinear FOV?",
        options: [
          "It doubles.",
          "It stays the same.",
          "It becomes half as wide.",
        ],
        answer: 1,
        why: "The ratio s/(2f) stays unchanged. The FOV formula depends on that ratio, not either number alone.",
      },
      cards: [
        [
          "What units belong in FOV = 2 atan(s/2f)?",
          "Sensor dimension and focal length must use matching length units. atan returns radians.",
        ],
        [
          "Does resizing an image change focal length in pixels?",
          "Yes. Calibrated fx/fy scale with the resize; physical focal length does not change.",
        ],
        [
          "Why not apply the pinhole FOV formula to every fisheye?",
          "Different fisheye models use different angle-to-image-radius relationships. Use the actual calibrated model.",
        ],
      ],
      code: '#include <cmath>\n#include <iomanip>\n#include <iostream>\n\nint main() {\n    const double sensor_width_mm = 6.4;\n    const double focal_length_mm = 4.0;\n    const double distance_m = 10.0;\n    const double pi = std::acos(-1.0);\n    const double angle_rad = 2.0 * std::atan(sensor_width_mm /\n                                          (2.0 * focal_length_mm));\n    const double width_m = 2.0 * distance_m * std::tan(angle_rad / 2.0);\n    std::cout << std::fixed << std::setprecision(2)\n              << "horizontal FOV: " << angle_rad * 180.0 / pi << " deg\\n"\n              << "width on forward plane: " << width_m << " m\\n";\n}\n',
    },
    {
      id: "pipeline",
      number: "03",
      path: 5,
      title: "Fast frames can still arrive late.",
      subtitle:
        "Separate throughput from frame age. Explore queue capacity, overload and deliberate frame-dropping policies.",
      time: "20 min",
      tag: "Systems · Timing",
      keywords:
        "latency throughput fps queue buffer backpressure drop jitter deadline p95 pipeline",
      file: "pipeline_queue.cpp",
      quick:
        '<h2>FPS does not tell you how old a frame is</h2><p>Throughput counts completed work per unit time. Frame age measures elapsed time from capture to the point where you use or display that result.</p><div class="equation">frame age = output time − capture time</div><p>A queue can keep a processor busy while delivering increasingly old information. Increasing buffer capacity can improve tolerance to a temporary burst; it can also retain more stale work during sustained overload.</p><ul><li>At 30 FPS, frames arrive about every 33.33 ms.</li><li>A single serial stage taking 45 ms per frame cannot keep up indefinitely.</li><li>Bound queues and choose an explicit overload policy.</li><li>Report latency distributions and drop counts alongside throughput.</li></ul><div class="callout">For a live perception system, a fresh result can be more useful than a complete history of stale frames. The correct policy still depends on the task.</div>',
      understand:
        '<h2>A queue is a waiting room</h2><p>Imagine one inspection desk. A new frame arrives every 33.33 ms, but the inspection takes 45 ms. Even though the inspector never rests, people keep arriving faster than they leave. Adding chairs makes the room hold more people; it does not make the desk faster.</p><p>The analogy omits parallel workers, scheduling variability and hardware overlap. This lab deliberately uses one serial processing stage so its behavior is easy to reason about.</p><h3>The model in this experiment</h3><p>We generate 180 frames at a fixed capture rate. One stage processes each accepted frame in a fixed service time. The waiting capacity excludes the frame currently being processed. A non-bottleneck display adds a fixed 8 ms. After the final arrival, the model drains accepted work.</p><p>When an arrival and completion have identical timestamps, completion is processed first. The p95 uses the nearest-rank definition. Throughput is completed frames divided by the full interval from the first capture to the final modeled display, including drain time.</p><h3>Two bounded overload policies</h3><div class="table-wrap"><table><thead><tr><th>Policy</th><th>At a full waiting queue</th><th>Typical effect</th></tr></thead><tbody><tr><td>Drop oldest waiting</td><td>Remove the oldest waiting frame; enqueue the new one.</td><td>Favors fresher queued data.</td></tr><tr><td>Drop newest arriving</td><td>Reject the incoming frame.</td><td>Preserves work already waiting.</td></tr></tbody></table></div><p>Neither policy interrupts the in-flight frame. A task that must preserve every frame requires a different design, such as reducing arrival rate, improving service capacity or recording data for offline processing.</p><h3>What to change</h3><ol><li>Set processing to 20 ms at 30 FPS. The queue should not build up in this deterministic model.</li><li>Increase processing to 45 ms. Watch drops and frame age.</li><li>Increase capacity from one to eight. Compare p95 age, not just the completion count.</li><li>Compare drop policies and inspect which frame IDs survive.</li></ol><h3>Connect this to your camera pipeline</h3><p>The important timestamp starts at the meaningful acquisition point, not when the inference function is called. A fast inference result can still be stale after waiting in capture, preprocessing, transport or display queues.</p><p>Measure each boundary with frame IDs and consistent time domains. If camera timestamps and host clocks differ, first understand their relationship. Subtracting timestamps from unrelated clocks produces misleading latency values.</p>',
      deep: '<h2>Capacity, throughput and delay are separate quantities</h2><p>A service time of 45 ms places an ideal upper bound of about 22.22 completions per second on this single serial stage. It is not a measured GPU benchmark. Real systems can overlap work, run batches or use multiple engines, so their bottleneck must be measured.</p><h3>How much delay does a queue add?</h3><p>With fixed serial service time, waiting behind n complete jobs costs approximately n times that service time, plus the remaining time of the current job. With variable service times, averages hide tails. A queue-depth snapshot also cannot describe the whole history.</p><h3>Dropping is a system decision</h3><p>Live display often prioritizes freshness. Recording often prioritizes completeness. Tracking and temporal models must account for the actual time between retained observations. Dropping frames while pretending every step has a fixed interval can corrupt a motion estimate.</p><h3>Backpressure across modules</h3><p>Blocking a producer moves pressure upstream. That can cause sensor-side loss, a blocked application callback or additional buffering elsewhere. Inspect the full chain before calling one bounded queue a complete fix.</p><h3>Measurement protocol</h3><ol><li>Define capture, completion and display boundaries.</li><li>Record frame IDs, timestamp domains, queue depth and dropped IDs.</li><li>Separate initialization/warm-up from the declared measurement window.</li><li>Report p50, p95 and relevant tail behavior with sample counts.</li><li>Repeat under realistic sustained load and thermal conditions.</li><li>Test delayed consumers, shutdown and a missing camera stream.</li></ol><h3>One useful invariant</h3><p>For this finite-input model, completed + dropped = generated after the drain. Queue length never exceeds its configured capacity. Every processed frame starts no earlier than capture, and completion follows its start by the service time. These invariants are stronger checks than merely expecting the graph to look reasonable.</p><div class="callout warn"><strong>Model boundary:</strong> this first lab has fixed arrivals, fixed service and a non-bottleneck display. It does not emulate operating-system jitter, multi-camera synchronization, batching or a target board. Those require separate experiments.</div>',
      sources: [
        [
          "GStreamer queues and pipeline manipulation",
          "https://gstreamer.freedesktop.org/documentation/application-development/advanced/pipeline-manipulation.html",
        ],
        [
          "GStreamer clocks and synchronization",
          "https://gstreamer.freedesktop.org/documentation/application-development/advanced/clocks.html",
        ],
      ],
      quiz: {
        q: "A 30-FPS source feeds one serial stage taking 45 ms per frame. What does a larger waiting queue guarantee?",
        options: [
          "The stage can now process 30 FPS.",
          "Every output will have lower frame age.",
          "It can hold more waiting work; it does not increase service capacity.",
        ],
        answer: 2,
        why: "The service capacity is still about 1000/45 = 22.22 FPS in this model. A larger queue can retain more old frames during overload.",
      },
      cards: [
        [
          "What is the difference between throughput and frame age?",
          "Throughput counts completed work per time. Frame age is the elapsed time from capture to the chosen output boundary.",
        ],
        [
          "Does a larger queue increase a serial stage’s processing capacity?",
          "No. It changes buffering behavior and potentially waiting time, not the service rate.",
        ],
        [
          "What should a tracker know when frames are dropped?",
          "The actual timestamp interval between retained measurements. A fixed assumed interval may be wrong.",
        ],
      ],
      code: '#include <algorithm>\n#include <cmath>\n#include <deque>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <vector>\n\nstruct Frame { int id; double capture, start, end; };\nint main() {\n    const int count = 180, capacity = 3;\n    const double fps = 30.0, service_ms = 45.0, display_ms = 8.0;\n    const bool drop_oldest = true; // false: drop newest incoming frame\n    const double infinity = std::numeric_limits<double>::infinity();\n    int next = 0, dropped = 0;\n    bool busy = false;\n    double finish = infinity;\n    Frame active{};\n    std::deque<Frame> queue;\n    std::vector<double> ages;\n    while (next < count || busy || !queue.empty()) {\n        const double arrival = next < count ? next * 1000.0 / fps : infinity;\n        if (finish <= arrival) { // completion wins at equal timestamps\n            ages.push_back(finish + display_ms - active.capture);\n            busy = false;\n            const double now = finish;\n            finish = infinity;\n            if (!queue.empty()) {\n                active = queue.front(); queue.pop_front();\n                active.start = now; busy = true; finish = now + service_ms;\n            }\n        } else {\n            Frame frame{next++, arrival, 0, 0};\n            if (!busy) {\n                active = frame; active.start = arrival;\n                busy = true; finish = arrival + service_ms;\n            } else if (static_cast<int>(queue.size()) < capacity) {\n                queue.push_back(frame);\n            } else {\n                ++dropped;\n                if (drop_oldest) { queue.pop_front(); queue.push_back(frame); }\n            }\n        }\n    }\n    std::sort(ages.begin(), ages.end());\n    const auto p95_index = static_cast<std::size_t>(std::ceil(.95 * ages.size())) - 1;\n    std::cout << "completed: " << ages.size() << "\\ndropped: " << dropped\n              << std::fixed << std::setprecision(2)\n              << "\\np95 frame age: " << ages[p95_index] << " ms\\n";\n}\n',
    },
    {
      id: "network",
      number: "04",
      path: 3,
      title: "See inside a tiny neural network.",
      subtitle:
        "Follow real numbers through convolution, activation, pooling and a linear head. Then take one checked optimizer step.",
      time: "24 min",
      tag: "AI · First principles",
      keywords:
        "CNN convolution pooling max min average ReLU sigmoid tanh SiLU loss gradient SGD momentum AdamW optimizer head training tensor",
      file: "tiny_network.cpp",
      quick:
        '<h2>A network is a sequence of explicit operations</h2><p>This miniature example has a 3×3 input, a fixed 2×2 filter, an elementwise activation, pooling and a trainable linear head.</p><div class="equation">p = w · pooled + b<br>L = ½(p − target)²</div><p>The default filter produces [0, 0, 1, −2]. ReLU gives [0, 0, 1, 0]. Average pooling gives 0.25. With w = 0.5 and b = 0, prediction is 0.125 and loss is 0.3828125.</p><p>For one SGD update with learning rate 0.1: dw = −0.21875, db = −0.875. Updated w = 0.521875 and b = 0.0875.</p><div class="callout">The convolution filter stays fixed in this lab. The optimizer changes only the two head parameters w and b.</div>',
      understand:
        "<h2>Use a tiny example you can verify by hand</h2><p>Think of the filter as a small measuring template that slides over the image. It looks for a particular local difference. The activation changes each measured value, pooling summarizes the map, and the head converts that summary into one prediction. This is only an analogy: learned networks can represent much richer and less intuitive features.</p><h3>1. Slide the filter</h3><p>Take a 3×3 input and a 2×2 filter. With stride one and no padding, there are four valid positions, giving a 2×2 feature map. Multiply corresponding values and add. As is common in neural-network APIs, the calculation here is cross-correlation: the filter is not flipped.</p><p>The default filter [1, 0; 0, −1] compares the top-left and bottom-right values in each window. The four outputs are 0, 0, 1 and −2. Change one input pixel and see exactly which windows it affects.</p><h3>2. Apply an activation</h3><p>ReLU replaces negative values with zero. Sigmoid maps into (0,1); tanh into (−1,1). SiLU multiplies x by sigmoid(x). The choice affects forward values, gradients and deployment support. There is no activation that is best for every location in every network.</p><h3>3. Pool the map</h3><p>Average pooling distributes equal weight over this whole 2×2 map. Max pooling chooses the largest response; min pooling chooses the smallest for comparison. The pooling in this experiment is global because it reduces the whole map to one value.</p><p>Max/min send the backward signal through the chosen location. This lab selects the first position in a tie; that is an explicit modeling convention. Average pooling divides the signal equally. Min pooling is included as a comparison operation, not as a claim that it is as common as max/average pooling in CNNs.</p><h3>4. Predict and measure error</h3><p>The linear head calculates p = w·pooled + b. Our loss is half the squared error to a scalar target. Its derivative with respect to p is simply p − target. The factor one-half makes this worked derivative convenient.</p><h3>5. Update the parameters</h3><p>By the chain rule, dw = (p − target)·pooled and db = p − target. SGD subtracts learning rate times each gradient. Click “One training step” and compare the values before and after. This is a numerical computation in JavaScript, clearly separate from the C++ compiler below.</p><p>Switch to momentum or AdamW to inspect how state changes the update. The demonstration uses fixed β values and decays both head parameters in AdamW. That is a declared toy configuration; practical parameter-group policies may differ.</p>",
      deep: '<h2>Shapes are part of the algorithm</h2><p>A real convolution can have batch, input-channel and output-channel dimensions, multiple filters, groups, dilation and padding. Our single-channel example intentionally removes those dimensions first. Once this arithmetic is clear, the extra axes can be added without treating them as magic.</p><h3>Derive the backward path</h3><div class="equation">∂L/∂p = p − y<br>∂L/∂w = (p − y) · pooled<br>∂L/∂b = p − y<br>∂L/∂pooled = (p − y) · w</div><p>The final quantity flows through the pooling choice and activation derivative. The lab shows the resulting gradient with respect to the pre-activation map. ReLU uses zero derivative at zero here; a numerical gradient check at a kink is not a reliable test of smooth differentiation. Compare finite differences at smooth points.</p><h3>What optimizers remember</h3><p>SGD in this lab has no accumulated state. Momentum keeps a running update direction. AdamW keeps first/second gradient moment estimates, applies bias correction and uses decoupled weight decay. Each step must use the correct state. Changing the optimizer resets its state here so unrelated histories are not mixed.</p><h3>Make training debuggable</h3><ul><li>Inspect input values, labels, shapes and preprocessing first.</li><li>Check forward values and loss on tiny numerical fixtures.</li><li>Compare gradients at smooth points against finite differences.</li><li>Verify a single update and save/resume optimizer state correctly.</li><li>Try overfitting a tiny dataset before scaling up.</li><li>Separate training mode from whether gradients are tracked.</li></ul><h3>From this head to a detector</h3><p>A detector\'s backbone extracts feature maps; a neck may combine scales; heads predict task-specific outputs. Box, class and quality branches depend on the exact architecture. This scalar head is not a detector, and the experiment does not claim to reproduce FPN, PAN or a full YOLO model. Explore feature pyramids and detection heads in the AI subject outline.</p><h3>Deployment follows the same contracts</h3><p>Preserve input layout, color convention, scaling, operator semantics and output decoding when exporting. If results differ, compare intermediate tensors to locate the first mismatch. A fast engine is not useful if it computes the wrong preprocessing or postprocessing contract.</p><div class="callout warn"><strong>Precision boundary:</strong> JavaScript uses double-precision numbers for these calculations. A deployed FP16/INT8 backend has different numerical behavior. Test tolerances and task accuracy on that backend.</div>',
      sources: [
        [
          "PyTorch neural network modules",
          "https://docs.pytorch.org/docs/stable/nn",
        ],
        [
          "PyTorch optimizers",
          "https://docs.pytorch.org/docs/stable/optim.html",
        ],
        [
          "PyTorch AdamW",
          "https://docs.pytorch.org/docs/stable/generated/torch.optim.AdamW",
        ],
      ],
      quiz: {
        q: "In this lab, which parameters change when you take a training step?",
        options: [
          "Every input pixel and every filter weight.",
          "Only the linear head parameters w and b.",
          "Only the target value.",
        ],
        answer: 1,
        why: "The filter and input are fixed for an update. The optimizer receives only dw and db, so it trains the scalar linear head.",
      },
      cards: [
        [
          "Why is there a factor ½ in the toy squared-error loss?",
          "It makes dL/dp = p − target. It is a declared scaling convention, not a different task.",
        ],
        [
          "What is the first debugging check for a convolution shape mismatch?",
          "Declare input/output axes, kernel size, stride, padding, dilation and channel/group settings.",
        ],
        [
          "Does AdamW keep optimizer state?",
          "Yes: gradient moment estimates and step count, in addition to the parameters. Resuming training requires the relevant state.",
        ],
      ],
      code: '#include <algorithm>\n#include <array>\n#include <iomanip>\n#include <iostream>\n\nint main() {\n    const std::array<double, 9> image{1,0,2, 2,1,0, 0,1,3};\n    const std::array<double, 4> kernel{1,0,0,-1};\n    std::array<double, 4> feature{};\n    for (int y=0; y<2; ++y) for (int x=0; x<2; ++x) {\n        double sum=0;\n        for (int ky=0; ky<2; ++ky) for (int kx=0; kx<2; ++kx)\n            sum += image[(y+ky)*3+x+kx] * kernel[ky*2+kx];\n        feature[y*2+x] = std::max(0.0, sum); // ReLU\n    }\n    double pooled=0;\n    for (double value : feature) pooled += value / 4.0;\n    double w=.5, b=0;\n    const double target=1, lr=.1;\n    const double prediction=w*pooled+b;\n    const double error=prediction-target;\n    const double loss=.5*error*error;\n    const double dw=error*pooled, db=error;\n    w -= lr*dw; b -= lr*db; // train only the linear head; kernel is fixed\n    std::cout << std::fixed << std::setprecision(6)\n              << "pooled: " << pooled << "\\nprediction: " << prediction\n              << "\\nloss: " << loss << "\\ndw: " << dw << "\\ndb: " << db\n              << "\\nafter one SGD step, w: " << w << " b: " << b << \'\\n\';\n}\n',
    },
  ],
  paths: [
    {
      title: "Understand the machine",
      desc: "Shell, COA, ARM, operating systems & Linux.",
      prefix: ["SYSX", "SHELL", "DEV", "TOOL"],
      ready: [],
    },
    {
      title: "Write robust C++",
      desc: "Lifetime, object model, concurrency & compiler behavior.",
      prefix: ["CPP", "DSA"],
      ready: ["ownership"],
    },
    {
      title: "Understand sensors & images",
      desc: "Camera physics, geometry, capture & computer vision.",
      prefix: ["SEN", "ISP", "MATH", "CV", "GST"],
      ready: ["camera"],
    },
    {
      title: "Build perception & AI",
      desc: "Tensors, networks, optimization, tracking & fusion.",
      prefix: ["AI", "CV", "PER", "MATH"],
      ready: ["network"],
    },
    {
      title: "Accelerate & deploy",
      desc: "CUDA, OpenCL, GL/GLES, Vulkan & board systems.",
      prefix: ["GPUX", "BOARD"],
      ready: [],
    },
    {
      title: "Engineer the complete system",
      desc: "Pipelines, protocols, testing, ROS & simulation.",
      prefix: ["ARCH", "NET", "ROS", "SIM", "GST", "VFY", "PY", "DATA"],
      ready: ["pipeline"],
    },
  ],
  projects: [
    {
      id: "P01",
      title: "Build a frame owner",
      desc: "A small runnable C++ starting point for a camera processing core.",
      status: "Starter included",
      file: "frame_ownership.cpp",
      steps: [
        "Run the ownership example and explain every output line.",
        "Add a move-only wrapper for a mock resource with exactly-once release.",
        "Test an early return and an ownership transfer.",
        "Extension: a bounded queue and cancellation; these are not implemented in this starter.",
      ],
    },
    {
      id: "P02",
      title: "Measure freshness, not just FPS",
      desc: "Use a deterministic queue model to compare frame-dropping policies.",
      status: "Starter included",
      file: "pipeline_queue.cpp",
      steps: [
        "Compare service time below and above the capture interval.",
        "Check completed + dropped = generated after drain.",
        "Change capacity and record p95 frame age.",
        "Extension: add jitter and a second serial stage, then verify against hand-calculated traces.",
      ],
    },
    {
      id: "P03",
      title: "Reconstruct a camera view",
      desc: "Use calibration, projection and image remapping to build toward surround view.",
      status: "Planned",
      steps: [
        "Validate projection and coordinate conventions.",
        "Add calibrated image remapping and held-out error checks.",
        "Connect synchronization and blending.",
      ],
    },
    {
      id: "P04",
      title: "Deploy a perception pipeline",
      desc: "Connect training, export, preprocessing, target inference and evaluation.",
      status: "Planned",
      steps: [
        "Establish a checked reference model and dataset split.",
        "Compare intermediate tensors after export.",
        "Profile the complete pipeline on an available target.",
      ],
    },
  ],
};
