# Learner interface cleanup

Removed development progress percentages, acceptance-gate counters, review banners and build-status panels from learner pages. Internal acceptance data, evidence and reports are retained unchanged.

- All subject and topic pages use the same clean presentation.
- The legacy `#/progress` bookmark resolves to the study desk.
- Lesson navigation shows position in the subject, not implementation completion.
- Learning paths, projects and the guide use study instructions rather than authoring updates.
- Stale pending-topic statements in earlier lessons were replaced with learning guidance. Corresponding content builders were updated where applicable.
- Personal read markers, revision ratings, notes, edited code, compiler behavior, technical lab limits, source links and author attribution are preserved.
- Missing lessons are identified with a short availability message; no new content or acceptance is claimed.

## Focused verification

`node project/ui-cleanup/check.cjs`: 920 generated route/depth views, covering 14 subjects, 234 topics, 165 lessons at three depths plus experiment pages, paths and navigation. Also checks search/preferences, legacy routing, existing personal state and exact example/source pairing. Results: route-check.json.

Existing regression suite: 171 passed, zero failed (regression.txt). Later wording adjustment was covered by the focused route check. These are VM template/route and unit checks, not browser layout or offline certification. Native/compiler examples were unchanged, so earlier execution evidence is reused.

Continuation policy is recorded in FAST_DELIVERY.md and both handoff documents. Keep build tracking in project documentation when extending the curriculum.
