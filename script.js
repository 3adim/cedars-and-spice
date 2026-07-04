<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Cedars &amp; Spice | Authentic Arabic Cuisine</title>
<meta name="description" content="Cedars & Spice — Authentic Arabic Cuisine. Fresh ingredients, traditional recipes, premium dining experience.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Marcellus&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,500&family=Tajawal:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>
<body>

<!-- ============ LOADER ============ -->
<div id="loader">
  <svg class="khatam-star" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5">
    <path d="M50 5 L61 39 L97 39 L68 60 L79 94 L50 73 L21 94 L32 60 L3 39 L39 39 Z"/>
  </svg>
  <p>Cedars &amp; Spice</p>
</div>

<!-- ============ HEADER ============ -->
<header class="site-header" id="siteHeader">
  <div class="container nav-inner">
    <a href="#home" class="logo">
      <svg class="khatam-star" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3">
        <path d="M50 5 L61 39 L97 39 L68 60 L79 94 L50 73 L21 94 L32 60 L3 39 L39 39 Z"/>
      </svg>
      <span style="display:flex;flex-direction:column;align-items:flex-start;">
        <strong>Cedars &amp; Spice</strong>
        <span>أرز وبهارات</span>
      </span>
    </a>
    <nav class="main-nav">
      <a href="#about">Our Story</a>
      <a href="#categories">Menu</a>
      <a href="#signature">Signature</a>
      <a href="#gallery">Gallery</a>
      <a href="#reviews">Reviews</a>
      <a href="#contact">Contact</a>
    </nav>
    <div class="nav-actions">
      <button class="icon-btn" id="themeToggle" title="Toggle dark mode" aria-label="Toggle dark mode">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
      </button>
      <a href="#reserve" class="btn btn-outline">Reserve Table</a>
      <button class="hamburger" id="hamburgerBtn" aria-label="Open menu"><span></span><span></span><span></span></button>
    </div>
  </div>
</header>

<div class="overlay-scrim" id="scrim"></div>
<nav class="mobile-nav" id="mobileNav">
  <button class="close-btn" id="closeMobileNav" aria-label="Close menu">&times;</button>
  <a href="#about">Our Story</a>
  <a href="#categories">Menu</a>
  <a href="#signature">Signature</a>
  <a href="#gallery">Gallery</a>
  <a href="#reviews">Reviews</a>
  <a href="#contact">Contact</a>
  <a href="#reserve" class="btn btn-gold">Reserve Table</a>
</nav>

<!-- ============ HERO ============ -->
<section class="hero" id="home">
  <div class="hero-bg-pattern"></div>
  <div class="container hero-content">
    <div class="hero-arch">
      <svg class="khatam-star" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5">
        <path d="M50 5 L61 39 L97 39 L68 60 L79 94 L50 73 L21 94 L32 60 L3 39 L39 39 Z"/>
      </svg>
    </div>
    <p class="arabic-name">أرز وبهارات</p>
    <h1>Cedars <em>&amp;</em> Spice</h1>
    <p class="tagline">Authentic Arabic Cuisine</p>
    <div class="hero-btns">
      <a href="#categories" class="btn btn-gold">View Menu</a>
      <a href="#reserve" class="btn btn-ghost-white">Reserve Table</a>
    </div>
  </div>
  <div class="scroll-cue"><span>Scroll</span><span class="stick"></span></div>
</section>

<!-- ============ ABOUT ============ -->
<section class="section" id="about">
  <div class="container about-grid">
    <div class="reveal-scale about-media">
      <div class="gold-ring"></div>
      <div class="arch-frame">
        <div class="placeholder-img">
          <span class="ph-icon">🍽️</span>
          Restaurant Interior — Image Placeholder
        </div>
      </div>
    </div>
    <div class="reveal about-copy">
      <p class="eyebrow">Our Story</p>
      <h2>A Table Set With Tradition</h2>
      <p>Cedars &amp; Spice was born from a simple belief: that the richest flavours of the Middle East deserve a home where they can be shared generously. Our kitchen draws on recipes passed down through generations across the Levant, the Gulf, and beyond — from smoky Lebanese mezze to the slow-simmered rice dishes of the Arabian Peninsula.</p>
      <p>Every dish is prepared daily using fresh, carefully sourced ingredients and traditional cooking methods — hand-ground spice blends, slow-roasted meats, and bread baked to order. We built Cedars &amp; Spice to feel like a family table: warm, unhurried, and generous, while delivering the polish of a premium dining destination.</p>
      <div class="about-features">
        <div class="feature-item"><div class="feature-icon">🌿</div><div><h4>Fresh Ingredients</h4><p>Sourced daily, prepared with care</p></div></div>
        <div class="feature-item"><div class="feature-icon">📜</div><div><h4>Authentic Recipes</h4><p>Traditional Arabic heritage</p></div></div>
        <div class="feature-item"><div class="feature-icon">👨‍👩‍👧‍👦</div><div><h4>Family Friendly</h4><p>A warm welcome for all ages</p></div></div>
        <div class="feature-item"><div class="feature-icon">✨</div><div><h4>Premium Dining</h4><p>Elegant, refined atmosphere</p></div></div>
        <div class="feature-item"><div class="feature-icon">🤝</div><div><h4>Traditional Hospitality</h4><p>Generosity in every detail</p></div></div>
      </div>
      <div class="stats-row">
        <div class="stat"><h3 data-counter="15">0</h3><p>Years of Craft</p></div>
        <div class="stat"><h3 data-counter="60">0</h3><p>Signature Dishes</p></div>
        <div class="stat"><h3 data-counter="12">0</h3><p>Master Chefs</p></div>
        <div class="stat"><h3 data-counter="98">0</h3><p>% Happy Guests</p></div>
      </div>
    </div>
  </div>
