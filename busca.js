function buscar() {
  const termo = document.getElementById("query").value.trim();
  if (!termo) return;

  const resultados = document.getElementById("resultados");
  resultados.innerHTML = ""; // Limpa resultados anteriores

  // 🔹 Seção 1: Busca em sites externos
  const buscadores = {
    "ZLibrary PDF": "https://zlibrary.pt/s/?q=" + encodeURIComponent(termo) + "&format=pdf",
    "ZLibrary EPUB": "https://zlibrary.pt/s/?q=" + encodeURIComponent(termo) + "&format=epub",
    "Anna Archive PDF": "https://br.annas-archive.org/s/?q=" + encodeURIComponent(termo) + "&filetype=pdf",
    "Anna Archive EPUB": "https://br.annas-archive.org/s/?q=" + encodeURIComponent(termo) + "&filetype=epub",
    "4Shared PDF": "https://www.4shared.com/search?q=" + encodeURIComponent(termo) + "&t=files&f=pdf",
    "4Shared EPUB": "https://www.4shared.com/search?q=" + encodeURIComponent(termo) + "&t=files&f=epub",
    "Internet Archive PDF": "https://archive.org/search.php?query=" + encodeURIComponent(termo) + "+filetype:pdf",
    "Internet Archive EPUB": "https://archive.org/search.php?query=" + encodeURIComponent(termo) + "+filetype:epub"
  };

  let i = 1;
  Object.entries(buscadores).forEach(([nome, url]) => {
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.textContent = i++ + " - " + nome + " → " + termo;
    resultados.appendChild(a);
  });

  // 🔹 Seção 2: Downloads diretos (opcional)
  const downloadsDiretos = [
    "https://zlibrary.pt/",
    "https://br.annas-archive.org/",
    "https://www.4shared.com/",
    "https://archive.org/"
  ];

  const divDownloads = document.createElement("div");
  divDownloads.innerHTML = "<h2>⬇️ Links diretos para ler/baixar</h2>";
  resultados.appendChild(divDownloads);

  downloadsDiretos.forEach((url, index) => {
    const nome = url.split("/").filter(Boolean).pop() || url;

    // Link para leitura online
    const aLer = document.createElement("a");
    aLer.href = url;
    aLer.target = "_blank";
    aLer.textContent = (index + 1) + " - 📖 Ler " + nome;
    divDownloads.appendChild(aLer);

    // Link para download
    const aDownload = document.createElement("a");
    aDownload.href = url;
    aDownload.download = "";
    aDownload.textContent = (index + 1) + " - ⬇️ Baixar " + nome;
    divDownloads.appendChild(aDownload);
  });
}
