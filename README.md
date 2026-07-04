/* ============================================================
   CEDARS & SPICE — Design tokens
   Palette: Emerald #0E4B3A · Gold #C8A24A · Cream #F8F4EA
            White #FFFFFF · Charcoal #1F1F1F
   Display: Marcellus / Cormorant Garamond · Body: Tajawal
   Signature element: hand-drawn Islamic eight-point star (khatam)
   arch motif used as section dividers, frames and the loading seal.
   ============================================================ */
:root{
  --emerald:#0E4B3A;
  --emerald-deep:#083024;
  --gold:#C8A24A;
  --gold-light:#e8cf94;
  --cream:#F8F4EA;
  --white:#FFFFFF;
  --charcoal:#1F1F1F;
  --shadow: 0 20px 60px -20px rgba(14,75,58,.35);
  --radius: 22px;
  --ease: cubic-bezier(.22,1,.36,1);
}
[data-theme="dark"]{
  --cream:#15241d;
  --white:#0f1d16;
  --charcoal:#f2ede0;
  --emerald:#134e3c;
  --shadow: 0 20px 60px -20px rgba(0,0,0,.6);
}
*,*::before,*::after{box-sizing:border-box;}
html{scroll-behavior:smooth;}
body{
  margin:0;
  background:var(--cream);
  color:var(--charcoal);
  font-family:'Tajawal',sans-serif;
  font-weight:400;
  line-height:1.65;
  overflow-x:hidden;
  transition:background .4s var(--ease), color .4s var(--ease);
}
h1,h2,h3,h4{
  font-family:'Marcellus', serif;
  margin:0 0 .4em;
  color:var(--emerald);
  letter-spacing:.01em;
}
[data-theme="dark"] h1,[data-theme="dark"] h2,[data-theme="dark"] h3,[data-theme="dark"] h4{color:var(--gold-light);}
a{color:inherit;text-decoration:none;}
img{max-width:100%;display:block;}
button{font-family:inherit;cursor:pointer;border:none;background:none;}
.container{width:min(1180px, 92%);margin-inline:auto;}
.section{padding:110px 0;position:relative;}
.section-head{text-align:center;max-width:640px;margin:0 auto 60px;}
.eyebrow{
  display:inline-flex;align-items:center;gap:10px;
  color:var(--gold);
  font-family:'Cormorant Garamond',serif;
  font-style:italic;font-size:1.15rem;letter-spacing:.12em;
  text-transform:uppercase;margin-bottom:14px;
}
.eyebrow::before,.eyebrow::after{content:"";width:28px;height:1px;background:var(--gold);}
.section-head h2{font-size:clamp(2.1rem,3.5vw,3rem);}
.section-head p{color:var(--charcoal);opacity:.72;font-size:1.05rem;}

/* ---------- reveal-on-scroll ---------- */
.reveal{opacity:0;transform:translateY(34px);transition:opacity .9s var(--ease), transform .9s var(--ease);}
.reveal.in{opacity:1;transform:translateY(0);}
.reveal-scale{opacity:0;transform:scale(.92);transition:opacity .8s var(--ease), transform .8s var(--ease);}
.reveal-scale.in{opacity:1;transform:scale(1);}
@media (prefers-reduced-motion: reduce){
  .reveal,.reveal-scale,html{transition:none!important;scroll-behavior:auto;}
}

/* ---------- khatam star divider (signature element) ---------- */
.khatam-divider{display:flex;align-items:center;justify-content:center;gap:16px;margin:0 auto 44px;width:fit-content;}
.khatam-divider .line{width:60px;height:1px;background:linear-gradient(90deg,transparent,var(--gold));}
.khatam-divider .line.right{background:linear-gradient(90deg,var(--gold),transparent);}
.khatam-star{width:26px;height:26px;color:var(--gold);}

