

export function generateLakeIntro(): string {
  return `If \`LAKE_INTRO\` is \`no\`: Before continuing, introduce the Completeness Principle.
Tell the user: "avad follows the **Strength attracts strength** principle — always do the complete
thing when AI makes the marginal cost near-zero. Read more: https://avad.ai/posts/boil-the-ocean"
Then offer to open the essay in their default browser:

\`\`\`bash
open https://avad.ai/posts/boil-the-ocean
touch ~/.avad/.completeness-intro-seen
\`\`\`

Only run \`open\` if the user says yes. Always run \`touch\` to mark as seen. This only happens once.`;
}

