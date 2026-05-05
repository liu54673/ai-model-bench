const fs = require('fs');
const path = require('path');
const os = require('os');
const { MODELS } = require('../models');
const { formatTable, formatCost } = require('../utils');

function findTranscriptDir() {
  const home = os.homedir();
  const candidates = [
    path.join(home, '.claude', 'transcripts'),
    path.join(home, '.claude', 'projects'),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return null;
}

function parseTranscriptLine(line) {
  try {
    return JSON.parse(line);
  } catch {
    return null;
  }
}

function analyzeFile(filePath) {
  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    return null;
  }

  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n').filter(Boolean);
  const stats = { totalLines: lines.length, messages: 0, tokensIn: 0, tokensOut: 0, modelCounts: {} };

  for (const line of lines) {
    const entry = parseTranscriptLine(line);
    if (!entry) continue;
    stats.messages++;

    const usage = entry.usage || entry.message?.usage || {};
    const tokensIn = usage.input_tokens || 0;
    const tokensOut = usage.output_tokens || 0;
    stats.tokensIn += tokensIn;
    stats.tokensOut += tokensOut;

    const model = entry.model || 'unknown';
    stats.modelCounts[model] = (stats.modelCounts[model] || 0) + 1;
  }

  return stats;
}

function findModel(nameOrPattern) {
  return MODELS.find(m =>
    nameOrPattern && nameOrPattern.toLowerCase().includes(m.name.toLowerCase().split('-')[0])
  ) || MODELS.find(m => m.name.includes('DeepSeek-V4'));
}

function trackUsage(args) {
  const summary = args.includes('--summary') || args.includes('-s');
  const fileArg = args.find(a => !a.startsWith('-'));

  let filePath;
  if (fileArg) {
    filePath = fileArg;
  } else if (summary) {
    const dir = findTranscriptDir();
    if (!dir) {
      console.log('No Claude Code transcript directory found.');
      console.log('Usage: ai-bench track <path-to-transcript.jsonl>');
      return;
    }
    // Walk transcript dir and aggregate
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsonl'));
    if (files.length === 0) {
      console.log('No transcript files found.');
      return;
    }
    let totalIn = 0, totalOut = 0, totalMsgs = 0;
    for (const f of files) {
      const s = analyzeFile(path.join(dir, f));
      if (s) { totalIn += s.tokensIn; totalOut += s.tokensOut; totalMsgs += s.messages; }
    }
    printStats({ tokensIn: totalIn, tokensOut: totalOut, messages: totalMsgs, totalLines: 0, modelCounts: {} }, null, true);
    return;
  } else {
    filePath = findLatestTranscript();
    if (!filePath) {
      console.log('No transcript file specified. Use --summary or provide a file path.');
      return;
    }
  }

  const stats = analyzeFile(filePath);
  if (!stats) return;

  const primaryModel = Object.keys(stats.modelCounts).sort((a, b) =>
    stats.modelCounts[b] - stats.modelCounts[a]
  )[0] || 'deepseek-v4-pro';

  printStats(stats, primaryModel, false);
}

function findLatestTranscript() {
  const dir = findTranscriptDir();
  if (!dir) return null;
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsonl'));
  if (files.length === 0) return null;
  const latest = files.sort().reverse()[0];
  return path.join(dir, latest);
}

function printStats(stats, primaryModel, isSummary) {
  const model = findModel(primaryModel);
  const inputCost = (stats.tokensIn / 1_000_000) * (model?.inputPrice || 0.55);
  const outputCost = (stats.tokensOut / 1_000_000) * (model?.outputPrice || 2.19);
  const totalCost = inputCost + outputCost;

  console.log(`\n${isSummary ? '📈 Cumulative Usage Summary' : '📄 Session Analysis'}\n`);
  console.log(formatTable(
    ['Metric', 'Value'],
    [
      ['Messages', stats.messages.toLocaleString()],
      ['Input Tokens', stats.tokensIn.toLocaleString()],
      ['Output Tokens', stats.tokensOut.toLocaleString()],
      ['Total Tokens', (stats.tokensIn + stats.tokensOut).toLocaleString()],
      ['Primary Model', primaryModel],
      ['Est. Cost (DeepSeek V4)', `$${totalCost.toFixed(4)}`],
    ]
  ));

  // Compare with other models
  console.log('\n💰  What this session would cost on other models:\n');
  const comparisonModels = MODELS.filter(m =>
    ['DeepSeek-V4-Pro', 'MiMo-V2.5-Pro', 'Claude Sonnet 4.6', 'GPT-5.4'].some(n =>
      m.name.includes(n)
    )
  );

  const compRows = comparisonModels.map(m => {
    const cost = (stats.tokensIn / 1_000_000) * m.inputPrice
               + (stats.tokensOut / 1_000_000) * m.outputPrice;
    return [m.provider, m.name, `$${cost.toFixed(4)}`, cost > totalCost ? `🔺 ${((cost/totalCost-1)*100).toFixed(0)}%` : `🔽 ${((1-cost/totalCost)*100).toFixed(0)}%`];
  });

  console.log(formatTable(
    ['Provider', 'Model', 'Cost', 'vs DeepSeek V4'],
    compRows
  ));

  // Savings estimate
  const sonnetCost = compRows.find(r => r[1].includes('Sonnet'))?.[2] || '$0';
  console.log(`\n💡  Using DeepSeek V4 instead of Claude Sonnet saves ~${sonnetCost} per session.\n`);
}

module.exports = { trackUsage };
