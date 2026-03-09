const pool = require("../config/db");

exports.getLessons = async (req, res) => {

  const lessons = await pool.query(
    "SELECT * FROM lessons ORDER BY id"
  );

  res.json(lessons.rows);

};