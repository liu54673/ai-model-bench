function showBanner() {
  console.log(`
  ╔══════════════════════════════════════════╗
  ║       AI Model Bench v1.0.0              ║
  ║   LLM Pricing & Usage Analytics          ║
  ╚══════════════════════════════════════════╝
`);
}

function formatPrice(pricePerMillion) {
  return `$${pricePerMillion.toFixed(2)}/M tokens`;
}

function formatTable(headers, rows) {
  const colWidths = headers.map((h, i) =>
    Math.max(h.length, ...rows.map(r => String(r[i] || '').length))
  );
  const sep = colWidths.map(w => '─'.repeat(w + 2)).join('┼');
  const header = headers.map((h, i) => h.padEnd(colWidths[i])).join(' │ ');

  let out = ` ${header}\n─${sep}─\n`;
  for (const row of rows) {
    out += ` ${row.map((c, i) => String(c || '').padEnd(colWidths[i])).join(' │ ')}\n`;
  }
  return out;
}

function formatCost(cents) {
  if (cents < 100) return `${cents.toFixed(1)}¢`;
  return `$${(cents / 100).toFixed(2)}`;
}

function estimateCost(inputTokens, outputTokens, model) {
  const inputCost = (inputTokens / 1_000_000) * model.inputPrice;
  const outputCost = (outputTokens / 1_000_000) * model.outputPrice;
  return inputCost + outputCost;
}

module.exports = { showBanner, formatPrice, formatTable, formatCost, estimateCost };
