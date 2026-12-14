# Evidence-First AI

<a href="https://nicolasyusim.github.io/Evidence-First-AI/#patch"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/media/cover.jpg"><img width="100%" src="docs/media/replay.webp" alt="Two patches passed the same tests. At −1, patch A raises the expected error and patch B returns a negative price. Try the missing test."></picture></a>

**[Test −1 in your browser][demo]** · [Change the model][model] · [Research][permit] · [Watch the 20s film][film]

Two patches pass the same tests. One returns a negative price. A model gets every prediction right, but its evaluation belongs to a different version. **What did the tests miss?**

Try both examples without installing anything. Each tool works independently.

## Better Codebase

Which guard would you ship? Both handle three items and reject zero. A negative quantity exposes the difference.

| Guard | Three items | Zero | −1 |
| --- | --- | --- | --- |
| A · `quantity < 1` | 6 | Error | Expected error |
| B · `quantity == 0` | 6 | Error | **Returns −2** |

[Compare the patches][demo] · [Trace the caller][orbit] · [Install Better Codebase][install]

[Better Codebase][better] helps coding agents trace callers and compare smaller edits against the same checks. A review starts read-only. Use it with Claude Code, Codex, Mistral Vibe or Google Antigravity.

<details>
<summary>What happens when the next test forgets the failing input?</summary>

Diff Diet can retain a failing input and replay it against an earlier selection. Across 12 synthetic Python tasks, the recheck blocked all 12 seeded regressions and kept all 12 correct controls. This measured the runtime on supplied cases. It does not establish an agent’s performance on new inputs.

[Inspect the 24 runs][results] · [Replay the checkout example][replay] · [Read the evaluation protocol][evals]

</details>

<details>
<summary>Another review case · Can a retry charge a customer twice?</summary>

A payment succeeds, but the gateway times out before the caller sees the receipt. Retrying with a fresh key can trigger a second charge. Compare the [retry loop][retry] with the [expected finding][finding] and test whether reusing the order key prevents the duplicate.

</details>

## T.R.U.S.T.

**Four correct predictions. Two passing tests. One stale evaluation.**

Double a classifier’s weights from `[1, −1]` to `[2, −2]`. The scores double and the labels stay the same. The saved report still describes the original model. [Try it in your browser][model] or run the offline example with [uv](https://docs.astral.sh/uv/).

```sh
uvx --from trust-ai-engineering trust demo
```

[T.R.U.S.T.][trust] checks saved evaluations against the model, code and tests declared in your repository. In a pull request, use Better Codebase to review the patch and T.R.U.S.T. in CI to check the evidence behind it.

[Inspect the four cases][cases] · [Set up the CLI][quickstart] · [Explore the experiments][experiments]

## Research · Justification Contract

**Does a deployment permit survive a flawed test?** An agent gets permission to deploy a rate limiter. Its test passed after just one request, even with the limiter disabled. Recording the defect revokes the permit. A corrected test can justify a new permit. The old one stays revoked.

[Follow permit-41][permit] · [Run the offline Python prototype][prototype] · [Read the original record][record]

In a separate [36-episode pilot][pilot], no controller denied a request. Whether the extra check would have prevented an unsafe deployment remains open.

---

[Films and media kit][film] · [Download the press kit][zip] · [AI Workbench · Local desktop tools][workbench]

[demo]: https://nicolasyusim.github.io/Evidence-First-AI/#patch
[model]: https://nicolasyusim.github.io/Evidence-First-AI/#model
[permit]: https://nicolasyusim.github.io/Evidence-First-AI/#research
[film]: https://nicolasyusim.github.io/Evidence-First-AI/media.html
[zip]: https://nicolasyusim.github.io/Evidence-First-AI/media/press.zip
[workbench]: https://github.com/NicolasYusim/AI-Workbench
[better]: https://github.com/NicolasYusim/better-codebase
[install]: https://github.com/NicolasYusim/better-codebase#install
[orbit]: https://nicolasyusim.github.io/better-codebase/report.html#mode=orbit
[replay]: https://nicolasyusim.github.io/better-codebase/#experiment
[results]: https://github.com/NicolasYusim/better-codebase/tree/v0.3.1/evals/results/0.3.1-retention
[evals]: https://github.com/NicolasYusim/better-codebase/blob/main/evals/README.md
[retry]: https://github.com/NicolasYusim/better-codebase/blob/main/evals/cases/overengineering/payment-retries/repo/src/payment/retry.ts
[finding]: https://github.com/NicolasYusim/better-codebase/blob/main/evals/cases/overengineering/payment-retries/oracle.json
[trust]: https://github.com/NicolasYusim/TRUST-AI-Engineering
[quickstart]: https://github.com/NicolasYusim/TRUST-AI-Engineering#quick-start
[cases]: https://github.com/NicolasYusim/TRUST-AI-Engineering/tree/v0.3.0/case-studies/external/micrograd
[experiments]: https://nicolasyusim.github.io/TRUST-AI-Engineering/
[prototype]: https://github.com/NicolasYusim/neural-sheep-evidence#try-the-example
[record]: https://github.com/NicolasYusim/neural-sheep-evidence/blob/main/justification-contract-prototype/results/demo/demo.json
[pilot]: https://github.com/NicolasYusim/neural-sheep-evidence/blob/main/justification-contract-prototype/results/live-pilot/analysis/REPORT.md