</section>

<!-- ============ FEATURED CATEGORIES ============ -->
<section class="section" id="categories" style="background:var(--white);">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow">Explore</p>
      <h2>Featured Categories</h2>
      <p>Ten curated collections, each a journey through the Arab world's culinary heritage.</p>
    </div>
    <div class="cat-grid" id="catGrid"></div>
  </div>
</section>

<!-- ============ FULL MENU / INTERACTIVE MENU ============ -->
<section class="section" id="menu">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow">The Full Menu</p>
      <h2>Every Dish, Crafted With Intention</h2>
      <p>Search, filter, and sort our complete menu — or simply browse by category below.</p>
    </div>
    <div class="menu-controls reveal">
      <div class="search-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
        <input type="text" id="menuSearch" placeholder="Search dishes, e.g. Kunafa, Kebab...">
      </div>
      <div class="control-group">
        <select id="categoryFilter"><option value="all">All Categories</option></select>
        <select id="sortSelect">
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="alpha">Name: A → Z</option>
          <option value="favorites">Favorites First</option>
        </select>
      </div>
    </div>
    <div id="menuContainer"></div>
  </div>
</section>

<!-- ============ SIGNATURE DISHES ============ -->
<section class="section" id="signature" style="background:var(--white);">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow">Chef's Selection</p>
      <h2>Signature Dishes</h2>
      <p>The five dishes our guests return for, again and again.</p>
    </div>
    <div class="sig-grid" id="sigGrid"></div>
  </div>
</section>

<!-- ============ RESERVATION ============ -->
<section class="section reserve-section" id="reserve">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow" style="color:var(--gold);">Book a Table</p>
      <h2>Reserve Your Evening</h2>
      <p>We hold every table with the same care we give every dish.</p>
    </div>
    <form class="reserve-form reveal" id="reserveForm">
      <div class="form-grid">
        <div class="form-field"><label for="rName">Full Name</label><input id="rName" required placeholder="Your name"></div>
        <div class="form-field"><label for="rEmail">Email</label><input id="rEmail" type="email" required placeholder="you@email.com"></div>
        <div class="form-field"><label for="rPhone">Phone</label><input id="rPhone" type="tel" required placeholder="+968 ..."></div>
        <div class="form-field"><label for="rGuests">Guests</label>
          <select id="rGuests"><option>1 Guest</option><option>2 Guests</option><option>3 Guests</option><option>4 Guests</option><option>5+ Guests</option></select>
        </div>
        <div class="form-field"><label for="rDate">Date</label><input id="rDate" type="date" required></div>
        <div class="form-field"><label for="rTime">Time</label><input id="rTime" type="time" required></div>
        <div class="form-field full"><label for="rNotes">Special Requests</label><textarea id="rNotes" placeholder="Allergies, celebrations, seating preferences..."></textarea></div>
      </div>
      <button type="submit" class="btn btn-gold">Reserve Table</button>
    </form>
  </div>
</section>

<!-- success popup -->
<div class="popup-scrim" id="popupScrim">
  <div class="popup-card">
    <svg class="khatam-star" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5">
      <path d="M50 5 L61 39 L97 39 L68 60 L79 94 L50 73 L21 94 L32 60 L3 39 L39 39 Z"/>
    </svg>
    <h3>Reservation Received</h3>
    <p>Thank you — we look forward to welcoming you to Cedars &amp; Spice. A confirmation will be sent to your email shortly.</p>
    <button class="btn btn-gold" id="closePopup" style="width:100%;">Done</button>
  </div>
</div>

<!-- ============ REVIEWS ============ -->
<section class="section" id="reviews" style="background:var(--white);">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow">Testimonials</p>
      <h2>What Our Guests Say</h2>
    </div>
    <div class="review-slider reveal">
      <div class="review-track"><div class="review-slides" id="reviewSlides"></div></div>
      <div class="review-nav">
        <button class="review-arrow" id="prevReview" aria-label="Previous review">&#8592;</button>
        <div class="review-dots" id="reviewDots"></div>
        <button class="review-arrow" id="nextReview" aria-label="Next review">&#8594;</button>
      </div>
    </div>
  </div>
