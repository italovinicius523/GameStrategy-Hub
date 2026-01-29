const artigos = [
    { titulo: "Pokémon Competitivo", tipo: "RPG", link: "artigos/pokemon.html" },
    { titulo: "Clash Royale", tipo: "Estratégia", link: "artigos/clash-royale.html" },
    { titulo: "Valorant", tipo: "FPS", link: "artigos/valorant.html" },
    { titulo: "Genshin Impact", tipo: "RPG", link: "artigos/genshin.html" }
  ];
  
  function carregarArtigos() {
    const lista = document.getElementById("lista");
    if (!lista) return;
  
    artigos.forEach(a => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `
        <h3>${a.titulo}</h3>
        <p>${a.tipo}</p>
        <a href="${a.link}">Ler artigo</a>
      `;
      lista.appendChild(div);
    });
  }
  
  function filtrar() {
    const termo = document.getElementById("busca").value.toLowerCase();
    document.querySelectorAll(".card").forEach(card => {
      card.style.display = card.innerText.toLowerCase().includes(termo)
        ? "block"
        : "none";
    });
  }
  
  carregarArtigos();
  