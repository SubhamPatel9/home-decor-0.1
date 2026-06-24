// ===== PRELOADER =====
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1500);
});

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);

themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    // Navbar
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Scroll Progress
    const winHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / winHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
    
    // Back to Top
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// ===== PRODUCTS DATA & RENDERING =====
const products = [
    { id: 1, name: "Velvet Luxe Sofa", price: "₹45,000", oldPrice: "₹60,000", rating: "★★★★★", cat: "Sofa", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop" },
    { id: 2, name: "Modern Arc Lamp", price: "₹12,500", oldPrice: "₹15,000", rating: "★★★★☆", cat: "Lighting", img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop" },
    { id: 3, name: "Carved Wood Center Table", price: "₹28,000", oldPrice: "", rating: "★★★★★", cat: "Decor", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=800&auto=format&fit=crop" },
    { id: 4, name: "Silk Throw Pillows", price: "₹3,500", oldPrice: "₹5,000", rating: "★★★★☆", cat: "Decor", img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop" },
    { id: 5, name: "Minimalist Sectional", price: "₹65,000", oldPrice: "₹80,000", rating: "★★★★★", cat: "Sofa", img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&auto=format&fit=crop" },
    { id: 6, name: "Crystal Chandelier", price: "₹85,000", oldPrice: "", rating: "★★★★★", cat: "Lighting", img: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=800&auto=format&fit=crop" },
    { id: 7, name: "Designer Wall Art", price: "₹18,000", oldPrice: "₹25,000", rating: "★★★★☆", cat: "Decor", img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop" },
    { id: 8, name: "Recliner Armchair", price: "₹32,000", oldPrice: "₹40,000", rating: "★★★★★", cat: "Sofa", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=800&auto=format&fit=crop" },
    { id: 9, name: "Smart LED Floor Lamp", price: "₹9,500", oldPrice: "", rating: "★★★★☆", cat: "Lighting", img: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=800&auto=format&fit=crop" },
    { id: 10, name: "Marble Coffee Table", price: "₹52,000", oldPrice: "₹65,000", rating: "★★★★★", cat: "Decor", img: "https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=800&auto=format&fit=crop" },
    { id: 11, name: "L-Shaped Modern Couch", price: "₹58,000", oldPrice: "", rating: "★★★★★", cat: "Sofa", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop" },
    { id: 12, name: "Vintage Bronze Lamp", price: "₹15,000", oldPrice: "₹20,000", rating: "★★★★☆", cat: "Lighting", img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop" }
];

const productGrid = document.getElementById('productGrid');

function renderProducts(filter = 'all', search = '') {
    productGrid.innerHTML = '';
    const filtered = products.filter(p => 
        (filter === 'all' || p.cat === filter) && 
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    if (filtered.length === 0) {
        productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; font-size: 1.2rem;">No products found matching your criteria.</p>';
        return;
    }

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card reveal visible'; // Added visible to bypass observer for dynamically loaded items
        card.innerHTML = `
            <div class="product-img" style="background-image: url('${p.img}')">
                <div class="product-actions">
                    <div class="p-action" title="Wishlist">❤</div>
                    <div class="p-action" title="Quick View">👁</div>
                </div>
            </div>
            <div class="product-info">
                <span class="product-cat">${p.cat}</span>
                <h3 class="product-name">${p.name}</h3>
                <div class="product-rating">${p.rating}</div>
                <div class="product-price">${p.price} ${p.oldPrice ? `<span>${p.oldPrice}</span>` : ''}</div>
                <button class="add-to-cart">Add to Cart</button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}
renderProducts();

// Product Filters
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        const search = document.getElementById('productSearch').value;
        renderProducts(filter, search);
    });
});

// Product Search
document.getElementById('productSearch').addEventListener('input', (e) => {
    const search = e.target.value;
    const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
    renderProducts(activeFilter, search);
});

// ===== MASONRY GALLERY =====
const galleryImages = [
    "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=600&auto=format&fit=crop"
];

const masonryGrid = document.getElementById('masonryGrid');
galleryImages.forEach(img => {
    const item = document.createElement('div');
    item.className = 'masonry-item reveal';
    item.innerHTML = `
        <img src="${img}" alt="Interior Inspiration" loading="lazy">
        <div class="masonry-overlay">
            <span style="font-size: 1.5rem;">🔍</span>
        </div>
    `;
    item.addEventListener('click', () => openLightbox(img));
    masonryGrid.appendChild(item);
});

// ===== LIGHTBOX =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add('active');
}
lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('active');
});

// ===== BEFORE & AFTER SLIDER =====
const baSlider = document.querySelector('.ba-slider');
const baBefore = document.getElementById('baBefore');
const baHandle = document.getElementById('baHandle');

function moveSlider(x) {
    const rect = baSlider.getBoundingClientRect();
    let pos = (x - rect.left) / rect.width * 100;
    pos = Math.max(0, Math.min(100, pos));
    baBefore.style.clipPath = `inset(0 ${100 - pos}% 0 0)`;
    baHandle.style.left = pos + '%';
}

let isDown = false;
baSlider.addEventListener('mousedown', (e) => { isDown = true; moveSlider(e.clientX); });
window.addEventListener('mouseup', () => isDown = false);
window.addEventListener('mousemove', (e) => { if (isDown) moveSlider(e.clientX); });

baSlider.addEventListener('touchstart', (e) => { isDown = true; moveSlider(e.touches[0].clientX); });
window.addEventListener('touchend', () => isDown = false);
window.addEventListener('touchmove', (e) => { if (isDown) moveSlider(e.touches[0].clientX); });

// ===== VIDEO MODAL =====
const videoShowcase = document.getElementById('videoShowcase');
const videoModal = document.getElementById('videoModal');
const videoFrame = document.getElementById('videoFrame');
const videoClose = document.getElementById('videoClose');

videoShowcase.addEventListener('click', () => {
    videoFrame.src = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"; // Placeholder video
    videoModal.classList.add('active');
});
videoClose.addEventListener('click', () => {
    videoModal.classList.remove('active');
    videoFrame.src = "";
});
videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        videoModal.classList.remove('active');
        videoFrame.src = "";
    }
});

// ===== TESTIMONIALS =====
const testimonials = [
    { name: "Rajesh Mohanty", loc: "Jharsuguda", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop", text: "JharsuNest transformed our living room into a masterpiece. The attention to detail is unmatched in Odisha!" },
    { name: "Anita Das", loc: "Belpahar", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop", text: "The Odisha Heritage Collection perfectly blended traditional art with modern comfort. Absolutely stunning work." },
    { name: "Sunita Patel", loc: "Brajarajnagar", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop", text: "Professional, timely, and incredibly creative. My home feels like a luxury resort now. Highly recommend!" },
    { name: "Manoj Kumar", loc: "Lakhanpur", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop", text: "They understood my vision immediately. The custom furniture pieces are of exceptional quality." },
    { name: "Priyanka Sahoo", loc: "Jharsuguda", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop", text: "From concept to installation, the process was seamless. The team is highly skilled and polite." },
    { name: "Debasish Behera", loc: "Sarbahal", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop", text: "Best interior designers in the region. They used sustainable materials which was very important to us." },
    { name: "Kavita Mishra", loc: "Belpahar", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop", text: "The lighting design changed the entire mood of my house. It feels so warm and inviting now." },
    { name: "Rahul Sharma", loc: "Jharsuguda", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop", text: "Worth every rupee. The luxury collection is truly world-class. Thank you JharsuNest!" },
    { name: "Swati Agrawal", loc: "Brajarajnagar", img: "https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=200&auto=format&fit=crop", text: "They managed my office interior project flawlessly. Our clients are always impressed by the decor." },
    { name: "Tapan Naik", loc: "Lakhanpur", img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=200&auto=format&fit=crop", text: "Exceptional service and premium quality products. JharsuNest is the go-to place for home decor." }
];

const testimonialTrack = document.getElementById('testimonialTrack');
const sliderDots = document.getElementById('sliderDots');

testimonials.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = 'testimonial-card';
    card.innerHTML = `
        <p class="testimonial-text">"${t.text}"</p>
        <div class="testimonial-author">
            <div class="t-avatar" style="background-image: url('${t.img}')"></div>
            <div class="t-info">
                <h4>${t.name}</h4>
                <span>${t.loc}, Odisha</span>
            </div>
        </div>
    `;
    testimonialTrack.appendChild(card);
    
    const dot = document.createElement('div');
    dot.className = 'dot';
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    sliderDots.appendChild(dot);
});

let currentSlide = 0;
function goToSlide(index) {
    currentSlide = index;
    testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
    document.querySelectorAll('.dot').forEach((d, i) => {
        d.classList.toggle('active', i === index);
    });
}
setInterval(() => {
    currentSlide = (currentSlide + 1) % testimonials.length;
    goToSlide(currentSlide);
}, 5000);

// ===== FAQ =====
const faqs = [
    { q: "What areas do you serve around Jharsuguda?", a: "We serve Jharsuguda city, Sarbahal, Belpahar, Brajarajnagar, Lakhanpur, and surrounding areas in Odisha." },
    { q: "Do you offer custom furniture design?", a: "Yes, we specialize in custom furniture solutions tailored to your exact measurements and style preferences." },
    { q: "How long does a typical interior design project take?", a: "It depends on the scope, but a full home design usually takes between 4 to 8 weeks from concept to installation." },
    { q: "What is your return policy on products?", a: "We offer a 30-day easy return policy on all non-customized items purchased from our store." },
    { q: "Do you use sustainable materials?", a: "Absolutely. We prioritize eco-friendly and sustainable materials sourced responsibly to protect the environment." },
    { q: "Can I book a design consultation online?", a: "Yes, you can use the 'Book Consultation' form on our website, and our team will reach out to schedule a visit." },
    { q: "Do you provide installation services?", a: "Yes, our team provides professional installation services to ensure everything is set up perfectly." },
    { q: "What payment methods do you accept?", a: "We accept all major credit cards, UPI, bank transfers, and offer EMI options for large projects." },
    { q: "Is there a warranty on your furniture?", a: "Yes, all our premium furniture comes with a standard 2-year warranty against manufacturing defects." },
    { q: "Do you do office interior design?", a: "Yes, we have a dedicated team for commercial and office interior design projects of all sizes." },
    { q: "How do you incorporate Odisha craftsmanship?", a: "We collaborate with local artisans in Jharsuguda to integrate traditional tribal art and Dhokra work into modern designs." },
    { q: "Can I see samples before purchasing?", a: "Yes, visit our showroom in Sarbahal Road to experience our materials and finishes firsthand." },
    { q: "What if I don't like the design concept?", a: "We offer multiple revision rounds in our design phase to ensure the final concept aligns perfectly with your vision." },
    { q: "Do you offer smart home integration?", a: "Yes, we can integrate smart lighting and automated systems into your interior design plan." },
    { q: "Are your products locally made?", a: "We source 60% of our products locally from Odisha to support the community, while premium items are imported." }
];

const faqContainer = document.getElementById('faqContainer');
faqs.forEach(faq => {
    const item = document.createElement('div');
    item.className = 'faq-item';
    item.innerHTML = `
        <div class="faq-question">
            <span>${faq.q}</span>
            <span class="faq-icon">+</span>
        </div>
        <div class="faq-answer">
            <p>${faq.a}</p>
        </div>
    `;
    item.querySelector('.faq-question').addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
        if (!isActive) item.classList.add('active');
    });
    faqContainer.appendChild(item);
});

// ===== NEWSLETTER FORM =====
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    if(email.includes('@') && email.includes('.')) {
        document.getElementById('newsletterSuccess').classList.add('show');
        document.getElementById('newsletterForm').style.display = 'none';
    } else {
        alert('Please enter a valid email address.');
    }
});

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('formSuccess').classList.add('show');
    e.target.reset();
    setTimeout(() => {
        document.getElementById('formSuccess').classList.remove('show');
    }, 5000);
});

// ===== SCROLL REVEAL ANIMATION =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
});

// ===== COUNTER ANIMATION =====
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = +entry.target.getAttribute('data-target');
            let count = 0;
            const speed = target / 2000; // Adjust speed
            
            const updateCount = () => {
                count += speed;
                if (count < target) {
                    entry.target.innerText = Math.ceil(count);
                    requestAnimationFrame(updateCount);
                } else {
                    entry.target.innerText = target + (target >= 100 ? '+' : '');
                }
            };
            updateCount();
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));