document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const modal = document.getElementById('product-modal');
  const closeBtn = modal?.querySelector('.modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalPrice = document.getElementById('modal-price');
  const modalBadge = document.getElementById('modal-badge');
  const modalVisual = modal?.querySelector('.modal-visual');
  const modalFeedback = document.getElementById('modal-feedback');
  const addToCartBtn = document.getElementById('add-to-cart');
  const addToWishlistBtn = document.getElementById('add-to-wishlist');
  const cartList = document.getElementById('cart-list');
  const wishlistList = document.getElementById('wishlist-list');
  const checkoutBtn = document.getElementById('checkout-btn');
  const checkoutMessage = document.getElementById('checkout-message');
  const productImages = {
    'Tailored Blazer': 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
    'Silk Wrap Dress': 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
    'Minimal Sneaker': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    'Soft Structured Bag': 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
    'Wide-Leg Trousers': 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    'Cashmere Knit': 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
    'Statement Watch': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    'Leather Loafer': 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80',
    'Oversized Coat': 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=900&q=80',
    'Satin Scarf': 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
    'Mini Structured Bag': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=80',
    'Tailored Shirt': 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=900&q=80',
    'Slip Skirt': 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
    'Leather Belt': 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
    'Crewneck Sweater': 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    'Metal Earrings': 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=80',
    'Linen Shirt': 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
    'Structured Heel': 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80',
    'Silk Blouse': 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80'
  };
  let activeProductName = '';

  const setProductMedia = (target, name) => {
    const imageUrl = productImages[name] || 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80';
    const media = document.createElement('div');
    media.className = 'product-media';
    const img = document.createElement('img');
    img.src = imageUrl;
    img.alt = name || 'Featured fashion item';
    img.loading = 'lazy';
    media.appendChild(img);

    if (target.classList.contains('product-card')) {
      const existing = target.querySelector('.product-media');
      if (!existing) {
        target.prepend(media);
      }
    }
  };

  document.querySelectorAll('.product-card').forEach((card) => {
    const { name } = card.dataset;
    setProductMedia(card, name);

    card.addEventListener('click', (event) => {
      event.preventDefault();
      const { name, price, badge, description, color, visual } = card.dataset;

      activeProductName = name || 'this item';
      if (modalTitle) modalTitle.textContent = name || 'Selected item';
      if (modalDescription) modalDescription.textContent = description || 'A polished piece designed for modern dressing.';
      if (modalPrice) modalPrice.textContent = price || '$0';
      if (modalBadge) modalBadge.textContent = `${badge || 'Featured'} • ${color || 'Signature tone'}`;
      if (modalFeedback) modalFeedback.textContent = '';
      if (modalVisual) {
        modalVisual.innerHTML = '';
        modalVisual.style.background = visual || 'linear-gradient(135deg, #d7ad68, #7a4d17)';
        const media = document.createElement('img');
        media.src = productImages[name] || 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80';
        media.alt = name || 'Featured fashion item';
        modalVisual.appendChild(media);
      }
      modal?.classList.add('active');
      modal?.setAttribute('aria-hidden', 'false');
    });
  });

  const closeModal = () => {
    modal?.classList.remove('active');
    modal?.setAttribute('aria-hidden', 'true');
  };

  const addToList = (listEl, label, itemName) => {
    if (!listEl) return;
    const item = document.createElement('li');
    item.className = 'favorites-item';

    const image = document.createElement('img');
    image.src = productImages[itemName] || 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80';
    image.alt = itemName;
    image.loading = 'lazy';

    const text = document.createElement('span');
    text.textContent = itemName;

    item.appendChild(image);
    item.appendChild(text);
    listEl.appendChild(item);

    if (modalFeedback) {
      modalFeedback.textContent = `${itemName} added to your ${label}.`;
      modalFeedback.style.color = label === 'cart' ? '#e7d8ba' : '#f4c98a';
    }
  };

  addToCartBtn?.addEventListener('click', () => {
    addToList(cartList, 'cart', activeProductName || 'Selected item');
  });

  checkoutBtn?.addEventListener('click', () => {
    if (cartList?.children.length) {
      if (checkoutMessage) {
        checkoutMessage.textContent = 'Order confirmed. Your pieces are being prepared for delivery.';
        checkoutMessage.style.color = '#e7d8ba';
      }
    } else if (checkoutMessage) {
      checkoutMessage.textContent = 'Add something to your cart first.';
      checkoutMessage.style.color = '#f4c98a';
    }
  });

  addToWishlistBtn?.addEventListener('click', () => {
    addToList(wishlistList, 'wishlist', activeProductName || 'Selected item');
  });

  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
    }
  });

  const form = document.getElementById('signup-form');
  const message = document.getElementById('form-message');

  if (form && message) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      const email = emailInput?.value.trim();

      if (!email) {
        message.textContent = 'Please enter your email address.';
        message.style.color = '#f4c98a';
        return;
      }

      message.textContent = `Thanks, ${email}! You're on the list.`;
      message.style.color = '#e7d8ba';
      form.reset();
    });
  }
});
