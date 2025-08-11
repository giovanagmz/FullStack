document.addEventListener("DOMContentLoaded", carregarTarefas);

function adicionarTarefa() {
  const input = document.getElementById("nova-tarefa");
  const texto = input.value.trim();

  if (texto === "") return;

  criarTarefa(texto);
  salvarTarefas();
  input.value = "";
}

function criarTarefa(texto) {
  const ul = document.getElementById("lista-tarefas");

  const li = document.createElement("li");

  const inputTexto = document.createElement("input");
  inputTexto.type = "text";
  inputTexto.value = texto;
  inputTexto.disabled = true;

  const botoes = document.createElement("div");
  botoes.className = "botoes";

  const btnEditar = document.createElement("button");
  btnEditar.textContent = "editar";
  btnEditar.onclick = () => {
    const novaDescricao = prompt("Qual é o novo nome da tarefa?")
    paragrafo.textContent = novaDescricao
  };

  const btnExcluir = document.createElement("button");
  btnExcluir.textContent = "excluir";
  btnExcluir.onclick = () => {
    li.remove();
    salvarTarefas();
  };

  botoes.appendChild(btnEditar);
  botoes.appendChild(btnExcluir);

  li.appendChild(inputTexto);
  li.appendChild(botoes);
  ul.appendChild(li);
}

function salvarTarefas() {
  const lista = [];
  document.querySelectorAll("#lista-tarefas li input").forEach(input => {
    lista.push(input.value);
  });
  localStorage.setItem("tarefas", JSON.stringify(lista));
}

function carregarTarefas() {
  const tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
  tarefas.forEach(tarefa => criarTarefa(tarefa));
}
