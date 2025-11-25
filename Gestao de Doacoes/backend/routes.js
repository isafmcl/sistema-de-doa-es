const db = require("./database.js");

function createTable() {
  db.run(`
    CREATE TABLE IF NOT EXISTS doacoes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT,
      item TEXT,
      quantidade INTEGER
    )
  `);
}

function routes(app) {

  app.post("/doacoes", (req, res) => {
    const { nome, item, quantidade } = req.body;

    db.run(
      "INSERT INTO doacoes (nome, item, quantidade) VALUES (?, ?, ?)",
      [nome, item, quantidade],
      () => res.send({ message: "Doação cadastrada!" })
    );
  });

  app.get("/doacoes", (req, res) => {
    db.all("SELECT * FROM doacoes", (err, rows) => {
      res.send(rows);
    });
  });

  app.put("/doacoes/:id", (req, res) => {
    const { nome, item, quantidade } = req.body;
    const { id } = req.params;

    db.run(
      "UPDATE doacoes SET nome=?, item=?, quantidade=? WHERE id=?",
      [nome, item, quantidade, id],
      () => res.send({ message: "Doação atualizada!" })
    );
  });

  app.delete("/doacoes/:id", (req, res) => {
    const { id } = req.params;

    db.run("DELETE FROM doacoes WHERE id=?", [id], () => {
      res.send({ message: "Doação removida!" });
    });
  });
}

module.exports = { routes, createTable };
