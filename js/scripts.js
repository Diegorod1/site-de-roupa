// Lista de produtos
const produtos = [
  { id:1,  nome: "Camiseta Básica", categoria: "camiseta", tamanho: "M", preco: 49.90, img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80" },
  { id:2,  nome: "Vestido Floral Verão", categoria: "vestido", tamanho: "P", preco: 129.90, img: "https://plus.unsplash.com/premium_photo-1668443421054-e158683b8084?auto=format&fit=crop&q=80&w=387" },
  { id:3,  nome: "Calça Jeans Skinny", categoria: "calca", tamanho: "G", preco: 149.90, img: "https://plus.unsplash.com/premium_photo-1674828601362-afb73c907ebe?auto=format&fit=crop&q=80&w=453" },
  { id:4,  nome: "Jaqueta Moletom Unissex", categoria: "moletom", tamanho: "M", preco: 199.90, img: "https://images.unsplash.com/photo-1548724942-d27d7ff46913?auto=format&fit=crop&q=60&w=500" },
  { id:5,  nome: "Blusa de Tricô Feminina", categoria: "moletom", tamanho: "M", preco: 49.90, img: "https://images.unsplash.com/photo-1637527032130-3ee8b11d0cfc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=386" },
  { id:6,  nome: "Vestido", categoria: "vestido", tamanho: "P", preco: 129.90, img: "https://plus.unsplash.com/premium_photo-1668443421054-e158683b8084?auto=format&fit=crop&q=80&w=387" },
  { id:7,  nome: "Calça cargo", categoria: "calca", tamanho: "G", preco: 149.90, img: "https://plus.unsplash.com/premium_photo-1674828601362-afb73c907ebe?auto=format&fit=crop&q=80&w=453" },
  { id:8,  nome: "Jaqueta", categoria: "moletom", tamanho: "M", preco: 199.90, img: "https://images.unsplash.com/photo-1548724942-d27d7ff46913?auto=format&fit=crop&q=60&w=500" },
  { id:9,  nome: "Camiseta Oversized", categoria: "camiseta", tamanho: "G", preco: 69.90, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80" },
  { id:10, nome: "Moletom Capuz", categoria: "moletom", tamanho: "G", preco: 179.90, img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80" },
  { id:11, nome: "Calça", categoria: "calca", tamanho: "M", preco: 159.90, img: "https://images.unsplash.com/photo-1604176354204-926873f2c4f6?auto=format&fit=crop&w=600&q=80" },
  { id:12, nome: "Vestido Longo Elegante", categoria: "vestido", tamanho: "M", preco: 189.90, img: "https://images.unsplash.com/photo-1520975928316-56c0d5c6e1b1?auto=format&fit=crop&w=600&q=80" },
  { id:13, nome: "Camiseta", categoria: "camiseta", tamanho: "P", preco: 54.90, img: "https://images.unsplash.com/photo-1521572163474-dbf6d1f9a03e?auto=format&fit=crop&w=600&q=80" },
  { id:14, nome: "Moletom Zíper", categoria: "moletom", tamanho: "P", preco: 189.90, img: "https://images.unsplash.com/photo-1583743814966-8936f5b8e1f3?auto=format&fit=crop&w=600&q=80" },
  { id:15, nome: "Calça Moletom Unissex", categoria: "calca", tamanho: "G", preco: 119.90, img: "https://images.unsplash.com/photo-1618354691542-2b9834be5bb3?auto=format&fit=crop&w=600&q=80" },
  { id:15, nome: "Vestido Casual", categoria: "vestido", tamanho: "G", preco: 149.90, img: "https://images.unsplash.com/photo-1612336307429-8a1962fa2a52?auto=format&fit=crop&w=600&q=80" }

];

// Função para renderizar produtos
function renderProdutos(lista) {
  const container = document.getElementById("lista-produtos");
  container.innerHTML = "";

  if (lista.length === 0) {
    container.innerHTML = "<p>Nenhum produto encontrado.</p>";
    return;
  }

  lista.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("produto");
    card.innerHTML = `
      <a href="detalhes.html?id=${p.id}">
      <img src="${p.img}" alt="${p.nome}">
      <div class="produto-info">
        <h3>${p.nome}</h3>
        <p>Tamanho: ${p.tamanho.toUpperCase()}</p>
        <p class="preco">R$ ${p.preco.toFixed(2).replace('.', ',')}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

// Filtragem
function aplicarFiltros() {
  const categoriasSelecionadas = Array.from(document.querySelectorAll('input[name="categoria"]:checked')).map(i => i.value);
  const tamanhosSelecionados = Array.from(document.querySelectorAll('input[name="tamanho"]:checked')).map(i => i.value);
  const precoMax = parseFloat(document.getElementById("filtro-preco").value);

  const filtrados = produtos.filter(p => {
    const categoriaOk = categoriasSelecionadas.length === 0 || categoriasSelecionadas.includes(p.categoria);
    const tamanhoOk = tamanhosSelecionados.length === 0 || tamanhosSelecionados.includes(p.tamanho);
    const precoOk = p.preco <= precoMax;
    return categoriaOk && tamanhoOk && precoOk;
  });

  renderProdutos(filtrados);
}

// Atualizar valor do range em tempo real
document.getElementById("filtro-preco").addEventListener("input", e => {
  document.getElementById("preco-valor").textContent = e.target.value;
});

// Botão aplicar
document.getElementById("aplicar-filtros").addEventListener("click", aplicarFiltros);

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  renderProdutos(produtos);
});

// Adicionar evento global
document.getElementById("lista-produtos").addEventListener("click", e => {
  if (e.target.classList.contains("add-to-cart")) {
    const nome = e.target.parentElement.querySelector("h3").textContent;
    const preco = parseFloat(e.target.parentElement.querySelector(".preco").textContent.replace("R$ ", "").replace(",", "."));
    const produto = { id: Date.now(), name: nome, price: preco };
    addToCart(produto);
  }
});
