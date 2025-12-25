(function(){
  if(!checkAuth()){
    location.href = 'index.html';
    return;
  }

  const sliderEl = document.getElementById('slider');
  const productsEl = document.getElementById('products');
  const logoutBtn = document.getElementById('logout-btn');

  logoutBtn.addEventListener('click', function(){
    clearAuth();
    location.href = 'index.html';
  });

  function showLoading(el, text){ el.innerHTML = '<div class="loading">'+text+'</div>'; }

  showLoading(sliderEl, 'Loading slider...');
  showLoading(productsEl, 'Loading products...');
  fetchAllProducts(function(data){
    const products = data.products || [];
    renderSlider(products.slice(0,5));
    renderProducts(products);
  }, function(err){
    sliderEl.innerHTML = '<div class="error">Failed to load slider.</div>';
    productsEl.innerHTML = '<div class="error">Failed to load products.</div>';
    console.error(err);
  });

  function renderSlider(items){
    if(!items.length){ sliderEl.innerHTML = '<div class="error">No images available</div>'; return; }
    const slides = document.createElement('div'); slides.className = 'slides';
    items.forEach((it, i) => {
      const s = document.createElement('div'); s.className = 'slide';
      const img = document.createElement('img');
      img.src = (it.images && it.images[0]) || it.thumbnail || '';
      img.alt = it.title;
      img.loading = 'lazy';
      s.appendChild(img);
      slides.appendChild(s);
    });
    sliderEl.innerHTML = '';
    sliderEl.appendChild(slides);

    const controls = document.createElement('div'); controls.className = 'controls';
    const prev = document.createElement('button'); prev.className='btn'; prev.textContent = '<'; prev.setAttribute('aria-label','Previous slide');
    const next = document.createElement('button'); next.className='btn'; next.textContent = '>'; next.setAttribute('aria-label','Next slide');
    controls.appendChild(prev); controls.appendChild(next);
    sliderEl.appendChild(controls);

    const dots = document.createElement('div'); dots.className = 'dots';
    items.forEach((_,i) => {
      const d = document.createElement('button'); d.className = 'dot'; d.setAttribute('aria-label','Go to slide '+(i+1));
      d.addEventListener('click', function(){ index = i; update(); });
      dots.appendChild(d);
    });
    sliderEl.appendChild(dots);

    let index = 0;
    function update(){
      slides.style.transform = 'translateX(' + (-index*100) + '%)';
      const allDots = dots.querySelectorAll('.dot');
      allDots.forEach((dot, idx) => dot.classList.toggle('active', idx === index));
    }
    prev.addEventListener('click', function(){ index = (index-1+items.length)%items.length; update(); });
    next.addEventListener('click', function(){ index = (index+1)%items.length; update(); });

    let intervalId = setInterval(function(){ index = (index+1)%items.length; update(); }, 4000);
    sliderEl.addEventListener('mouseenter', function(){ clearInterval(intervalId); });
    sliderEl.addEventListener('mouseleave', function(){ intervalId = setInterval(function(){ index = (index+1)%items.length; update(); }, 4000); });

    sliderEl.tabIndex = 0;
    sliderEl.addEventListener('keydown', function(e){ if(e.key === 'ArrowLeft') prev.click(); if(e.key === 'ArrowRight') next.click(); });

    update();
  }

  function renderProducts(products){
    productsEl.innerHTML = '';
    products.forEach(p => {
      const card = document.createElement('article'); card.className = 'product-card card'; card.tabIndex = 0; card.setAttribute('role','link'); card.setAttribute('aria-label', p.title);
      card.addEventListener('click', function(){ location.href = 'details.html?id=' + encodeURIComponent(p.id); });
      card.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' ') { location.href = 'details.html?id=' + encodeURIComponent(p.id); } });
      const img = document.createElement('img'); img.src = p.thumbnail || (p.images && p.images[0]) || ''; img.loading = 'lazy'; img.alt = p.title;
      const meta = document.createElement('div'); meta.className = 'meta';
      const h2 = document.createElement('h2'); h2.textContent = p.title;
      const cat = document.createElement('div'); cat.className='muted'; cat.textContent = p.category;
      const price = document.createElement('div'); price.textContent = '$' + p.price;
      meta.appendChild(h2); meta.appendChild(cat); meta.appendChild(price);
      card.appendChild(img); card.appendChild(meta);
      productsEl.appendChild(card);
    });
  }
})();