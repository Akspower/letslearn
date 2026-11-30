# AI foundations: reproducible CPU lab

This companion decodes actual PNG files, audits corruption/duplicates, samples indices, collates padded sequences, measures bounded threaded loading, transforms annotations, fits classical models, and checks all shared-network gradients. It complements the website's editable C++. It does not execute PyTorch, ONNX, CUDA or a target board.

From the project root:

```sh
python3 native/ai-foundations/verify.py
python3 project/foundations/build.py
npm test
node tests/cpp-compiler.test.cjs ai-foundations
```

The builder needs a host `g++` supporting C++17. It regenerates seven companions, synchronized `.cpp` downloads, actual checked stdout fixtures and recorded model grids. It does not automatically award acceptance. The last command executes the shipped Clang/Wasm worker under Node; it is not a browser UI test.

Dependencies recorded here: Python 3.13.0, NumPy 2.3.5, scikit-learn 1.8.0, Pillow 13.0.0. The JSON report records the actual rerun environment. If needed, install dependencies in your own environment:

```sh
python3 -m pip install -r native/ai-foundations/requirements.txt
```

For a low-thread CPU run on a POSIX shell:

```sh
OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 python3 native/ai-foundations/verify.py
```

The lab creates synthetic files in a temporary directory, removes them afterward, and writes `project/foundations/native-results.json`. Seeds and hyperparameters are explicit. Timing varies between runs; preserve versions when comparing results.

| Topic | Experiment | Expected invariant |
|---|---|---|
| AI-02 | Microbatches 4,4,2 with accumulation | Same update as physical batches 8,2; 10 samples, 2 updates |
| AI-03 | Covariance, support, exact bootstrap | Population covariance 4/3 vs sample 2; row variance .25 vs session .5 |
| AI-04 | Annotation conversion, actual decode, missing/corrupt files, duplicate repair, grouped folds | Invalid records rejected; known duplicate component and groups do not cross repaired partitions |
| AI-05 | Weighted replacement, permutation, padding, threaded decode | Empirical minority share near .5; 10 valid tokens; equal checksum; ≤4 pending tasks |
| AI-06 | Flip/crop masks, boxes, keypoints; mixing and mosaic | Label geometry matches images; invisible/cropped labels handled; declared color/range |
| AI-07 | Seven classifiers, linear regression, clustering, PCA | Train-only preprocessing; controlled validation; arbitrary cluster IDs handled; rank-one reconstruction |
| AI-08 | Dense shapes, affine collapse, four shared parameters | Batch-independent parameter count; all gradients match central differences |

The loader uses Python threads and tiny 64×64 local PNGs, possibly warm in cache. Task queue depth does not bound all temporary memory. More workers may be slower. No pinned transfer, multiprocessing DataLoader or GPU overlap was measured.

The explorer displays actual saved predictions on a 64×40 grid; selectors do not retrain. One synthetic validation split is not a universal model ranking or final evaluation. Clustering fixtures are deliberately separable. Pixel-distance duplicate candidates need review. The two-session bootstrap illustrates a dependence mistake, not a reliable deployment interval.
