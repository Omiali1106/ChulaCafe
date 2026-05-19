document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // 1. INICIALIZACIÓN GSAP Y CURSOR PREMIUM
    // ==========================================
    gsap.registerPlugin(ScrollTrigger);

    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if(window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1, ease: 'power2.out' });
            gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.5, ease: 'power2.out' });
        });

        const magnetics = document.querySelectorAll('.magnetic, .btn, .filter-btn');
        magnetics.forEach(btn => {
            btn.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                gsap.to(this, { x: x * 0.3, y: y * 0.3, duration: 0.5, ease: 'power2.out' });
                gsap.to(follower, { scale: 1.5, background: 'rgba(184, 155, 114, 0.1)', duration: 0.3 });
            });
            btn.addEventListener('mouseleave', function() {
                gsap.to(this, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
                gsap.to(follower, { scale: 1, background: 'transparent', duration: 0.3 });
            });
        });
    }

    // ==========================================
    // 2. ANIMACIONES DE SCROLL Y HERO
    // ==========================================
    const tl = gsap.timeline();
    tl.to('.hero-bg', { scale: 1, duration: 2, ease: 'power3.out' })
      .to('.word', { y: 0, duration: 1, stagger: 0.2, ease: 'power4.out' }, "-=1.5")
      .to('.hero-subtitle', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, "-=0.8")
      .to('.hero-buttons', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, "-=0.8");

    gsap.to('.line-down', { scaleY: 0, transformOrigin: 'bottom', duration: 1.5, repeat: -1, yoyo: true, ease: 'power1.inOut' });

    gsap.utils.toArray('.reveal-up').forEach(elem => gsap.fromTo(elem, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: elem, start: "top 85%" } }));
    gsap.utils.toArray('.reveal-left').forEach(elem => gsap.fromTo(elem, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: elem, start: "top 85%" } }));
    gsap.utils.toArray('.reveal-right').forEach(elem => gsap.fromTo(elem, { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: elem, start: "top 85%" } }));
    gsap.to('.parallax-img', { yPercent: 20, ease: "none", scrollTrigger: { trigger: ".about-section", start: "top bottom", end: "bottom top", scrub: true } });

    // Partículas del Hero
    const particlesContainer = document.getElementById('particles');
    for(let i = 0; i < 20; i++) {
        let div = document.createElement('div');
        div.classList.add('particle');
        let size = Math.random() * 5 + 2;
        div.style.width = `${size}px`; div.style.height = `${size}px`;
        div.style.left = `${Math.random() * 100}%`; div.style.top = `${Math.random() * 100}%`;
        particlesContainer.appendChild(div);
        gsap.to(div, { y: `-=${Math.random() * 100 + 50}`, x: `+=${Math.random() * 50 - 25}`, opacity: 0, duration: Math.random() * 3 + 2, repeat: -1, yoyo: true, ease: "sine.inOut", delay: Math.random() * 2 });
    }

    // ==========================================
    // 3. BASE DE DATOS DEL MENÚ COMPLETO
    // ==========================================
    const menuData = [
        // --- DESAYUNOS ---
        { id: 1, name: "Huevos al gusto", category: "desayunos", desc: "Preparados a tu elección.", price: 95, img: "Imagenes/hero-bg.jpg" },
        { id: 2, name: "Chilaquiles con huevo", category: "desayunos", desc: "Salsa a elegir, crema, queso y cebolla.", price: 115, img: "Imagenes/hero-bg.jpg" },
        { id: 3, name: "Chilaquiles con pechuga", category: "desayunos", desc: "Pechuga asada, crema, queso y cebolla.", price: 125, img: "Imagenes/hero-bg.jpg" },
        { id: 4, name: "Molletes sencillos", category: "desayunos", desc: "Frijoles y queso gratinado.", price: 95, img: "Imagenes/molletes.jpg" },
        { id: 5, name: "Molletes con pechuga de pavo", category: "desayunos", desc: "Pechuga de pavo ahumada.", price: 105, img: "Imagenes/molletes.jpg" },
        { id: 6, name: "Molletes con chorizo o tocino", category: "desayunos", desc: "Frijoles, queso y tu carne a elegir.", price: 115, img: "Imagenes/molletes.jpg" },
        { id: 7, name: "Molletes con cochinita", category: "desayunos", desc: "Especialidad de la casa.", price: 125, img: "Imagenes/molletes.jpg" },
        { id: 8, name: "Panuchos de cochinita", category: "desayunos", desc: "Especialidad Yucateca.", price: 125, img: "Imagenes/molletes.jpg" },

        // --- COMIDA (ENSALADAS Y BAGUETTES) ---
        { id: 9, name: "Croissant", category: "comida", desc: "Pechuga de pavo ahumada, Q. Gouda, lechuga y aderezos.", price: 85, img: "Imagenes/https://images.unsplash.com/photo-1550507992-eb63ffee0224?w=500&q=80" },
        { id: 10, name: "Chapata o Baguette", category: "comida", desc: "Pechuga de pavo, Q. Gouda, lechuga, pepino, jitomate.", price: 95, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80" },
        { 
            id: 11, name: "Ensalada 01", category: "comida", desc: "Arma tu ensalada: 1 Proteína + 3 Toppings + 1 Crocante", price: 110, img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80",
            customizable: true,
            options: [
                { name: "Proteína", type: "radio", limit: 1, choices: ["Pechuga de pavo", "Queso panela", "Huevo", "Atún", "Queso gouda", "Pechuga asada"] },
                { name: "Toppings", type: "checkbox", limit: 3, choices: ["Fresa", "Durazno", "Zanahoria", "Jícama", "Pepino", "Jitomate", "Morrón", "Granos de elote", "Manzana"] },
                { name: "Crocante", type: "radio", limit: 1, choices: ["Arándanos", "Nuez", "Pasas", "Crutones", "Cacahuate"] },
                { name: "Aderezo", type: "radio", limit: 1, choices: ["Mostaza-Miel", "Italiano", "Queso Azul"] }
            ]
        },
        { 
            id: 12, name: "Ensalada 02", category: "comida", desc: "Arma tu ensalada: 1 Proteína + 4 Toppings + 2 Crocantes", price: 125, img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80",
            customizable: true,
            options: [
                { name: "Proteína", type: "radio", limit: 1, choices: ["Pechuga de pavo", "Queso panela", "Huevo", "Atún", "Queso gouda", "Pechuga asada"] },
                { name: "Toppings", type: "checkbox", limit: 4, choices: ["Fresa", "Durazno", "Zanahoria", "Jícama", "Pepino", "Jitomate", "Morrón", "Granos de elote", "Manzana"] },
                { name: "Crocantes", type: "checkbox", limit: 2, choices: ["Arándanos", "Nuez", "Pasas", "Crutones", "Cacahuate"] },
                { name: "Aderezo", type: "radio", limit: 1, choices: ["Mostaza-Miel", "Italiano", "Queso Azul"] }
            ]
        },

        // --- POSTRES ---
        { 
            id: 13, name: "Mini Hotcakes (12 pz)", category: "postres", desc: "Acompañamientos a tu elección.", price: 40, img: "mini-hotcakes.jpg",
            customizable: true,
            options: [
                { name: "Fruta", type: "radio", limit: 1, choices: ["Fresa", "Durazno", "Plátano"] },
                { name: "Untable", type: "radio", limit: 1, choices: ["Mermelada", "Maple", "Cajeta", "Lechera", "Nutella", "Caramelo", "Chocolate", "Philadelphia"] },
                { name: "Topping", type: "radio", limit: 1, choices: ["Chispas de chocolate", "Nuez", "Krankys", "Granillo de colores", "Tapones de chocolate"] }
            ]
        },
        { 
            id: 14, name: "Waffles (3 pz)", category: "postres", desc: "Incluye 3 ingredientes a elegir.", price: 65, img: "https://images.unsplash.com/photo-1562376552-0d160a2f9fa4?w=500&q=80",
            customizable: true,
            options: [
                { name: "Ingredientes", type: "checkbox", limit: 3, choices: ["Fresa", "Plátano", "Durazno", "Nutella", "Lechera", "Cajeta", "Mermelada", "Chocolate", "Nuez", "Chispas de chocolate"] }
            ]
        },

        // --- BEBIDAS CALIENTES ---
        { id: 15, name: "Americano", category: "calientes", desc: "Clásico y despertador.", price: 35, img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&q=80" },
        { id: 16, name: "Capuccino", category: "calientes", desc: "Espuma perfecta.", price: 55, img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&q=80" },
        { id: 17, name: "Latte", category: "calientes", desc: "Suave y cremoso.", price: 55, img: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=500&q=80" },
        { id: 18, name: "Mocha Caliente", category: "calientes", desc: "Café con un toque de chocolate.", price: 60, img: "https://images.unsplash.com/photo-1572442388796-11668a67ef84?w=500&q=80" },
        { id: 19, name: "Chai Caliente", category: "calientes", desc: "Mezcla de especias.", price: 60, img: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=500&q=80" },
        { id: 20, name: "Taro Caliente", category: "calientes", desc: "Sabor dulce y distintivo.", price: 60, img: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=500&q=80" },

        // --- BEBIDAS FRIAS Y FRAPPES ---
        { id: 21, name: "Frappé Oreo", category: "frias", desc: "El favorito, con galleta y crema batida.", price: 85, img: "frappe-oreo.jpg" },
        { id: 22, name: "Frapuccino", category: "frias", desc: "Café blended clásico.", price: 75, img: "frappe-oreo.jpg" },
        { id: 23, name: "Frappé Mocha", category: "frias", desc: "Café y chocolate fusionados.", price: 75, img: "frappe-oreo.jpg" },
        { id: 24, name: "Frappé Fresa Cream", category: "frias", desc: "Cremoso y dulce.", price: 80, img: "frappe-oreo.jpg" },
        { id: 25, name: "Caramel Macchiato Frío", category: "frias", desc: "Toque especial de caramelo.", price: 70, img: "cafe-helado.jpg" },
        { id: 26, name: "Chamoyada de Mango", category: "frias", desc: "Refrescante con chamoy y tajín.", price: 70, img: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=500&q=80" }
    ];

    // ==========================================
    // 4. RENDERIZADO Y FILTROS DEL MENÚ
    // ==========================================
    const menuGrid = document.getElementById('menuGrid');
    
    function renderMenu(filter = "all") {
        menuGrid.innerHTML = '';
        const filtered = filter === "all" ? menuData : menuData.filter(item => item.category === filter);
        
        filtered.forEach(item => {
            const card = document.createElement('div');
            card.className = 'menu-card glass';
            card.innerHTML = `
                <div class="menu-img-wrap"><img src="${item.img}" alt="${item.name}" loading="lazy"></div>
                <div class="menu-info">
                    <div class="menu-header"><h3>${item.name}</h3><span class="menu-price">$${item.price}</span></div>
                    <p class="menu-desc">${item.desc}</p>
                    <button class="add-to-cart" onclick="handleAddToCart(event, ${item.id})">
                        ${item.customizable ? 'Personalizar' : 'Agregar al Carrito'}
                    </button>
                </div>
            `;
            menuGrid.appendChild(card);
        });
        gsap.fromTo('.menu-card', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 });
    }

    renderMenu();

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderMenu(e.target.dataset.filter);
        });
    });

    // ==========================================
    // 5. LÓGICA DEL CARRITO Y PERSONALIZACIÓN
    // ==========================================
    let cart = JSON.parse(localStorage.getItem('chula_cart')) || [];
    let currentCustomizingProduct = null;

    const customizeModal = document.getElementById('customizeModal');
    const customizeOptionsContainer = document.getElementById('customizeOptionsContainer');
    
    // Cierre de modales
    document.getElementById('closeCustomizeModal').addEventListener('click', () => customizeModal.classList.remove('active'));
    customizeModal.addEventListener('click', (e) => { if (e.target === customizeModal) customizeModal.classList.remove('active'); });

    window.handleAddToCart = (e, id) => {
        const product = menuData.find(p => p.id === id);
        if(product.customizable) openCustomizeModal(product);
        else {
            addToCartDirectly(product, null);
            animateButton(e.target);
        }
    };

    function openCustomizeModal(product) {
        currentCustomizingProduct = product;
        document.getElementById('customizeTitle').innerText = product.name;
        document.getElementById('customizeDesc').innerText = product.desc;
        document.getElementById('customizePrice').innerText = `$${product.price.toFixed(2)}`;
        
        customizeOptionsContainer.innerHTML = '';

        product.options.forEach((optGroup, groupIndex) => {
            let html = `<div class="option-group">
                <div class="option-title"><span>${optGroup.name}</span><span class="option-limit">Elige ${optGroup.limit}</span></div>
                <div class="pills-grid">`;
            
            optGroup.choices.forEach((choice, choiceIndex) => {
                const inputName = `group_${groupIndex}`;
                html += `
                    <label class="pill-checkbox">
                        <input type="${optGroup.type}" name="${inputName}" value="${choice}" data-group="${groupIndex}">
                        <span class="pill-label">${choice}</span>
                    </label>
                `;
            });
            html += `</div></div>`;
            customizeOptionsContainer.innerHTML += html;
        });

        // Limitar Checkboxes
        const checkboxes = customizeOptionsContainer.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(box => {
            box.addEventListener('change', function() {
                const groupIdx = this.getAttribute('data-group');
                const limit = product.options[groupIdx].limit;
                const checkedCount = customizeOptionsContainer.querySelectorAll(`input[name="group_${groupIdx}"]:checked`).length;
                const groupBoxes = customizeOptionsContainer.querySelectorAll(`input[name="group_${groupIdx}"]`);
                
                if(checkedCount >= limit) {
                    groupBoxes.forEach(b => { if(!b.checked) b.disabled = true; });
                } else {
                    groupBoxes.forEach(b => b.disabled = false);
                }
            });
        });

        customizeModal.classList.add('active');
    }

    document.getElementById('confirmCustomizationBtn').addEventListener('click', () => {
        let selectedOptionsText = [];
        let isValid = true;

        currentCustomizingProduct.options.forEach((optGroup, index) => {
            const inputs = customizeOptionsContainer.querySelectorAll(`input[name="group_${index}"]:checked`);
            if(inputs.length === 0) isValid = false;
            else {
                let choices = Array.from(inputs).map(i => i.value).join(', ');
                selectedOptionsText.push(`${optGroup.name}: ${choices}`);
            }
        });

        if(!isValid) return alert("Por favor completa tu selección para continuar.");

        addToCartDirectly(currentCustomizingProduct, selectedOptionsText.join(' | '));
        customizeModal.classList.remove('active');
        openCart();
    });

    function addToCartDirectly(product, customization) {
        const cartItemId = customization ? `${product.id}_${btoa(customization).substring(0, 10)}` : product.id;
        const existing = cart.find(item => item.cartId === cartItemId);
        
        if(existing) existing.qty += 1;
        else cart.push({ cartId: cartItemId, id: product.id, name: product.name, price: product.price, qty: 1, customization: customization });
        
        updateCart();
    }

    window.updateQty = (cartId, change) => {
        // Usamos == en lugar de === para que no haya conflicto entre números y texto
        const item = cart.find(i => i.cartId == cartId);
        if(item) {
            item.qty += change;
            // También usamos != aquí por la misma razón
            if(item.qty <= 0) cart = cart.filter(i => i.cartId != cartId);
            updateCart();
        }
    };

    function updateCart() {
        localStorage.setItem('chula_cart', JSON.stringify(cart));
        const cartItemsContainer = document.getElementById('cartItems');
        const cartCount = document.getElementById('cart-count');
        const cartTotalValue = document.getElementById('cartTotalValue');
        
        cartItemsContainer.innerHTML = '';
        let total = 0; let count = 0;

        cart.forEach(item => {
            total += item.price * item.qty; count += item.qty;
            const customText = item.customization ? `<div style="font-size: 0.7rem; color: #888; margin-top: 4px; line-height: 1.3;">${item.customization}</div>` : '';

            cartItemsContainer.innerHTML += `
                <div class="cart-item">
                    <div class="cart-item-info" style="flex: 1; padding-right: 10px;">
                        <h4>${item.name}</h4>
                        <span class="cart-item-price">$${item.price.toFixed(2)} c/u</span>
                        ${customText}
                    </div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="updateQty('${item.cartId}', -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty('${item.cartId}', 1)">+</button>
                    </div>
                </div>
            `;
        });
        cartCount.innerText = count;
        cartTotalValue.innerText = `$${total.toFixed(2)}`;
    }

    function animateButton(btn) {
        const originalText = btn.innerText;
        btn.innerText = "¡Agregado!";
        btn.classList.add("added");
        setTimeout(() => { btn.innerText = originalText; btn.classList.remove("added"); }, 1500);
    }

    updateCart();

    // ==========================================
    // 6. MANEJO DE SIDEBAR DEL CARRITO
    // ==========================================
    const cartToggle = document.getElementById('cartToggle');
    const closeCart = document.getElementById('closeCart');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');

    function openCart() { cartSidebar.classList.add('open'); cartOverlay.classList.add('active'); }
    function closeCartSidebar() { cartSidebar.classList.remove('open'); cartOverlay.classList.remove('active'); }

    cartToggle.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);

    // ==========================================
    // 7. PEDIDO POR WHATSAPP & CHECKOUT MODAL
    // ==========================================
    const checkoutBtn = document.getElementById('checkoutBtn');
    const checkoutModal = document.getElementById('checkoutModal');
    const closeModal = document.getElementById('closeModal');
    const addressGroup = document.getElementById('addressGroup');
    const whatsappForm = document.getElementById('whatsappForm');
    const deliveryRadios = document.querySelectorAll('input[name="deliveryType"]');

    const WHATSAPP_NUMBER = "525512345678"; // <--- PON TU NÚMERO AQUÍ

    checkoutBtn.addEventListener('click', () => {
        if(cart.length === 0) return alert("Tu carrito está vacío.");
        closeCartSidebar();
        document.getElementById('modalFinalTotal').innerText = document.getElementById('cartTotalValue').innerText;
        checkoutModal.classList.add('active');
    });

    closeModal.addEventListener('click', () => checkoutModal.classList.remove('active'));
    checkoutModal.addEventListener('click', (e) => { if (e.target === checkoutModal) checkoutModal.classList.remove('active'); });

    deliveryRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if(e.target.value === 'sucursal') addressGroup.style.display = 'none';
            else addressGroup.style.display = 'block';
        });
    });

    whatsappForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('waName').value;
        const type = document.querySelector('input[name="deliveryType"]:checked').value;
        const payment = document.querySelector('input[name="paymentMethod"]:checked').value;
        const address = document.getElementById('waAddress').value;
        const notes = document.getElementById('waNotes').value;

        let total = 0;
        let orderText = `Hola Chula Café ☕, mi nombre es *${name}* y quiero realizar el siguiente pedido:\n\n`;
        orderText += `*--- DETALLE DEL PEDIDO ---*\n`;
        
        cart.forEach(item => {
            const subtotal = item.price * item.qty;
            total += subtotal;
            orderText += `▫️ ${item.qty}x ${item.name} - $${subtotal.toFixed(2)}\n`;
            if(item.customization) orderText += `   ↳ 📝 ${item.customization}\n`;
        });

        orderText += `\n*TOTAL: $${total.toFixed(2)}*\n\n`;
        orderText += `*--- MÉTODO DE PAGO ---*\n💵 ${payment.charAt(0).toUpperCase() + payment.slice(1)}\n\n`;
        orderText += `*--- TIPO DE ENTREGA ---*\n`;
        
        if(type === 'domicilio') orderText += `🛵 Entrega a Domicilio\n📍 Dirección: ${address}\n`;
        else orderText += `🏪 Pasaré a recoger en sucursal.\n`;

        if(notes.trim() !== '') orderText += `\n📝 Notas adicionales: ${notes}\n`;

        orderText += `\n¡Quedo a la espera de confirmación!`;

        const waURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderText)}`;
        cart = []; updateCart(); checkoutModal.classList.remove('active');
        window.open(waURL, '_blank');
    });

    // ==========================================
    // 8. MENÚ MÓVIL (ISLA FLOTANTE)
    // ==========================================
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenuIsland = document.getElementById('mobileMenuIsland');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if(mobileMenuToggle) {
        // Abrir Menú
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenuIsland.classList.add('active');
            mobileMenuOverlay.classList.add('active');
        });

        // Cerrar al tocar fuera (overlay)
        mobileMenuOverlay.addEventListener('click', () => {
            mobileMenuIsland.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
        });

        // Cerrar al tocar un enlace
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuIsland.classList.remove('active');
                mobileMenuOverlay.classList.remove('active');
            });
        });
    }
});