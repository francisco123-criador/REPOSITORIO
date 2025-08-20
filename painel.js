// painel.js

let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

// Função para calcular expiração em 30 dias
function calcular30Dias(){
  const d = new Date();
  d.setDate(d.getDate() + 30);
  return d.toISOString().split('T')[0];
}

// Salva usuários no localStorage
function salvarUsuarios(){
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

// Lista usuários na tabela
function listarUsuarios(filtro=""){
  const tbody = document.querySelector("#tabelaUsuarios tbody");
  tbody.innerHTML = "";

  usuarios
    .filter(u => u.username.toLowerCase().includes(filtro.toLowerCase()))
    .forEach(u => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${u.username}</td>
        <td>${u.password}</td>
        <td>${u.tipo}</td>
        <td>${u.expiracao === "∞" ? "Sim" : "Não"}</td>
        <td>${u.expiracao}</td>
        <td>${u.email || ""}</td>
        <td>${u.telefone || ""}</td>
        <td>
          <button onclick="removerUsuario('${u.username}')">Excluir</button>
          <button onclick="alterarSenha('${u.username}')">Alterar Senha</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
}

// Filtrar usuários
function filtrarUsuarios(){
  const filtro = document.getElementById("buscaUsuario").value;
  listarUsuarios(filtro);
}

// Adicionar usuário comum
function adicionarUsuario(){
  const username = prompt("Nome do usuário:");
  if(!username) return alert("Nome inválido!");

  const senha = prompt("Senha do usuário:");
  if(!senha) return alert("Senha inválida!");

  if(usuarios.find(u => u.username === username)){
    return alert("Usuário já existe!");
  }

  usuarios.push({
    username: username,
    password: senha,
    tipo: "user",
    expiracao: calcular30Dias(),
    email: "",
    telefone: ""
  });
  salvarUsuarios();
  listarUsuarios();
}

// Adicionar admin
function adicionarAdmin(){
  const username = prompt("Nome do admin:");
  if(!username) return alert("Nome inválido!");

  const senha = prompt("Senha do admin:");
  if(!senha) return alert("Senha inválida!");

  if(usuarios.find(u => u.username === username)){
    return alert("Usuário já existe!");
  }

  usuarios.push({
    username: username,
    password: senha,
    tipo: "admin",
    expiracao: "∞",
    email: "",
    telefone: ""
  });
  salvarUsuarios();
  listarUsuarios();
}

// Remover usuário/admin
function removerUsuario(username){
  if(username === "jerbinho" || username === "guzman"){
    return alert("❌ Não é possível excluir este admin!");
  }

  if(!confirm(`Deseja realmente excluir ${username}?`)) return;

  usuarios = usuarios.filter(u => u.username !== username);
  salvarUsuarios();
  listarUsuarios();
}

// Alterar senha de qualquer usuário
function alterarSenha(username){
  const user = usuarios.find(u => u.username === username);
  if(!user) return alert("Usuário não encontrado!");

  const novaSenha = prompt(`Digite a nova senha para ${username}:`);
  if(!novaSenha) return alert("Senha inválida!");

  user.password = novaSenha;
  salvarUsuarios();
  listarUsuarios();
}

// Inicializa tabela
listarUsuarios();

// Função de busca de livros (placeholder)
function buscarLivros(){
  const query = document.getElementById("bookQuery").value.trim();
  const source = document.getElementById("bookSource").value;
  if(!query) return alert("Digite o nome do livro!");
  
  const tbody = document.querySelector("#bookResults tbody");
  tbody.innerHTML = `
    <tr>
      <td colspan="6">Resultado de busca para "${query}" na fonte "${source}" (exemplo)</td>
    </tr>
  `;
}
