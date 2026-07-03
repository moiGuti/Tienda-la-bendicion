const SUPABASE_URL ="https://kncrzrqyxcajcikoapsw.supabase.co";
const SUPABASE_KEY = "sb_publishable_8v0_FnWcRNFFrz1XG863tA_GsgkZkVr"
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

/* ========== PRODUCT DATA ========== */
const categories = [
  {
    id: 'golosinas', name: 'Golosinas y Snacks', icon: 'fa-candy-cane',
    desc: 'Snacks, dulces y golosinas para todos los gustos',
    products: [
      { name: 'Tortrix', desc: 'Snack crocante de maíz sabor original. Bolsa 150g y 300g.', img: 'https://images.unsplash.com/photo-1613919113640-257708b7a12a?w=400&q=80', brand: 'Tortrix', present: '150g / 300g' },
      { name: 'Taqueritos', desc: 'Rollitos de tortilla crujientes sabor a taquito. Bolsa 120g.', img: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=80', brand: 'Taqueritos', present: '120g / 250g' },
      { name: 'Doritos', desc: 'Totopos de maíz con queso, sabor intenso. Bolsa 150g.', img: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&q=80', brand: 'Doritos', present: '150g / 300g' },
      { name: 'Cheetos', desc: 'Snack de maíz con queso, crujientes y deliciosos. Bolsa 130g.', img: 'https://images.unsplash.com/photo-1576181256400-2e8458c36d36?w=400&q=80', brand: 'Cheetos', present: '130g / 260g' },
      { name: 'Ranchitas', desc: 'Snack con sabor a ranchero, crocantes. Bolsa 100g.', img: 'https://images.unsplash.com/photo-1567581937084-8429b73b4c2a?w=400&q=80', brand: 'Ranchitas', present: '100g / 200g' },
      { name: 'Nachos', desc: 'Totopos triangulares de maíz, ideales para compartir. Bolsa 200g.', img: 'https://images.unsplash.com/photo-1598618443855-232ee0f7a12e?w=400&q=80', brand: 'Nachos', present: '200g / 400g' },
      { name: 'Pringles', desc: 'Papas en lata, crujientes y deliciosas. Lata 165g.', img: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&q=80', brand: 'Pringles', present: '165g / 200g' },
      { name: 'Churritos', desc: 'Snack alargado de maíz sabor chile y limón. Bolsa 90g.', img: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=400&q=80', brand: 'Churritos', present: '90g / 180g' },
      { name: 'Galletas', desc: 'Galletas dulces y saladas, variedad de sabores. Paquete 200g.', img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80', brand: 'Varias marcas', present: '200g / 400g' },
      { name: 'Chocolates', desc: 'Barras de chocolate con leche, blanco y oscuro. Barra 50g.', img: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&q=80', brand: 'Varias marcas', present: '50g / 100g' },
      { name: 'Chicles', desc: 'Goma de mascar, varios sabores. Paquete 12 unidades.', img: 'https://images.unsplash.com/photo-1576181256400-2e8458c36d36?w=400&q=80', brand: 'Varias marcas', present: '12 / 24 unidades' },
      { name: 'Caramelos', desc: 'Dulces variados, suaves y duros. Bolsa 200g.', img: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&q=80', brand: 'Varias marcas', present: '200g / 500g' },
      { name: 'Paletas', desc: 'Dulces de caramelo duro con relleno. Unidad / Bolsa.', img: 'https://images.unsplash.com/photo-1598618443855-232ee0f7a12e?w=400&q=80', brand: 'Varias marcas', present: 'Unidad / Bolsa' },
      { name: 'Bombones', desc: 'Caramelos rellenos de chocolate y crema. Caja 100g.', img: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&q=80', brand: 'Varias marcas', present: '100g / 200g' },
      { name: 'Gomitas', desc: 'Gomitas de fruta, suaves y deliciosas. Bolsa 150g.', img: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&q=80', brand: 'Varias marcas', present: '150g / 300g' },
    ]
  },
  {
    id: 'bebidas', name: 'Bebidas', icon: 'fa-wine-bottle',
    desc: 'Refrescos, jugos y aguas para hidratarte',
    products: [
      { name: 'Coca-Cola', desc: 'Refresco carbonatado sabor cola original. Botella 2L.', img: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&q=80', brand: 'Coca-Cola', present: '355ml / 1L / 2L / 3L' },
      { name: 'Pepsi', desc: 'Refresco carbonatado sabor cola. Botella 2L.', img: 'https://images.unsplash.com/photo-1629203851122-3726ec8cb81f?w=400&q=80', brand: 'Pepsi', present: '355ml / 1L / 2L / 3L' },
      { name: 'Fanta', desc: 'Refresco carbonatado sabor naranja. Botella 2L.', img: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=400&q=80', brand: 'Fanta', present: '355ml / 1L / 2L' },
      { name: 'Sprite', desc: 'Refresco carbonatado sabor limón. Botella 2L.', img: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&q=80', brand: 'Sprite', present: '355ml / 1L / 2L' },
      { name: 'Agua Pura', desc: 'Agua purificada de manantial, fresca. Botella 1L.', img: 'https://images.unsplash.com/photo-1560023907-5f3395ea3d5e?w=400&q=80', brand: 'Varias marcas', present: '500ml / 1L / 5L' },
      { name: 'Jugos', desc: 'Jugos naturales envasados, varios sabores. Caja 200ml.', img: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&q=80', brand: 'Varias marcas', present: '200ml / 1L' },
      { name: 'Energizantes', desc: 'Bebidas energéticas para recargar energía. Lata 355ml.', img: 'https://images.unsplash.com/photo-1629203851122-3726ec8cb81f?w=400&q=80', brand: 'Varias marcas', present: '355ml / 500ml' },
      { name: 'Té frío', desc: 'Té helado sabor limón y durazno. Botella 500ml.', img: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&q=80', brand: 'Varias marcas', present: '500ml / 1.5L' },
      { name: 'Leche saborizada', desc: 'Leche sabor chocolate y fresa. Caja 200ml.', img: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80', brand: 'Varias marcas', present: '200ml / 1L' },
    ]
  },
  {
    id: 'abarrotes', name: 'Abarrotes', icon: 'fa-bread-slice',
    desc: 'Productos esenciales para tu despensa',
    products: [
      { name: 'Arroz', desc: 'Arroz de grano largo, calidad superior. Bolsa 1kg.', img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80', brand: 'Varias marcas', present: '1kg / 2kg / 5kg' },
      { name: 'Frijol', desc: 'Frijol negro y rojo seleccionado. Bolsa 1kg.', img: 'https://images.unsplash.com/photo-1590782812069-5b04f96b1ef4?w=400&q=80', brand: 'Varias marcas', present: '500g / 1kg / 2kg' },
      { name: 'Azúcar', desc: 'Azúcar blanca y morena refinada. Bolsa 1kg.', img: 'https://images.unsplash.com/photo-1581779054096-6d4b64c64438?w=400&q=80', brand: 'Varias marcas', present: '1kg / 2kg / 5kg' },
      { name: 'Sal', desc: 'Sal de mesa fina yodada. Bolsa 500g.', img: 'https://images.unsplash.com/photo-1518111845490-7d5f3e16b514?w=400&q=80', brand: 'Varias marcas', present: '500g / 1kg' },
      { name: 'Harina', desc: 'Harina de trigo fortificada, ideal para cocinar. Bolsa 1kg.', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80', brand: 'Varias marcas', present: '500g / 1kg / 2kg' },
      { name: 'Aceite', desc: 'Aceite vegetal para cocina, suave. Botella 1L.', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80', brand: 'Varias marcas', present: '500ml / 1L / 2L' },
      { name: 'Café', desc: 'Café molido 100% arábica, aroma intenso. Bolsa 250g.', img: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&q=80', brand: 'Varias marcas', present: '200g / 250g / 500g' },
      { name: 'Sopas instantáneas', desc: 'Sopas de fideos, variedad de sabores. Vaso 60g.', img: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400&q=80', brand: 'Varias marcas', present: '60g / 85g' },
    ]
  },
  {
    id: 'limpieza', name: 'Limpieza', icon: 'fa-soap',
    desc: 'Todo para mantener tu hogar impecable',
    products: [
      { name: 'Jabón', desc: 'Jabón de tocador y lavanda, suave con la piel. Unidad 100g.', img: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=400&q=80', brand: 'Varias marcas', present: '100g / 150g' },
      { name: 'Detergente', desc: 'Detergente para ropa en polvo y líquido. Bolsa 1kg.', img: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400&q=80', brand: 'Varias marcas', present: '500g / 1kg / 2kg' },
      { name: 'Cloro', desc: 'Cloro concentrado para desinfección. Botella 1L.', img: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=400&q=80', brand: 'Varias marcas', present: '500ml / 1L / 2L' },
      { name: 'Papel higiénico', desc: 'Papel higiénico suave y resistente. Paquete 4 rollos.', img: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=400&q=80', brand: 'Varias marcas', present: '4 / 12 / 24 rollos' },
      { name: 'Desinfectante', desc: 'Desinfectante multiusos aroma limón. Botella 500ml.', img: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400&q=80', brand: 'Varias marcas', present: '500ml / 1L' },
      { name: 'Esponjas', desc: 'Esponjas multiusos para limpieza general. Paquete 3 unidades.', img: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=400&q=80', brand: 'Varias marcas', present: '3 / 5 unidades' },
    ]
  },
  {
    id: 'lacteos', name: 'Lácteos', icon: 'fa-cheese',
    desc: 'Leche, quesos, cremas y yogures frescos',
    products: [
      { name: 'Leche', desc: 'Leche entera y descremada, fresca y nutritiva. Bolsa 1L.', img: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80', brand: 'Varias marcas', present: '900ml / 1L / 2L' },
      { name: 'Queso', desc: 'Queso fresco y madurado, cremoso. Paquete 250g.', img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80', brand: 'Varias marcas', present: '200g / 250g / 500g' },
      { name: 'Crema', desc: 'Crema de leche ácida, natural. Envase 250ml.', img: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&q=80', brand: 'Varias marcas', present: '200ml / 250ml / 500ml' },
      { name: 'Yogurt', desc: 'Yogurt natural y de frutas, cremoso. Vaso 200ml.', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80', brand: 'Varias marcas', present: '200ml / 500ml / 1L' },
      { name: 'Mantequilla', desc: 'Mantequilla de crema, suave y untable. Barra 200g.', img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80', brand: 'Varias marcas', present: '100g / 200g' },
    ]
  },
  {
    id: 'basicos', name: 'Productos Básicos', icon: 'fa-box',
    desc: 'Lo indispensable para tu cocina y hogar',
    products: [
      { name: 'Huevos', desc: 'Huevos frescos de granja, tamaño grande. Cartón 12 unidades.', img: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&q=80', brand: 'Frescos', present: '12 / 24 unidades' },
      { name: 'Sal', desc: 'Sal de mesa fina yodada, calidad. Bolsa 500g.', img: 'https://images.unsplash.com/photo-1518111845490-7d5f3e16b514?w=400&q=80', brand: 'Varias marcas', present: '500g / 1kg' },
      { name: 'Harina', desc: 'Harina de trigo fortificada. Bolsa 1kg.', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80', brand: 'Varias marcas', present: '500g / 1kg / 2kg' },
      { name: 'Fideos', desc: 'Fideos de pasta, variedad de formas y tamaños. Bolsa 200g.', img: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400&q=80', brand: 'Varias marcas', present: '200g / 400g' },
      { name: 'Avena', desc: 'Avena en hojuelas, ideal para desayuno nutritivo. Bolsa 500g.', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80', brand: 'Varias marcas', present: '500g / 1kg' },
      { name: 'Galletas saladas', desc: 'Galletas saladas tipo soda e integrales. Paquete 200g.', img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80', brand: 'Varias marcas', present: '200g / 400g' },
    ]
  }
];

/* ========== RENDER CATEGORY BUTTONS ========== */
const catContainer = document.getElementById('catalogoCategorias');
categories.forEach(cat => {
  const btn = document.createElement('button');
  btn.className = 'categoria-btn';
  btn.dataset.cat = cat.id;
  btn.innerHTML = `
    <div class="cat-icon"><i class="fas ${cat.icon}"></i></div>
    <span class="cat-name">${cat.name}</span>
    <span class="cat-count">${cat.products.length} productos</span>
  `;
  catContainer.appendChild(btn);
});

/* ========== RENDER PREVIEW ========== */
const previewSection = document.getElementById('catalogoPreview');
const previewTitle = document.getElementById('previewTitle');
const previewSubtitle = document.getElementById('previewSubtitle');
const previewCount = document.getElementById('previewCount');
const previewGrid = document.getElementById('previewGrid');
const verTodasBtn = document.getElementById('verTodasBtn');
let activeCategoryId = null;

function showPreview(catId) {
  const cat = categories.find(c => c.id === catId);
  if (!cat) return;

  activeCategoryId = catId;
  previewTitle.textContent = cat.name;
  previewSubtitle.textContent = `${cat.desc}`;
  previewCount.textContent = `${cat.products.length} productos`;

  previewGrid.innerHTML = cat.products.map(p => `
    <div class="preview-item" data-product="${p.name}">
      <img src="${p.img}" alt="${p.name}" loading="lazy" />
      <div class="p-name">${p.name}</div>
      <div class="p-desc">${p.desc}</div>
    </div>
  `).join('');

  previewGrid.querySelectorAll('.preview-item').forEach(item => {
    item.addEventListener('click', () => openModal(catId, item.dataset.product));
  });

  previewSection.classList.add('active');

  document.querySelectorAll('.categoria-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`.categoria-btn[data-cat="${catId}"]`)?.classList.add('active');
}

catContainer.addEventListener('click', e => {
  const btn = e.target.closest('.categoria-btn');
  if (!btn) return;
  showPreview(btn.dataset.cat);
});

verTodasBtn.addEventListener('click', () => {
  if (activeCategoryId) openModal(activeCategoryId);
});

/* ========== BUSCADOR ========== */
const buscadorInput = document.getElementById('buscadorInput');

function searchProducts(query) {
  const q = query.toLowerCase().trim();
  if (!q) { showPreview(activeCategoryId || 'golosinas'); return; }

  const allProducts = [];
  categories.forEach(c => {
    c.products.forEach(p => {
      allProducts.push({ ...p, catName: c.name, catIcon: c.icon, catId: c.id });
    });
  });

  const results = allProducts.filter(p =>
    p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
  );

  if (results.length === 0) {
    previewSection.classList.add('active');
    previewTitle.textContent = `Sin resultados para "${query}"`;
    previewSubtitle.textContent = 'Intenta con otro término de búsqueda';
    previewCount.textContent = '0 productos';
    previewGrid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:3rem 1rem;color:var(--text-light);">
        <i class="fas fa-search" style="font-size:2.5rem;opacity:0.2;margin-bottom:1rem;display:block;"></i>
        <p>No se encontraron productos para "<strong>${query}</strong>"</p>
      </div>
    `;
    return;
  }

  previewTitle.textContent = `Resultados para "${query}"`;
  previewSubtitle.textContent = `Encontrados en varias categorías`;
  previewCount.textContent = `${results.length} productos`;

  previewGrid.innerHTML = results.slice(0, 12).map(p => `
    <div class="preview-item" data-product="${p.name}" data-cat="${p.catId}">
      <img src="${p.img}" alt="${p.name}" loading="lazy" />
      <div class="p-name">${p.name}</div>
      <div class="p-desc">${p.catName}</div>
    </div>
  `).join('');

  previewGrid.querySelectorAll('.preview-item').forEach(item => {
    item.addEventListener('click', () => openModal(item.dataset.cat, item.dataset.product));
  });
}

buscadorInput.addEventListener('input', e => searchProducts(e.target.value));

/* ========== MODAL ========== */
const modalOverlay = document.getElementById('modalOverlay');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalGrid = document.getElementById('modalGrid');
const modalEmpty = document.getElementById('modalEmpty');
const modalSearch = document.getElementById('modalSearch');
const modalClose = document.getElementById('modalClose');

let currentModalCatId = null;

function openModal(catId, highlightProduct = null) {
  const cat = categories.find(c => c.id === catId);
  if (!cat) return;

  currentModalCatId = catId;
  modalTitle.textContent = cat.name;
  modalSubtitle.textContent = `${cat.products.length} productos disponibles`;
  modalSearch.value = '';
  modalEmpty.classList.remove('active');
  renderModalProducts(cat.products, highlightProduct);
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  setTimeout(() => modalSearch.focus(), 300);
}

function renderModalProducts(prods, highlight = null) {
  if (prods.length === 0) {
    modalGrid.innerHTML = '';
    modalEmpty.classList.add('active');
    return;
  }
  modalEmpty.classList.remove('active');
  modalGrid.innerHTML = prods.map(p => `
    <div class="modal-product" style="${p.name === highlight ? 'border:2px solid var(--accent);' : ''}">
      <img src="${p.img}" alt="${p.name}" loading="lazy" />
      <div class="modal-product-body">
        <h3>${p.name}</h3>
        <p class="mp-desc">${p.desc}</p>
        <div class="mp-meta" style="margin-bottom:0.35rem;">
          <span>${p.brand}</span>
          <span>${p.present}</span>
        </div>
        <div class="mp-meta">
          <span>${categories.find(c => c.id === currentModalCatId)?.name || ''}</span>
          <span class="available"><i class="fas fa-check-circle"></i> Disponible</span>
        </div>
      </div>
    </div>
  `).join('');
}

modalSearch.addEventListener('input', e => {
  const cat = categories.find(c => c.id === currentModalCatId);
  if (!cat) return;
  const q = e.target.value.toLowerCase().trim();
  if (!q) { renderModalProducts(cat.products); return; }
  const filtered = cat.products.filter(p =>
    p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
  );
  renderModalProducts(filtered);
  if (filtered.length === 0) {
    modalEmpty.querySelector('p').textContent = `No se encontraron "${q}" en ${cat.name}`;
  }
});

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ========== MOBILE MENU ========== */
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const header = document.getElementById('header');

menuToggle.addEventListener('click', () => nav.classList.toggle('active'));
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('active'));
});

/* ========== HEADER SCROLL ========== */
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 80);
});

/* ========== HERO SLIDESHOW ========== */
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;
function nextSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}
if (slides.length > 1) setInterval(nextSlide, 5000);

/* ========== COUNTER ANIMATION ========== */
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const increment = Math.ceil(target / 60);
    let current = 0;
    const update = () => {
      current += increment;
      if (current >= target) { counter.textContent = target + '+'; return; }
      counter.textContent = current;
      requestAnimationFrame(update);
    };
    update();
  });
}

/* ========== SCROLL REVEAL ========== */
function observeReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  const statsObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCounters(); statsObs.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  statsObs.observe(heroStats);
}

observeReveal();

/* ========== ACTIVE NAV LINK ========== */
document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 120;
  document.querySelectorAll('section[id]').forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        document.querySelectorAll('.nav a').forEach(a => a.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
});

/* ========== SCROLL TO TOP ========== */
const scrollBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  scrollBtn.classList.toggle('visible', window.scrollY > 500);
});
scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ========== LOADER ========== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 600);
});

/* ========== DEFAULT ========== */
showPreview('golosinas');

// Función corregida para forzar imágenes y descripciones reales en la interfaz
async function cargarProductosDesdeSupabase() {
    const { data: productosNube, error } = await supabaseClient
        .from('Tienda')
        .select('*');

    if (error) {
        console.error("❌ Error al traer datos de Supabase:", error.message);
        return;
    }

    console.log("✅ Productos cargados desde la nube con éxito:", productosNube);

    if (productosNube && productosNube.length > 0) {
        const productosFormateados = productosNube.map(prod => {
            // Evaluamos si pusiste un link en la columna 'Imagen'
            const urlImagen = (prod.Imagen && prod.Imagen !== "NULL") 
                ? prod.Imagen 
                : "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=400";

            return {
                name: prod.nombre,
                // Le pasamos los datos en múltiples campos comunes por si tu código lee uno diferente:
                desc: `Stock: ${prod.cantidad || 0} unds.`,
                description: `Stock: ${prod.cantidad || 0} unds.`,
                price: parseFloat(prod.precio),
                // Inyectamos la URL en todas las variables posibles de imagen
                img: urlImagen,
                image: urlImagen,
                imagen: urlImagen
            };
        });

        if (typeof categories !== 'undefined' && categories[0]) {
            categories[0].products = productosFormateados;
            
            // Forzamos a la pantalla a redibujar el catálogo
            if (typeof showPreview === 'function') {
                showPreview('golosinas');
            }
        }
    }
}

// Ejecutar la carga automática al abrir la página
cargarProductosDesdeSupabase();