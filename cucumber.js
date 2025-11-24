module.exports = {
  // Default profile (your original one)
  default: `
    --require-module ts-node/register
    --require features/support/**/*.ts
    --require features/step_definitions/**/*.ts
    --format json:reports/cucumber.json
    --publish-quiet
  `,

  // Headed mode profile (new)
  headed: `
    --require-module ts-node/register
    --require features/support/**/*.ts
    --require features/step_definitions/**/*.ts
    --format json:reports/cucumber.json
    --publish-quiet
    --world-parameters '{"headed": true}'
  `
};
