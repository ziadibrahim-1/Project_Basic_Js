
(function(){
  if(!checkAuth()){
    location.href = 'index.html';
    return;
  }

  const main = document.getElementById('details');
  const titleEl = document.getElementById('product-title');
  const backBtn = document.getElementById('back-home');
  backBtn.addEventListener('click', function(){ location.href = 'home.html'; });

  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  if(!id){ main.innerHTML = '<div class="error">No product id provided.</div>'; return; }

  main.innerHTML = '<div class="loading">Loading product...</div>';

  fetchProductById(id, function(data){
    const p = data;
    titleEl.textContent = p.title;
    main.innerHTML = '';

    const container = document.createElement('div'); container.className='details-grid';

    const left = document.createElement('div'); left.className='card';
    const mainImg = document.createElement('img'); mainImg.src = p.thumbnail || (p.images && p.images[0]) || ''; mainImg.loading = 'lazy'; mainImg.style.width='100%'; mainImg.style.borderRadius='6px';
    left.appendChild(mainImg);
    const gallery = document.createElement('div'); gallery.className='gallery';
    (p.images||[]).forEach(src => {
      const im = document.createElement('img');
      im.src = src; im.loading = 'lazy'; im.alt = p.title; im.tabIndex = 0; im.setAttribute('role','button'); im.setAttribute('aria-label','View image');
      im.addEventListener('click', function(){ mainImg.src = src; });
      im.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' ') { mainImg.src = src; } });
      gallery.appendChild(im);
    });
    left.appendChild(gallery);

    const right = document.createElement('div'); right.className='card';
    right.innerHTML = '<h2>'+p.title+'</h2><p>'+p.description+'</p>';
    const list = document.createElement('ul');
    [['Category',p.category],['Price','$'+p.price],['Discount',p.discountPercentage+'%'],['Rating',p.rating],['Stock',p.stock],['Brand',p.brand]].forEach(pair => { const li = document.createElement('li'); li.textContent = pair[0]+': '+pair[1]; list.appendChild(li); });
    right.appendChild(list);

    const reviews = document.createElement('div'); reviews.className='card'; reviews.innerHTML = '<h3>Reviews</h3><p>No reviews available from API.</p>';
    const shipping = document.createElement('div'); shipping.className='card'; shipping.innerHTML = '<h3>Shipping & Warranty</h3><p>Free shipping within 5-7 business days. 1 year limited warranty.</p>';

    container.appendChild(left); container.appendChild(right);
    main.appendChild(container);
    main.appendChild(reviews); main.appendChild(shipping);
  }, function(err){
    main.innerHTML = '<div class="error">Failed to load product.</div>';
    console.error(err);
  });
})();