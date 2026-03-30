/* =============================================
   CAFÉ AURORA — script.js
   ============================================= */

/* -----------------------------------------------
   1. CONFIGURAÇÕES FÁCEIS DE EDITAR
   ----------------------------------------------- */

/* 📱 Número do WhatsApp (com código do país, sem espaços ou sinais)
   Brasil → 55 + DDD + número
   Exemplo: 5511999998888  */
const WHATSAPP_NUMBER = '5511998557652';

/* 💬 Mensagem enviada ao clicar no botão do WhatsApp
   Use %20 para espaços ao codificar, mas aqui encodeURIComponent cuida disso */
const WHATSAPP_MESSAGE = 'Olá! Gostaria de fazer um pedido pelo cardápio digital.';

/* -----------------------------------------------
   2. DADOS DO CARDÁPIO
   Cada categoria tem um "id" e um "label" (nome exibido).
   Cada item tem:
     - name: nome do produto
     - price: preço no formato "R$ 0,00"
     - desc: descrição curta (pode ser "" para omitir)
   ----------------------------------------------- */
const menu = [
  {
    id: 'cafes',
    label: '☕ Cafés',
    items: [
      {
        name: 'Espresso Simples',
        price: 'R$ 5,00',
        desc: 'Encorpado e aromático, 30 ml na xícara aquecida.',
      },
      {
        name: 'Espresso Duplo',
        price: 'R$ 7,50',
        desc: 'Para quem precisa de um empurrãozinho extra.',
      },
      {
        name: 'Cappuccino',
        price: 'R$ 10,00',
        desc: 'Espresso com leite vaporizado e espuma cremosa.',
      },
      {
        name: 'Café com Leite',
        price: 'R$ 8,00',
        desc: 'Clássico brasileiro — café coado e leite quente.',
      },
      {
        name: 'Latte',
        price: 'R$ 11,00',
        desc: 'Espresso suave com bastante leite vaporizado.',
      },
      {
        name: 'Cold Brew',
        price: 'R$ 13,00',
        desc: 'Café infusionado a frio por 18 h. Servido gelado.',
      },
    ],
  },
  {
    id: 'bebidas',
    label: '🥤 Bebidas',
    items: [
      {
        name: 'Suco de Laranja Natural',
        price: 'R$ 9,00',
        desc: 'Espremido na hora. Sem adição de açúcar.',
      },
      {
        name: 'Limonada Suíça',
        price: 'R$ 10,00',
        desc: 'Limão, leite condensado e creme de leite batidos.',
      },
      {
        name: 'Água Mineral',
        price: 'R$ 4,00',
        desc: 'Com ou sem gás — 500 ml.',
      },
      {
        name: 'Chá Gelado de Hibisco',
        price: 'R$ 8,00',
        desc: 'Levemente adocicado, servido com pedras de gelo.',
      },
    ],
  },
  {
    id: 'doces',
    label: '🍰 Doces',
    items: [
      {
        name: 'Fatia de Bolo de Cenoura',
        price: 'R$ 9,00',
        desc: 'Com cobertura de chocolate meio amargo.',
      },
      {
        name: 'Brownie de Chocolate',
        price: 'R$ 8,50',
        desc: 'Intenso por dentro, crocante por fora.',
      },
      {
        name: 'Croissant de Manteiga',
        price: 'R$ 7,00',
        desc: 'Folhado e dourado, assado na manhã.',
      },
      {
        name: 'Muffin de Blueberry',
        price: 'R$ 7,50',
        desc: 'Fofinho com mirtilo fresco em cada mordida.',
      },
      {
        name: 'Cookie de Baunilha',
        price: 'R$ 5,50',
        desc: 'Crocante nas bordas, macio no centro.',
      },
    ],
  },
];

/* -----------------------------------------------
   3. ELEMENTOS DO HTML QUE VAMOS MANIPULAR
   ----------------------------------------------- */
const categoryNav    = document.getElementById('categoryNav');
const menuContainer  = document.getElementById('menuContainer');
const whatsappBtn    = document.getElementById('whatsappBtn');

/* -----------------------------------------------
   4. ESTADO: qual categoria está selecionada
   'all' mostra todas.
   ----------------------------------------------- */
let activeCategory = 'all';

/* -----------------------------------------------
   5. CONFIGURAR O BOTÃO DO WHATSAPP
   ----------------------------------------------- */
function setupWhatsApp() {
  const encodedMsg = encodeURIComponent(WHATSAPP_MESSAGE);
  whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;
}

/* -----------------------------------------------
   6. CRIAR OS BOTÕES DE CATEGORIA
   ----------------------------------------------- */
function buildCategoryNav() {
  /* Botão "Todos" */
  const allBtn = createCatButton('all', '🍽️ Todos');
  allBtn.classList.add('active'); // começa selecionado
  categoryNav.appendChild(allBtn);

  /* Um botão para cada categoria do cardápio */
  menu.forEach((category) => {
    const btn = createCatButton(category.id, category.label);
    categoryNav.appendChild(btn);
  });
}

/* Cria e retorna um botão de categoria */
function createCatButton(id, label) {
  const btn = document.createElement('button');
  btn.className  = 'cat-btn';
  btn.textContent = label;
  btn.dataset.cat = id;  // guarda o id no botão para usar no evento

  btn.addEventListener('click', () => {
    activeCategory = id;
    updateActiveButton();
    renderMenu();
  });

  return btn;
}

/* Atualiza qual botão aparece como "ativo" */
function updateActiveButton() {
  document.querySelectorAll('.cat-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.cat === activeCategory);
  });
}

/* -----------------------------------------------
   7. RENDERIZAR O CARDÁPIO
   ----------------------------------------------- */
function renderMenu() {
  menuContainer.innerHTML = ''; // limpa antes de redesenhar

  /* Filtra as categorias conforme a seleção */
  const categoriesToShow =
    activeCategory === 'all'
      ? menu
      : menu.filter((cat) => cat.id === activeCategory);

  if (categoriesToShow.length === 0) {
    menuContainer.innerHTML = '<p class="empty-msg">Nenhum item encontrado.</p>';
    return;
  }

  categoriesToShow.forEach((category) => {
    /* Título da seção */
    const sectionTitle = document.createElement('h2');
    sectionTitle.className   = 'section-title';
    sectionTitle.textContent = category.label;
    menuContainer.appendChild(sectionTitle);

    /* Cards dos itens */
    category.items.forEach((item) => {
      const card = createItemCard(item);
      menuContainer.appendChild(card);
    });
  });
}

/* Cria e retorna um card de item do cardápio */
function createItemCard(item) {
  const card = document.createElement('div');
  card.className = 'item-card';

  /* --- Lado esquerdo: nome e descrição --- */
  const info = document.createElement('div');
  info.className = 'item-info';

  const name = document.createElement('p');
  name.className   = 'item-name';
  name.textContent = item.name;
  info.appendChild(name);

  /* Descrição é opcional — só renderiza se existir */
  if (item.desc) {
    const desc = document.createElement('p');
    desc.className   = 'item-desc';
    desc.textContent = item.desc;
    info.appendChild(desc);
  }

  /* --- Lado direito: preço --- */
  const price = document.createElement('span');
  price.className   = 'item-price';
  price.textContent = item.price;

  card.appendChild(info);
  card.appendChild(price);

  return card;
}

/* -----------------------------------------------
   8. INICIALIZAÇÃO — roda assim que o script carrega
   ----------------------------------------------- */
setupWhatsApp();
buildCategoryNav();
renderMenu();
