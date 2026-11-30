# Primary references and scope of use

- [ROS REP 103](https://reps.openrobotics.org/rep-0103/): body/optical frame and unit conventions. The vector exercises and numeric fixtures are original teaching examples, not a ROS runtime test.
- [ROS REP 105](https://reps.openrobotics.org/rep-0105/): mobile-frame semantics. The modern official mirror was readable; the legacy ros.org URL returned access denied.
- [BEVFusion](https://arxiv.org/abs/2205.13542): shared bird-eye feature representation as a research connection. No benchmark or speedup from the paper is presented as locally reproduced.
- [Eye Blink Detection Using Facial Landmarks](https://cmp.felk.cvut.cz/ftp/articles/cech/Soukupova-TR-2016-05.pdf): landmark-based temporal blink research. Our EAR/time-threshold toy is not the trained temporal classifier from the research.
- [OpenCV 4.12 PnP](https://docs.opencv.org/4.12.0/d5/d1f/calib3d_solvePnP.html): 3D-model to camera pose contract. Explained conceptually; no PnP-on-driver execution is claimed.
- [Panoptic Segmentation](https://arxiv.org/abs/1801.00868): semantic/instance unification and panoptic quality. Our PQ fixture starts from declared matched IoUs and is not a replacement for the official benchmark evaluator. The CVF PDF fetch failed; the arXiv primary page was available.

All lesson text and examples are original explanations. External sources are linked for follow-up; no paper PDF, weights, driver recording or third-party dataset is redistributed in this batch. Learned systems, board acceleration and real-world reliability require separate evidence.
