const produtosPromocao = produtos.filter(p => p.promocao);

const container = document.getElementById('lista-promocoes');

function formatPrice(v) {
  return v.toFixed(2).replace('.', ',');
}

function renderPromocoes() {
  container.innerHTML = '';

  if (produtosPromocao.length === 0) {
    container.innerHTML = "<p>Nenhuma promoção ativa no momento 😢</p>";
    return;
  }

  produtosPromocao.forEach(p => {
    const div = document.createElement('div');
    div.className = 'produto-card';

    div.innerHTML = `
      <img src="${p.img}" alt="${p.nome}">
      <h3>${p.nome}</h3>
      <p class="price">R$ ${formatPrice(p.preco)}</p>
      <button onclick="addToCart({id:${p.id}, name:'${p.nome}', price:${p.preco}, img:'${p.img}'},1)">Adicionar</button>
    `;

    container.appendChild(div);
  });
}

renderPromocoes();