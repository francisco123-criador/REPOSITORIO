function fazerLogin() {
  const usuario = document.getElementById("username").value.trim();
  const senha = document.getElementById("password").value.trim();
  const lembrar = document.getElementById("lembrar").checked;

  const result = Users.login(usuario, senha, lembrar);

  if(result.status === "ok") {
    localStorage.setItem("usuarioLogado", usuario);
    if(result.admin) {
      window.location.href = "painel.html"; // vai pro painel se for admin
    } else {
      window.location.href = "index.html"; // usuário comum
    }
  } else {
    alert(result.msg);
  }
}
