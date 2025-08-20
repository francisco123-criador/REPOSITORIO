// users.js

function calcular30Dias(){
  const d = new Date();
  d.setDate(d.getDate() + 30);
  return d.toISOString().split('T')[0];
}

// Inicializa usuários se não existirem
if(!localStorage.getItem("usuarios")){
  const usuariosIniciais = [
    { username: "jerbinho", password: "878078", tipo: "admin", expiracao: "∞", email:"jerbinho1994@gmail.com", telefone:"84 99955 8406" },
    { username: "guzman", password: "870278", tipo: "admin", expiracao: "∞", email:"guzman@email.com", telefone:"" },
    { username: "joao4802", password: "598478", tipo: "user", expiracao: calcular30Dias(), email:"", telefone:"" },
    { username: "augusto0027", password: "abcd12", tipo: "user", expiracao: calcular30Dias(), email:"", telefone:"" }
  ];
  localStorage.setItem("usuarios", JSON.stringify(usuariosIniciais));
}

const Users = (() => {
  const getUsuarios = () => JSON.parse(localStorage.getItem("usuarios")) || [];
  const salvar = (usuarios) => localStorage.setItem("usuarios", JSON.stringify(usuarios));

  const login = (username,password)=>{
    const usuarios = getUsuarios();
    const user = usuarios.find(u=>u.username===username && u.password===password);
    if(!user) return {status:"error", msg:"Usuário ou senha incorretos!"};
    if(user.tipo==="user" && user.expiracao!=="∞"){
      const hoje = new Date().toISOString().split('T')[0];
      if(hoje > user.expiracao) return {status:"error", msg:"Conta expirada!"};
    }
    localStorage.setItem("usuarioLogado", JSON.stringify(user));
    return {status:"ok", tipo:user.tipo};
  };

  const logout = ()=>localStorage.removeItem("usuarioLogado");

  const addUser = (username,password)=>{
    if(password.length < 6) return {status:"error", msg:"A senha deve ter no mínimo 6 dígitos!"};
    const usuarios = getUsuarios();
    if(usuarios.find(u=>u.username===username)) return {status:"error", msg:"Usuário já existe!"};
    usuarios.push({username,password,tipo:"user",expiracao:calcular30Dias(),email:"",telefone:""});
    salvar(usuarios);
    return {status:"ok", msg:"Usuário adicionado com sucesso!"};
  };

  const addAdmin = (username,password)=>{
    if(password.length < 6) return {status:"error", msg:"A senha deve ter no mínimo 6 dígitos!"};
    const usuarios = getUsuarios();
    if(usuarios.find(u=>u.username===username)) return {status:"error", msg:"Admin já existe!"};
    usuarios.push({username,password,tipo:"admin",expiracao:"∞",email:"",telefone:""});
    salvar(usuarios);
    return {status:"ok", msg:"Admin adicionado com sucesso!"};
  };

  const removeUser = (username)=>{
    if(username==="jerbinho" || username==="guzman") return {status:"error", msg:"Não é possível remover este admin!"};
    let usuarios = getUsuarios();
    usuarios = usuarios.filter(u=>u.username!==username);
    salvar(usuarios);
    return {status:"ok", msg:"Usuário removido com sucesso!"};
  };

  const alterarSenha = (username,novaSenha, usuarioLogado)=>{
    if(novaSenha.length < 6) return {status:"error", msg:"A senha deve ter no mínimo 6 dígitos!"};
    const usuarios = getUsuarios();
    const user = usuarios.find(u=>u.username===username);
    if(!user) return {status:"error", msg:"Usuário não encontrado!"};

    if(usuarioLogado === "jerbinho" || (usuarioLogado === "guzman" && username !== "jerbinho")){
      user.password = novaSenha;
      salvar(usuarios);
      return {status:"ok", msg:"Senha alterada com sucesso!"};
    } else {
      return {status:"error", msg:"Você não tem permissão para alterar esta senha!"};
    }
  };

  const listUsers = ()=>getUsuarios();

  return {login, logout, addUser, addAdmin, removeUser, alterarSenha, listUsers, salvar};
})();
