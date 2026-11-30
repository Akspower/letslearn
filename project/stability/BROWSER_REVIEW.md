# Browser review — stability batch

Reviewed the reconstructed current build through its local managed preview in desktop Chromium. Home shows 53 AI lessons. Opened all four new companions through actual navigation. Observed:

- Scheduler: OneCycle update 1 uses .01; switching to validation plateau and update 5 shows .05 and resulting parameter .764034.
- Initialization: He seed 11 layer 1 second moment 1.033172; zero initializer at layer 6 shows moment 0, variance 0, zero fraction 1. Log display floor is explicitly labelled.
- Normalization: sample 0 channel 0 train outputs [-.676,-.552,-.428,-.305]; switching to eval produces [.297,.511,.725,.938] and identifies saved running statistics.
- Generalization: plain seed 7 epoch 1000 train/validation MSE .001123/.081107. Coupled L2 seed 19 changes to .042013/.062212, best epoch 312, first stop 392. Go deeper opens detailed explanations; the visual-lab link reaches the plotted panel.
- Current viewport 1363 CSS pixels; document width 1348, with no document-level horizontal overflow. Screenshot visually reviewed: sidebar, explanation and plot are legible and aligned.

The controls inspect recorded native experiments; they do not run Python. Four C++ examples separately passed the shipped Wasm compiler under Node. Browser compilation was not rerun here. This is a targeted desktop review, not full responsive/accessibility certification. Direct-file/offline testing remains deferred by user request.
