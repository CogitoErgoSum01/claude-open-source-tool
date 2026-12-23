#!/usr/bin/env node

/**
 * claude-open-source-tool
 * A minimal open source CLI tool for the Claude open source program.
 */

const VERSION = '1.0.0';

function printHelp() {
  console.log(`
Usage: cost [command]

Commands:
  --version, -v   Show version information
  --help, -h      Show this help message
  hello           Print a friendly greeting

Examples:
  cost hello
  cost --version
`);
}

function printVersion() {
  console.log(`claude-open-source-tool v${VERSION}`);
}

function sayHello() {
  console.log('Hello from claude-open-source-tool! 👋');
}

const args = process.argv.slice(2);

if (args.length === 0) {
  printHelp();
  process.exit(0);
}

const command = args[0];

switch (command) {
  case '--version':
  case '-v':
    printVersion();
    break;
  case '--help':
  case '-h':
    printHelp();
    break;
  case 'hello':
    sayHello();
    break;
  default:
    console.error(`Unknown command: ${command}`);
    printHelp();
    process.exit(1);
}
