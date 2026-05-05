# AI Model Bench

> CLI toolkit for comparing AI model pricing and tracking API usage across
> providers — built with Claude Code & DeepSeek.

A lightweight Node.js CLI that helps developers make informed decisions about
which LLM to use based on real cost data and personal usage patterns.

## Features

- **Price comparison** — 15+ models across 6 providers (MiMo, DeepSeek,
  Claude, GPT, Gemini, MiniMax)
- **Transcript analysis** — parse Claude Code session files to see actual
  token consumption
- **Cost projection** — compare what your session *would have cost* on other
  models
- **Token Plan breakdown** — Xiaomi MiMo subscription tiers at a glance
- **Zero dependencies** — pure Node.js, no npm install needed

## Quick Start

```bash
# Clone and run (no dependencies)
git clone <this-repo>
cd <repo>
node bin/cli.js compare
```

## Usage

### Compare model pricing

```bash
node bin/cli.js compare

# Filter by provider
node bin/cli.js compare deepseek
node bin/cli.js compare mimo

# Output as JSON
node bin/cli.js compare --json
```

Example output:

```
📊  API Pricing Comparison (per million tokens)

 Provider   │ Model              │ Context │ Input  │ Output │ Note
────────────┼────────────────────┼─────────┼────────┼────────┼──────────────────
 Xiaomi     │ MiMo-V2.5-Pro      │ 1M      │ $1.00  │ $3.00  │ MoE 1.02T params
 DeepSeek   │ DeepSeek-V4-Pro    │ 128K    │ $0.55  │ $2.19  │ Flagship MoE
 Anthropic  │ Claude Sonnet 4.6  │ 200K    │ $3.00  │ $15.00 │ Best balance
 OpenAI     │ GPT-5.4            │ 256K    │ $5.00  │ $15.00 │ Latest flagship
 Google     │ Gemini 3.0 Flash   │ 1M      │ $0.30  │ $1.50  │ Fast, large ctx
```

### Track usage from transcripts

```bash
# Analyze a specific transcript file
node bin/cli.js track ~/.claude/transcripts/latest.jsonl

# Aggregate all local transcripts
node bin/cli.js track --summary
```

Example output:

```
📄 Session Analysis

 Metric          │ Value
─────────────────┼──────────
 Messages        │ 87
 Input Tokens    │ 425,000
 Output Tokens   │ 38,200
 Total Tokens    │ 463,200
 Primary Model   │ deepseek-v4-pro
 Est. Cost       │ $0.0317

💰  What this session would cost on other models:

 Provider   │ Model             │ Cost     │ vs DeepSeek V4
────────────┼───────────────────┼──────────┼────────────────
 DeepSeek   │ DeepSeek-V4-Pro   │ $0.0317  │ baseline
 Xiaomi     │ MiMo-V2.5-Pro     │ $0.0539  │ 🔺 70%
 Anthropic  │ Claude Sonnet 4.6 │ $0.1848  │ 🔺 483%
 OpenAI     │ GPT-5.4           │ $0.2697  │ 🔺 750%
```

## Project Structure

```
├── bin/cli.js              # CLI entry point
├── src/
│   ├── index.js            # Library exports
│   ├── models.js           # Model pricing data (15+ models)
│   ├── utils.js            # Formatting helpers
│   └── commands/
│       ├── compare.js      # Price comparison command
│       └── track.js        # Transcript analysis command
├── package.json
└── README.md
```

## Supported Providers

| Provider | Models |
|----------|--------|
| Xiaomi MiMo | V2.5-Pro, V2.5, V2-Pro, V2-Omni |
| DeepSeek | V4-Pro, V3, R1 |
| Anthropic | Claude Opus 4.6, Sonnet 4.6, Haiku 4.5 |
| OpenAI | GPT-5.4, GPT-5.4-mini |
| Google | Gemini 3.0 Pro, Gemini 3.0 Flash |
| MiniMax | Hailuo-02 |

## Motivation

As a heavy user of Claude Code with DeepSeek API (daily ~500K–1M tokens),
I needed a quick way to:

1. Compare model pricing without digging through docs
2. Track actual token consumption from Claude Code transcripts
3. Quantify cost savings when choosing budget models over premium ones
4. Evaluate whether switching to MiMo's Token Plan makes financial sense

This tool was built iteratively with Claude Code + DeepSeek V4 Pro, taking
roughly 2 hours from idea to working prototype.

## Requirements

- Node.js >= 18

## License

MIT
