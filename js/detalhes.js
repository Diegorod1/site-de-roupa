const products = [
  { id:1,  name: "Camiseta Básica", categoria: "camiseta", tamanho: "M", price: 49.90,  descricao: "Camiseta confortável, tecido leve e durável. Ideal para o dia a dia.", img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80" },
  { id:2,  name: "Vestido Floral Verão", categoria: "vestido", tamanho: "P", price: 129.90, img: "https://plus.unsplash.com/premium_photo-1668443421054-e158683b8084?auto=format&fit=crop&q=80&w=387" },
  { id:3,  name: "Calça Jeans Skinny", categoria: "calca", tamanho: "G", price: 149.90, img: "https://plus.unsplash.com/premium_photo-1674828601362-afb73c907ebe?auto=format&fit=crop&q=80&w=453" },
  { id:4,  name: "Jaqueta Moletom Unissex", categoria: "moletom", tamanho: "M", price: 199.90, img: "https://images.unsplash.com/photo-1548724942-d27d7ff46913?auto=format&fit=crop&q=60&w=500" },
  { id:5,  name: "Blusa de Tricô Feminina", categoria: "moletom", tamanho: "M", price: 49.90, img: "https://images.unsplash.com/photo-1637527032130-3ee8b11d0cfc?auto=format&fit=crop&q=80&w=386" },
  { id:6,  name: "Vestido", categoria: "vestido", tamanho: "P", price: 129.90, img: "https://plus.unsplash.com/premium_photo-1668443421054-e158683b8084?auto=format&fit=crop&q=80&w=387" },
  { id:7,  name: "Calça cargo", categoria: "calca", tamanho: "G", price: 149.90, img: "https://plus.unsplash.com/premium_photo-1674828601362-afb73c907ebe?auto=format&fit=crop&q=80&w=453" },
  { id:8,  name: "Jaqueta", categoria: "moletom", tamanho: "M", price: 199.90, img: "https://images.unsplash.com/photo-1548724942-d27d7ff46913?auto=format&fit=crop&q=60&w=500" },
  { id:9,  name: "Camiseta Oversized", categoria: "camiseta", tamanho: "G", price: 69.90, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80" },
  { id:10, name: "Moletom Capuz", categoria: "moletom", tamanho: "G", price: 179.90, img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=600" },
  { id:11, name: "Calça", categoria: "calca", tamanho: "M", price: 159.90, img: "https://images.unsplash.com/photo-1604176354204-926873f2c4f6?auto=format&fit=crop&w=600&q=80" },
  { id:12, name: "Vestido Longo Elegante", categoria: "vestido", tamanho: "M", price: 189.90, img: "https://images.unsplash.com/photo-1520975928316-56c0d5c6e1b1?auto=format&fit=crop&w=600&q=80" },
  { id:13, name: "Camiseta", categoria: "camiseta", tamanho: "P", price: 54.90, img: "https://images.unsplash.com/photo-1521572163474-dbf6d1f9a03e?auto=format&fit=crop&w=600&q=80" },
  { id:14, name: "Moletom Zíper", categoria: "moletom", tamanho: "P", price: 189.90, img: "https://images.unsplash.com/photo-1583743814966-8936f5b8e1f3?auto=format&fit=crop&w=600&q=80" },
  { id:15, name: "Calça Moletom Unissex", categoria: "calca", tamanho: "G", price: 119.90, img: "https://images.unsplash.com/photo-1618354691542-2b9834be5bb3?auto=format&fit=crop&w=600&q=80" },
  { id:16, name: "Vestido Casual", categoria: "vestido", tamanho: "G", price: 149.90, img: "https://images.unsplash.com/photo-1612336307429-8a1962fa2a52?auto=format&fit=crop&w=600&q=80" }
];

// Formatar preço
function formatPrice(value) {
  return value.toFixed(2).replace('.', ',');
}

function showToast(message, duration = 3000) {
    const toast = document.getElementById('toast-notification');
    const toastIcon = document.getElementById('toast-icon');
    const toastMessage = document.getElementById('toast-message');

    if (!toast) return; 

    toastIcon.textContent = '🛒'; 
    toastMessage.textContent = message;

    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// Pegar ID da URL
const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));

// Encontrar produto
const product = products.find(p => p.id === id);

// Preencher página
if (product) {
  document.getElementById("produto-img").src = product.img;
  document.getElementById("produto-img").alt = product.name;

  document.getElementById("produto-nome").textContent = product.name;
  document.getElementById("produto-preco").textContent = "R$ " + formatPrice(product.price);

  document.getElementById("produto-tamanho").textContent = product.tamanho.toUpperCase();
  document.getElementById("produto-categoria").textContent = product.categoria;

  document.getElementById("produto-descricao").textContent =
  product.descricao || "Produto de alta qualidade.";
  
  const addCartBtn = document.getElementById('add-cart-btn');
    const quantidadeInput = document.getElementById('quantidade');

    addCartBtn.addEventListener('click', () => {
        const quantidade = parseInt(quantidadeInput.value); 
        
        if (isNaN(quantidade) || quantidade < 1) {
            alert("Por favor, selecione uma quantidade válida (mínimo 1).");
            return;
        }

        const itemParaCarrinho = {
            id: product.id,
            name: product.name,
            price: product.price,
            img: product.img 
        };

        if (typeof addToCart === 'function') {
            addToCart(itemParaCarrinho, quantidade);
            showToast(`${quantidade}x ${product.name} adicionado(s) ao carrinho!`)
            quantidadeInput.value = 1; 
        } else {
            console.error("Erro: A função 'addToCart' não está carregada ou acessível.");
        }
      });
     } else {
  document.querySelector("main").innerHTML = "<h2>Produto não encontrado.</h2>";
}