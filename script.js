/***********************
 * BASE DE USUÁRIOS INICIAIS
 ***********************/
if (!localStorage.getItem("usuarios")) {
  const usuariosIniciais = [
    { username: "jerbinho", password: "8780", tipo: "admin", email:"jerbinho@email.com", telefone:"", expiracao:"∞" },
    { username: "guzman", password: "4812", tipo: "admin", email:"guzman@email.com", telefone:"", expiracao:"∞" },
    { username: "joao785", password: "4687", tipo: "user", pago: true, email:"", telefone:"", expiracao:"2025-12-31" },
    { username: "vitor709", password: "4585", tipo: "user", pago: false, email:"", telefone:"", expiracao:"2025-08-31" },
    { username: "joao182", password: "5726", tipo: "user", pago: false, email:"", telefone:"", expiracao:"2025-08-31" },
  ];
  localStorage.setItem("usuarios", JSON.stringify(usuariosIniciais));
}

/***********************
 * UTILITÁRIOS
 ***********************/
function getUsuarios() {
  try {
    return JSON.parse(localStorage.getItem("usuarios")) || [];
  } catch(e){
    return [];
  }
}
function salvarUsuarios(u) { localStorage.setItem("usuarios", JSON.stringify(u)); }

/***********************
 * LOGIN
 ***********************/
document.addEventListener("DOMContentLoaded", function(){
  const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado") || "null");
  if(!usuarioLogado){
    if(window.location.pathname.includes("painel.html") || window.location.pathname.includes("dashboard.html")){
      alert("Faça login primeiro!");
      window.location.href = "index.html";
    }
    return;
  }

  if(usuarioLogado.tipo==="admin" && window.location.pathname.includes("painel.html")){
    atualizarTabela();
  } else if(usuarioLogado.tipo==="user" && window.location.pathname.includes("dashboard.html")){
    // Apenas buscador
  } else {
    if(window.location.pathname.includes("painel.html")){
      alert("Acesso negado!");
      window.location.href = "dashboard.html";
    }
  }
});

/***********************
 * CRUD ADMIN
 ***********************/
function adicionarUsuario(){
  const nome = prompt("Nome do novo usuário:");
  if(!nome) return;
  const usuarios = getUsuarios();
  if(usuarios.some(u=>u.username===nome)){
    alert("Usuário já existe");
    return;
  }
  const email = prompt("Email do usuário:") || "";
  const telefone = prompt("Telefone do usuário:") || "";
  const expiracao = prompt("Data de expiração (AAAA-MM-DD):") || "";
  usuarios.push({username:nome, password:"123", tipo:"user", pago:false, email, telefone, expiracao});
  salvarUsuarios(usuarios);
  atualizarTabela();
}

function adicionarAdmin(){
  const nome = prompt("Nome do novo administrador:");
  if(!nome) return;
  if(nome==="jerbinho" || nome==="guzman"){ alert("Esses admins já existem!"); return; }
  const usuarios = getUsuarios();
  if(usuarios.some(u=>u.username===nome)){
    alert("Admin já existe");
    return;
  }
  const email = prompt("Email do admin:") || "";
  const telefone = prompt("Telefone do admin:") || "";
  const expiracao = prompt("Data de expiração (AAAA-MM-DD) ou ∞:") || "∞";
  usuarios.push({username:nome, password:"123", tipo:"admin", email, telefone, expiracao});
  salvarUsuarios(usuarios);
  atualizarTabela();
}

function removerUsuario(username){
  const usuarios = getUsuarios();
  const idx = usuarios.findIndex(u=>u.username===username);
  if(idx===-1) return;
  if(usuarios[idx].tipo==="user" && usuarios[idx].pago===false){
    usuarios.splice(idx,1);
    salvarUsuarios(usuarios);
    atualizarTabela();
  } else {
    alert("Só é possível remover usuários não pagos.");
  }
}

function removerAdmin(username){
  if(username==="jerbinho" || username==="guzman"){ alert("Não pode remover jerbinho ou guzman!"); return; }
  const usuarios = getUsuarios();
  const idx = usuarios.findIndex(u=>u.username===username);
  if(idx===-1) return;
  if(usuarios[idx].tipo==="admin"){
    usuarios.splice(idx,1);
    salvarUsuarios(usuarios);
    atualizarTabela();
  }
}

function atualizarTabela(){
  const tabela = document.querySelector("#tabelaUsuarios tbody");
  if(!tabela) return;
  tabela.innerHTML="";
  const usuarios = getUsuarios();
  usuarios.forEach(u=>{
    const tr = document.createElement("tr");
    const pago = u.tipo==="user" ? (u.pago ? "Sim":"Não") : "-";
    const acoes = [];
    if(u.tipo==="user" && !u.pago) acoes.push(`<button onclick="removerUsuario('${u.username}')">Remover não pago</button>`);
    if(u.tipo==="admin" && u.username!=="jerbinho" && u.username!=="guzman") acoes.push(`<button onclick="removerAdmin('${u.username}')">Remover admin</button>`);
    tr.innerHTML=`<td>${u.username}</td><td>${u.password}</td><td>${u.tipo}</td><td>${pago}</td>
                  <td>${u.expiracao||""}</td><td>${u.email||""}</td><td>${u.telefone||""}</td>
                  <td>${acoes.join(" ")}</td>`;
    tabela.appendChild(tr);
  });
}

