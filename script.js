
    const fmt = (n) => '€' + Number(n).toFixed(2);
    const cart = document.getElementById('cart');

    function updateLine(item) {
      const price = parseFloat(item.dataset.price) || 0;
      const qtyEl = item.querySelector('.qty');
      let qty = parseInt(qtyEl.textContent, 10) || 0;
      if (qty < 0) qty = 0;
      qtyEl.textContent = qty;
      item.querySelector('.line-total').textContent = fmt(price * qty);
    }

    function updateCartTotal() {
      let total = 0;
      cart.querySelectorAll('.item').forEach(item => {
        const price = parseFloat(item.dataset.price) || 0;
        const qty = parseInt(item.querySelector('.qty').textContent, 10) || 0;
        
        total =total+price * qty;
      });
      document.getElementById('cart-total').textContent = fmt(total);
    }

    function initCart() {
      cart.querySelectorAll('.item').forEach(updateLine);
      updateCartTotal();
    }

    cart.addEventListener('click', (e) => {
      const btn = e.target;

      if (btn.classList.contains('qty-btn')) {
        const item = btn.closest('.item');
        const qtyEl = item.querySelector('.qty');
        let qty = parseInt(qtyEl.textContent, 10) || 0;
        if (btn.dataset.action === 'increase') qty++;
        if (btn.dataset.action === 'decrease') qty = Math.max(0, qty - 1);
        qtyEl.textContent = qty;
        updateLine(item);
        updateCartTotal();
      }

      if (btn.classList.contains('delete-btn')) {
        const item = btn.closest('.item');
        item.remove();
        updateCartTotal();
      }

      if (btn.classList.contains('like-btn')) {
        btn.classList.toggle('liked');
        btn.textContent = btn.classList.contains('liked') ? '❤' : '♡';
      }
    });

    initCart();
