#!/usr/bin/env node
const { compareModels } = require('../src/commands/compare');
const { trackUsage } = require('../src/commands/track');
const { showBanner } = require('../src/utils');

const args = process.argv.slice(2);
const command = args[0] || 'compare';

showBanner();

switch (command) {
  case 'compare':
    compareModels(args.slice(1));
    break;
  case 'track':
    trackUsage(args.slice(1));
    break;
  case 'help':
  case '--help':
  case '-h':
    console.log(`
  ai-bench — AI Model Pricing & Usage CLI

  Commands:
    compare          Compare pricing across AI model providers (default)
    compare --json   Output comparison as JSON
    track <file>     Analyze a Claude Code transcript file for usage stats
    track --summary  Show cumulative usage from all local transcript files
    help             Show this help message

  Examples:
    ai-bench compare
    ai-bench track ~/.claude/transcripts/latest.jsonl
    ai-bench compare --json > pricing.json
`);
    break;
  default:
    console.log(`Unknown command: ${command}. Try "ai-bench help"`);
    process.exit(1);
}