function filtrarUsuarios(){
  const filtroEl = document.getElementById("buscaUsuario");
  if(!filtroEl) return;
  const filtro = filtroEl.value.toLowerCase();
  const linhas = document.querySelectorAll("#tabelaUsuarios tbody tr");
  linhas.forEach(linha=>{
    const nome = linha.cells[0].innerText.toLowerCase();
    linha.style.display = nome.includes(filtro) ? "" : "none";
  });
}

/***********************
 * BUSCADOR DE LIVROS
 ***********************/
let resultadosLivros = [];
let paginaAtual = 1;
const itensPorPagina = 10;

async function buscarLivros(){
  const queryEl = document.getElementById("bookQuery");
  if(!queryEl) return;
  const query = queryEl.value.trim();
  if(!query) return alert("Digite algo para buscar.");
  resultadosLivros = [];
  paginaAtual = 1;

  const tbody = document.querySelector("#bookResults tbody");
  const userContainer = document.getElementById("livrosUserResults");
  if(tbody) tbody.innerHTML="<tr><td colspan='6'>Buscando...</td></tr>";
  if(userContainer) userContainer.innerHTML="Buscando...";

  async function buscarFonte(url, parseFunc){
    try{
      const res = await fetch(url);
      const data = await res.json();
      const resultados = parseFunc(data);
      resultadosLivros.push(...resultados);
    }catch(e){ console.error(e);}
  }

  // Gutenberg
  if(true){
    await buscarFonte(`https://gutendex.com/books?search=${encodeURIComponent(query)}`, data=>{
      return data.results.map(b=>({
        title:b.title,
        author:b.authors.map(a=>a.name).join(","),
        year:b.download_count,
        language:b.languages.join(",") || "Desconhecido",
        source:"Gutenberg",
        link:b.formats["application/pdf"] || b.formats["text/html; charset=utf-8"] || "#"
      }));
    });
  }

  // Open Library
  if(true){
    await buscarFonte(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`, data=>{
      return (data.docs || []).slice(0,50).map(b=>({
        title:b.title,
        author:(b.author_name||[]).join(","),
        year:b.first_publish_year||"",
        language:(b.language||[]).join(",") || "Desconhecido",
        source:"Open Library",
        link:`https://openlibrary.org${b.key}`
      }));
    });
  }

  // Internet Archive
  if(true){
    await buscarFonte(`https://archive.org/advancedsearch.php?q=${encodeURIComponent(query)}&fl[]=identifier,title,creator,date,language&output=json`, data=>{
      return (data.response.docs || []).slice(0,50).map(b=>({
        title:b.title,
        author:b.creator||"",
        year:b.date||"",
        language:b.language||"Desconhecido",
        source:"Internet Archive",
        link:`https://archive.org/details/${b.identifier}`
      }));
    });
  }

  mostrarPagina(1);
}

function mostrarPagina(p){
  paginaAtual = p;
  const start = (p-1)*itensPorPagina;
  const end = start+itensPorPagina;
  const paginaItens = resultadosLivros.slice(start,end);

  const tbody = document.querySelector("#bookResults tbody");
  const userContainer = document.getElementById("livrosUserResults");

  if(tbody){
    tbody.innerHTML="";
    paginaItens.forEach(b=>{
      const tr = document.createElement("tr");
      tr.innerHTML=`<td>${b.title}</td><td>${b.author}</td><td>${b.year}</td><td>${b.language}</td><td>${b.source}</td>
                    <td><a href="${b.link}" target="_blank">Abrir/Download</a></td>`;
      tbody.appendChild(tr);
    });
    criarPaginas(tbody);
  }

  if(userContainer){
    userContainer.innerHTML="";
    paginaItens.forEach(b=>{
      const div = document.createElement("div");
      div.style.border="1px solid #000";
      div.style.margin="5px";
      div.style.padding="5px";
      div.style.width="200px";
      div.innerHTML=`<h4>${b.title}</h4>
                     <p>Autor: ${b.author}</p>
                     <p>Ano: ${b.year}</p>
                     <p>Idioma: ${b.language}</p>
                     <a href="${b.link}" target="_blank">Abrir/Download</a>`;
      userContainer.appendChild(div);
    });
    criarPaginas(userContainer);
  }
}

function criarPaginas(container){
  const totalPaginas = Math.ceil(resultadosLivros.length/itensPorPagina);
  if(totalPaginas<=1) return;
  let div = document.createElement("div");
  div.style.marginTop="10px";
  for(let i=1;i<=totalPaginas;i++){
    const btn = document.createElement("button");
    btn.innerText=i;
    btn.disabled = i===paginaAtual;
    btn.onclick=()=>mostrarPagina(i);
    div.appendChild(btn);
  }
  container.appendChild(div);
}
