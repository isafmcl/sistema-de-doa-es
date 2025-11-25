const api = "http://localhost:3000/doacoes";

document.getElementById("form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const doacao = {
    nome: document.getElementById("nome").value,
    item: document.getElementById("item").value,
    quantidade: parseInt(document.getElementById("quantidade").value),
  };

  await fetch(api, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(doacao),
  });

  carregar();
  e.target.reset();
});

async function carregar() {
  const res = await fetch(api);
  const dados = await res.json();

  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  dados.forEach((d) => {
    lista.innerHTML += `
      <tr>
        <td>${d.id}</td>
        <td>${d.nome}</td>
        <td>${d.item}</td>
        <td>${d.quantidade}</td>
        <td>
          <button onclick="abrirModal(${d.id}, '${d.nome}', '${d.item}', ${d.quantidade})">Editar</button>
          <button onclick="excluir(${d.id})">Excluir</button>
        </td>
      </tr>
    `;
  });
}

function abrirModal(id, nome, item, quantidade) {
  document.getElementById("modal").style.display = "flex";

  document.getElementById("edit-id").value = id;
  document.getElementById("edit-nome").value = nome;
  document.getElementById("edit-item").value = item;
  document.getElementById("edit-quantidade").value = quantidade;
}

document.getElementById("fechar").onclick = () => {
  document.getElementById("modal").style.display = "none";
};
document.getElementById("salvar").onclick = async () => {
  const id = document.getElementById("edit-id").value;

  const dados = {
    nome: document.getElementById("edit-nome").value,
    item: document.getElementById("edit-item").value,
    quantidade: parseInt(document.getElementById("edit-quantidade").value),
  };

  await fetch(`${api}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });

  document.getElementById("modal").style.display = "none";
  carregar();
};

async function excluir(id) {
  await fetch(`${api}/${id}`, { method: "DELETE" });
  carregar();
}

carregar();
