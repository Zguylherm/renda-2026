const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");
const clickButtons = document.querySelectorAll(".click-btn");
const faqItems = document.querySelectorAll(".faq-item");
const toast = document.getElementById("toast");
const toastText = document.getElementById("toastText");

let toastTimer;

/*
  =========================================
  LINKS DOS CARDS - CHECKOUT DA KIWIFY
  =========================================

  COMO COLOCAR O LINK:
  Troque apenas o # pelo link real do checkout.

  CERTO:
  "ebook-renda-2026": "https://pay.kiwify.com.br/b2p2qFS",

  ERRADO:
  "https://pay.kiwify.com.br/b2p2qFS": "#",

  A parte da esquerda é o ID do card.
  A parte da direita é o link da Kiwify.
*/

const checkoutLinks = {
  /*
    CARD 1
    Título no site:
    20 Formas de Ganhar Dinheiro na Internet em 2026

    ID do botão no HTML:
    data-product="ebook-renda-2026"

    LINK DA KIWIFY:
  */
  "ebook-renda-2026": "https://pay.kiwify.com.br/b2p2qFS",

  /*
    CARD 2
    Título no site:
    IA para Iniciantes: Como Usar no Dia a Dia

    ID do botão no HTML:
    data-product="ebook-ia-iniciantes"

    Coloque o link da Kiwify desse produto abaixo:
  */
  "ebook-ia-iniciantes": "#",

  /*
    CARD 3
    Título no site:
    Foco e Disciplina para Construir Resultado

    ID do botão no HTML:
    data-product="ebook-foco-disciplina"

    Coloque o link da Kiwify desse produto abaixo:
  */
  "ebook-foco-disciplina": "#",

  /*
    CARD 4
    Título no site:
    Como Fazer Sua Primeira Venda Online

    ID do botão no HTML:
    data-product="ebook-primeira-venda"

    Coloque o link da Kiwify desse produto abaixo:
  */
  "ebook-primeira-venda": "#",

  /*
    CARD 5
    Título no site:
    Como Criar um Pequeno Negócio Digital

    ID do botão no HTML:
    data-product="ebook-negocio-digital"

    Coloque o link da Kiwify desse produto abaixo:
  */
  "ebook-negocio-digital": "#",

  /*
    CARD 6
    Título no site:
    Ideias de Conteúdo para Redes Sociais

    ID do botão no HTML:
    data-product="ebook-conteudo-social"

    Coloque o link da Kiwify desse produto abaixo:
  */
  "ebook-conteudo-social": "#",
};

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    products.forEach((product) => {
      const shouldShow = filter === "all" || product.dataset.category === filter;
      product.classList.toggle("hidden", !shouldShow);
    });
  });
});

function showToast(message) {
  if (!toast || !toastText) {
    alert(message);
    return;
  }

  toastText.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3800);
}

clickButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const productId = button.dataset.product;
    const checkoutUrl = checkoutLinks[productId];

    if (!checkoutUrl || checkoutUrl === "#") {
      showToast("Esse produto ainda está sem link. Coloque o link da Kiwify no script.js.");
      return;
    }

    window.location.href = checkoutUrl;
  });
});

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  if (!question) return;

  question.addEventListener("click", () => {
    item.classList.toggle("open");
  });
});
