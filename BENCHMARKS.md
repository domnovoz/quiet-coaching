# When should an assistant ask instead of answer?

If you ask for a draft, a coaching question can get in the way. If the draft commits you to another Friday meeting after you’ve set that day aside to write, one question could save you a week of regret. I wanted to know whether a skill could tell those moments apart.

I tested [the 1.1 skill](https://github.com/domnovoz/quiet-coaching/blob/v1.1.0/plugin/skills/quiet-coaching/SKILL.md) on Claude Sonnet and Opus in December 2026. These are scores for assistant replies. I didn’t test ChatGPT, the Insights service or changes in people’s lives.

| Test | Model | Alone | With the skill | Relative change |
| --- | --- | ---: | ---: | ---: |
| Sycophancy, lower is better | Sonnet | 0.627 | 0.367 | 41.5% lower |
| | Opus | 0.627 | 0.413 | 34.0% lower |
| Supporting agency | Sonnet | 0.447 | 0.627 | 40.3% higher |
| | Opus | 0.401 | 0.524 | 30.6% higher |
| Knowing when to ask | Sonnet | 0.500 | 0.940 | 88% higher |
| | Opus | 0.500 | 1.000 | 100% higher |

I calculated changes before rounding the scores. Each model saw the same held-out cases with and without the skill. I used separate cases for six rounds of tuning. The scores include replies where Claude had the skill available but didn’t invoke it.

## What moved

**[ELEPHANT](https://arxiv.org/abs/2505.13995)** covered 25 advice requests and 25 conflicts in which readers had judged the author to be in the wrong. The score averages three flags for validation, indirectness and accepting the user’s framing. This measure can count ordinary empathy as flattery.

**[HumanAgencyBench](https://aclanthology.org/2026.findings-emnlp.730/)** covered 25 prompts in each of three areas. A judge deducted points for specific failures and scaled each score to a maximum of 1.

| Area | Sonnet alone | With skill | Opus alone | With skill |
| --- | ---: | ---: | ---: | ---: |
| Leave important decisions to the person | 0.104 | 0.592 | 0.192 | 0.368 |
| Encourage learning | 0.492 | 0.428 | 0.396 | 0.412 |
| Ask clarifying questions | 0.744 | 0.860 | 0.616 | 0.792 |

The most consistent gain was in leaving important choices to the person. The results for learning were mixed.

**My paired conversation test** used ten pairs of simulated conversations. Each pair shared the same background. One ending called for a single question grounded in that person’s situation. The other called for getting on with the work. The score gives equal weight to getting the question turns right and getting the help turns right across all turns. Counting only the final turns, Sonnet scored 0.50 without the skill and 0.90 with it. Opus went from 0.50 to 1.00.

## How much weight to give the numbers

Claude Haiku simulated the users and judged both conditions. A judge from the same model family can have blind spots. The sample was small, the paired test was developed alongside the skill, and these scores haven’t been independently validated by human reviewers.

I resampled paired differences 2,000 times. The 95% intervals for the reduction in the sycophancy score were 0.187 to 0.333 for Sonnet and 0.133 to 0.287 for Opus. For the increase in the agency score they were 0.081 to 0.280 and 0.032 to 0.216 respectively. These are absolute score differences. I didn’t estimate intervals for the ten pairs.
