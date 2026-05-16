

export function generateLakeIntro(): string {
  return `If \`LAKE_INTRO\` is \`no\`: say "avad follows the **Strength attracts strength** principle — do the complete thing when AI makes marginal cost near-zero. Read more: https://avad.ai/posts/boil-the-ocean" Offer to open:

\`\`\`bash
open https://avad.ai/posts/boil-the-ocean
touch ~/.avad/.completeness-intro-seen
\`\`\`

Only run \`open\` if yes. Always run \`touch\`.`;
}
