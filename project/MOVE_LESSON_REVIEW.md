# Expression and copy/move lesson acceptance review

## CPP-06: four content gates accepted

1. The lesson separates expression type, value category and cv-qualification; explains lvalues, xvalues, prvalues and their groupings; and covers named rvalue references, decltype's unparenthesized-name rule, precedence versus sequencing, and defined/unspecified/undefined/ill-formed behavior.
2. Three small programs connect overload selection, explicitly sequenced operations and unspecified argument order to step-by-step state panels. The panels explain the supplied source; arbitrary edited code runs independently in the real compiler.
3. Revision, a self-check, deliberate compile rejection and interview distinctions are included. The argument-order fixture accepts both legal C++17/20 outputs. Undefined behavior is discussed without prescribing or running a demonstration output.
4. Primary working-draft references include basic.lval, expr.pre, intro.execution, expr.call, expr.log.and, expr.assign, dcl.init.list and dcl.type.decltype. Native and packaged-compiler results support the portable claims; UI state/source consistency was checked.

## CPP-09: four content gates accepted

1. The lesson distinguishes construction from assignment and std::move's cast from an actual operation. It covers const preservation, moved-from contracts, Rule of Zero/Five, special-member generation/deletion, required prvalue direct construction versus optional NRVO, noexcept and move_if_noexcept, and self-move/invariants.
2. Three editable programs trace explicitly written special members, a type with deleted copy/move operations that still permits C++17 direct construction, and move_if_noexcept's choice for two different exception contracts.
3. Failure cases include an explicitly deleted move winning overload resolution, a const move-only source and a named return requiring a valid fallback. Revision cards and the const-source quiz explain why copying can occur after std::move.
4. Primary references include class.copy.ctor, class.copy.assign, class.copy.elision, forward, except.spec, lib.types.movedfrom, dcl.init and stmt.return. Tests distinguish required construction from optional NRVO instead of expecting one compiler-specific trace.

These gates accept the defined groups, not every possible C++ overload, conversion, lifetime, allocation, ABI or exception-guarantee topic. Those retain their separate curriculum entries.

## Evidence and boundaries

- `move-native-results.json`: 21 native CPU checks passed. Six programs run in C++17 and C++20; four cases fail compilation as intended; optional-elision settings and source edits are checked separately.
- `move-compiler-results.json`: ten packaged Clang worker checks passed, comprising six allowed-output fixtures and four intended compile rejections.
- GCC observed right-argument-first and packaged Clang observed left-argument-first for `show(i++, i++)`. Both are legal for the stated standards. These observations do not establish a stable compiler evaluation-order guarantee.
- GCC's conservative `-Wsequence-point` warnings are retained for the two relevant cases. Only promotion of that warning to an error is disabled for those cases; other warning/error settings remain. Compiler warnings do not replace the language-rule explanation.
- Browser QA exercised scenario focus, source replacement, filename changes, real compilation, an edited direct-construction value, reset/output clearing, quiz feedback and trace alternatives. The two new lessons and the existing dispatch lesson fit 360- and 768-pixel frames without document overflow.
- The integer Ticket trace is a deliberately specified user type, not a claim about the moved-from value or resource cost of every type. A noexcept declaration is a contract, not proof that arbitrary implementation code cannot attempt to throw.
- The shipped compiler's exception, threading and native API limitations remain documented in COMPILER.md. No native GPU execution, cross-browser offline certification or final release acceptance follows from these tests.

Source fixtures and runnable checks live in `move-fixtures.json`, `move-rejections.json`, `tests/move-native.test.py`, and the `move` suite of `tests/cpp-compiler.test.cjs`.
