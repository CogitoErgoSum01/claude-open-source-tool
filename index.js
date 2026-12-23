/**
 * claude-open-source-tool
 * Main module entry point.
 */

function greet(name) {
  return `Hello, ${name || 'there'}! Welcome to claude-open-source-tool.`;
}

module.exports = {
  greet,
  version: '1.0.0'
};
