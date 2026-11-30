window.STUDIO_DATA.lessons.push(...[
  {
    "id": "matrices-and-poses",
    "number": "2",
    "path": 1,
    "subject": "math",
    "topic": "MATH-02",
    "title": "The order of transformations changes the physical result.",
    "subtitle": "Matrix multiplication, rigid transforms, inverses, rotations and quaternions.",
    "time": "30 min",
    "tag": "Math · Engineering foundations",
    "keywords": "MATH-02 matrices-and-poses The order of transformations changes the physical result. Matrix multiplication, rigid transforms, inverses, rotations and quaternions.",
    "file": "matrices_and_poses.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing V=std::array<double,3>;using M=std::array<V,3>;\nV mul(M a,V p){V r{};for(int i=0;i<3;++i)for(int j=0;j<3;++j)r[i]+=a[i][j]*p[j];return r;}\nV add(V a,V b){for(int i=0;i<3;++i)a[i]+=b[i];return a;}\nstd::optional<M> quat(std::array<double,4> q){\n    double n=std::sqrt(std::inner_product(q.begin(),q.end(),q.begin(),0.));\n    if(!std::isfinite(n)||n<1e-12)return std::nullopt;\n    for(auto& x:q)x/=n;\n    double w=q[0],x=q[1],y=q[2],z=q[3];\n    return M{{{1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)},\n              {2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)},\n              {2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)}}};\n}\nint main(){\n    M r{{{0,-1,0},{1,0,0},{0,0,1}}};V p{1,0,0},t{1,0,0};\n    auto first=mul(r,add(p,t)),second=add(mul(r,p),t);M rt{};\n    for(int i=0;i<3;++i)for(int j=0;j<3;++j)rt[i][j]=r[j][i];\n    auto back=mul(rt,add(second,{-1,0,0}));double s=std::sqrt(.5);\n    auto q=quat({s,0,0,s}),neg=quat({-s,0,0,-s});\n    double error=0;for(int i=0;i<3;++i)for(int j=0;j<3;++j)error+=std::abs((*q)[i][j]-(*neg)[i][j]);\n    std::cout<<\"translate_rotate \"<<first[0]<<' '<<first[1]<<'\\n';\n    std::cout<<\"rotate_translate \"<<second[0]<<' '<<second[1]<<'\\n';\n    std::cout<<\"roundtrip \"<<back[0]<<' '<<back[1]<<'\\n';\n    std::cout<<\"quaternion_sign_error \"<<error<<\" zero_rejected \"<<(!quat({0,0,0,0}))<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>With column vectors, ABp applies B first, then A. A rigid pose is T=[R t;0 1], with RᵀR=I and detR=+1. Its inverse is [Rᵀ −Rᵀt;0 1]. Unit quaternions encode rotation, with q and −q representing the same orientation. Declare frame direction, component order and units before multiplying.</p>",
    "understand": "<h3>Analogy: rotating and moving a desk</h3><p>Move a desk one meter east and then rotate the whole arrangement about the room origin: the displacement rotates too. Rotate the desk first and then move it east: the displacement stays east. This explains noncommutativity. It does not mean that every matrix is a physical rotation; matrices can also scale, shear, project or represent a linear solve.</p><h3>Matrix shape and multiplication</h3><p>An m×n matrix maps an n-component column to m components. Entry (i,j) of AB is the dot product of row i of A with column j of B. Inner dimensions must agree. Associativity permits A(Bp)=(AB)p, but AB usually differs from BA. Storage order in memory is separate from row/column-vector mathematical convention: a row-major buffer does not force row-vector equations. Check API stride, transpose flags and vector convention independently.</p><h3>Represent a rigid pose</h3><p>Use T_AB to map coordinates in B into A. For a point, [pA;1]=T_AB[pB;1]; for a direction use homogeneous last component0 so translation has no effect. R_AB columns are B basis directions expressed in A, and t_AB is B origin expressed in A. Then T_AC=T_AB T_BC because the intermediate frame labels match. SE(3) names the set of proper rigid3D transforms; an arbitrary4×4 matrix does not automatically belong to it.</p><h3>Work composition and inverse</h3><p>Let R be a+90° z rotation and translation t=(1,0,0). For p=(1,0,0), translating then rotating gives R(p+t)=(0,2,0); rotating then translating gives Rp+t=(1,1,0). For q=Rp+t, recover p=Rᵀ(q−t). The inverse translation is −Rᵀt, not simply−t. The editable C++ computes both orders and a round trip; the native reference verifies4×4 composition on non-axis-aligned points as well.</p><h3>Rotation representations and singularities</h3><p>A proper rotation preserves lengths, angles and handedness. Euler angles are compact but require axis order, intrinsic/extrinsic and unit conventions; at certain orientations, two axes align and the parameterization loses local independence, called gimbal lock. The physical orientation still exists. Axis-angle represents rotation about a unit axis by θ. For axis n, Rodrigues uses R=I+sinθ[n]×+(1−cosθ)[n]×², with [n]×v=n×v. Near-zero angles need stable numerical handling.</p><h3>Quaternion meaning and ordering</h3><p>In scalar-first Hamilton convention q=(w,x,y,z), a rotation about unit n by θ uses w=cos(θ/2), vector part=n sin(θ/2). For q=(w,v) and r=(s,u), qr=(ws−v·u, wu+sv+v×u). With active rotations on column vectors, qr applies r then q under this convention. Inversion of a unit q is its conjugate(w,−v); nonunit inversion also divides by squared norm. Reject zero and normalize valid rotation inputs. Some libraries store(x,y,z,w); never pass one order into another silently.</p><h3>Quaternion interpolation and double cover</h3><p>q and−q give the same rotation, so component distance can be misleading. Before shortest-path interpolation, flip the second quaternion when their dot product is negative. SLERP follows the unit-sphere arc; when the angle is tiny, normalized linear interpolation avoids division by a very small sine. SLERP in quaternion space models an orientation path, not complete vehicle dynamics. Renormalize after repeated finite-precision operations and inspect sign handling before differentiating a sequence.</p><h3>Inverse, rank and solving systems</h3><p>A general square matrix is invertible only when full rank. A transpose equals the inverse for orthogonal matrices, not for an arbitrary calibration or scale matrix. To solve Ax=b, use an appropriate factorization rather than explicitly computing A⁻¹. Singular values reveal weak directions and conditioning; a matrix can be invertible in exact arithmetic yet amplify small input errors severely. Homogeneous projective transforms also differ from rigid poses, so the rigid inverse shortcut must not be applied to any4×4 buffer.</p><h3>Debug the transform contract</h3><p>Mirrored axes suggest detR&lt;0 or frame conventions. A correct origin but wrong distant points suggests rotation; a constant offset suggests translation. Check RᵀR, determinant, basis vectors, known points and inverse round trips. A round trip alone cannot catch two mutually inverse but physically wrong calibration matrices. Camera calibration and board mounting still require independent measurements. This lesson validates synthetic math, not a physical rig or an optimized linear algebra library.</p>",
    "deep": "<h3>Analogy: rotating and moving a desk</h3><p>Move a desk one meter east and then rotate the whole arrangement about the room origin: the displacement rotates too. Rotate the desk first and then move it east: the displacement stays east. This explains noncommutativity. It does not mean that every matrix is a physical rotation; matrices can also scale, shear, project or represent a linear solve.</p><h3>Matrix shape and multiplication</h3><p>An m×n matrix maps an n-component column to m components. Entry (i,j) of AB is the dot product of row i of A with column j of B. Inner dimensions must agree. Associativity permits A(Bp)=(AB)p, but AB usually differs from BA. Storage order in memory is separate from row/column-vector mathematical convention: a row-major buffer does not force row-vector equations. Check API stride, transpose flags and vector convention independently.</p><h3>Represent a rigid pose</h3><p>Use T_AB to map coordinates in B into A. For a point, [pA;1]=T_AB[pB;1]; for a direction use homogeneous last component0 so translation has no effect. R_AB columns are B basis directions expressed in A, and t_AB is B origin expressed in A. Then T_AC=T_AB T_BC because the intermediate frame labels match. SE(3) names the set of proper rigid3D transforms; an arbitrary4×4 matrix does not automatically belong to it.</p><h3>Work composition and inverse</h3><p>Let R be a+90° z rotation and translation t=(1,0,0). For p=(1,0,0), translating then rotating gives R(p+t)=(0,2,0); rotating then translating gives Rp+t=(1,1,0). For q=Rp+t, recover p=Rᵀ(q−t). The inverse translation is −Rᵀt, not simply−t. The editable C++ computes both orders and a round trip; the native reference verifies4×4 composition on non-axis-aligned points as well.</p><h3>Rotation representations and singularities</h3><p>A proper rotation preserves lengths, angles and handedness. Euler angles are compact but require axis order, intrinsic/extrinsic and unit conventions; at certain orientations, two axes align and the parameterization loses local independence, called gimbal lock. The physical orientation still exists. Axis-angle represents rotation about a unit axis by θ. For axis n, Rodrigues uses R=I+sinθ[n]×+(1−cosθ)[n]×², with [n]×v=n×v. Near-zero angles need stable numerical handling.</p><h3>Quaternion meaning and ordering</h3><p>In scalar-first Hamilton convention q=(w,x,y,z), a rotation about unit n by θ uses w=cos(θ/2), vector part=n sin(θ/2). For q=(w,v) and r=(s,u), qr=(ws−v·u, wu+sv+v×u). With active rotations on column vectors, qr applies r then q under this convention. Inversion of a unit q is its conjugate(w,−v); nonunit inversion also divides by squared norm. Reject zero and normalize valid rotation inputs. Some libraries store(x,y,z,w); never pass one order into another silently.</p><h3>Quaternion interpolation and double cover</h3><p>q and−q give the same rotation, so component distance can be misleading. Before shortest-path interpolation, flip the second quaternion when their dot product is negative. SLERP follows the unit-sphere arc; when the angle is tiny, normalized linear interpolation avoids division by a very small sine. SLERP in quaternion space models an orientation path, not complete vehicle dynamics. Renormalize after repeated finite-precision operations and inspect sign handling before differentiating a sequence.</p><h3>Inverse, rank and solving systems</h3><p>A general square matrix is invertible only when full rank. A transpose equals the inverse for orthogonal matrices, not for an arbitrary calibration or scale matrix. To solve Ax=b, use an appropriate factorization rather than explicitly computing A⁻¹. Singular values reveal weak directions and conditioning; a matrix can be invertible in exact arithmetic yet amplify small input errors severely. Homogeneous projective transforms also differ from rigid poses, so the rigid inverse shortcut must not be applied to any4×4 buffer.</p><h3>Debug the transform contract</h3><p>Mirrored axes suggest detR&lt;0 or frame conventions. A correct origin but wrong distant points suggests rotation; a constant offset suggests translation. Check RᵀR, determinant, basis vectors, known points and inverse round trips. A round trip alone cannot catch two mutually inverse but physically wrong calibration matrices. Camera calibration and board mounting still require independent measurements. This lesson validates synthetic math, not a physical rig or an optimized linear algebra library.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU transform, optimization, probability, signal and projective-geometry calculations on synthetic inputs. <a href=\"native/math/README.md\">Native lab instructions</a> · <a href=\"native/math/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Calculate the two transformation orders for p=(1,0,0), z rotation90° and t=(1,0,0). Write the inverse translation. For scalar-first q=(√.5,0,0,√.5), what does −q change?</p><details><summary>Worked answer</summary><p>R(p+t)=(0,2,0), while Rp+t=(1,1,0). The inverse translation is−Rᵀt=(0,1,0). Negating all four quaternion components changes the representation but not the rotation. Negating only w generally gives a different represented rotation.</p></details>",
    "prerequisites": [
      "vectors-and-frames"
    ],
    "cards": [
      [
        "Does row-major imply row vectors?",
        "No. Memory layout and algebraic convention are separate contracts."
      ],
      [
        "When is transpose the inverse?",
        "For an orthogonal matrix; a proper rotation additionally has determinant+1."
      ],
      [
        "Why can interpolation need a sign flip?",
        "q and−q are the same orientation but opposite points in quaternion coordinates."
      ],
      [
        "Calculate the two transformation orders for p=(1,0,0), z rotation90° and t=(1,0,0). Write the inverse translation. For scalar-first q=(√.5,0,0,√.5), what does −q change?",
        "R(p+t)=(0,2,0), while Rp+t=(1,1,0). The inverse translation is−Rᵀt=(0,1,0). Negating all four quaternion components changes the representation but not the rotation. Negating only w generally gives a different represented rotation."
      ]
    ],
    "quiz": {
      "q": "The correct inverse of pA=RpB+t is:",
      "options": [
        "pB=Rᵀ(pA−t), for a rotation R",
        "pB=RᵀpA−t always",
        "pB=RpA+t"
      ],
      "answer": 0,
      "why": "Translation must be subtracted in A before rotating back to B."
    },
    "sources": [
      [
        "Modern Robotics transforms",
        "https://modernrobotics.northwestern.edu/nu-gm-book-resource/3-3-1-homogeneous-transformation-matrices/"
      ],
      [
        "Quaternion conventions",
        "https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.transform.Rotation.from_quat.html"
      ]
    ],
    "scenarios": [
      {
        "id": "matrices-and-poses-trace",
        "title": "Follow the checked calculation",
        "file": "matrices_and_poses.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing V=std::array<double,3>;using M=std::array<V,3>;\nV mul(M a,V p){V r{};for(int i=0;i<3;++i)for(int j=0;j<3;++j)r[i]+=a[i][j]*p[j];return r;}\nV add(V a,V b){for(int i=0;i<3;++i)a[i]+=b[i];return a;}\nstd::optional<M> quat(std::array<double,4> q){\n    double n=std::sqrt(std::inner_product(q.begin(),q.end(),q.begin(),0.));\n    if(!std::isfinite(n)||n<1e-12)return std::nullopt;\n    for(auto& x:q)x/=n;\n    double w=q[0],x=q[1],y=q[2],z=q[3];\n    return M{{{1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)},\n              {2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)},\n              {2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)}}};\n}\nint main(){\n    M r{{{0,-1,0},{1,0,0},{0,0,1}}};V p{1,0,0},t{1,0,0};\n    auto first=mul(r,add(p,t)),second=add(mul(r,p),t);M rt{};\n    for(int i=0;i<3;++i)for(int j=0;j<3;++j)rt[i][j]=r[j][i];\n    auto back=mul(rt,add(second,{-1,0,0}));double s=std::sqrt(.5);\n    auto q=quat({s,0,0,s}),neg=quat({-s,0,0,-s});\n    double error=0;for(int i=0;i<3;++i)for(int j=0;j<3;++j)error+=std::abs((*q)[i][j]-(*neg)[i][j]);\n    std::cout<<\"translate_rotate \"<<first[0]<<' '<<first[1]<<'\\n';\n    std::cout<<\"rotate_translate \"<<second[0]<<' '<<second[1]<<'\\n';\n    std::cout<<\"roundtrip \"<<back[0]<<' '<<back[1]<<'\\n';\n    std::cout<<\"quaternion_sign_error \"<<error<<\" zero_rejected \"<<(!quat({0,0,0,0}))<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "translate_rotate 0 2\nrotate_translate 1 1\nroundtrip 1 0\nquaternion_sign_error 0 zero_rejected 1\n",
        "steps": [
          {
            "label": "Declare",
            "detail": "Use column vectors and explicit frame directions."
          },
          {
            "label": "Compose",
            "detail": "Rightmost transform acts first."
          },
          {
            "label": "Invert",
            "detail": "Rotate the negative translation correctly."
          },
          {
            "label": "Represent",
            "detail": "Normalize quaternions and handle their double cover."
          }
        ],
        "frames": [
          {
            "expression": "Declare",
            "objects": [
              {
                "name": "State",
                "detail": "Use column vectors and explicit frame directions."
              }
            ]
          },
          {
            "expression": "Compose",
            "objects": [
              {
                "name": "State",
                "detail": "Rightmost transform acts first."
              }
            ]
          },
          {
            "expression": "Invert",
            "objects": [
              {
                "name": "State",
                "detail": "Rotate the negative translation correctly."
              }
            ]
          },
          {
            "expression": "Represent",
            "objects": [
              {
                "name": "State",
                "detail": "Normalize quaternions and handle their double cover."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "derivatives-and-solvers",
    "number": "3",
    "path": 1,
    "subject": "math",
    "topic": "MATH-03",
    "title": "A derivative predicts a local change; an optimizer chooses a step.",
    "subtitle": "Gradients, Jacobians, least squares, curvature and constraints.",
    "time": "30 min",
    "tag": "Math · Engineering foundations",
    "keywords": "MATH-03 derivatives-and-solvers A derivative predicts a local change; an optimizer chooses a step. Gradients, Jacobians, least squares, curvature and constraints.",
    "file": "derivatives_and_solvers.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<std::array<double,2>> fit(const std::vector<double>& x,const std::vector<double>& y){\n    if(x.size()!=y.size()||x.size()<2)return std::nullopt;\n    double mx=0,my=0;for(std::size_t i=0;i<x.size();++i){if(!std::isfinite(x[i])||!std::isfinite(y[i]))return std::nullopt;mx+=x[i];my+=y[i];}\n    mx/=x.size();my/=y.size();double xx=0,xy=0;\n    for(std::size_t i=0;i<x.size();++i){xx+=(x[i]-mx)*(x[i]-mx);xy+=(x[i]-mx)*(y[i]-my);}\n    if(xx<=1e-12)return std::nullopt;\n    double m=xy/xx;return std::array<double,2>{m,my-m*mx};\n}\nint main(){\n    auto line=fit({0,1,2},{1,3,5});std::cout<<\"slope \"<<(*line)[0]<<\" intercept \"<<(*line)[1]<<'\\n';\n    std::cout<<\"rank_rejected \"<<(!fit({1,1,1},{1,3,5}))<<'\\n';\n    for(double alpha:{.25,.5,1.}){double x=0;for(int i=0;i<4;++i)x-=alpha*2*(x-3);std::cout<<\"alpha \"<<alpha<<\" after4 \"<<x<<'\\n';}\n    double x=0;for(int i=0;i<10;++i)x=std::clamp(x-.25*2*(x-3),0.,2.);\n    std::cout<<\"constrained \"<<x<<\" gradient \"<<2*(x-3)<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>A derivative is local sensitivity. A gradient describes a scalar objective; a Jacobian maps input perturbations to output perturbations. Least squares minimizes residual energy. Step size, rank, conditioning and constraints determine whether a useful derivative produces a useful solution.</p>",
    "understand": "<h3>Analogy: a local slope on a landscape</h3><p>A slope tells you which nearby direction rises fastest, not where the best valley lies across the mountain. A gradient is this local information for many variables. The analogy stops at nonsmooth points and constraints: a wall can make the unconstrained downhill direction infeasible, and a flat location may be a saddle rather than a minimum.</p><h3>Derivatives, partials and chain rule</h3><p>For f(x)=x², f′(x)=2x; near x, f(x+δ)≈f(x)+f′(x)δ. A partial derivative changes one coordinate while fixing others. If y=g(x) and loss=L(y), the chain rule multiplies the appropriate local sensitivities. Units matter: differentiating meters with respect to seconds gives m/s. An exact derivative describes the chosen model, not whether that model matches a real camera. Discontinuities, clamping and branch conditions require careful interpretation.</p><h3>Gradient, Jacobian and Hessian</h3><p>For scalar f:Rⁿ→R, ∇f collects partials; here it is a column. For vector h:Rⁿ→Rᵐ, J has m rows and n columns, J_ij=∂hi/∂xj. Then δh≈Jδx. For a scalar twice-differentiable objective the Hessian collects second partials and describes local curvature. Shape checking prevents common transposition errors. For h(x,y)=(x²+y,xy), J=[[2x,1],[y,x]]; at(2,3), J=[[4,1],[3,2]].</p><h3>Connect the Jacobian to camera projection</h3><p>For u=fX/Z+cx and v=fY/Z+cy, J=[[f/Z,0,−fX/Z²],[0,f/Z,−fY/Z²]]. It maps small3D perturbations to image perturbations at that point. Z near zero creates huge sensitivity and invalidates naive linear approximations. The native reference checks this Jacobian against central finite differences away from singularities. A large perturbation may need relinearization; equality is first order, not a global projection rule.</p><h3>Least squares from residuals</h3><p>For residual r=Aθ−b, minimize .5||r||². Its gradient is Aᵀr and a stationary point satisfies AᵀAθ=Aᵀb. Full column rank gives a unique solution; rank deficiency means some parameter combinations cannot be determined. Our line y=mx+c fitted to x=[0,1,2],y=[1,3,5] gives m=2,c=1. The small C++ derives a centered scalar line fit and rejects identical x values. The NumPy companion uses lstsq and checks its residual orthogonality.</p><h3>Choose a numerical solver</h3><p>Forming AᵀA squares the2-norm condition number for full-column-rank A, so QR or SVD is often preferable when accuracy matters. Weighted least squares uses residuals normalized by their uncertainty; correlated noise requires whitening with the covariance structure. Robust losses reduce the influence of large residuals but introduce tuning and may require iterative methods. For nonlinear r(θ), Gauss–Newton solves a linearized least-squares increment; damping such as Levenberg–Marquardt can stabilize steps but does not guarantee a global solution.</p><h3>Step size and curvature</h3><p>Gradient descent uses θnext=θ−α∇f. For f=(x−3)², xnext−3=(1−2α)(x−3). Thus 0&lt;α&lt;1 contracts error, α=.5 reaches the optimum in one exact step, α=1 oscillates without decay, and α&gt;1 diverges except when already at the optimum. This bound belongs to this quadratic, not all neural networks. A line search checks candidate progress; learning-rate schedules and Adam address other behaviors but still need objective/gradient validation.</p><h3>Constraints and feasible solutions</h3><p>For minimizing (x−3)² subject to0≤x≤2, the constrained optimum is x=2 although its unconstrained gradient is nonzero. Projected gradient clamps a tentative step into this interval. More general constraints need an appropriate projection or constrained solver. Lagrange multipliers express a balance between objective and constraint gradients; complementary slackness distinguishes active inequalities under KKT conditions. KKT sufficiency needs suitable convexity assumptions; writing the equations alone does not prove a nonconvex global minimum.</p><h3>Stop and debug for the right reason</h3><p>Inspect objective change, gradient/residual norm, step norm, feasibility and iteration limits. A small step caused by a tiny learning rate is not proof of optimality. Check derivatives with finite differences over several step sizes and avoid nondifferentiable ties. Scaling variables from meters to millimeters changes conditioning and step interpretation. Synthetic exact fits validate arithmetic; real calibration also needs excitation, outlier review and held-out reprojection checks.</p>",
    "deep": "<h3>Analogy: a local slope on a landscape</h3><p>A slope tells you which nearby direction rises fastest, not where the best valley lies across the mountain. A gradient is this local information for many variables. The analogy stops at nonsmooth points and constraints: a wall can make the unconstrained downhill direction infeasible, and a flat location may be a saddle rather than a minimum.</p><h3>Derivatives, partials and chain rule</h3><p>For f(x)=x², f′(x)=2x; near x, f(x+δ)≈f(x)+f′(x)δ. A partial derivative changes one coordinate while fixing others. If y=g(x) and loss=L(y), the chain rule multiplies the appropriate local sensitivities. Units matter: differentiating meters with respect to seconds gives m/s. An exact derivative describes the chosen model, not whether that model matches a real camera. Discontinuities, clamping and branch conditions require careful interpretation.</p><h3>Gradient, Jacobian and Hessian</h3><p>For scalar f:Rⁿ→R, ∇f collects partials; here it is a column. For vector h:Rⁿ→Rᵐ, J has m rows and n columns, J_ij=∂hi/∂xj. Then δh≈Jδx. For a scalar twice-differentiable objective the Hessian collects second partials and describes local curvature. Shape checking prevents common transposition errors. For h(x,y)=(x²+y,xy), J=[[2x,1],[y,x]]; at(2,3), J=[[4,1],[3,2]].</p><h3>Connect the Jacobian to camera projection</h3><p>For u=fX/Z+cx and v=fY/Z+cy, J=[[f/Z,0,−fX/Z²],[0,f/Z,−fY/Z²]]. It maps small3D perturbations to image perturbations at that point. Z near zero creates huge sensitivity and invalidates naive linear approximations. The native reference checks this Jacobian against central finite differences away from singularities. A large perturbation may need relinearization; equality is first order, not a global projection rule.</p><h3>Least squares from residuals</h3><p>For residual r=Aθ−b, minimize .5||r||². Its gradient is Aᵀr and a stationary point satisfies AᵀAθ=Aᵀb. Full column rank gives a unique solution; rank deficiency means some parameter combinations cannot be determined. Our line y=mx+c fitted to x=[0,1,2],y=[1,3,5] gives m=2,c=1. The small C++ derives a centered scalar line fit and rejects identical x values. The NumPy companion uses lstsq and checks its residual orthogonality.</p><h3>Choose a numerical solver</h3><p>Forming AᵀA squares the2-norm condition number for full-column-rank A, so QR or SVD is often preferable when accuracy matters. Weighted least squares uses residuals normalized by their uncertainty; correlated noise requires whitening with the covariance structure. Robust losses reduce the influence of large residuals but introduce tuning and may require iterative methods. For nonlinear r(θ), Gauss–Newton solves a linearized least-squares increment; damping such as Levenberg–Marquardt can stabilize steps but does not guarantee a global solution.</p><h3>Step size and curvature</h3><p>Gradient descent uses θnext=θ−α∇f. For f=(x−3)², xnext−3=(1−2α)(x−3). Thus 0&lt;α&lt;1 contracts error, α=.5 reaches the optimum in one exact step, α=1 oscillates without decay, and α&gt;1 diverges except when already at the optimum. This bound belongs to this quadratic, not all neural networks. A line search checks candidate progress; learning-rate schedules and Adam address other behaviors but still need objective/gradient validation.</p><h3>Constraints and feasible solutions</h3><p>For minimizing (x−3)² subject to0≤x≤2, the constrained optimum is x=2 although its unconstrained gradient is nonzero. Projected gradient clamps a tentative step into this interval. More general constraints need an appropriate projection or constrained solver. Lagrange multipliers express a balance between objective and constraint gradients; complementary slackness distinguishes active inequalities under KKT conditions. KKT sufficiency needs suitable convexity assumptions; writing the equations alone does not prove a nonconvex global minimum.</p><h3>Stop and debug for the right reason</h3><p>Inspect objective change, gradient/residual norm, step norm, feasibility and iteration limits. A small step caused by a tiny learning rate is not proof of optimality. Check derivatives with finite differences over several step sizes and avoid nondifferentiable ties. Scaling variables from meters to millimeters changes conditioning and step interpretation. Synthetic exact fits validate arithmetic; real calibration also needs excitation, outlier review and held-out reprojection checks.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU transform, optimization, probability, signal and projective-geometry calculations on synthetic inputs. <a href=\"native/math/README.md\">Native lab instructions</a> · <a href=\"native/math/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Fit y=mx+c to(0,1),(1,3),(2,5). Starting at x=0 for f=(x−3)², compare one step at α=.25,.5 and1. Under x∈[0,2], where is the optimum and must its gradient vanish?</p><details><summary>Worked answer</summary><p>The line has m=2,c=1. The three first iterates are1.5,3 and6. α=1 then oscillates0↔6. With the box constraint the optimum is2 and f′(2)=−2; a boundary optimum need not have zero unconstrained gradient. Equal x inputs make the line slope unidentifiable.</p></details>",
    "prerequisites": [
      "matrices-and-poses"
    ],
    "cards": [
      [
        "Gradient versus Jacobian?",
        "Gradient: scalar output sensitivity. Jacobian: all partials for a vector output."
      ],
      [
        "Why avoid normal equations for difficult data?",
        "Forming AᵀA can substantially worsen conditioning."
      ],
      [
        "Does tiny step prove convergence?",
        "No. It can reflect scaling, a tiny rate, numerical limits or a stalled solver."
      ],
      [
        "Fit y=mx+c to(0,1),(1,3),(2,5). Starting at x=0 for f=(x−3)², compare one step at α=.25,.5 and1. Under x∈[0,2], where is the optimum and must its gradient vanish?",
        "The line has m=2,c=1. The three first iterates are1.5,3 and6. α=1 then oscillates0↔6. With the box constraint the optimum is2 and f′(2)=−2; a boundary optimum need not have zero unconstrained gradient. Equal x inputs make the line slope unidentifiable."
      ]
    ],
    "quiz": {
      "q": "All line-fit x values are identical. What should the slope solver report?",
      "options": [
        "Rank deficiency / unidentifiable slope",
        "A uniquely correct slope0",
        "A large random slope"
      ],
      "answer": 0,
      "why": "The observations cannot distinguish slope from intercept."
    },
    "sources": [
      [
        "NumPy least squares",
        "https://numpy.org/doc/2.3/reference/generated/numpy.linalg.lstsq.html"
      ],
      [
        "Convex optimization reference",
        "https://web.stanford.edu/~boyd/cvxbook/"
      ]
    ],
    "scenarios": [
      {
        "id": "derivatives-and-solvers-trace",
        "title": "Follow the checked calculation",
        "file": "derivatives_and_solvers.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<std::array<double,2>> fit(const std::vector<double>& x,const std::vector<double>& y){\n    if(x.size()!=y.size()||x.size()<2)return std::nullopt;\n    double mx=0,my=0;for(std::size_t i=0;i<x.size();++i){if(!std::isfinite(x[i])||!std::isfinite(y[i]))return std::nullopt;mx+=x[i];my+=y[i];}\n    mx/=x.size();my/=y.size();double xx=0,xy=0;\n    for(std::size_t i=0;i<x.size();++i){xx+=(x[i]-mx)*(x[i]-mx);xy+=(x[i]-mx)*(y[i]-my);}\n    if(xx<=1e-12)return std::nullopt;\n    double m=xy/xx;return std::array<double,2>{m,my-m*mx};\n}\nint main(){\n    auto line=fit({0,1,2},{1,3,5});std::cout<<\"slope \"<<(*line)[0]<<\" intercept \"<<(*line)[1]<<'\\n';\n    std::cout<<\"rank_rejected \"<<(!fit({1,1,1},{1,3,5}))<<'\\n';\n    for(double alpha:{.25,.5,1.}){double x=0;for(int i=0;i<4;++i)x-=alpha*2*(x-3);std::cout<<\"alpha \"<<alpha<<\" after4 \"<<x<<'\\n';}\n    double x=0;for(int i=0;i<10;++i)x=std::clamp(x-.25*2*(x-3),0.,2.);\n    std::cout<<\"constrained \"<<x<<\" gradient \"<<2*(x-3)<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "slope 2 intercept 1\nrank_rejected 1\nalpha 0.25 after4 2.8125\nalpha 0.5 after4 3\nalpha 1 after4 0\nconstrained 2 gradient -2\n",
        "steps": [
          {
            "label": "Model",
            "detail": "Define parameters, residuals and units."
          },
          {
            "label": "Differentiate",
            "detail": "Check Jacobian shape and local sensitivity."
          },
          {
            "label": "Solve",
            "detail": "Inspect rank and choose a stable method."
          },
          {
            "label": "Constrain",
            "detail": "Respect the feasible set and stopping criteria."
          }
        ],
        "frames": [
          {
            "expression": "Model",
            "objects": [
              {
                "name": "State",
                "detail": "Define parameters, residuals and units."
              }
            ]
          },
          {
            "expression": "Differentiate",
            "objects": [
              {
                "name": "State",
                "detail": "Check Jacobian shape and local sensitivity."
              }
            ]
          },
          {
            "expression": "Solve",
            "objects": [
              {
                "name": "State",
                "detail": "Inspect rank and choose a stable method."
              }
            ]
          },
          {
            "expression": "Constrain",
            "objects": [
              {
                "name": "State",
                "detail": "Respect the feasible set and stopping criteria."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "probability-and-estimation",
    "number": "4",
    "path": 1,
    "subject": "math",
    "topic": "MATH-04",
    "title": "Confidence needs a model, a base rate and an uncertainty budget.",
    "subtitle": "Random variables, conditional probability, Bayes, covariance and estimation.",
    "time": "30 min",
    "tag": "Math · Engineering foundations",
    "keywords": "MATH-04 probability-and-estimation Confidence needs a model, a base rate and an uncertainty budget. Random variables, conditional probability, Bayes, covariance and estimation.",
    "file": "probability_and_estimation.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<double> posterior(double prior,double sensitivity,double falsePositive){\n    for(double p:{prior,sensitivity,falsePositive})if(!std::isfinite(p)||p<0||p>1)return std::nullopt;\n    double yes=prior*sensitivity,no=(1-prior)*falsePositive;\n    if(yes+no<=0)return std::nullopt;\n    return yes/(yes+no);\n}\nstd::optional<double> sumVariance(double a,double b,double cov){\n    if(!std::isfinite(a)||!std::isfinite(b)||!std::isfinite(cov)||a<0||b<0||cov*cov>a*b)return std::nullopt;\n    return a+b+2*cov;\n}\nint main(){\n    std::cout<<std::fixed<<std::setprecision(6);\n    std::cout<<\"posterior \"<<*posterior(.01,.9,.05)<<'\\n';\n    std::cout<<\"positive_event_impossible \"<<(!posterior(.2,0,0))<<'\\n';\n    std::cout<<\"sum_variance \"<<*sumVariance(4,9,3)<<'\\n';\n    std::cout<<\"invalid_covariance \"<<(!sumVariance(4,9,7))<<'\\n';\n    std::cout<<\"independent_mean_variance \"<<4./10<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Bayes updates prior beliefs using likelihood and evidence. P(A|B) generally differs from P(B|A). Covariance describes modeled joint spread, not a guaranteed error bound. Propagate small perturbations with JΣJᵀ and include correlation. State which parameter is estimated, from which observations and under which assumptions.</p>",
    "understand": "<h3>Analogy: a noisy alarm and a rare event</h3><p>An alarm that usually fires during an event may still produce many false alarms when the event is rare. Count the population before interpreting the beep. The analogy explains base rates, but it assumes stable event prevalence and detector behavior; a new driving domain can change both.</p><h3>Random variables and distributions</h3><p>A random variable maps outcomes to numbers. A discrete mass function sums to1; a continuous density integrates to1 and may exceed1 at a point because density is not point probability. For a continuous variable, probability over an interval is an integral. Expectation is a probability-weighted average, not necessarily a possible observed value. Variance E[(X−μ)²] has squared units, while standard deviation shares the units of X. A Gaussian model is convenient, but multimodal or heavy-tailed errors can violate it.</p><h3>Conditional probability and independence</h3><p>P(A|B)=P(A∩B)/P(B), when P(B)&gt;0. Independence means P(A∩B)=P(A)P(B), not that events are merely different or measured by separate sensors. Conditional independence given a state is another assumption. Shared calibration, clocks, training data and reused detections can correlate sensor errors. Multiplying probabilities without checking the model can create extreme but unjustified confidence.</p><h3>Bayes with actual counts</h3><p>Let event prior=.01, sensitivity P(+|event)=.9 and false-positive rate P(+|no event)=.05. In10000 hypothetical samples,100 contain the event:90 positive;9900 do not:495 positive. P(event|+)=90/(90+495)=.153846. The denominator includes all ways to get a positive. A90% sensitivity is not90% probability of the event after an alert. The C++ returns unknown if the positive event has zero probability under the supplied model.</p><h3>Likelihood, MLE and MAP</h3><p>A likelihood treats observed data as fixed and varies the parameter; it need not integrate to1 over the parameter. Maximum likelihood chooses the parameter maximizing it. MAP multiplies likelihood by a parameter prior, so regularization can have a Bayesian interpretation under a specified prior. For independent Gaussian measurements of a common mean with equal known variance, the sample average is the MLE; unequal known variances lead to precision weighting. A biased sensor can remain biased after averaging many samples.</p><h3>Covariance and correlation</h3><p>For vector X, Σij=E[(Xi−μi)(Xj−μj)]. The diagonal contains variances; off-diagonal entries describe linear co-variation. Covariance is symmetric positive semidefinite for a valid distribution. Correlation normalizes covariance by the two standard deviations, when nonzero. Zero correlation does not imply independence in general. A tilted covariance ellipse describes spread in correlated directions. Separate a covariance matrix from a matrix of pairwise distance or similarity values.</p><h3>Propagate uncertain quantities</h3><p>For y=h(x), small perturbations give δy≈Jδx and Σy≈JΣxJᵀ. For y=x1+x2, Var(y)=v1+v2+2cov12. With v1=4,v2=9,cov12=3, the result is19, not13. A linear map gives exact covariance propagation when moments exist; a nonlinear map uses a local approximation and may miss bias or skew. Camera depth Z=fB/d becomes strongly nonlinear at small d; a symmetric disparity uncertainty can yield asymmetric depth uncertainty.</p><h3>Estimate, uncertainty and calibration</h3><p>An estimator is a rule mapping observations to a parameter estimate. Discuss bias, variance, consistency and identifiability separately. For independent equal-variance samples, the mean variance decreases as σ²/n; correlated samples can carry much less new information. A filter covariance is conditional on its noise/model assumptions, not a promise about true error. Compare normalized residuals and empirical coverage with the claimed intervals. A classifier confidence score is not automatically a calibrated probability.</p><h3>Numerical and real-world failure checks</h3><p>Work in log likelihoods for long products and use stable normalization such as log-sum-exp. Reject impossible probabilities, negative variance and singular denominators explicitly. Evaluation datasets may have a different class balance from deployment. Report performance by scenario and missing-data coverage, not only an overall confidence number. The native fixture checks Bayes arithmetic, covariance PSD/propagation, a sample estimator and a seeded Monte Carlo linear-map comparison; it is not a calibration study of a real ADAS model.</p>",
    "deep": "<h3>Analogy: a noisy alarm and a rare event</h3><p>An alarm that usually fires during an event may still produce many false alarms when the event is rare. Count the population before interpreting the beep. The analogy explains base rates, but it assumes stable event prevalence and detector behavior; a new driving domain can change both.</p><h3>Random variables and distributions</h3><p>A random variable maps outcomes to numbers. A discrete mass function sums to1; a continuous density integrates to1 and may exceed1 at a point because density is not point probability. For a continuous variable, probability over an interval is an integral. Expectation is a probability-weighted average, not necessarily a possible observed value. Variance E[(X−μ)²] has squared units, while standard deviation shares the units of X. A Gaussian model is convenient, but multimodal or heavy-tailed errors can violate it.</p><h3>Conditional probability and independence</h3><p>P(A|B)=P(A∩B)/P(B), when P(B)&gt;0. Independence means P(A∩B)=P(A)P(B), not that events are merely different or measured by separate sensors. Conditional independence given a state is another assumption. Shared calibration, clocks, training data and reused detections can correlate sensor errors. Multiplying probabilities without checking the model can create extreme but unjustified confidence.</p><h3>Bayes with actual counts</h3><p>Let event prior=.01, sensitivity P(+|event)=.9 and false-positive rate P(+|no event)=.05. In10000 hypothetical samples,100 contain the event:90 positive;9900 do not:495 positive. P(event|+)=90/(90+495)=.153846. The denominator includes all ways to get a positive. A90% sensitivity is not90% probability of the event after an alert. The C++ returns unknown if the positive event has zero probability under the supplied model.</p><h3>Likelihood, MLE and MAP</h3><p>A likelihood treats observed data as fixed and varies the parameter; it need not integrate to1 over the parameter. Maximum likelihood chooses the parameter maximizing it. MAP multiplies likelihood by a parameter prior, so regularization can have a Bayesian interpretation under a specified prior. For independent Gaussian measurements of a common mean with equal known variance, the sample average is the MLE; unequal known variances lead to precision weighting. A biased sensor can remain biased after averaging many samples.</p><h3>Covariance and correlation</h3><p>For vector X, Σij=E[(Xi−μi)(Xj−μj)]. The diagonal contains variances; off-diagonal entries describe linear co-variation. Covariance is symmetric positive semidefinite for a valid distribution. Correlation normalizes covariance by the two standard deviations, when nonzero. Zero correlation does not imply independence in general. A tilted covariance ellipse describes spread in correlated directions. Separate a covariance matrix from a matrix of pairwise distance or similarity values.</p><h3>Propagate uncertain quantities</h3><p>For y=h(x), small perturbations give δy≈Jδx and Σy≈JΣxJᵀ. For y=x1+x2, Var(y)=v1+v2+2cov12. With v1=4,v2=9,cov12=3, the result is19, not13. A linear map gives exact covariance propagation when moments exist; a nonlinear map uses a local approximation and may miss bias or skew. Camera depth Z=fB/d becomes strongly nonlinear at small d; a symmetric disparity uncertainty can yield asymmetric depth uncertainty.</p><h3>Estimate, uncertainty and calibration</h3><p>An estimator is a rule mapping observations to a parameter estimate. Discuss bias, variance, consistency and identifiability separately. For independent equal-variance samples, the mean variance decreases as σ²/n; correlated samples can carry much less new information. A filter covariance is conditional on its noise/model assumptions, not a promise about true error. Compare normalized residuals and empirical coverage with the claimed intervals. A classifier confidence score is not automatically a calibrated probability.</p><h3>Numerical and real-world failure checks</h3><p>Work in log likelihoods for long products and use stable normalization such as log-sum-exp. Reject impossible probabilities, negative variance and singular denominators explicitly. Evaluation datasets may have a different class balance from deployment. Report performance by scenario and missing-data coverage, not only an overall confidence number. The native fixture checks Bayes arithmetic, covariance PSD/propagation, a sample estimator and a seeded Monte Carlo linear-map comparison; it is not a calibration study of a real ADAS model.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU transform, optimization, probability, signal and projective-geometry calculations on synthetic inputs. <a href=\"native/math/README.md\">Native lab instructions</a> · <a href=\"native/math/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>An event occurs1% of the time; sensitivity is90% and false-positive rate5%. Compute the posterior after a positive. Then calculate Var(X+Y) for variances4 and9 with covariance3. What assumption would yield13 instead?</p><details><summary>Worked answer</summary><p>Posterior=.009/(.009+.0495)=2/13≈.153846. Sum variance=4+9+2×3=19. A result13 assumes zero covariance; independence is sufficient for zero covariance when moments exist, but zero covariance alone need not establish independence.</p></details>",
    "prerequisites": [
      "derivatives-and-solvers"
    ],
    "cards": [
      [
        "Likelihood equals posterior?",
        "No. Posterior also includes the prior and normalization."
      ],
      [
        "Does covariance include every source of error?",
        "Only what the chosen model represents. Unknown bias or drift can be missing."
      ],
      [
        "Do two sensors imply independence?",
        "No. Shared errors or reused information can correlate them."
      ],
      [
        "An event occurs1% of the time; sensitivity is90% and false-positive rate5%. Compute the posterior after a positive. Then calculate Var(X+Y) for variances4 and9 with covariance3. What assumption would yield13 instead?",
        "Posterior=.009/(.009+.0495)=2/13≈.153846. Sum variance=4+9+2×3=19. A result13 assumes zero covariance; independence is sufficient for zero covariance when moments exist, but zero covariance alone need not establish independence."
      ]
    ],
    "quiz": {
      "q": "A rare-event detector has90% sensitivity. After a positive, probability is:",
      "options": [
        "Undetermined until prior and false-positive rate are supplied",
        "Always90%",
        "Always10%"
      ],
      "answer": 0,
      "why": "Sensitivity conditions on the event; posterior conditions on the observation."
    },
    "sources": [
      [
        "MIT probability course",
        "https://ocw.mit.edu/courses/6-041-probabilistic-systems-analysis-and-applied-probability-fall-2010/"
      ],
      [
        "NumPy covariance",
        "https://numpy.org/doc/2.3/reference/generated/numpy.cov.html"
      ]
    ],
    "scenarios": [
      {
        "id": "probability-and-estimation-trace",
        "title": "Follow the checked calculation",
        "file": "probability_and_estimation.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nstd::optional<double> posterior(double prior,double sensitivity,double falsePositive){\n    for(double p:{prior,sensitivity,falsePositive})if(!std::isfinite(p)||p<0||p>1)return std::nullopt;\n    double yes=prior*sensitivity,no=(1-prior)*falsePositive;\n    if(yes+no<=0)return std::nullopt;\n    return yes/(yes+no);\n}\nstd::optional<double> sumVariance(double a,double b,double cov){\n    if(!std::isfinite(a)||!std::isfinite(b)||!std::isfinite(cov)||a<0||b<0||cov*cov>a*b)return std::nullopt;\n    return a+b+2*cov;\n}\nint main(){\n    std::cout<<std::fixed<<std::setprecision(6);\n    std::cout<<\"posterior \"<<*posterior(.01,.9,.05)<<'\\n';\n    std::cout<<\"positive_event_impossible \"<<(!posterior(.2,0,0))<<'\\n';\n    std::cout<<\"sum_variance \"<<*sumVariance(4,9,3)<<'\\n';\n    std::cout<<\"invalid_covariance \"<<(!sumVariance(4,9,7))<<'\\n';\n    std::cout<<\"independent_mean_variance \"<<4./10<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "posterior 0.153846\npositive_event_impossible 1\nsum_variance 19.000000\ninvalid_covariance 1\nindependent_mean_variance 0.400000\n",
        "steps": [
          {
            "label": "Condition",
            "detail": "Distinguish event-given-alarm from alarm-given-event."
          },
          {
            "label": "Count",
            "detail": "Include false positives from the non-event population."
          },
          {
            "label": "Correlate",
            "detail": "Keep cross terms in uncertainty propagation."
          },
          {
            "label": "Interpret",
            "detail": "Separate model confidence from observed reliability."
          }
        ],
        "frames": [
          {
            "expression": "Condition",
            "objects": [
              {
                "name": "State",
                "detail": "Distinguish event-given-alarm from alarm-given-event."
              }
            ]
          },
          {
            "expression": "Count",
            "objects": [
              {
                "name": "State",
                "detail": "Include false positives from the non-event population."
              }
            ]
          },
          {
            "expression": "Correlate",
            "objects": [
              {
                "name": "State",
                "detail": "Keep cross terms in uncertainty propagation."
              }
            ]
          },
          {
            "expression": "Interpret",
            "objects": [
              {
                "name": "State",
                "detail": "Separate model confidence from observed reliability."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "sampling-and-numerics",
    "number": "5",
    "path": 1,
    "subject": "math",
    "topic": "MATH-05",
    "title": "Sampling can hide information; arithmetic can hide error.",
    "subtitle": "Aliasing, Fourier analysis, filters, discretization and floating-point stability.",
    "time": "30 min",
    "tag": "Math · Engineering foundations",
    "keywords": "MATH-05 sampling-and-numerics Sampling can hide information; arithmetic can hide error. Aliasing, Fourier analysis, filters, discretization and floating-point stability.",
    "file": "sampling_and_numerics.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    const double pi=std::acos(-1.);double aliasError=0;\n    for(int n=0;n<8;++n)aliasError=std::max(aliasError,std::abs(std::cos(2*pi*6*n/8)-std::cos(2*pi*2*n/8)));\n    std::cout<<\"alias_agrees \"<<(aliasError<1e-12)<<'\\n';\n    std::array<double,3> h{1./3,1./3,1./3};std::cout<<\"FIR_DC_gain \"<<std::accumulate(h.begin(),h.end(),0.)<<'\\n';\n    for(double dt:{.25,1.1}){double x=1;for(int i=0;i<4;++i)x*=1-2*dt;std::cout<<\"Euler_dt \"<<dt<<\" after4 \"<<x<<'\\n';}\n    std::cout<<std::fixed<<std::setprecision(6);\n    for(double step:{.1,.01,.001}){double d=(std::cos(1+step)-std::cos(1-step))/(2*step);std::cout<<\"h \"<<step<<\" derivative \"<<d<<\" error \"<<std::abs(d+std::sin(1.))<<'\\n';}\n    double large=1e16;std::cout<<\"small_increment_lost \"<<((large+1)==large)<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Sampling preserves a bandlimited signal only under suitable rate and filtering assumptions. A DFT decomposes a finite sequence into frequency bins; it does not create missing information. Numerical algorithms balance truncation, rounding and conditioning. Smaller time steps or difference intervals are not automatically better.</p>",
    "understand": "<h3>Analogy: a wheel under a flashing lamp</h3><p>A spinning wheel can seem slow, stationary or backward when observed only at flashes. Multiple continuous motions can agree at the sampled instants. The analogy explains temporal aliasing, but real cameras add finite exposure, rolling shutter and motion blur, so their measurements are not ideal instantaneous point samples.</p><h3>Sampling and Nyquist conditions</h3><p>Sample x(t) every1/fs seconds. Frequencies separated by integer multiples of fs can produce identical samples; real signals also have positive/negative-frequency symmetry. For ideal bandlimited reconstruction, fs must exceed twice the highest retained frequency, with a practical guard band for real filters. An analog anti-alias filter precedes the ADC; digital low-pass filtering must precede downsampling. Once two signals have aliased into the same samples, interpolation alone cannot tell which one occurred.</p><h3>A worked alias pair</h3><p>At fs=8 Hz, cos(2π·6·n/8)=cos(2π·2·n/8) for integer n. Thus a6 Hz cosine appears at2 Hz in those samples. Sines can introduce a sign/phase difference under the same folding, so state the waveform. The live control changes the cosine frequency, showing the continuous model and sampled points. Camera row timing, frame timing and sample units must be explicit before applying the same reasoning to video.</p><h3>DFT, bins and Fourier intuition</h3><p>For N samples, X[k]=Σn x[n]exp(−i2πkn/N). It measures alignment with sinusoidal basis patterns. Bin spacing is fs/N; a finite observation duration limits frequency discrimination. The inverse includes the normalization under the chosen convention. A real signal has conjugate-symmetric coefficients. The native reference compares a directly constructed DFT matrix with NumPy FFT and verifies round trip. FFT is an efficient algorithm for the same transform, not a different definition of frequency.</p><h3>Leakage, windows and zero padding</h3><p>A frequency not centered on a DFT bin spreads energy because the finite observation effectively windows the signal. A taper such as Hann reduces sidelobes while broadening the main lobe and changing amplitude scaling. Zero padding gives a denser sampled spectrum of the same finite data; it does not add observation time or resolve arbitrarily close frequencies. Distinguish bin spacing, effective resolution and amplitude calibration when reading a spectrum.</p><h3>Filters and phase</h3><p>An M-point moving average is an FIR low-pass-like smoother with h[n]=1/M on its support. Its DC gain is1 and it delays causal output; it is not an ideal brick-wall anti-alias filter. IIR filters use feedback and require pole/stability reasoning. Boundary treatment and initial state affect short sequences. A symmetric FIR can have linear phase, but smoothing can remove thin image structures or delay an alert. Evaluate attenuation, passband error and latency together.</p><h3>Discretization and numerical stability</h3><p>For dx/dt=−kx, forward Euler gives xnext=(1−kΔt)x. With k&gt;0, magnitude contracts when0&lt;kΔt&lt;2; larger steps can make a physically decaying system diverge numerically. Stability and accuracy differ: a stable step may still distort the trajectory. The native fixture checks stable and unstable regimes against the exact exponential. Reusing a fixed Δt after camera frame drops changes the model, not merely the arithmetic.</p><h3>Floating point and conditioning</h3><p>Finite binary precision rounds most real numbers; representable spacing grows with magnitude. A small addition may disappear beside a huge value, while subtracting nearly equal approximations can destroy relative accuracy. Machine epsilon is the spacing near1, not a universal comparison threshold. Use application-scaled absolute/relative tolerances; inspect NaN and infinity. Conditioning describes sensitivity of the mathematical problem, while stability describes how an algorithm propagates error. Higher precision can help rounding but cannot recover information from an unobservable or rank-deficient problem.</p><h3>Numerical differentiation and a step sweep</h3><p>Forward difference [f(x+h)−f(x)]/h has first-order truncation error; central difference [f(x+h)−f(x−h)]/(2h) has second-order truncation error for smooth f. Rounding/cancellation grows when h is too small. Sweep h rather than assuming the minimum value is best, scale it to x and function units, and avoid crossing nonsmooth branches. Our C++ compares a cosine derivative across step sizes and reports the error; the native test also measures conditioning of a nearly dependent system. No float-format result is presented as a GPU performance measurement.</p>",
    "deep": "<h3>Analogy: a wheel under a flashing lamp</h3><p>A spinning wheel can seem slow, stationary or backward when observed only at flashes. Multiple continuous motions can agree at the sampled instants. The analogy explains temporal aliasing, but real cameras add finite exposure, rolling shutter and motion blur, so their measurements are not ideal instantaneous point samples.</p><h3>Sampling and Nyquist conditions</h3><p>Sample x(t) every1/fs seconds. Frequencies separated by integer multiples of fs can produce identical samples; real signals also have positive/negative-frequency symmetry. For ideal bandlimited reconstruction, fs must exceed twice the highest retained frequency, with a practical guard band for real filters. An analog anti-alias filter precedes the ADC; digital low-pass filtering must precede downsampling. Once two signals have aliased into the same samples, interpolation alone cannot tell which one occurred.</p><h3>A worked alias pair</h3><p>At fs=8 Hz, cos(2π·6·n/8)=cos(2π·2·n/8) for integer n. Thus a6 Hz cosine appears at2 Hz in those samples. Sines can introduce a sign/phase difference under the same folding, so state the waveform. The live control changes the cosine frequency, showing the continuous model and sampled points. Camera row timing, frame timing and sample units must be explicit before applying the same reasoning to video.</p><h3>DFT, bins and Fourier intuition</h3><p>For N samples, X[k]=Σn x[n]exp(−i2πkn/N). It measures alignment with sinusoidal basis patterns. Bin spacing is fs/N; a finite observation duration limits frequency discrimination. The inverse includes the normalization under the chosen convention. A real signal has conjugate-symmetric coefficients. The native reference compares a directly constructed DFT matrix with NumPy FFT and verifies round trip. FFT is an efficient algorithm for the same transform, not a different definition of frequency.</p><h3>Leakage, windows and zero padding</h3><p>A frequency not centered on a DFT bin spreads energy because the finite observation effectively windows the signal. A taper such as Hann reduces sidelobes while broadening the main lobe and changing amplitude scaling. Zero padding gives a denser sampled spectrum of the same finite data; it does not add observation time or resolve arbitrarily close frequencies. Distinguish bin spacing, effective resolution and amplitude calibration when reading a spectrum.</p><h3>Filters and phase</h3><p>An M-point moving average is an FIR low-pass-like smoother with h[n]=1/M on its support. Its DC gain is1 and it delays causal output; it is not an ideal brick-wall anti-alias filter. IIR filters use feedback and require pole/stability reasoning. Boundary treatment and initial state affect short sequences. A symmetric FIR can have linear phase, but smoothing can remove thin image structures or delay an alert. Evaluate attenuation, passband error and latency together.</p><h3>Discretization and numerical stability</h3><p>For dx/dt=−kx, forward Euler gives xnext=(1−kΔt)x. With k&gt;0, magnitude contracts when0&lt;kΔt&lt;2; larger steps can make a physically decaying system diverge numerically. Stability and accuracy differ: a stable step may still distort the trajectory. The native fixture checks stable and unstable regimes against the exact exponential. Reusing a fixed Δt after camera frame drops changes the model, not merely the arithmetic.</p><h3>Floating point and conditioning</h3><p>Finite binary precision rounds most real numbers; representable spacing grows with magnitude. A small addition may disappear beside a huge value, while subtracting nearly equal approximations can destroy relative accuracy. Machine epsilon is the spacing near1, not a universal comparison threshold. Use application-scaled absolute/relative tolerances; inspect NaN and infinity. Conditioning describes sensitivity of the mathematical problem, while stability describes how an algorithm propagates error. Higher precision can help rounding but cannot recover information from an unobservable or rank-deficient problem.</p><h3>Numerical differentiation and a step sweep</h3><p>Forward difference [f(x+h)−f(x)]/h has first-order truncation error; central difference [f(x+h)−f(x−h)]/(2h) has second-order truncation error for smooth f. Rounding/cancellation grows when h is too small. Sweep h rather than assuming the minimum value is best, scale it to x and function units, and avoid crossing nonsmooth branches. Our C++ compares a cosine derivative across step sizes and reports the error; the native test also measures conditioning of a nearly dependent system. No float-format result is presented as a GPU performance measurement.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU transform, optimization, probability, signal and projective-geometry calculations on synthetic inputs. <a href=\"native/math/README.md\">Native lab instructions</a> · <a href=\"native/math/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>Sample6 Hz and2 Hz cosines at8 Hz for eight samples. Why do they agree? For dx/dt=−2x, compare Euler steps Δt=.25 and1.1. What happens to a central difference when h is made extremely small?</p><details><summary>Worked answer</summary><p>The frequencies are reflected around the sample rate, giving identical cosine samples. Euler factors are.5 and−1.2: the first contracts, while the second alternates and grows. Central-difference truncation improves initially as h shrinks, but rounding/cancellation eventually dominates; smaller is not always better.</p></details>",
    "prerequisites": [
      "derivatives-and-solvers"
    ],
    "cards": [
      [
        "Does zero padding add frequency information?",
        "No. It interpolates the finite-record spectrum more densely."
      ],
      [
        "Conditioning versus stability?",
        "Problem sensitivity versus algorithmic error behavior."
      ],
      [
        "Can interpolation undo aliasing?",
        "Not without additional information distinguishing the original signals."
      ],
      [
        "Sample6 Hz and2 Hz cosines at8 Hz for eight samples. Why do they agree? For dx/dt=−2x, compare Euler steps Δt=.25 and1.1. What happens to a central difference when h is made extremely small?",
        "The frequencies are reflected around the sample rate, giving identical cosine samples. Euler factors are.5 and−1.2: the first contracts, while the second alternates and grows. Central-difference truncation improves initially as h shrinks, but rounding/cancellation eventually dominates; smaller is not always better."
      ]
    ],
    "quiz": {
      "q": "A finite-difference derivative gets worse at tiny h. Inspect:",
      "options": [
        "Cancellation and rounding versus truncation",
        "Only whether h is positive",
        "Only the plot color"
      ],
      "answer": 0,
      "why": "Both error sources matter, so an intermediate scale is often more useful."
    },
    "sources": [
      [
        "NumPy Fourier conventions",
        "https://numpy.org/doc/stable/reference/routines.fft.html"
      ],
      [
        "NumPy conditioning",
        "https://numpy.org/doc/2.3/reference/generated/numpy.linalg.cond.html"
      ]
    ],
    "scenarios": [
      {
        "id": "sampling-and-numerics-trace",
        "title": "Follow the checked calculation",
        "file": "sampling_and_numerics.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nint main(){\n    const double pi=std::acos(-1.);double aliasError=0;\n    for(int n=0;n<8;++n)aliasError=std::max(aliasError,std::abs(std::cos(2*pi*6*n/8)-std::cos(2*pi*2*n/8)));\n    std::cout<<\"alias_agrees \"<<(aliasError<1e-12)<<'\\n';\n    std::array<double,3> h{1./3,1./3,1./3};std::cout<<\"FIR_DC_gain \"<<std::accumulate(h.begin(),h.end(),0.)<<'\\n';\n    for(double dt:{.25,1.1}){double x=1;for(int i=0;i<4;++i)x*=1-2*dt;std::cout<<\"Euler_dt \"<<dt<<\" after4 \"<<x<<'\\n';}\n    std::cout<<std::fixed<<std::setprecision(6);\n    for(double step:{.1,.01,.001}){double d=(std::cos(1+step)-std::cos(1-step))/(2*step);std::cout<<\"h \"<<step<<\" derivative \"<<d<<\" error \"<<std::abs(d+std::sin(1.))<<'\\n';}\n    double large=1e16;std::cout<<\"small_increment_lost \"<<((large+1)==large)<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "alias_agrees 1\nFIR_DC_gain 1\nEuler_dt 0.25 after4 0.0625\nEuler_dt 1.1 after4 2.0736\nh 0.100000 derivative -0.840069 error 0.001402\nh 0.010000 derivative -0.841457 error 0.000014\nh 0.001000 derivative -0.841471 error 0.000000\nsmall_increment_lost 1\n",
        "steps": [
          {
            "label": "Sample",
            "detail": "Declare continuous frequency and sample rate."
          },
          {
            "label": "Transform",
            "detail": "Inspect DFT conventions and finite-record effects."
          },
          {
            "label": "Discretize",
            "detail": "Separate stability from accuracy."
          },
          {
            "label": "Differentiate",
            "detail": "Balance truncation and finite precision."
          }
        ],
        "frames": [
          {
            "expression": "Sample",
            "objects": [
              {
                "name": "State",
                "detail": "Declare continuous frequency and sample rate."
              }
            ]
          },
          {
            "expression": "Transform",
            "objects": [
              {
                "name": "State",
                "detail": "Inspect DFT conventions and finite-record effects."
              }
            ]
          },
          {
            "expression": "Discretize",
            "objects": [
              {
                "name": "State",
                "detail": "Separate stability from accuracy."
              }
            ]
          },
          {
            "expression": "Differentiate",
            "objects": [
              {
                "name": "State",
                "detail": "Balance truncation and finite precision."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "projective-geometry-and-fitting",
    "number": "6",
    "path": 1,
    "subject": "math",
    "topic": "MATH-06",
    "title": "An image point is a ray until geometry provides depth.",
    "subtitle": "Homogeneous coordinates, epipolar constraints, triangulation and robust fitting.",
    "time": "30 min",
    "tag": "Math · Engineering foundations",
    "keywords": "MATH-06 projective-geometry-and-fitting An image point is a ray until geometry provides depth. Homogeneous coordinates, epipolar constraints, triangulation and robust fitting.",
    "file": "projective_geometry_and_fitting.cpp",
    "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing P=std::array<double,3>;\nstd::optional<std::array<double,2>> project(P p,double f){\n    for(double x:p)if(!std::isfinite(x))return std::nullopt;\n    if(!std::isfinite(f)||f<=0||p[2]<=1e-9)return std::nullopt;\n    return std::array<double,2>{f*p[0]/p[2],f*p[1]/p[2]};\n}\nstd::optional<int> trials(double w,int s,double confidence){\n    if(!std::isfinite(w)||!std::isfinite(confidence)||w<=0||w>1||s<1||confidence<=0||confidence>=1)return std::nullopt;\n    if(w==1)return 1;\n    double n=std::ceil(std::log1p(-confidence)/std::log1p(-std::pow(w,s)));\n    if(!std::isfinite(n)||n>std::numeric_limits<int>::max())return std::nullopt;\n    return int(n);\n}\nint main(){\n    auto left=project({.2,.1,2},200),right=project({0,.1,2},200);\n    double d=(*left)[0]-(*right)[0];\n    std::cout<<\"left \"<<(*left)[0]<<' '<<(*left)[1]<<\" right \"<<(*right)[0]<<' '<<(*right)[1]<<'\\n';\n    std::cout<<\"depth \"<<200*.2/d<<\" row_residual \"<<(*right)[1]-(*left)[1]<<'\\n';\n    std::cout<<\"trials \"<<*trials(.5,2,.99)<<\" no_inliers_rejected \"<<(!trials(0,2,.99))<<'\\n';\n    std::cout<<\"behind_camera_rejected \"<<(!project({1,1,-1},200))<<'\\n';\n}\n",
    "quick": "<h3>Recall in one minute</h3><p>Pinhole projection maps3D points onto2D rays, losing depth. Homogeneous coordinates represent projective scale. The epipolar constraint restricts correspondence but does not prove a match. Triangulation needs calibrated geometry and useful baseline. Normalize fitting coordinates, reject degeneracy and evaluate residuals in meaningful units.</p>",
    "understand": "<h3>Analogy: a shadow and two viewpoints</h3><p>A shadow fixes a direction from a light source but does not tell you how far along that direction the object sits. Another calibrated viewpoint can constrain the3D position. The analogy assumes corresponding points are really the same surface point; reflections, occlusion or mismatched features break that assumption.</p><h3>Homogeneous coordinates and projection</h3><p>An image point(u,v) can be represented by(u,v,1), or any nonzero scalar multiple. Divide by the last coordinate to recover finite Euclidean coordinates; last coordinate0 represents an ideal point at infinity in the projective model. A pinhole camera uses s p=K[R|t]Xh. For camera coordinates, u=fx X/Z+cx and v=fy Y/Z+cy. Reject points on/behind the camera under the chosen visibility contract. Homogeneous scale is not metric depth unless a specific normalized construction supplies that interpretation.</p><h3>Normalized rays and image coordinates</h3><p>Camera-normalized coordinates are K⁻¹[u,v,1] after handling distortion consistently; they are not the same as dividing pixel coordinates by image width/height. A normalized ray can be scaled to unit length, but then its third coordinate generally is not1. Cropping/resize changes K. Distorted points cannot be mixed directly with an ideal-pinhole epipolar model without the appropriate undistortion or distortion-aware formulation. Pixel-space error and normalized-coordinate error have different units.</p><h3>Essential and fundamental matrices</h3><p>With camera2 coordinates X2=RX1+t, normalized correspondences satisfy x2ᵀ E x1=0, with E=[t]×R. For pixel coordinates p1,p2 and respective intrinsics K1,K2, F=K2⁻ᵀ E K1⁻¹. Then l2=Fp1 is the epipolar line in image2. F is rank2 for valid nondegenerate two-view geometry; E has additional singular-value constraints. Both are defined up to nonzero scale. Pure rotation has no translation baseline for metric triangulation, even though images can still be aligned rotationally.</p><h3>Triangulate with scale and checks</h3><p>For calibrated projection matrices P1,P2, homogeneous triangulation stacks equations uP3−P1 and vP3−P2 from each view into AXh=0 and takes the right singular vector with the smallest singular value. Divide by its fourth coordinate, check positive depth and reprojection residual, and inspect ray angle/conditioning. For a rectified pair, Z=fB/d. Small disparity makes depth very sensitive. Two-view reconstruction without a known metric baseline generally retains scale ambiguity; good epipolar residual alone does not determine meters.</p><h3>Homography and when it is the right model</h3><p>A homography p2~Hp1 relates views of a plane under compatible camera geometry and can also describe pure-rotation views with intrinsics accounted for. It is not a generic mapping for arbitrary3D scenes with parallax. Four point pairs in a suitable nondegenerate configuration determine a projective map up to scale; collinear points are insufficient. The native reference implements normalized DLT on a synthetic noncollinear image point arrangement mapped by a known homography. This is an image correspondence fixture, not a claim that arbitrary3D objects share one planar map.</p><h3>Normalization improves numerical fitting</h3><p>For DLT fitting, translate each image point set to zero centroid and scale its mean distance from the origin to√2. Fit Hn in those coordinates, then recover H=T2⁻¹ Hn T1. This statistical coordinate normalization differs from K⁻¹ camera normalization. Use SVD and inspect design-matrix rank. Coordinates far from the origin can be poorly scaled; normalization improves the numerical problem but does not fix wrong matches or geometric degeneracy.</p><h3>Robust fitting and sampling budgets</h3><p>RANSAC samples a minimal subset, estimates a model, scores inliers by a declared residual threshold, and refits from consensus. Assuming independent samples and inlier fraction w, sample size s and desired success p, N≥log(1−p)/log(1−w^s). For w=.5,s=2,p=.99, round up to17 trials. It is a probability calculation under assumptions, not a guarantee. Degenerate samples, multiple models and a wrong threshold can defeat it. A robust loss is another tool; neither removes the need to inspect residuals and coverage.</p><h3>Residual meaning and real-camera debugging</h3><p>Point-to-line distance divides |p2ᵀFp1| by the line normal magnitude; the raw algebraic residual changes when F is rescaled. Symmetric transfer or Sampson approximations may better reflect geometric error under their assumptions. Evaluate spatially distributed correspondences and held-out points rather than only fit residual. Tiny residuals on a small patch can hide extrapolation failures. Our native reference executes SVD triangulation, normalized homography fitting and seeded line RANSAC; the C++ computes calibrated projection, epipolar residual and a sampling budget. No physical stereo rig or road localization benchmark is claimed.</p>",
    "deep": "<h3>Analogy: a shadow and two viewpoints</h3><p>A shadow fixes a direction from a light source but does not tell you how far along that direction the object sits. Another calibrated viewpoint can constrain the3D position. The analogy assumes corresponding points are really the same surface point; reflections, occlusion or mismatched features break that assumption.</p><h3>Homogeneous coordinates and projection</h3><p>An image point(u,v) can be represented by(u,v,1), or any nonzero scalar multiple. Divide by the last coordinate to recover finite Euclidean coordinates; last coordinate0 represents an ideal point at infinity in the projective model. A pinhole camera uses s p=K[R|t]Xh. For camera coordinates, u=fx X/Z+cx and v=fy Y/Z+cy. Reject points on/behind the camera under the chosen visibility contract. Homogeneous scale is not metric depth unless a specific normalized construction supplies that interpretation.</p><h3>Normalized rays and image coordinates</h3><p>Camera-normalized coordinates are K⁻¹[u,v,1] after handling distortion consistently; they are not the same as dividing pixel coordinates by image width/height. A normalized ray can be scaled to unit length, but then its third coordinate generally is not1. Cropping/resize changes K. Distorted points cannot be mixed directly with an ideal-pinhole epipolar model without the appropriate undistortion or distortion-aware formulation. Pixel-space error and normalized-coordinate error have different units.</p><h3>Essential and fundamental matrices</h3><p>With camera2 coordinates X2=RX1+t, normalized correspondences satisfy x2ᵀ E x1=0, with E=[t]×R. For pixel coordinates p1,p2 and respective intrinsics K1,K2, F=K2⁻ᵀ E K1⁻¹. Then l2=Fp1 is the epipolar line in image2. F is rank2 for valid nondegenerate two-view geometry; E has additional singular-value constraints. Both are defined up to nonzero scale. Pure rotation has no translation baseline for metric triangulation, even though images can still be aligned rotationally.</p><h3>Triangulate with scale and checks</h3><p>For calibrated projection matrices P1,P2, homogeneous triangulation stacks equations uP3−P1 and vP3−P2 from each view into AXh=0 and takes the right singular vector with the smallest singular value. Divide by its fourth coordinate, check positive depth and reprojection residual, and inspect ray angle/conditioning. For a rectified pair, Z=fB/d. Small disparity makes depth very sensitive. Two-view reconstruction without a known metric baseline generally retains scale ambiguity; good epipolar residual alone does not determine meters.</p><h3>Homography and when it is the right model</h3><p>A homography p2~Hp1 relates views of a plane under compatible camera geometry and can also describe pure-rotation views with intrinsics accounted for. It is not a generic mapping for arbitrary3D scenes with parallax. Four point pairs in a suitable nondegenerate configuration determine a projective map up to scale; collinear points are insufficient. The native reference implements normalized DLT on a synthetic noncollinear image point arrangement mapped by a known homography. This is an image correspondence fixture, not a claim that arbitrary3D objects share one planar map.</p><h3>Normalization improves numerical fitting</h3><p>For DLT fitting, translate each image point set to zero centroid and scale its mean distance from the origin to√2. Fit Hn in those coordinates, then recover H=T2⁻¹ Hn T1. This statistical coordinate normalization differs from K⁻¹ camera normalization. Use SVD and inspect design-matrix rank. Coordinates far from the origin can be poorly scaled; normalization improves the numerical problem but does not fix wrong matches or geometric degeneracy.</p><h3>Robust fitting and sampling budgets</h3><p>RANSAC samples a minimal subset, estimates a model, scores inliers by a declared residual threshold, and refits from consensus. Assuming independent samples and inlier fraction w, sample size s and desired success p, N≥log(1−p)/log(1−w^s). For w=.5,s=2,p=.99, round up to17 trials. It is a probability calculation under assumptions, not a guarantee. Degenerate samples, multiple models and a wrong threshold can defeat it. A robust loss is another tool; neither removes the need to inspect residuals and coverage.</p><h3>Residual meaning and real-camera debugging</h3><p>Point-to-line distance divides |p2ᵀFp1| by the line normal magnitude; the raw algebraic residual changes when F is rescaled. Symmetric transfer or Sampson approximations may better reflect geometric error under their assumptions. Evaluate spatially distributed correspondences and held-out points rather than only fit residual. Tiny residuals on a small patch can hide extrapolation failures. Our native reference executes SVD triangulation, normalized homography fitting and seeded line RANSAC; the C++ computes calibrated projection, epipolar residual and a sampling budget. No physical stereo rig or road localization benchmark is claimed.</p><div class=\"callout\"><strong>Two execution paths</strong><p>Edit and run C++ in the bundled compiler below. The Python companion performs independent CPU transform, optimization, probability, signal and projective-geometry calculations on synthetic inputs. <a href=\"native/math/README.md\">Native lab instructions</a> · <a href=\"native/math/verify.py\" download>Download Python source</a>. Recorded measurements are not live browser training or board benchmarks.</p></div><h3>Predict → modify → verify</h3><p>For f=200 px,B=.2 m and camera1 point(.2,.1,2), using principal point(0,0), find left/right pixels for camera2 translated−B along x. Recover depth. How many2-point RANSAC trials give99% nominal success at50% inliers?</p><details><summary>Worked answer</summary><p>Left=(20,10), right=(0,10). Disparity20 px yields Z=200×.2/20=2 m. The epipolar rows agree in this rectified setup. ceil(log(.01)/log(.75))=17 trials. This budget relies on the assumed inlier fraction and valid independent minimal samples.</p></details>",
    "prerequisites": [
      "matrices-and-poses"
    ],
    "cards": [
      [
        "Camera normalization equals DLT normalization?",
        "No. One removes intrinsics; the other recenters/rescales data for numerical fitting."
      ],
      [
        "Does low epipolar error prove correspondence?",
        "No. Many wrong points can lie near the same epipolar line."
      ],
      [
        "Can a single homography align any3D scene?",
        "No. General translation with depth variation creates parallax."
      ],
      [
        "For f=200 px,B=.2 m and camera1 point(.2,.1,2), using principal point(0,0), find left/right pixels for camera2 translated−B along x. Recover depth. How many2-point RANSAC trials give99% nominal success at50% inliers?",
        "Left=(20,10), right=(0,10). Disparity20 px yields Z=200×.2/20=2 m. The epipolar rows agree in this rectified setup. ceil(log(.01)/log(.75))=17 trials. This budget relies on the assumed inlier fraction and valid independent minimal samples."
      ]
    ],
    "quiz": {
      "q": "Two cameras differ only by rotation with coincident centers. Metric depth is:",
      "options": [
        "Not observable from that baseline alone",
        "Always recovered from F",
        "Equal to focal length"
      ],
      "answer": 0,
      "why": "Triangulation requires useful translational parallax or additional information."
    },
    "sources": [
      [
        "OpenCV epipolar geometry",
        "https://docs.opencv.org/4.12.0/da/de9/tutorial_py_epipolar_geometry.html"
      ],
      [
        "Calibration and triangulation",
        "https://docs.opencv.org/4.12.0/d9/d0c/group__calib3d.html"
      ]
    ],
    "scenarios": [
      {
        "id": "projective-geometry-and-fitting-trace",
        "title": "Follow the checked calculation",
        "file": "projective_geometry_and_fitting.cpp",
        "code": "#include <algorithm>\n#include <array>\n#include <cmath>\n#include <iomanip>\n#include <iostream>\n#include <limits>\n#include <optional>\n#include <numeric>\n#include <string>\n#include <vector>\n\nusing P=std::array<double,3>;\nstd::optional<std::array<double,2>> project(P p,double f){\n    for(double x:p)if(!std::isfinite(x))return std::nullopt;\n    if(!std::isfinite(f)||f<=0||p[2]<=1e-9)return std::nullopt;\n    return std::array<double,2>{f*p[0]/p[2],f*p[1]/p[2]};\n}\nstd::optional<int> trials(double w,int s,double confidence){\n    if(!std::isfinite(w)||!std::isfinite(confidence)||w<=0||w>1||s<1||confidence<=0||confidence>=1)return std::nullopt;\n    if(w==1)return 1;\n    double n=std::ceil(std::log1p(-confidence)/std::log1p(-std::pow(w,s)));\n    if(!std::isfinite(n)||n>std::numeric_limits<int>::max())return std::nullopt;\n    return int(n);\n}\nint main(){\n    auto left=project({.2,.1,2},200),right=project({0,.1,2},200);\n    double d=(*left)[0]-(*right)[0];\n    std::cout<<\"left \"<<(*left)[0]<<' '<<(*left)[1]<<\" right \"<<(*right)[0]<<' '<<(*right)[1]<<'\\n';\n    std::cout<<\"depth \"<<200*.2/d<<\" row_residual \"<<(*right)[1]-(*left)[1]<<'\\n';\n    std::cout<<\"trials \"<<*trials(.5,2,.99)<<\" no_inliers_rejected \"<<(!trials(0,2,.99))<<'\\n';\n    std::cout<<\"behind_camera_rejected \"<<(!project({1,1,-1},200))<<'\\n';\n}\n",
        "standard": "c++17",
        "note": "Explained trace of the supplied source. It does not follow editor changes; compile edits for actual output.",
        "output": "left 20 10 right 0 10\ndepth 2 row_residual 0\ntrials 17 no_inliers_rejected 1\nbehind_camera_rejected 1\n",
        "steps": [
          {
            "label": "Project",
            "detail": "Keep homogeneous scale and physical depth distinct."
          },
          {
            "label": "Constrain",
            "detail": "Map points into the correct epipolar model."
          },
          {
            "label": "Recover",
            "detail": "Check baseline, depth sign and reprojection."
          },
          {
            "label": "Fit robustly",
            "detail": "Normalize, reject degeneracy and inspect consensus."
          }
        ],
        "frames": [
          {
            "expression": "Project",
            "objects": [
              {
                "name": "State",
                "detail": "Keep homogeneous scale and physical depth distinct."
              }
            ]
          },
          {
            "expression": "Constrain",
            "objects": [
              {
                "name": "State",
                "detail": "Map points into the correct epipolar model."
              }
            ]
          },
          {
            "expression": "Recover",
            "objects": [
              {
                "name": "State",
                "detail": "Check baseline, depth sign and reprojection."
              }
            ]
          },
          {
            "expression": "Fit robustly",
            "objects": [
              {
                "name": "State",
                "detail": "Normalize, reject degeneracy and inspect consensus."
              }
            ]
          }
        ]
      }
    ]
  }
]);
