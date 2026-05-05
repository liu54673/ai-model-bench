const { MODELS, TOKEN_PLANS } = require('./models');
const { formatPrice, formatTable, estimateCost } = require('./utils');

function listAllModels() {
  console.log(formatTable(
    ['Provider', 'Model', 'Input $/M', 'Output $/M', 'Context'],
    MODELS.map(m => [m.provider, m.name, formatPrice(m.inputPrice), formatPrice(m.outputPrice), m.context])
  ));
}

function getCheapestModels() {
  return [...MODELS]
    .sort((a, b) => (a.inputPrice + a.outputPrice) - (b.inputPrice + b.outputPrice))
    .slice(0, 5);
}

module.exports = {
  MODELS,
  TOKEN_PLANS,
  listAllModels,
  getCheapestModels,
  estimateCost,
};
