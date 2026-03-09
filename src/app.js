const express = require("express");
const cors = require("cors");

const lessonRoutes = require("./routes/lessonRoutes");
const expertRoutes = require("./routes/expertRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/lessons", lessonRoutes);
app.use("/api/expert", expertRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});