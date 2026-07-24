const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

function runValidator(args) {
  const proc = spawnSync('node', ['scripts/validate.js', ...args], {
    cwd: process.cwd(),
    encoding: 'utf8',
    shell: false,
  });

  return proc;
}

test('validate.js accepts Agentic_AIUC1.md without a Why section', () => {
  const proc = runValidator(['--file', 'agentic-top10/Agentic_AIUC1.md']);
  assert.equal(proc.status, 0, proc.stderr || proc.stdout);
});

test('validate.js accepts mapping files with "x"/en dash title separators', () => {
  const proc = runValidator(['--file', 'llm-top10/LLM_PCIDSS.md']);
  assert.equal(proc.status, 0, proc.stderr || proc.stdout);
});
