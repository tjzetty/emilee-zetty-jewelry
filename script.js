// Product data is kept in one place so cards and category filters stay in sync.
const products = [
  { id: 'solstice-band', name: 'Solstice Band', category: 'rings', description: 'Hand-textured brass | Adjustable', price: '$68', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=850&q=85', alt: 'Gold ring detail', tag: 'Bestseller' },
  { id: 'keepsake-pendant', name: 'Little Keepsake Pendant', category: 'necklaces', description: 'Hand-finished metal | 18 in chain', price: '$84', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=850&q=85', alt: 'Delicate gold pendant necklace' },
  { id: 'sunday-sculptures', name: 'Sunday Sculptures', category: 'earrings', description: 'Organic drop earrings | Lightweight', price: '$72', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=850&q=85', alt: 'Sculptural handmade earrings' },
  { id: 'everyday-cuff', name: 'Everyday Cuff', category: 'bracelets', description: 'Brushed brass | Made to order', price: '$76', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=850&q=85', alt: 'Minimal gold bracelet' },
  { id: 'ripple-signet', name: 'Ripple Signet', category: 'rings', description: 'Organic texture | Made to order', price: '$92', image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=850&q=85', alt: 'Artisan statement ring' },
  { id: 'gathered-light', name: 'Gathered Light Chain', category: 'necklaces', description: 'Layering necklace | 20 in', price: '$88', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=850&q=85', alt: 'Layered delicate necklaces' }
];

const gallery = document.querySelector('#product-grid');
const filters = document.querySelectorAll('.filter');

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.dataset.category = product.category;
  card.innerHTML = `
    <div class="product-image">
      <img src="${product.image}" alt="${product.alt}" loading="lazy">
      ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
    </div>
    <div class="product-meta">
      <div><h3>${product.name}</h3><p>${product.description}</p></div>
      <span>${product.price}</span>
    </div>
    <a class="quick-add" href="#contact" aria-label="Inquire about ${product.name}">
      <span>Inquire about this piece</span><span class="inquiry-arrow" aria-hidden="true">Email</span>
    </a>`;
  const inquiry = card.querySelector('.quick-add');
  inquiry.href = createInquiryLink(product);
  inquiry.addEventListener('click', event => {
    // Keep the link's mailto behavior; browsers open the visitor's configured mail app.
    event.stopPropagation();
  });
  return card;
}

function createInquiryLink(product) {
  const subject = `Jewelry inquiry: ${product.name}`;
  const body = `Hello Emilee,\n\nI'm interested in the ${product.name} (${product.category}).\n\nCould you please share more information about availability, materials, and how I can purchase it?\n\nThank you!`;
  return `mailto:emileezetty@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

products.forEach(product => gallery.appendChild(createProductCard(product)));

filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(filter => {
      const selected = filter === button;
      filter.classList.toggle('active', selected);
      filter.setAttribute('aria-pressed', String(selected));
    });
    const category = button.dataset.filter;
    gallery.querySelectorAll('.product-card').forEach(card => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    });
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();
