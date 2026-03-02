document.addEventListener('DOMContentLoaded', () => {
    
    // --- Custom Cursor ---
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');
    
    // Check if device supports hover (not a touch device)
    if (window.matchMedia("(any-hover: hover)").matches) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Add slight delay for outline (smooth effect)
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Add hover effect on clickable elements
        const viewHoverElements = document.querySelectorAll('a, button, .product-card');
        viewHoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
        });
    }

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Current Year in Footer ---
    document.getElementById('year').textContent = new Date().getFullYear();

    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });

    // --- Dynamic Product Loading ---
    const productsData = {
        bed_sets: {
            name: "Bed Set",
            image: "assets/bed_set.png",
            basePrice: 150000,
            priceRange: 40000
        },
        consoles: {
            name: "Console Table",
            image: "assets/console_table.png",
            basePrice: 45000,
            priceRange: 15000
        },
        sofa_sets: {
            name: "Sofa Set",
            image: "assets/sofa_set.png",
            basePrice: 200000,
            priceRange: 50000
        },
        dining_sets: {
            name: "Dining Set",
            image: "assets/dining_set.png",
            basePrice: 180000,
            priceRange: 60000
        },
        wall_frames: {
            name: "Wall Frame",
            image: "assets/wall_frames.png",
            basePrice: 15000,
            priceRange: 8000
        },
        decor_items: {
            name: "Decor Item",
            image: "assets/decor_items.png",
            basePrice: 5000,
            priceRange: 4000
        }
    };

    const formatPKR = (price) => {
        return new Intl.NumberFormat('en-PK', {
            style: 'currency',
            currency: 'PKR',
            maximumFractionDigits: 0
        }).format(price).replace('PKR', 'Rs.');
    };

    const productsGrid = document.getElementById('products-grid');

    const renderProducts = (category) => {
        productsGrid.innerHTML = ''; // Clear current products
        const data = productsData[category];
        
        // Generate 10 products
        for (let i = 1; i <= 10; i++) {
            // Randomize price slightly around base price
            const randomOffset = Math.floor(Math.random() * data.priceRange);
            const finalPrice = data.basePrice + randomOffset;
            
            const productCard = document.createElement('div');
            productCard.className = 'product-card fade-in-up';
            productCard.style.animationDelay = `${i * 0.1}s`;
            
            // Re-apply hover effect listener for new elements
            productCard.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
            productCard.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));

            productCard.innerHTML = `
                <div class="product-img-wrapper">
                    <img src="${data.image}" alt="Premium ${data.name} ${i}" class="product-img" loading="lazy">
                    <div class="product-overlay">
                        <button class="btn btn-primary" onclick="alert('Inquiry for ${data.name} ${i} added!\\nContact: +92 321 9442325')">Inquire Now</button>
                    </div>
                </div>
                <div class="product-info">
                    <h4 class="product-title">Classic ${data.name} ${i}</h4>
                    <p class="product-price">${formatPKR(finalPrice)}</p>
                </div>
            `;
            productsGrid.appendChild(productCard);
            observer.observe(productCard); // animate on scroll
        }
    };

    // --- Category Switcher ---
    const categoryBtns = document.querySelectorAll('.category-btn');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            categoryBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            btn.classList.add('active');
            
            // Render new category
            const category = btn.getAttribute('data-category');
            renderProducts(category);
        });
    });

    // Initial render
    renderProducts('bed_sets');
});
