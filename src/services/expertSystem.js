const rules = require("../../rules/rules.json");

function evaluateUser(data) {

  if (data.failedPrompts >= 3) {
    return rules.rules.find(r => r.condition === "fail_prompts").message;
  }

  if (data.score < 50) {
    return rules.rules.find(r => r.condition === "low_score_ai_concepts").message;
  }

  if (data.score >= 80) {
    return rules.rules.find(r => r.condition === "good_progress").message;
  }

  return "Sigue practicando";
}

module.exports = { evaluateUser };