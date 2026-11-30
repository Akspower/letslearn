# Ownership lesson checkpoint

23 lessons total; eight C++ lessons. Added unique/shared/weak ownership, custom deleter, lifetime after move/reset and a weak back edge. Native C++17/C++20 and two shipped compiler checks pass; curriculum/source parity checks pass. Browser trace advanced correctly. CPP-10 remains partial pending native fd wrapper and frame-pool exercises. No new acceptance credit.

Priority: finish C++ and algorithms before AI/ML/DL, then CV/perception, then other subjects. No other subject was authored in this checkpoint.

Added native POSIX UniqueFd pipe test and portable two-slot lease pool. Tests cover transfer, release, actual descriptor closure, full pool, repeated reset, move assignment, early return and retaining pool state until the final lease is reset. Both standards compiled; updated pool passes native C++20 and shipped C++17/20 execution. Browser scenario selection and step advance checked. Full-topic acceptance review remains pending.