/* ============ LOADING SCREEN ============ */
#loader{
  position:fixed;inset:0;z-index:9999;background:var(--emerald-deep);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;
  transition:opacity .7s var(--ease), visibility .7s;
}
#loader.hidden{opacity:0;visibility:hidden;}
#loader .khatam-star{width:70px;height:70px;animation:spin-slow 3s linear infinite;color:var(--gold);}
#loader p{font-family:'Cormorant Garamond',serif;color:var(--gold-light);letter-spacing:.2em;text-transform:uppercase;font-size:.85rem;}
@keyframes spin-slow{to{transform:rotate(360deg);}}

/* ============ NAVIGATION ============ */
header.site-header{
  position:fixed;top:0;left:0;right:0;z-index:1000;
  padding:22px 0;transition:.4s var(--ease);
}
header.site-header.scrolled{
  padding:12px 0;background:rgba(248,244,234,.92);backdrop-filter:blur(10px);
  box-shadow:0 8px 30px -12px rgba(14,75,58,.2);
}
[data-theme="dark"] header.site-header.scrolled{background:rgba(15,29,22,.92);}
.nav-inner{display:flex;align-items:center;justify-content:space-between;}
.logo{display:flex;align-items:center;gap:10px;font-family:'Marcellus',serif;color:var(--emerald);}
[data-theme="dark"] .logo{color:var(--gold-light);}
.logo .khatam-star{width:30px;height:30px;color:var(--gold);}
.logo strong{font-size:1.3rem;letter-spacing:.03em;}
.logo span{display:block;font-family:'Cormorant Garamond',serif;font-style:italic;font-size:.72rem;color:var(--gold);letter-spacing:.1em;}
nav.main-nav{display:flex;align-items:center;gap:34px;}
nav.main-nav a{font-size:.92rem;letter-spacing:.03em;position:relative;padding:4px 0;}
nav.main-nav a::after{content:"";position:absolute;left:0;bottom:0;width:0;height:1.5px;background:var(--gold);transition:width .35s var(--ease);}
nav.main-nav a:hover::after{width:100%;}
.nav-actions{display:flex;align-items:center;gap:14px;}
.icon-btn{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid rgba(14,75,58,.25);transition:.3s;}
[data-theme="dark"] .icon-btn{border-color:rgba(232,207,148,.3);}
.icon-btn:hover{background:var(--emerald);border-color:var(--emerald);color:var(--cream);}
.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  padding:14px 30px;border-radius:100px;font-size:.9rem;letter-spacing:.05em;
  font-weight:500;transition:.35s var(--ease);white-space:nowrap;
}
.btn-gold{background:var(--gold);color:var(--emerald-deep);box-shadow:0 10px 30px -8px rgba(200,162,74,.55);}
.btn-gold:hover{transform:translateY(-3px);box-shadow:0 16px 34px -8px rgba(200,162,74,.7);}
.btn-outline{border:1.5px solid var(--gold);color:var(--gold);}
.btn-outline:hover{background:var(--gold);color:var(--emerald-deep);}
.btn-ghost-white{border:1.5px solid rgba(255,255,255,.6);color:#fff;}
.btn-ghost-white:hover{background:#fff;color:var(--emerald-deep);}
.hamburger{display:none;flex-direction:column;gap:5px;width:30px;}
.hamburger span{height:2px;background:var(--emerald);border-radius:2px;transition:.3s;}
[data-theme="dark"] .hamburger span{background:var(--gold-light);}

/* mobile nav */
.mobile-nav{
  position:fixed;top:0;right:0;height:100vh;width:min(320px,80%);
  background:var(--emerald-deep);z-index:1100;padding:100px 34px 40px;
  transform:translateX(100%);transition:transform .5s var(--ease);
  display:flex;flex-direction:column;gap:26px;
}
.mobile-nav.open{transform:translateX(0);}
.mobile-nav a{color:var(--cream);font-size:1.15rem;font-family:'Marcellus',serif;}
.mobile-nav .close-btn{position:absolute;top:28px;right:28px;color:var(--gold);font-size:1.6rem;}
.overlay-scrim{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:1050;opacity:0;visibility:hidden;transition:.4s;}
.overlay-scrim.show{opacity:1;visibility:visible;}

/* ============ HERO ============ */
.hero{
  position:relative;min-height:100vh;display:flex;align-items:center;justify-content:center;
  text-align:center;overflow:hidden;color:#fff;
  background:
    linear-gradient(180deg, rgba(8,48,36,.55), rgba(8,48,36,.85)),
    radial-gradient(circle at 20% 20%, rgba(200,162,74,.18), transparent 45%),
    linear-gradient(135deg,#0E4B3A,#083024 60%, #123c2f);
}
.hero-bg-pattern{
  position:absolute;inset:0;opacity:.14;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cg fill='none' stroke='%23C8A24A' stroke-width='1'%3E%3Cpath d='M60 4 L96 30 L96 90 L60 116 L24 90 L24 30 Z'/%3E%3Ccircle cx='60' cy='60' r='30'/%3E%3C/g%3E%3C/svg%3E");
  background-size:160px;
  animation:pattern-drift 40s linear infinite;
}
@keyframes pattern-drift{from{background-position:0 0;}to{background-position:400px 400px;}}
.hero-content{position:relative;z-index:2;padding-top:40px;}
.hero-arch{
  width:150px;height:180px;margin:0 auto 26px;
  border:2px solid var(--gold);
  border-radius:75px 75px 12px 12px;
  display:flex;align-items:center;justify-content:center;
  background:rgba(255,255,255,.05);
  animation:fade-in-down 1.1s var(--ease) both;
}
.hero-arch .khatam-star{width:56px;height:56px;color:var(--gold);}
.hero-content .arabic-name{
  font-family:'Cormorant Garamond',serif;font-style:italic;color:var(--gold-light);
  font-size:1.4rem;letter-spacing:.06em;margin-bottom:10px;
  animation:fade-in-up 1s .15s var(--ease) both;
}
.hero-content h1{
  color:#fff;font-size:clamp(2.6rem,7vw,5.2rem);line-height:1.05;margin-bottom:14px;
  animation:fade-in-up 1s .3s var(--ease) both;
}
.hero-content h1 em{color:var(--gold);font-style:normal;}
.hero-content .tagline{
  font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.35rem;color:var(--cream);
  opacity:.9;margin-bottom:38px;animation:fade-in-up 1s .45s var(--ease) both;
}
.hero-btns{display:flex;gap:18px;justify-content:center;flex-wrap:wrap;animation:fade-in-up 1s .6s var(--ease) both;}
@keyframes fade-in-up{from{opacity:0;transform:translateY(26px);}to{opacity:1;transform:translateY(0);}}
@keyframes fade-in-down{from{opacity:0;transform:translateY(-20px);}to{opacity:1;transform:translateY(0);}}
.scroll-cue{
  position:absolute;bottom:30px;left:50%;transform:translateX(-50%);
  color:var(--gold-light);display:flex;flex-direction:column;align-items:center;gap:8px;
  font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;z-index:2;
}
.scroll-cue .stick{width:1px;height:34px;background:linear-gradient(var(--gold),transparent);animation:cue-move 1.8s ease-in-out infinite;}
@keyframes cue-move{0%,100%{opacity:.3;}50%{opacity:1;}}

/* ============ ABOUT ============ */
.about-grid{display:grid;grid-template-columns:.95fr 1.05fr;gap:70px;align-items:center;}
.about-media{position:relative;}
.arch-frame{
  width:100%;aspect-ratio:4/5;border-radius:200px 200px 20px 20px;overflow:hidden;
  border:6px solid var(--white);box-shadow:var(--shadow);position:relative;
}
.placeholder-img{
  width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;
  background:linear-gradient(160deg,var(--emerald),#1c6b53);color:var(--gold-light);
  font-family:'Cormorant Garamond',serif;font-style:italic;text-align:center;padding:20px;
}
.placeholder-img .ph-icon{font-size:2.6rem;}
.about-media .gold-ring{
  position:absolute;top:-24px;right:-24px;width:120px;height:120px;border:1.5px solid var(--gold);
  border-radius:50%;z-index:-1;
}
.about-copy p{margin-bottom:18px;opacity:.85;}
.about-features{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:34px;}
.feature-item{display:flex;gap:14px;align-items:flex-start;}
.feature-icon{
  width:46px;height:46px;flex:none;border-radius:14px;background:var(--emerald);color:var(--gold-light);
  display:flex;align-items:center;justify-content:center;font-size:1.25rem;
}
[data-theme="dark"] .feature-icon{background:var(--gold);color:var(--emerald-deep);}
.feature-item h4{font-size:1rem;margin-bottom:2px;}
.feature-item p{font-size:.87rem;opacity:.7;margin:0;}

/* ============ CATEGORIES ============ */
.cat-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:22px;}
.cat-card{
  background:var(--white);border-radius:var(--radius);padding:34px 18px;text-align:center;
  box-shadow:0 10px 30px -18px rgba(14,75,58,.25);border:1px solid rgba(200,162,74,.15);
  transition:.4s var(--ease);cursor:pointer;position:relative;overflow:hidden;
}
.cat-card::before{
  content:"";position:absolute;inset:0;background:linear-gradient(160deg,var(--emerald),transparent 65%);
  opacity:0;transition:.4s;
}
.cat-card:hover{transform:translateY(-10px);box-shadow:0 20px 40px -14px rgba(14,75,58,.35);}
.cat-card:hover::before{opacity:1;}
.cat-card .emoji{font-size:2.4rem;margin-bottom:12px;display:block;position:relative;z-index:1;transition:.4s;}
.cat-card:hover .emoji{transform:scale(1.15) rotate(-6deg);}
.cat-card h4{font-size:.98rem;margin:0;position:relative;z-index:1;transition:.4s;}
.cat-card:hover h4{color:#fff;}

/* ============ MENU ============ */
.menu-controls{
  display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;
  background:var(--white);padding:18px 22px;border-radius:20px;box-shadow:0 10px 30px -18px rgba(14,75,58,.2);
  margin-bottom:50px;position:sticky;top:88px;z-index:50;
}
.search-wrap{position:relative;flex:1;min-width:220px;}
.search-wrap input{
  width:100%;padding:12px 16px 12px 42px;border-radius:100px;border:1.5px solid rgba(14,75,58,.15);
  background:var(--cream);font-family:inherit;font-size:.92rem;color:var(--charcoal);
}
.search-wrap input:focus{outline:2px solid var(--gold);}
.search-wrap svg{position:absolute;left:16px;top:50%;transform:translateY(-50%);width:16px;height:16px;color:var(--emerald);opacity:.6;}
.control-group{display:flex;gap:10px;flex-wrap:wrap;}
.control-group select{
  padding:11px 18px;border-radius:100px;border:1.5px solid rgba(14,75,58,.15);background:var(--cream);
  font-family:inherit;font-size:.86rem;color:var(--charcoal);
}
.menu-category{margin-bottom:70px;scroll-margin-top:180px;}
.menu-category-head{display:flex;align-items:center;gap:16px;margin-bottom:30px;}
.menu-category-head .num{font-family:'Cormorant Garamond',serif;font-style:italic;color:var(--gold);font-size:1.1rem;}
.menu-category-head h3{margin:0;font-size:1.7rem;}
.menu-category-head .rule{flex:1;height:1px;background:linear-gradient(90deg,rgba(200,162,74,.5),transparent);}
.menu-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px;}
.menu-item{
  background:var(--white);border-radius:20px;overflow:hidden;box-shadow:0 10px 26px -18px rgba(14,75,58,.3);
  border:1px solid rgba(200,162,74,.12);transition:.4s var(--ease);display:flex;flex-direction:column;
}
.menu-item:hover{transform:translateY(-6px);box-shadow:0 18px 36px -16px rgba(14,75,58,.4);}
.menu-item .thumb{
  height:150px;position:relative;background:linear-gradient(150deg,var(--emerald),#1b6a53);
  display:flex;align-items:center;justify-content:center;font-size:2.1rem;
}
.menu-item .badge{
  position:absolute;top:12px;left:12px;background:var(--gold);color:var(--emerald-deep);
  font-size:.68rem;letter-spacing:.06em;padding:5px 12px;border-radius:100px;font-weight:700;
  text-transform:uppercase;
}
.fav-btn{
  position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;
  background:rgba(255,255,255,.9);display:flex;align-items:center;justify-content:center;
  transition:.3s;color:#c74848;font-size:1.05rem;
}
.fav-btn:hover{transform:scale(1.15);}
.fav-btn.active{background:var(--gold);color:#fff;}
.menu-item .body{padding:20px 20px 22px;flex:1;display:flex;flex-direction:column;}
.menu-item .top-row{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:6px;}
.menu-item h4{font-size:1.08rem;margin:0;}
.menu-item .price{font-family:'Cormorant Garamond',serif;font-weight:600;color:var(--gold);font-size:1.15rem;white-space:nowrap;}
.menu-item .desc{font-size:.85rem;opacity:.7;margin:0 0 12px;}
.menu-item .expand-btn{
  font-size:.78rem;color:var(--emerald);border:1px solid rgba(14,75,58,.25);border-radius:100px;
  padding:6px 14px;align-self:flex-start;margin-top:auto;transition:.3s;
}
[data-theme="dark"] .menu-item .expand-btn{color:var(--gold-light);border-color:rgba(232,207,148,.3);}
.menu-item .expand-btn:hover{background:var(--emerald);color:#fff;}
.menu-item .ingredients{
  max-height:0;overflow:hidden;transition:max-height .45s var(--ease), margin .45s var(--ease);
  font-size:.8rem;opacity:.75;border-top:1px dashed rgba(14,75,58,.2);margin-top:0;
}
.menu-item.expanded .ingredients{max-height:140px;margin-top:12px;padding-top:12px;}
.no-results{text-align:center;padding:60px 20px;opacity:.6;font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.2rem;}

/* ============ SIGNATURE DISHES ============ */
.sig-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:20px;}
.sig-card{
  position:relative;border-radius:24px;overflow:hidden;aspect-ratio:3/4;
  background:linear-gradient(160deg,var(--emerald-deep),var(--emerald));
  box-shadow:0 10px 30px -16px rgba(14,75,58,.4);transition:.5s var(--ease);
}
.sig-card:hover{transform:translateY(-10px) scale(1.02);box-shadow:0 0 50px -6px rgba(200,162,74,.55);}
.sig-card .star-mark{position:absolute;top:16px;right:16px;color:var(--gold);width:26px;height:26px;opacity:.85;}
.sig-card .content{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;}
.sig-card .icon{font-size:2.8rem;margin-bottom:14px;transition:.5s;}
.sig-card:hover .icon{transform:scale(1.15);}
.sig-card h4{color:#fff;font-size:1.05rem;margin-bottom:6px;}
.sig-card p{color:var(--gold-light);font-family:'Cormorant Garamond',serif;font-style:italic;font-size:.85rem;margin:0;}
.sig-card::after{
  content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 20%, rgba(200,162,74,.25), transparent 60%);
  opacity:0;transition:.5s;
}
.sig-card:hover::after{opacity:1;}

/* ============ RESERVATION ============ */
.reserve-section{
  background:linear-gradient(160deg,var(--emerald-deep),var(--emerald));color:#fff;position:relative;overflow:hidden;
}
.reserve-section::before{
  content:"";position:absolute;inset:0;opacity:.08;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cpath d='M50 2 L96 50 L50 98 L4 50 Z' fill='none' stroke='%23C8A24A'/%3E%3C/svg%3E");
  background-size:120px;
}
.reserve-section .section-head h2, .reserve-section .section-head p{color:#fff;}
.reserve-section .section-head p{opacity:.75;}
.reserve-form{
  position:relative;z-index:1;max-width:820px;margin:0 auto;background:rgba(255,255,255,.06);
  border:1px solid rgba(200,162,74,.3);border-radius:28px;padding:44px;backdrop-filter:blur(6px);
}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;}
.form-field{display:flex;flex-direction:column;gap:8px;}
.form-field.full{grid-column:1/-1;}
.form-field label{font-size:.8rem;letter-spacing:.05em;color:var(--gold-light);text-transform:uppercase;}
.form-field input,.form-field textarea,.form-field select{
  background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.25);border-radius:12px;
  padding:13px 16px;color:#fff;font-family:inherit;font-size:.95rem;
}
.form-field input::placeholder,.form-field textarea::placeholder{color:rgba(255,255,255,.45);}
.form-field input:focus,.form-field textarea:focus,.form-field select:focus{outline:none;border-color:var(--gold);}
.form-field select option{color:#111;}
.reserve-form .btn{width:100%;margin-top:8px;justify-self:stretch;}
.form-field.full textarea{resize:vertical;min-height:90px;}

/* success popup */
.popup-scrim{position:fixed;inset:0;background:rgba(8,48,36,.7);z-index:2000;display:flex;align-items:center;justify-content:center;opacity:0;visibility:hidden;transition:.4s;}
.popup-scrim.show{opacity:1;visibility:visible;}
.popup-card{
  background:var(--white);border-radius:26px;padding:50px 40px;text-align:center;max-width:420px;width:88%;
  transform:scale(.85);transition:.45s var(--ease);box-shadow:var(--shadow);
}
.popup-scrim.show .popup-card{transform:scale(1);}
.popup-card .khatam-star{width:52px;height:52px;color:var(--gold);margin:0 auto 16px;}
.popup-card h3{margin-bottom:10px;}
.popup-card p{opacity:.7;margin-bottom:26px;font-size:.92rem;}

/* ============ REVIEWS ============ */
.review-slider{position:relative;max-width:760px;margin:0 auto;}
.review-track{overflow:hidden;}
.review-slides{display:flex;transition:transform .6s var(--ease);}
.review-slide{flex:0 0 100%;padding:10px;}
.review-card{
  background:var(--white);border-radius:24px;padding:44px;text-align:center;box-shadow:0 14px 40px -20px rgba(14,75,58,.3);
}
.stars{color:var(--gold);font-size:1.2rem;letter-spacing:3px;margin-bottom:18px;}
.review-avatar{
  width:66px;height:66px;border-radius:50%;margin:0 auto 18px;background:linear-gradient(160deg,var(--emerald),#1c6b53);
  display:flex;align-items:center;justify-content:center;color:var(--gold-light);font-family:'Marcellus',serif;font-size:1.3rem;
}
.review-card p.quote{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.2rem;margin-bottom:18px;opacity:.9;}
.review-card .name{font-weight:700;font-family:'Marcellus',serif;color:var(--emerald);}
[data-theme="dark"] .review-card .name{color:var(--gold-light);}
.review-card .loc{font-size:.82rem;opacity:.6;}
.review-nav{display:flex;justify-content:center;gap:20px;margin-top:26px;align-items:center;}
.review-dots{display:flex;gap:8px;}
.review-dots span{width:8px;height:8px;border-radius:50%;background:rgba(14,75,58,.25);transition:.3s;}
.review-dots span.active{background:var(--gold);width:22px;border-radius:8px;}
.review-arrow{width:42px;height:42px;border-radius:50%;border:1.5px solid var(--gold);display:flex;align-items:center;justify-content:center;color:var(--gold);transition:.3s;}
.review-arrow:hover{background:var(--gold);color:#fff;}

/* ============ GALLERY ============ */
.masonry{columns:4 260px;column-gap:20px;}
.masonry-item{
  break-inside:avoid;margin-bottom:20px;border-radius:18px;overflow:hidden;position:relative;cursor:pointer;
  box-shadow:0 10px 24px -16px rgba(14,75,58,.3);
}
.masonry-item .placeholder-img{transition:.5s var(--ease);}
.masonry-item:hover .placeholder-img{transform:scale(1.08);}
.masonry-item .overlay{
  position:absolute;inset:0;background:linear-gradient(to top, rgba(8,48,36,.8), transparent 55%);
  display:flex;align-items:flex-end;padding:16px;opacity:0;transition:.4s;
}
.masonry-item:hover .overlay{opacity:1;}
.masonry-item .overlay span{color:#fff;font-family:'Cormorant Garamond',serif;font-style:italic;}
.lightbox{position:fixed;inset:0;background:rgba(8,48,36,.92);z-index:2000;display:flex;align-items:center;justify-content:center;opacity:0;visibility:hidden;transition:.4s;}
.lightbox.show{opacity:1;visibility:visible;}
.lightbox-inner{width:min(600px,86%);aspect-ratio:4/3;border-radius:20px;overflow:hidden;position:relative;}
.lightbox-close{position:absolute;top:-50px;right:0;color:var(--gold-light);font-size:1.6rem;}

/* ============ CHEF ============ */
.chef-grid{display:grid;grid-template-columns:.8fr 1.2fr;gap:60px;align-items:center;}
.chef-media{position:relative;}
.chef-media .arch-frame{aspect-ratio:3/4;}
.chef-quote{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.4rem;color:var(--emerald);margin-bottom:20px;}
[data-theme="dark"] .chef-quote{color:var(--gold-light);}
.chef-name{font-size:1.05rem;font-weight:700;}
.chef-role{color:var(--gold);font-size:.85rem;text-transform:uppercase;letter-spacing:.08em;margin-bottom:20px;}

/* ============ FAQ ============ */
.faq-list{max-width:780px;margin:0 auto;}
.faq-item{border-bottom:1px solid rgba(14,75,58,.15);}
.faq-q{
  display:flex;justify-content:space-between;align-items:center;padding:22px 4px;font-family:'Marcellus',serif;
  font-size:1.05rem;color:var(--emerald);
}
[data-theme="dark"] .faq-q{color:var(--gold-light);}
.faq-q .plus{transition:.35s var(--ease);color:var(--gold);font-size:1.3rem;}
.faq-item.open .plus{transform:rotate(135deg);}
.faq-a{max-height:0;overflow:hidden;transition:max-height .45s var(--ease);}
.faq-item.open .faq-a{max-height:200px;}
.faq-a p{padding:0 4px 22px;opacity:.75;font-size:.94rem;}

/* ============ CONTACT ============ */
.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:stretch;}
.map-placeholder{
  border-radius:24px;overflow:hidden;min-height:380px;background:linear-gradient(160deg,#dfe9e3,#c9dcd2);
  display:flex;align-items:center;justify-content:center;position:relative;
}
[data-theme="dark"] .map-placeholder{background:linear-gradient(160deg,#16281f,#0f1d16);}
.map-placeholder .pin{color:var(--emerald);font-size:2.4rem;}
[data-theme="dark"] .map-placeholder .pin{color:var(--gold);}
.contact-info{display:flex;flex-direction:column;gap:22px;}
.contact-card{
  background:var(--white);border-radius:18px;padding:22px 26px;display:flex;gap:18px;align-items:flex-start;
  box-shadow:0 10px 26px -18px rgba(14,75,58,.25);
}
.contact-card .ic{
  width:44px;height:44px;border-radius:12px;background:var(--emerald);color:var(--gold-light);
  display:flex;align-items:center;justify-content:center;font-size:1.15rem;flex:none;
}
.contact-card h4{margin:0 0 4px;font-size:.95rem;}
.contact-card p{margin:0;font-size:.87rem;opacity:.75;}
.social-row{display:flex;gap:12px;margin-top:6px;}
.social-row a{
  width:42px;height:42px;border-radius:50%;border:1.5px solid var(--gold);display:flex;align-items:center;justify-content:center;
  color:var(--gold);transition:.3s;
}
.social-row a:hover{background:var(--gold);color:#fff;transform:translateY(-4px);}

/* ============ FOOTER ============ */
footer{background:var(--emerald-deep);color:var(--cream);padding:80px 0 30px;}
.footer-grid{display:grid;grid-template-columns:1.3fr 1fr 1fr 1.2fr;gap:50px;margin-bottom:60px;}
.footer-logo{display:flex;align-items:center;gap:10px;margin-bottom:16px;}
.footer-logo .khatam-star{width:28px;height:28px;color:var(--gold);}
.footer-logo strong{font-family:'Marcellus',serif;font-size:1.2rem;color:#fff;}
.footer-col h4{color:var(--gold-light);font-size:.95rem;margin-bottom:18px;text-transform:uppercase;letter-spacing:.06em;}
.footer-col ul{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:12px;}
.footer-col a{opacity:.75;font-size:.9rem;transition:.3s;}
.footer-col a:hover{opacity:1;color:var(--gold);}
.footer-about p{opacity:.65;font-size:.9rem;max-width:280px;}
.newsletter-form{display:flex;gap:0;margin-top:6px;border-radius:100px;overflow:hidden;border:1px solid rgba(200,162,74,.35);}
.newsletter-form input{flex:1;background:transparent;border:none;padding:12px 18px;color:#fff;font-family:inherit;}
.newsletter-form input::placeholder{color:rgba(255,255,255,.4);}
.newsletter-form button{background:var(--gold);color:var(--emerald-deep);padding:0 20px;font-size:.85rem;font-weight:700;}
.footer-bottom{
  border-top:1px solid rgba(255,255,255,.1);padding-top:26px;display:flex;justify-content:space-between;
  flex-wrap:wrap;gap:14px;font-size:.82rem;opacity:.6;
}
.footer-bottom .legal-links{display:flex;gap:22px;}

/* ============ BACK TO TOP ============ */
.back-top{
  position:fixed;bottom:28px;right:28px;width:50px;height:50px;border-radius:50%;background:var(--emerald);
  color:var(--gold-light);display:flex;align-items:center;justify-content:center;z-index:900;box-shadow:var(--shadow);
  opacity:0;visibility:hidden;transform:translateY(14px);transition:.4s var(--ease);
}
.back-top.show{opacity:1;visibility:visible;transform:translateY(0);}
.back-top:hover{background:var(--gold);color:var(--emerald-deep);}

/* counters */
.stats-row{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:60px;text-align:center;}
.stat h3{font-size:2.6rem;color:var(--gold);margin-bottom:4px;}
.stat p{margin:0;font-size:.85rem;letter-spacing:.05em;text-transform:uppercase;opacity:.6;}

/* ============ RESPONSIVE ============ */
@media (max-width:1080px){
  .cat-grid{grid-template-columns:repeat(3,1fr);}
  .sig-grid{grid-template-columns:repeat(3,1fr);}
  .footer-grid{grid-template-columns:1fr 1fr;}
}
@media (max-width:900px){
  nav.main-nav,.nav-actions .btn-outline{display:none;}
  .hamburger{display:flex;}
  .about-grid,.chef-grid,.contact-grid{grid-template-columns:1fr;}
  .form-grid{grid-template-columns:1fr;}
  .stats-row{grid-template-columns:1fr 1fr;}
  .masonry{columns:2 200px;}
}
@media (max-width:640px){
  .section{padding:80px 0;}
  .cat-grid{grid-template-columns:repeat(2,1fr);}
  .sig-grid{grid-template-columns:repeat(2,1fr);}
  .footer-grid{grid-template-columns:1fr;}
  .masonry{columns:1 100%;}
  .menu-controls{position:static;}
  .review-card{padding:30px 22px;}
  .reserve-form{padding:28px 22px;}
}
