const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '×' : '☰';
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }));
}
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) { event.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});
const productSearch = document.querySelector('#product-search');
const productCards = [...document.querySelectorAll('.product-item')];
const productFilters = [...document.querySelectorAll('.product-filter')];
let selectedProductCategory = 'all';
function filterProducts(){
  const query=(productSearch?.value||'').trim().toLowerCase();
  productCards.forEach(card=>{
    const category=card.dataset.category||'';
    const terms=(card.dataset.search||'').toLowerCase();
    const matchesCategory=selectedProductCategory==='all'||category===selectedProductCategory;
    const matchesQuery=!query||terms.includes(query)||card.textContent.toLowerCase().includes(query);
    card.hidden=!(matchesCategory&&matchesQuery);
  });
}
productSearch?.addEventListener('input',filterProducts);
productFilters.forEach(button=>button.addEventListener('click',()=>{
  selectedProductCategory=button.dataset.filter||'all';
  productFilters.forEach(item=>item.classList.toggle('active',item===button));
  filterProducts();
}));

/* Product category and keyword filtering */
const productSearch = document.querySelector('#product-search');
const productCards = [...document.querySelectorAll('.product-item')];
const productFilters = [...document.querySelectorAll('.product-filter')];
let selectedProductCategory = 'all';
function filterProducts(){
 const query=(productSearch?.value||'').trim().toLowerCase();
 productCards.forEach(card=>{
  const category=card.dataset.category||'';
  const terms=(card.dataset.search||'').toLowerCase();
  const matchCategory=selectedProductCategory==='all'||category===selectedProductCategory;
  const matchQuery=!query||terms.includes(query)||card.textContent.toLowerCase().includes(query);
  card.hidden=!(matchCategory&&matchQuery);
 });
}
productSearch?.addEventListener('input',filterProducts);
productFilters.forEach(button=>button.addEventListener('click',()=>{
 selectedProductCategory=button.dataset.filter||'all';
 productFilters.forEach(item=>item.classList.toggle('active',item===button));
 filterProducts();
}));
