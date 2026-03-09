const { evaluateUser } = require("../services/expertSystem");

exports.evaluate = (req, res) => {

  const data = req.body;

  const result = evaluateUser(data);

  res.json({
    recommendation: result
  });

};