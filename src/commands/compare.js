const { MODELS, TOKEN_PLANS } = require('../models');
const { formatTable } = require('../utils');

function compareModels(args) {
  const asJson = args.includes('--json') || args.includes('-j');
  const filter = args.find(a => !a.startsWith('-')) || '';

  const filtered = filter
    ? MODELS.filter(m => m.provider.toLowerCase().includes(filter.toLowerCase())
                      || m.name.toLowerCase().includes(filter.toLowerCase()))
    : MODELS;

  if (asJson) {
    console.log(JSON.stringify({ models: filtered, tokenPlans: TOKEN_PLANS }, null, 2));
    return;
  }

  console.log('\n📊  API Pricing Comparison (per million tokens)\n');
  console.log(formatTable(
    ['Provider', 'Model', 'Context', 'Input', 'Output', 'Note'],
    filtered.map(m => [
      m.provider,
      m.name,
      m.context,
      `$${m.inputPrice.toFixed(2)}`,
      `$${m.outputPrice.toFixed(2)}`,
      m.note,
    ])
  ));

  console.log('\n📦  Xiaomi MiMo Token Plans (monthly subscription)\n');
  console.log(formatTable(
    ['Tier', 'Price/mo', 'Credits', 'Est. Tasks', 'First Month (12% off)'],
    TOKEN_PLANS.map(p => [
      p.tier,
      `¥${p.price}`,
      p.credits,
      p.tasks,
      `¥${p.firstMonth}`,
    ])
  ));

  console.log('\n💡  Tip: MiMo Token Plans include access to V2.5-Pro, V2.5, and TTS models.');
  console.log('   Off-peak hours (00:00-08:00 Beijing) get 20% discount on credit consumption.\n');
}

module.exports = { compareModels };
