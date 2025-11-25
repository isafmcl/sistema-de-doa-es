const express = require("express");
const cors = require("cors");
const { routes, createTable } = require("./routes.js");

const app = express();
app.use(cors());
app.use(express.json());

createTable();
routes(app);

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
