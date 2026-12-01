# ![Evidence-First AI](assets/evidence-first-ai.png)

[Better Codebase][better] helps you decide whether a suggested code change is worth making. [T.R.U.S.T.][trust] checks the evidence behind the safeguards you’ve declared for an AI component.

[Justification Contract][prototype] starts with an agent that already has permission to deploy. If the test behind that decision turns out to be flawed, can the agent still use its permit?

## Better Codebase

Better Codebase runs in Claude Code or Codex. A review is read-only by default. Each finding points to the code responsible and explains how to verify a fix. When the evidence is thin, the reviewer can leave a question open or suggest what to measure.

In the payment example, the gateway accepts a charge but times out before the caller gets a receipt. The retry loop creates a fresh idempotency key on each attempt, so the customer can be charged twice for one order. The fix is to reuse the order’s key. A test can then force the same timeout and check that the gateway records just one charge after the retry. [See the retry loop][retry] and [the expected finding][finding].

There are four review cases you can run with and without the skills, keeping the model and its settings fixed. The results directory currently holds just the reporting template. [Evaluation protocol][evals] · [Results directory][results]

[Install Better Codebase][install]

## T.R.U.S.T.

Suppose an agent needs approval before it can act. Its `trust.yaml` records where the approval check lives and which tests exercise it. In CI, T.R.U.S.T. follows those references, runs the declared tests and checks their results against the contract.

A team can also record a temporary exception. In one test, a support-ticket router has an exception for an incomplete threat model. The test sets its expiry date to yesterday and checks that the verifier flags it. If T.R.U.S.T. is a required CI check, that failure blocks the merge. [Read the expiry test][expiry].

[Run the T.R.U.S.T. quick start][quickstart]

## Justification Contract

Justification Contract is the Python research prototype that accompanies *Do Neural Networks Dream of Neural Sheep?* In the demo, an agent gets a permit to deploy a rate limiter. The test passed, but it only sent one request. When the flaw is recorded, the controller revokes the permit. Passing a corrected test gives the agent grounds to request a new one.

The demo runs offline. In a separate 36-episode pilot, the agent inspected the resource before deploying, even in the baseline. No controller refused a request, so the pilot leaves open whether the extra check would have prevented an unsafe deployment. [Run the demo][demo] · [Read the episode analysis][pilot]

## Better Codebase and T.R.U.S.T. on a pull request

Say you change how an agent asks for approval. Better Codebase can help a reviewer trace what happens if the user declines. If your team also runs T.R.U.S.T. in CI, it can check that the tests cited for the approval step still pass. The reviewer decides whether to merge.

[better]: https://github.com/NicolasYusim/better-codebase
[trust]: https://github.com/NicolasYusim/TRUST-AI-Engineering
[prototype]: https://github.com/NicolasYusim/neural-sheep-evidence
[demo]: https://github.com/NicolasYusim/neural-sheep-evidence#try-the-example
[pilot]: https://github.com/NicolasYusim/neural-sheep-evidence/blob/main/justification-contract-prototype/results/live-pilot/analysis/REPORT.md
[retry]: https://github.com/NicolasYusim/better-codebase/blob/main/evals/cases/overengineering/payment-retries/repo/src/payment/retry.ts
[finding]: https://github.com/NicolasYusim/better-codebase/blob/main/evals/cases/overengineering/payment-retries/oracle.json
[evals]: https://github.com/NicolasYusim/better-codebase/blob/main/evals/README.md
[results]: https://github.com/NicolasYusim/better-codebase/tree/main/evals/results
[install]: https://github.com/NicolasYusim/better-codebase#install
[expiry]: https://github.com/NicolasYusim/TRUST-AI-Engineering/blob/2dc8575a851e2c32291e646f82e69ccd113d4fb4/tests/test_framework.py#L277-L336
[quickstart]: https://github.com/NicolasYusim/TRUST-AI-Engineering#quick-start