</section>

<!-- ============ GALLERY ============ -->
<section class="section" id="gallery">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow">A Visual Feast</p>
      <h2>Gallery</h2>
      <p>Moments from our kitchen, our dining room, and our table.</p>
    </div>
    <div class="masonry reveal" id="galleryGrid"></div>
  </div>
</section>

<div class="lightbox" id="lightbox">
  <div class="lightbox-inner">
    <button class="lightbox-close" id="lightboxClose" aria-label="Close">&times;</button>
    <div class="placeholder-img" id="lightboxContent" style="height:100%;"></div>
  </div>
</div>

<!-- ============ CHEF ============ -->
<section class="section" id="chef" style="background:var(--white);">
  <div class="container chef-grid">
    <div class="reveal-scale chef-media">
      <div class="arch-frame">
        <div class="placeholder-img">
          <span class="ph-icon">👨‍🍳</span>
          Chef Portrait — Image Placeholder
        </div>
      </div>
    </div>
    <div class="reveal">
      <p class="eyebrow">Meet the Kitchen</p>
      <h2>Chef Youssef Haddad</h2>
      <p class="chef-name">Executive Chef</p>
      <p class="chef-role">20+ Years in Levantine &amp; Gulf Cuisine</p>
      <p class="chef-quote">"Every dish should taste like it was made for someone you love."</p>
      <p style="opacity:.8;">Trained in Beirut and Dubai, Chef Youssef has spent two decades refining the balance between tradition and precision. He leads the Cedars &amp; Spice kitchen with an unwavering respect for heritage recipes — sourcing spices by hand and insisting that every plate leaving the kitchen tells a story of home.</p>
    </div>
  </div>
</section>

<!-- ============ FAQ ============ -->
<section class="section" id="faq">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow">Good to Know</p>
      <h2>Frequently Asked Questions</h2>
    </div>
    <div class="faq-list reveal" id="faqList"></div>
  </div>
</section>

<!-- ============ CONTACT ============ -->
<section class="section" id="contact" style="background:var(--white);">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow">Visit Us</p>
      <h2>Get In Touch</h2>
    </div>
    <div class="contact-grid">
      <div class="reveal-scale map-placeholder">
        <span class="pin">📍 Google Maps Placeholder</span>
      </div>
      <div class="reveal contact-info">
        <div class="contact-card"><div class="ic">📞</div><div><h4>Phone</h4><p>+968 2400 0000</p></div></div>
        <div class="contact-card"><div class="ic">✉️</div><div><h4>Email</h4><p>hello@cedarsandspice.com</p></div></div>
        <div class="contact-card"><div class="ic">📍</div><div><h4>Address</h4><p>Al Qurum Street, Muscat, Sultanate of Oman</p></div></div>
        <div class="contact-card"><div class="ic">🕐</div><div><h4>Opening Hours</h4><p>Daily · 12:00 PM – 12:00 AM</p></div></div>
        <div class="social-row">
          <a href="#" aria-label="Instagram">IG</a>
          <a href="#" aria-label="Facebook">FB</a>
          <a href="#" aria-label="TikTok">TT</a>
          <a href="#" aria-label="X">X</a>
          <a href="#" aria-label="WhatsApp">WA</a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============ FOOTER ============ -->
<footer>
  <div class="container">
    <div class="footer-grid">
      <div class="footer-about">
        <div class="footer-logo">
          <svg class="khatam-star" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3"><path d="M50 5 L61 39 L97 39 L68 60 L79 94 L50 73 L21 94 L32 60 L3 39 L39 39 Z"/></svg>
          <strong>Cedars &amp; Spice</strong>
        </div>
        <p>Authentic Arabic cuisine, served with warmth and tradition in the heart of Muscat.</p>
      </div>
      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="#about">Our Story</a></li>
          <li><a href="#categories">Menu</a></li>
          <li><a href="#reserve">Reservations</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Hours</h4>
        <ul>
          <li>Sat – Wed: 12PM – 12AM</li>
          <li>Thu – Fri: 12PM – 1AM</li>
          <li>Ramadan hours vary</li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Newsletter</h4>
        <p style="opacity:.65;font-size:.88rem;margin:0 0 10px;">Get seasonal menus &amp; offers first.</p>
        <form class="newsletter-form" id="newsletterForm">
          <input type="email" placeholder="Your email" required>
          <button type="submit">Join</button>
        </form>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; <span id="year"></span> Cedars &amp; Spice. All rights reserved.</span>
      <div class="legal-links">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
      </div>
    </div>
  </div>
</footer>

<button class="back-top" id="backTop" aria-label="Back to top">
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
</button>

<script src="script.js"></script>
</body>
</html>
