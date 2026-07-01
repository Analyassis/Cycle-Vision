document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. MODULE: MENU HAMBÚRGUER MOBILE
    // ==========================================
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            
            // CORREÇÃO: Adicionada verificação para evitar erro caso o <i> não exista
            if (icon) {
                if (navMenu.classList.contains('active')) {
                    icon.className = 'fa-solid fa-xmark';
                } else {
                    icon.className = 'fa-solid fa-bars';
                }
            }
        });
    }

    // ==========================================
    // 2. MODULE: ALTERNADOR DE MODO ESCURO
    // ==========================================
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        const toggleIcon = darkModeToggle.querySelector('i');
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            if (toggleIcon) toggleIcon.className = 'fa-solid fa-sun';
        }

        darkModeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            if (toggleIcon) toggleIcon.className = isDark ? 'fa-solid fa-sun' : 'fa-regular fa-moon';
        });
    }

    // ==========================================
    // 3. MODULE: CARROSSEL PRINCIPAL (HERO SLIDER)
    // ==========================================
    const heroSlider = document.getElementById('heroSlider');
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroPrev = document.getElementById('heroPrev');
    const heroNext = document.getElementById('heroNext');
    let heroIndex = 0;
    let heroInterval;

    if (heroSlider && heroSlides.length > 0) {
        function showHeroSlide(index) {
            if (index >= heroSlides.length) heroIndex = 0;
            else if (index < 0) heroIndex = heroSlides.length - 1;
            else heroIndex = index;

            // Adaptação dinâmica com base no número de slides (evita erro de layout)
            const translateValue = heroIndex * (100 / heroSlides.length);
            heroSlider.style.transform = `translateX(-${translateValue}%)`;
            
            heroSlides.forEach((slide, idx) => {
                slide.classList.toggle('active', idx === heroIndex);
            });
        }

        function nextHeroSlide() { showHeroSlide(heroIndex + 1); }
        function startHeroAutoplay() { heroInterval = setInterval(nextHeroSlide, 6000); }
        function resetHeroAutoplay() { clearInterval(heroInterval); startHeroAutoplay(); }

        if (heroNext) {
            heroNext.addEventListener('click', () => {
                showHeroSlide(heroIndex + 1);
                resetHeroAutoplay();
            });
        }

        if (heroPrev) {
            heroPrev.addEventListener('click', () => {
                showHeroSlide(heroIndex - 1);
                resetHeroAutoplay();
            });
        }

        startHeroAutoplay();
    }

    // ==========================================
    // 4. MODULE: CARROSSEL DE PRODUTOS
    // ==========================================
    const track = document.getElementById('productsSliderTrack');
    const prodPrev = document.getElementById('prodPrev');
    const prodNext = document.getElementById('prodNext');
    let prodIndex = 0;

    if (track) {
        const cards = track.querySelectorAll('.product-card');
        
        // CORREÇÃO: Garante que o código só rode se existirem cards (evita "undefined")
        if (cards.length > 0) {
            function getItemsPerView() {
                if (window.innerWidth <= 576) return 1;
                if (window.innerWidth <= 992) return 2;
                if (window.innerWidth <= 1200) return 3;
                return 4;
            }

            function moveProductsSlider() {
                const itemsPerView = getItemsPerView();
                const maxIndex = Math.max(0, cards.length - itemsPerView);
                
                if (prodIndex > maxIndex) prodIndex = maxIndex;
                if (prodIndex < 0) prodIndex = 0;

                const cardWidth = cards[0].getBoundingClientRect().width;
                const gap = 32; 
                const moveAmount = prodIndex * (cardWidth + gap);

                track.style.transform = `translateX(-${moveAmount}px)`;
            }

            if (prodNext) {
                prodNext.addEventListener('click', () => {
                    const itemsPerView = getItemsPerView();
                    if (prodIndex < cards.length - itemsPerView) {
                        prodIndex++;
                        moveProductsSlider();
                    }
                });
            }

            if (prodPrev) {
                prodPrev.addEventListener('click', () => {
                    if (prodIndex > 0) {
                        prodIndex--;
                        moveProductsSlider();
                    }
                });
            }

            window.addEventListener('resize', moveProductsSlider);
        }
    }

    // ==========================================
    // 5. MODULE: SISTEMA DE CARRINHO DE COMPRAS
    // ==========================================
    let cart = JSON.parse(localStorage.getItem('cycleVisionCart')) || [];
    const cartBtn = document.getElementById('cartBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCart = document.getElementById('closeCart');
    const cartSidebarContent = document.getElementById('cartSidebarContent');

    if (cartBtn && cartSidebar) {
        cartBtn.addEventListener('click', () => {
            cartSidebar.classList.add('active');
            renderSidebarCart();
        });
    }

    if (closeCart && cartSidebar) {
        closeCart.addEventListener('click', () => {
            cartSidebar.classList.remove('active');
        });
    }

    function updateCartCount() {
        const countElements = document.querySelectorAll('.cart-count');
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countElements.forEach(el => el.textContent = totalItems);
    }

    function renderSidebarCart() {
        if (!cartSidebarContent) return;

        if (cart.length === 0) {
            cartSidebarContent.innerHTML = '<p class="empty-cart-msg">Seu carrinho está vazio.</p>';
            return;
        }

        let html = '';
        let total = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            html += `
                <div class="cart-sidebar-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p>Qtd: ${item.quantity} x R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                    </div>
                    <span class="cart-item-remove" onclick="removeSidebarItem(${index})">
                        <i class="fa-solid fa-trash"></i>
                    </span>
                </div>
            `;
        });

        html += `
            <div class="cart-sidebar-total">
                Total: R$ ${total.toFixed(2).replace('.', ',')}
            </div>
        `;

        cartSidebarContent.innerHTML = html;
    }

    window.addToCart = function(id, name, price, image) {
        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ id, name, price, image, quantity: 1 });
        }
        localStorage.setItem('cycleVisionCart', JSON.stringify(cart));
        updateCartCount();
        
        if (cartSidebar) {
            cartSidebar.classList.add('active');
            renderSidebarCart();
        }
    };

    window.removeSidebarItem = function(index) {
        cart.splice(index, 1);
        localStorage.setItem('cycleVisionCart', JSON.stringify(cart));
        updateCartCount();
        renderSidebarCart();
    };

    updateCartCount();

    // ==========================================
    // 6. MODULE: SISTEMA DE BUSCA
    // ==========================================
    const searchBtn = document.getElementById('searchBtn');
    const searchOverlay = document.getElementById('searchOverlay');
    const closeSearch = document.getElementById('closeSearch');

    if (searchBtn && searchOverlay) {
        searchBtn.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            document.getElementById('searchInput').focus();
        });
    }

    if (closeSearch && searchOverlay) {
        closeSearch.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
        });
    }

    // ==========================================
    // 7. MODULE: FAQ ACORDEON
    // ==========================================
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = header.nextElementSibling;

            if (item.classList.contains('active')) {
                content.style.maxHeight = null;
                item.classList.remove('active');
            } else {
                document.querySelectorAll('.accordion-item').forEach(el => {
                    el.classList.remove('active');
                    if (el.querySelector('.accordion-content')) {
                        el.querySelector('.accordion-content').style.maxHeight = null;
                    }
                });

                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    // ==========================================
    // 8. MODULE: BOTÃO VOLTAR AO TOPO
    // ==========================================
    const backToTopBtn = document.getElementById('backToTopBtn');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================
    // 9. MODULE: FAVORITOS & TESTEMUNHOS
    // ==========================================
    const wishlistBtns = document.querySelectorAll('.wishlist-btn, .testimonial-heart');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const icon = btn.querySelector('i');
            // CORREÇÃO: Evita erro de leitura caso o botão não tenha o "<i>" inserido no HTML
            if (icon) {
                icon.classList.toggle('fa-regular');
                icon.classList.toggle('fa-solid');
            }
            btn.classList.toggle('active');
        });
    });

});