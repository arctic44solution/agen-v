"use client";
import { useState, useEffect, useRef } from "react";
import IntroAnimation from './IntroAnimation'
/* ─────────────── EXACT COLORS from video ───────────────
   Nav/Footer bg:  #0e1c21  (very dark teal-black)
   Hero bg:        #112028  (dark teal with diagonal lines)
   Yellow:         #f5c100  (golden yellow - Novular brand)
   Yellow hover:   #e0b000
   White section:  #ffffff
   Light/stats:    #f0ede6  (warm off-white with triangle pattern)
   Body text dark: #1a1a2e  (near-black)
   Gray text:      #6b7280
   Card border:    rgba(255,255,255,0.08)
   Services cards: #ffffff  on top of dark bg
   ──────────────────────────────────────────────────── */

/* ── Animated counter ── */
function useCounter(target: number, duration = 1800, active = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const raf = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setVal(Math.round(p * target));
      if (p < 1) requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, [active, target, duration]);
  return val;
}

/* ── Ticker ── */
const TICKER = [
  "Web Development","UI/UX Design","Digital Marketing",
  "E-Commerce Solutions","Mobile App Development","SEO Optimization",
  "Content Creation","Cloud & Hosting Solutions","IT Consulting & Support",
  "Branding & Identity Design",
];

/* ── Hero slides ── */
const SLIDES = [
  {
    sub: "Smart strategies, creative design, and cutting-edge technology to take your business further.",
    line1: "Empowering Brands",
    line2: "in the",
    highlight: "Digital Era",
    video: "/assets/videos/hero1.mp4",
  },
  {
    sub: "We craft digital experiences that inspire growth, engagement, and long-lasting success.",
    line1: "Innovation Meets",
    line2: "",
    highlight: "Impact",
    video: "/assets/videos/hero2.mp4",
  },
  {
    sub: "From strategy to execution — we turn your vision into a powerful digital reality.",
    line1: "Your Vision.",
    line2: "Our",
    highlight: "Expertise.",
    video: "/assets/videos/hero3.mp4",
  },
];

/* ── Case Studies ── */
const CASE_STUDIES = [
  {
    video: "/assets/videos/hero1.mp4",
    title: "E-Commerce Redesign for FashionHub",
    desc: "Redesigned the full shopping experience, resulting in a 42% increase in conversions and 3x faster load times.",
    tag: "Web Development",
  },
  {
    video: "/assets/videos/hero2.mp4",
    title: "SEO Campaign for MediCare Clinic",
    desc: "Implemented a targeted SEO strategy that pushed the brand to #1 on Google within 4 months, driving 5x organic traffic.",
    tag: "Digital Marketing",
  },
  {
    video: "/assets/videos/hero3.mp4",
    title: "Mobile App for LogiTrack",
    desc: "Built a cross-platform logistics tracking app used by 10,000+ drivers, reducing delivery errors by 60%.",
    tag: "Mobile App",
  },
  {
    video: "/assets/videos/hero4.mp4",
    title: "Brand Identity for NovaBrew Coffee",
    desc: "Created a full brand identity from scratch — logo, packaging, and guidelines — that launched the brand into 3 new markets.",
    tag: "Branding",
  },
  {
    video: "/assets/videos/hero5.mp4",
    title: "Cloud Migration for FinEdge Solutions",
    desc: "Migrated legacy infrastructure to AWS, cutting operational costs by 35% and achieving 99.9% uptime.",
    tag: "Cloud & Hosting",
  },
];

/* ── Services ── */
const SERVICES = [
  {
    img: "/assets/img/img1.png",
    title: "Web Design & Development",
    desc: "We craft visually stunning, user-friendly, and responsive websites that not only look great but also deliver seamless functionality across all devices.",
  },
  {
    img: "/assets/img/img2.png",
    title: "E-Commerce Solutions",
    desc: "From sleek online stores to powerful sales platforms, we build customized e-commerce solutions that maximize conversions and simplify customer journeys.",
  },
  {
    img: "/assets/img/img3.png",
    title: "Mobile App Development",
    desc: "We design and develop intuitive mobile applications for iOS and Android that enhance user engagement and bring your ideas to life.",
  },
  {
    img: "/assets/img/img4.png",
    title: "Digital Marketing",
    desc: "Our data-driven strategies in SEO, SEM, social media, and content marketing help your brand reach the right audience and achieve measurable growth.",
  },
  {
    img: "/assets/img/img5.png",
    title: "Branding & Identity Design",
    desc: "We create unique brand identities — from logos to full brand guidelines — that reflect your business values and leave a lasting impression.",
  },
  {
    img: "/assets/img/img6.png",
    title: "UI/UX Design",
    desc: "Our design approach focuses on delivering engaging, user-centric digital experiences that increase usability and customer satisfaction.",
  },
  {
    img: "/assets/img/img7.png",
    title: "SEO Optimization",
    desc: "We optimize your online presence with proven SEO strategies to improve search rankings, drive traffic, and boost visibility.",
  },
  {
    img: "/assets/img/img8.png",
    title: "Content Creation",
    desc: "From engaging blogs to professional copywriting and multimedia assets, we deliver content that builds trust and strengthens your brand voice.",
  },
  {
    img: "/assets/img/img9.png",
    title: "Cloud & Hosting Solutions",
    desc: "We provide secure, scalable, and high-performance hosting and cloud services to keep your digital assets running smoothly.",
  },
  {
    img: "/assets/img/img10.png",
    title: "IT Consulting & Support",
    desc: "Our experts guide you through digital transformation with tailored consulting, ongoing support, and technology solutions to keep you ahead of the curve.",
  },
];

export default function NovularHome() {
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [statsOn, setStatsOn] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  const c1 = useCounter(90, 1600, statsOn);
  const c2 = useCounter(60, 1600, statsOn);
  const c3 = useCounter(30, 1600, statsOn);
  const c4 = useCounter(3, 800, statsOn);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 5);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setStatsOn(true); },
      { threshold: 0.2 }
    );
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  const NAV = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Our Services", href: "#services" },
    { label: "Case Studies", href: "#case-studies" },
    { label: "Why Choose Us", href: "#why" },
    { label: "Contact Us", href: "#contact" },
  ];

  return (
    <>
      {!introDone && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999 }}>
          <IntroAnimation onComplete={() => setIntroDone(true)} />
        </div>
      )}
      {/* ── Google Fonts: Nunito Sans (matches the video perfectly) ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800;900&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body {
          font-family: 'Nunito Sans', sans-serif;
          background: #f4f7f9;
          color: #1a1a2e;
          overflow-x: hidden;
          max-width: 100vw;
        }
        #__next, main { overflow-x: hidden; max-width: 100vw; }

        /* ──── NAVBAR ──── */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 200;
          height: 78px;
          background: #1a2e3a;
          display: flex; align-items: center;
          padding: 0 48px;
          border-bottom: 1px solid rgba(0,0,0,0.08);
          transition: box-shadow .3s;
        }
        .nav.scrolled { box-shadow: 0 2px 24px rgba(0,0,0,.12); }

        /* Logo */
        .logo { display: flex; align-items: center; gap: 8px; text-decoration: none; flex-shrink: 0; }
        .logo-arrow {
          width: 28px; height: 28px;
          background: #f5c100;
          clip-path: polygon(0 0, 55% 0, 100% 50%, 55% 100%, 0 100%, 45% 50%);
        }
        .logo-text {
          color: #ffffff; font-size: 20px; font-weight: 900;
          letter-spacing: 2.5px; font-family: 'Nunito Sans', sans-serif;
        }

        /* Nav links */
        .nav-links {
          display: flex; gap: 40px; list-style: none;
          margin: 0 auto; padding: 0 40px;
        }
        .nav-links a {
          color: rgba(255,255,255,.55);
          text-decoration: none; font-size: 15px; font-weight: 600;
          transition: color .2s;
        }
        .nav-links a:hover { color: #f5c100; }

        /* Phone CTA */
        .nav-cta { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
        .nav-cta-icon {
          width: 38px; height: 38px; background: #f5c100; border-radius: 4px;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px;
        }
        .nav-cta-text .label { color: rgba(255,255,255,.55); font-size: 12px; font-weight: 600; }
        .nav-cta-text .phone { color: #fff; font-size: 16px; font-weight: 800; }

        /* Hamburger */
        .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; margin-left: auto; }
        .hamburger span { display: block; width: 22px; height: 2px; background: #fff; border-radius: 2px; }

        /* Mobile menu */
        .mobile-nav {
          display: none; position: fixed; top: 78px; left: 0; right: 0; z-index: 199;
          background: #ffffff; flex-direction: column; padding: 16px 32px 24px;
          border-top: 1px solid rgba(0,0,0,.08);
          box-shadow: 0 8px 24px rgba(0,0,0,.1);
        }
        .mobile-nav.open { display: flex; }
        .mobile-nav a {
          color: #1a1a2e; text-decoration: none; font-size: 16px; font-weight: 600;
          padding: 12px 0; border-bottom: 1px solid rgba(0,0,0,.07);
        }

        /* ──── HERO ──── */
        .hero {
          position: relative; height: 100vh; min-height: 640px;
          display: flex; align-items: center; overflow: hidden;
          padding-top: 78px;
          background: #d6eaf5;
        }

        /* diagonal lines overlay — exact match */
        .hero::before {
          content: '';
          position: absolute; inset: 0; z-index: 1;
          background-image: repeating-linear-gradient(
            -45deg,
            transparent 0px,
            transparent 18px,
            rgba(0,0,0,.03) 18px,
            rgba(0,0,0,.03) 19px
          );
        }

        .hero-bg {
          position: absolute; inset: 0; z-index: 0;
        }
        .hero-bg video {
          position: absolute; right: 0; top: 0;
          width: 78%; height: 100%; object-fit: cover; object-position: center top;
        }
        /* light gradient left-to-right over image */
        .hero-bg::after {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(
            to right,
            #d6eaf5 28%,
            rgba(214,234,245,.82) 46%,
            rgba(214,234,245,.2) 60%
          );
        }

        /* Yellow diamond top-right */
        .hero-diamond {
          position: absolute; top: 0; right: 0; z-index: 3;
          width: 220px; height: 220px;
          background: #f5c100;
          clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
          opacity: .9;
          transform: translate(30%, -30%);
        }

        .hero-content {
          position: relative; z-index: 4;
          padding-left: 40px; max-width: 780px;
        }
        .hero-sub {
          color: #c49a00; font-size: 15px; font-weight: 600;
          margin-bottom: 22px; line-height: 1.5;
        }
        .hero-h1 {
          font-size: clamp(48px, 6.5vw, 86px);
          font-weight: 900; color: #1a1a2e; line-height: 1.07;
          margin-bottom: 0;
        }
        /* the light pill that wraps "Digital Era" etc */
        .hero-pill {
          display: inline-flex; align-items: center; gap: 12px;
          background: #1a1a2e; border-radius: 60px;
          padding: 6px 22px 6px 8px;
          margin-top: 10px;
        }
        .hero-pill-text { color: #f5c100; }

        /* diagonal arrow + dot decorations */
        .hero-deco {
          position: absolute; left: 80px; bottom: 80px; z-index: 4;
          display: flex; flex-direction: column; gap: 12px;
        }
        .hero-arrow-icon {
          color: #f5c100; font-size: 32px; font-weight: 900; line-height: 1;
        }
        .hero-dot-icon {
          width: 14px; height: 14px; background: rgba(0,0,0,.25); border-radius: 2px;
        }

        /* Slide dots bottom-right */
        .hero-dots {
          position: absolute; bottom: 28px; right: 48px; z-index: 4;
          display: flex; gap: 10px;
        }
        .hero-dot {
          width: 11px; height: 11px; border-radius: 50%;
          border: 2px solid rgba(0,0,0,.4);
          background: transparent; cursor: pointer; transition: background .3s;
        }
        .hero-dot.active { background: #1a1a2e; }

        /* ──── TICKER ──── */
        .ticker {
          background: #f5c100; overflow: hidden;
          padding: 17px 0; white-space: nowrap;
        }
        .ticker-track { display: inline-flex; animation: ticker 28s linear infinite; }
        .ticker-item {
          display: inline-flex; align-items: center; gap: 18px;
          font-size: 16px; font-weight: 700; color: #1a1a2e;
          padding: 0 28px;
        }
        .ticker-star { color: rgba(0,0,0,.35); font-size: 18px; }
        @keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }

        /* ──── SECTION HELPERS ──── */
        .section-label {
          display: flex; align-items: center; gap: 8px;
          color: #f5c100; font-size: 12px; font-weight: 800;
          letter-spacing: 2.5px; text-transform: uppercase; margin-bottom: 18px;
        }
        .section-label::before { content: "❮ ❮ ❮"; font-size: 10px; letter-spacing: 1px; }
        .section-label::after  { content: "❯ ❯ ❯"; font-size: 10px; letter-spacing: 1px; }

        /* ──── ABOUT ──── */
        .about { padding: 90px 0 90px; background: #fff; }
        .about-inner {
          max-width: 1440px; margin: 0 auto; padding: 0 80px;
          display: grid; grid-template-columns: minmax(0,420px) 1fr minmax(0,420px); gap: 40px;
          align-items: start;
        }

        .about-img-wrap { position: relative; }
        .about-img {
          width: 100%; height: 460px; object-fit: cover;
          filter: grayscale(100%) brightness(.75) sepia(.2) hue-rotate(155deg) saturate(1.3);
          display: block;
        }
        .badge-50 {
          position: absolute; bottom: -24px; right: -24px;
          background: #1a3a4a; border: 2px solid #f5c100;
          padding: 16px 22px; display: flex; align-items: center; gap: 14px;
          z-index: 5;
        }
        .badge-50 .b-icon { color: #f5c100; font-size: 28px; }
        .badge-50 .b-num { color: #f5c100; font-size: 28px; font-weight: 900; line-height: 1; }
        .badge-50 .b-label { color: rgba(255,255,255,.75); font-size: 13px; font-weight: 600; }

        .about-center { text-align: center; padding: 0 20px; }
        .about-icon-btn {
          width: 70px; height: 70px; background: #1a3a4a; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 20px; cursor: pointer;
        }
        .about-icon-btn svg { width: 28px; height: 28px; }
        .about-h2 {
          font-size: clamp(34px, 4vw, 54px); font-weight: 900;
          color: #1a1a2e; line-height: 1.12; margin-bottom: 22px;
        }
        .about-yellow-sub {
          color: #f5c100; font-size: 17px; font-weight: 800;
          margin-bottom: 20px; line-height: 1.5;
        }
        .about-body {
          color: #5a6474; font-size: 15.5px; line-height: 1.75;
          text-align: center; margin-bottom: 32px;
        }
        .btn-yellow {
          display: inline-block; background: #f5c100; color: #1a1a2e;
          padding: 15px 44px; font-size: 16px; font-weight: 800;
          text-decoration: none; cursor: pointer; border: none;
          transition: background .2s, transform .2s;
        }
        .btn-yellow:hover { background: #e0b000; transform: translateY(-2px); }

        /* ──── SERVICES DARK ──── */
        .services-dark {
          background: #e8f2f8;
          position: relative; overflow: hidden;
        }
        /* subtle crosshatch */
        .services-dark::before {
          content: '';
          position: absolute; inset: 0;
          background-image: repeating-linear-gradient(
            -45deg,
            transparent 0, transparent 20px,
            rgba(0,0,0,.02) 20px, rgba(0,0,0,.02) 21px
          );
        }
        .services-header {
          position: relative; z-index: 1;
          max-width: 1440px; margin: 0 auto; padding: 80px 80px 0;
          display: flex; justify-content: space-between; align-items: flex-end;
        }
        .services-h2 {
          font-size: clamp(32px, 3.8vw, 50px); font-weight: 900;
          color: #1a1a2e; line-height: 1.12; max-width: 560px;
        }
        .btn-yellow-contact {
          background: #f5c100; color: #1a1a2e; padding: 16px 40px;
          font-size: 16px; font-weight: 800; border: none; cursor: pointer;
          flex-shrink: 0; transition: background .2s;
        }
        .btn-yellow-contact:hover { background: #e0b000; }

        /* Service cards WHITE on dark */
        .services-cards-wrap {
          max-width: 1440px; margin: 0 auto; padding: 0 80px 80px;
          position: relative; z-index: 1;
        }
        .services-grid {
          display: grid; grid-template-columns: repeat(5, minmax(0,1fr));
          background: rgba(0,0,0,.05);
          border: 1px solid rgba(0,0,0,.08);
          margin-top: 50px;
        }
        .svc-card {
          background: #ffffff; padding: 40px 28px 36px;
          border-right: 1px solid rgba(0,0,0,.07);
          border-bottom: 1px solid rgba(0,0,0,.07);
          transition: background .25s, box-shadow .25s;
        }
        .svc-card:hover { background: #f0f8ff; box-shadow: 0 4px 20px rgba(0,0,0,.08); }
        .svc-card img {
          width: 120px; height: 120px; object-fit: contain;
          margin-bottom: 20px; display: block;
          transition: transform .3s ease;
        }

        .svc-card:hover img {
          transform: translateY(-6px);
        }
        .svc-title { font-size: 17px; font-weight: 800; color: #1a1a2e; margin-bottom: 12px; line-height: 1.3; }
        .svc-desc { font-size: 13.5px; color: #6b7280; line-height: 1.72; }

        /* ──── CASE STUDIES ──── */
        .case-studies {
          background: #ddeef7;
          padding: 90px 0 90px;
          position: relative; overflow: hidden;
        }
        .case-studies::before {
          content: '';
          position: absolute; inset: 0;
          background-image: repeating-linear-gradient(
            -45deg,
            transparent 0, transparent 20px,
            rgba(0,0,0,.02) 20px, rgba(0,0,0,.02) 21px
          );
        }
        .cs-inner { position: relative; z-index: 1; }
        .cs-header { margin-bottom: 48px; padding-left: 110px; }
        .cs-scroll-wrap {
          overflow-x: auto; overflow-y: hidden;
          padding: 0 110px 32px;
          scrollbar-width: thin;
          scrollbar-color: #f5c100 rgba(0,0,0,.08);
        }
        .cs-scroll-wrap::-webkit-scrollbar { height: 4px; }
        .cs-scroll-wrap::-webkit-scrollbar-track { background: rgba(0,0,0,.06); }
        .cs-scroll-wrap::-webkit-scrollbar-thumb { background: #f5c100; border-radius: 2px; margin: 0 40px; }
        .cs-list {
          display: flex; flex-direction: row; gap: 24px;
          width: max-content;
        }
        .cs-item {
          width: 320px; flex-shrink: 0;
          display: flex; flex-direction: column;
          background: #ffffff;
          border: 1px solid rgba(0,0,0,.1);
          overflow: hidden;
          transition: border-color .3s, box-shadow .3s;
        }
        .cs-item:hover { border-color: #f5c100; box-shadow: 0 8px 28px rgba(0,0,0,.12); }
        .cs-video-wrap {
          height: 200px; overflow: hidden; flex-shrink: 0;
        }
        .cs-video-wrap video {
          width: 100%; height: 100%; object-fit: cover;
          filter: brightness(.75);
          transition: filter .4s, transform .4s;
        }
        .cs-item:hover .cs-video-wrap video {
          filter: brightness(.95);
          transform: scale(1.04);
        }
        .cs-content {
          padding: 28px 26px 24px;
          display: flex; flex-direction: column; flex: 1;
        }
        .cs-tag {
          display: inline-block;
          background: #f5c100; color: #1a1a2e;
          font-size: 10px; font-weight: 800;
          letter-spacing: 1.5px; text-transform: uppercase;
          padding: 4px 10px; margin-bottom: 14px;
          width: fit-content;
        }
        .cs-title {
          font-size: 17px; font-weight: 900; color: #1a1a2e;
          line-height: 1.35; margin-bottom: 10px;
        }
        .cs-desc {
          font-size: 13px; color: #5a6474;
          line-height: 1.72; flex: 1;
        }
        .cs-arrow {
          margin-top: 18px; color: #f5c100;
          font-size: 20px; font-weight: 900;
          display: inline-block; transition: transform .2s;
        }
        .cs-item:hover .cs-arrow { transform: translateX(6px); }

        @media (max-width: 960px) {
          .cs-header { padding: 0 24px; }
          .cs-scroll-wrap { padding: 0 24px 24px; }
          .cs-item { width: 280px; }
        }

        /* ──── STATS ──── */
        .stats-section {
          background: #eef5f9;
          /* triangle pattern exact match */
          background-image:
            linear-gradient(60deg, rgba(0,0,0,.04) 25%, transparent 25%),
            linear-gradient(-60deg, rgba(0,0,0,.04) 25%, transparent 25%),
            linear-gradient(60deg, transparent 75%, rgba(0,0,0,.04) 75%),
            linear-gradient(-60deg, transparent 75%, rgba(0,0,0,.04) 75%);
          background-size: 60px 60px;
          padding: 80px;
        }
        .stats-inner { max-width: 1440px; margin: 0 auto; }
        .stats-grid {
          display: grid; grid-template-columns: repeat(4, minmax(0,1fr));
          gap: 0; margin-bottom: 60px;
          border-right: 1px solid rgba(0,0,0,.1);
        }
        .stat-col {
          text-align: center; padding: 20px 10px;
          border-left: 1px solid rgba(0,0,0,.1);
        }
        .stat-icon-circle {
          width: 90px; height: 90px; border-radius: 50%;
          background: rgba(255,255,255,.7);
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 22px;
        }
        .stat-icon-circle img { width: 48px; height: 48px; object-fit: contain; }
        .stat-num {
          font-size: 58px; font-weight: 900; color: #1a1a2e;
          line-height: 1; margin-bottom: 8px;
        }
        .stat-lbl { font-size: 14.5px; color: #6b7280; font-weight: 600; }

        /* "Why You Should / Hire Us" image banner */
        .hire-box {
          border: 2px solid #f5c100; padding: 8px;
          position: relative; max-width: 1440px; margin: 0 auto;
        }
        .hire-img {
          width: 100%; height: 400px; object-fit: cover; display: block;
          filter: grayscale(100%) brightness(.6) sepia(.3) hue-rotate(160deg) saturate(1.3);
        }
        /* The overlay badge */
        .hire-badge {
          position: absolute; bottom: 0;
          left: 50%; transform: translateX(-50%);
          width: 44%; text-align: center;
        }
        .hire-why {
          background: #fff; color: #1a1a2e;
          font-size: 18px; font-weight: 800;
          padding: 12px 24px; display: block;
          border-radius: 4px 4px 0 0;
        }
        .hire-us {
          background: #f5c100; color: #1a1a2e;
          font-size: 52px; font-weight: 900;
          padding: 10px 24px 30px; display: block;
          /* speech-bubble bottom-point */
          clip-path: polygon(0 0, 100% 0, 100% 80%, 55% 80%, 50% 100%, 45% 80%, 0 80%);
          padding-bottom: 48px;
        }

        /* ──── WHY CHOOSE US ──── */
        .why-section {
          background: #eef5f9;
          background-image:
            linear-gradient(60deg, rgba(0,0,0,.03) 25%, transparent 25%),
            linear-gradient(-60deg, rgba(0,0,0,.03) 25%, transparent 25%),
            linear-gradient(60deg, transparent 75%, rgba(0,0,0,.03) 75%),
            linear-gradient(-60deg, transparent 75%, rgba(0,0,0,.03) 75%);
          background-size: 60px 60px;
          padding: 80px;
        }
        .why-inner { max-width: 1440px; margin: 0 auto; }
        /* 3-column checklist grid */
        .why-grid {
          display: grid; grid-template-columns: repeat(3, minmax(0,1fr));
          gap: 0 60px; margin-top: 40px;
        }
        .why-item {
          display: flex; align-items: center; gap: 18px;
          padding: 22px 0; border-bottom: 1px solid rgba(0,0,0,.08);
          font-size: 16px; font-weight: 700; color: #1a1a2e;
        }
        .why-check {
          font-size: 22px; color: #1a1a2e; flex-shrink: 0; font-weight: 900;
        }

        /* ──── CONTACT ──── */
        .contact-section { background: #fff; padding: 90px 80px; }
        .contact-inner {
          max-width: 1440px; margin: 0 auto;
          display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 80px; align-items: start;
        }
        .contact-label-wrap { margin-bottom: 18px; }
        .contact-h2 {
          font-size: clamp(36px, 4vw, 54px); font-weight: 900;
          color: #1a1a2e; line-height: 1.1; margin-bottom: 20px;
        }
        /* swirly arrow after "Now" */
        .swirl { font-size: 28px; display: inline-block; margin-left: 10px; color: #1a1a2e; }
        .contact-body { font-size: 15.5px; color: #5a6474; line-height: 1.75; margin-bottom: 28px; }

        .contact-checklist { margin-bottom: 36px; }
        .c-check {
          display: flex; align-items: center; gap: 14px;
          font-size: 15px; font-weight: 700; color: #1a1a2e;
          margin-bottom: 12px;
        }
        .c-check svg { flex-shrink: 0; }

        /* Phone / email info boxes */
        .contact-info-row { display: flex; gap: 20px; }
        .c-info-box {
          display: flex; align-items: center; gap: 14px;
          background: #f5f5f5; padding: 16px 22px; flex: 1;
        }
        .c-info-icon {
          width: 44px; height: 44px; background: #fff;
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; flex-shrink: 0;
          border: 1px solid rgba(0,0,0,.06);
        }
        .c-info-label { font-size: 12px; color: #888; font-weight: 600; }
        .c-info-value { font-size: 15px; font-weight: 800; color: #1a1a2e; }

        /* Form (right side) */
        .contact-form { background: #f5c100; padding: 40px 36px; }
        .cf-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px; }
        .cf-input, .cf-textarea {
          width: 100%; padding: 16px 18px;
          border: none; outline: none;
          font-size: 15px; font-family: 'Nunito Sans', sans-serif;
          color: #1a1a2e; background: #fff;
        }
        .cf-input::placeholder, .cf-textarea::placeholder { color: #aaa; }
        .cf-textarea { height: 140px; resize: vertical; }
        .cf-submit {
          width: 100%; margin-top: 14px;
          background: #1a2e3a; color: #fff;
          padding: 17px; font-size: 16px; font-weight: 800;
          border: none; cursor: pointer; font-family: 'Nunito Sans', sans-serif;
          transition: background .2s;
        }
        .cf-submit:hover { background: #243d4d; }

        /* ──── FOOTER ──── */
        .footer {
          background: #1a2e3a; padding: 64px 80px 0;
          position: relative; overflow: hidden;
        }
        /* subtle triangle accent top-right */
        .footer::after {
          content: '';
          position: absolute; top: 0; right: 0;
          border-style: solid;
          border-width: 0 180px 180px 0;
          border-color: transparent rgba(255,255,255,.04) transparent transparent;
        }
        .footer-grid {
          max-width: 1440px; margin: 0 auto;
          display: grid; grid-template-columns: minmax(0,1.4fr) minmax(0,1fr) minmax(0,1.2fr);
          gap: 64px; padding-bottom: 48px;
        }
        .footer-desc { color: rgba(255,255,255,.5); font-size: 15px; line-height: 1.75; margin-top: 18px; }
        .footer-h { color: #fff; font-size: 18px; font-weight: 800; margin-bottom: 26px; }
        .footer-links { list-style: none; }
        .footer-links li { margin-bottom: 14px; }
        .footer-links a {
          color: rgba(255,255,255,.55); text-decoration: none;
          font-size: 15px; font-weight: 600; transition: color .2s;
        }
        .footer-links a:hover { color: #f5c100; }
        .f-contact-item {
          display: flex; gap: 14px; align-items: flex-start;
          color: rgba(255, 255, 255, 0.6); font-size: 14.5px; line-height: 1.6;
          margin-bottom: 18px;
        }
        .f-contact-item .icon { color: #f5c100; font-size: 18px; flex-shrink: 0; margin-top: 2px; }
        .footer-divider {
          max-width: 1440px; margin: 0 auto;
          border: none; border-top: 1px solid rgba(255,255,255,.1);
        }
        .footer-copy {
          max-width: 1440px; margin: 0 auto;
          text-align: center; color: rgba(255,255,255,.35);
          font-size: 13px; padding: 20px 0 24px;
        }

        /* ──── SCROLL TOP ──── */
        .scroll-top {
          position: fixed; bottom: 28px; right: 28px; z-index: 999;
          width: 44px; height: 44px; background: #1a2e3a; color: #fff;
          border: none; border-radius: 50%; font-size: 18px;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; box-shadow: 0 4px 16px rgba(0,0,0,.35);
          transition: background .2s, transform .2s;
        }
        .scroll-top:hover { background: #f5c100; color: #0e1c21; transform: translateY(-3px); }

        /* ──── RESPONSIVE ──── */
        @media (max-width: 1200px) {
          .services-grid { grid-template-columns: repeat(3, 1fr); }
          .about-inner { grid-template-columns: 1fr 1.2fr 1fr; gap: 24px; }
        }
        @media (max-width: 960px) {
          .nav-links, .nav-cta { display: none; }
          .hamburger { display: flex; }
          .about-inner { grid-template-columns: 1fr; padding: 0 24px; }
          .about-img-wrap:last-child { display: none; }
          .services-grid { grid-template-columns: repeat(2, 1fr); }
          .services-header, .services-cards-wrap { padding: 40px 24px 0; }
          .services-cards-wrap { padding-bottom: 40px; }
          .stats-section, .why-section, .contact-section { padding: 60px 24px; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
          .why-grid { grid-template-columns: 1fr 1fr; }
          .contact-inner { grid-template-columns: 1fr; gap: 40px; }
          .footer { padding: 48px 24px 0; }
          .footer-grid { grid-template-columns: 1fr; gap: 36px; }
          .hero-content { padding-left: 24px; }
          .hero-deco { left: 24px; }
          .hero-dots { right: 24px; }
        }
        @media (max-width: 600px) {
          .services-grid { grid-template-columns: 1fr; }
          .why-grid { grid-template-columns: 1fr; }
          .cf-row { grid-template-columns: 1fr; }
          .contact-info-row { flex-direction: column; }
          .hire-badge { width: 70%; }
          .hire-us { font-size: 36px; }
        }
      `}</style>

      {/* ─── NAVBAR ─── */}
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <a className="logo" href="#home">
          <span className="logo-arrow" />
          <span className="logo-text">ARCTIC44</span>
        </a>
        <ul className="nav-links">
          {NAV.map(n => <li key={n.label}><a href={n.href}>{n.label}</a></li>)}
        </ul>
        <div className="nav-cta">
          <div className="nav-cta-icon">💬</div>
          <div className="nav-cta-text">
            <div className="label">Give us a call</div>
            <div className="phone">+1 (646) 509-5567</div>
          </div>
        </div>
        <div className="hamburger" onClick={() => setMenuOpen(o => !o)}>
          <span /><span /><span />
        </div>
      </nav>
      <div className={`mobile-nav${menuOpen ? " open" : ""}`}>
        {NAV.map(n => <a key={n.label} href={n.href} onClick={() => setMenuOpen(false)}>{n.label}</a>)}
      </div>

      {/* ─── HERO ─── */}
      <section id="home" className="hero">
        <div className="hero-bg">
          <video key={SLIDES[slide].video} autoPlay muted loop playsInline>
            <source src={SLIDES[slide].video} type="video/mp4" />
          </video>
        </div>
        <div className="hero-diamond" />

        <div className="hero-content">
          <p className="hero-sub">{SLIDES[slide].sub}</p>
          <h1 className="hero-h1">
            {SLIDES[slide].line1}
            <br />
            {SLIDES[slide].line2 && <>{SLIDES[slide].line2}&nbsp;</>}
            <span className="hero-pill">
              <span className="hero-pill-text">{SLIDES[slide].highlight}</span>
            </span>
          </h1>
        </div>

        <div className="hero-deco">
          <div className="hero-arrow-icon">↘</div>
          <div className="hero-dot-icon" />
        </div>

        <div className="hero-dots">
          {SLIDES.map((_, i) => (
            <button key={i} className={`hero-dot${i === slide ? " active" : ""}`}
              onClick={() => setSlide(i)} />
          ))}
        </div>
      </section>

      {/* ─── TICKER ─── */}
      <div className="ticker">
        <div className="ticker-track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span className="ticker-item" key={i}>
              {t} <span className="ticker-star">★</span>
            </span>
          ))}
        </div>
      </div>

      {/* ─── ABOUT ─── */}
      <section id="about" className="about">
        <div className="about-inner">
          {/* Left image */}
          <div className="about-img-wrap">
            <img
              className="about-img"
              src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=600&q=80"
              alt="team discussion"
            />
          </div>

          {/* Center content */}
          <div className="about-center">
            <div className="section-label" style={{ justifyContent: "center" }}>GET TO KNOW US</div>
            <h2 className="about-h2">Your Trusted Partner in Digital Transformation</h2>
            <div className="about-icon-btn">
              {/* play/arrow icon */}
              <svg viewBox="0 0 24 24" fill="none" stroke="#f5c100" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <p className="about-yellow-sub">
              We&apos;re committed to delivering the best<br />digital marketing for businesses
            </p>
            <p className="about-body">
              At Arctic44 Digital LLC, we are more than just a digital solutions agency — we are your growth
              partners in the online world. Our team blends creativity, strategy, and technology to deliver
              impactful solutions that help businesses thrive in today&apos;s competitive digital landscape. From
              building stunning websites to crafting tailored marketing strategies, we focus on innovation and
              measurable results. With a client-first mindset, we aim to transform your vision into a powerful
              digital reality.
            </p>
            <a href="#services" className="btn-yellow">Our Services</a>
          </div>

          {/* Right image with badge */}
          <div className="about-img-wrap">
            <img
              className="about-img"
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80"
              alt="team meeting"
            />
            <div className="badge-50">
              <div className="b-icon">👍</div>
              <div>
                <div className="b-num">50</div>
                <div className="b-label">Satisfied Customers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section id="services" className="services-dark">
        <div className="services-header">
          <div>
            <div className="section-label" style={{ color: "#f5c100" }}>SERVICES WE&apos;RE OFFERING</div>
            <h2 className="services-h2">
              We&apos;re Commited to Deliver<br/>the Top High Quality Services
            </h2>
          </div>
          <button className="btn-yellow-contact">Contact Us</button>
        </div>

        <div className="services-cards-wrap">
          <div className="services-grid">
            {SERVICES.map(s => (
              <div className="svc-card" key={s.title}>
                <img src={s.img} alt={s.title} />
                <div className="svc-title">{s.title}</div>
                <div className="svc-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CASE STUDIES ─── */}
      <section id="case-studies" className="case-studies">
        <div className="cs-inner">
          <div className="cs-header">
            <div className="section-label" style={{ color: "#f5c100" }}>OUR WORK</div>
            <h2 style={{ fontSize: "clamp(32px,3.8vw,48px)", fontWeight: 900, color: "#1a1a2e", lineHeight: 1.12, maxWidth: 560 }}>
              Real Results for<br />Real Businesses
            </h2>
          </div>
          <div className="cs-scroll-wrap">
            <div className="cs-list">
              {CASE_STUDIES.map(cs => (
                <div className="cs-item" key={cs.title}>
                  <div className="cs-video-wrap">
                    <video autoPlay muted loop playsInline>
                      <source src={cs.video} type="video/mp4" />
                    </video>
                  </div>
                  <div className="cs-content">
                    <span className="cs-tag">{cs.tag}</span>
                    <div className="cs-title">{cs.title}</div>
                    <div className="cs-desc">{cs.desc}</div>
                    <span className="cs-arrow">→</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <div className="stats-section" ref={statsRef}>
        <div className="stats-inner">
          <div className="stats-grid">
            {[
              { n: c1, lbl: "Projects Completed",  src: "https://cdn-icons-png.flaticon.com/512/3132/3132693.png" },
              { n: c2, lbl: "Satisfied Customers",  src: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png" },
              { n: c3, lbl: "Repeat Customers",     src: "https://cdn-icons-png.flaticon.com/512/1995/1995535.png" },
              { n: c4, lbl: "Professional Team",    src: "https://cdn-icons-png.flaticon.com/512/1256/1256650.png" },
            ].map(s => (
              <div className="stat-col" key={s.lbl}>
                <div className="stat-icon-circle">
                  <img src={s.src} alt={s.lbl} style={{ filter: "sepia(1) saturate(3) hue-rotate(5deg)" }} />
                </div>
                <div className="stat-num">{s.n}+</div>
                <div className="stat-lbl">{s.lbl}</div>
              </div>
            ))}
          </div>

          {/* "Why You Should / Hire Us" image box */}
          <div className="hire-box">
            <img
              className="hire-img"
              src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1400&q=80"
              alt="team"
            />
            <div className="hire-badge">
              <span className="hire-why">Why You Should</span>
              <span className="hire-us">Hire Us</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── WHY CHOOSE US ─── */}
      <section id="why" className="why-section">
        <div className="why-inner">
          <div className="section-label">WHY CHOOSE US</div>
          {[
            ["Innovative Digital Solutions", "Growth-Driven Strategies", "Future-Ready Technology"],
            ["Creative Design Expertise", "Results That Matter", "Dedicated Client Support"],
          ].map((row, ri) => (
            <div className="why-grid" key={ri}>
              {row.map(item => (
                <div className="why-item" key={item}>
                  <span className="why-check">✓</span>
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" className="contact-section">
        <div className="contact-inner">
          {/* Left */}
          <div>
            <div className="section-label">CONTACT US</div>
            <h2 className="contact-h2">
              Get in Touch Now
              <span className="swirl">↗</span>
            </h2>
            <p className="contact-body">
              Let&apos;s connect and bring your digital vision to life. Whether you need a new website, a powerful
              marketing strategy, or expert guidance, our team is here to help. Reach out today and take the
              first step toward your digital growth.
            </p>
            <div className="contact-checklist">
              {["Let's Talk Ideas", "Start Your Project", "We're Here to Help"].map(item => (
                <div className="c-check" key={item}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M5 10l4 4 6-7" stroke="#f5c100" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </div>
              ))}
            </div>
            <div className="contact-info-row">
              <div className="c-info-box">
                <div className="c-info-icon">📞</div>
                <div>
                  <div className="c-info-label">Give us a call</div>
                  <div className="c-info-value">+1(646)509-5567</div>
                </div>
              </div>
              <div className="c-info-box">
                <div className="c-info-icon">✉️</div>
                <div>
                  <div className="c-info-label">Write email</div>
                  <div className="c-info-value">support@arctic44.com</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className="contact-form">
            <div className="cf-row">
              <input className="cf-input" placeholder="Name" />
              <input className="cf-input" placeholder="Email Address" type="email" />
            </div>
            <input className="cf-input" placeholder="Phone" style={{ width: "100%", marginBottom: 14 }} />
            <textarea className="cf-textarea" placeholder="Write Comment" style={{ width: "100%" }} />
            <button className="cf-submit">Send a Message</button>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <a className="logo" href="#home">
              <span className="logo-arrow" />
              <span className="logo-text">ARCTIC44</span>
            </a>
            <p className="footer-desc">
              At Arctic44 Digital LLC, we are more than just a digital solutions agency — we are your
              growth partners in the online world.
            </p>
          </div>
          <div>
            <div className="footer-h">Explore</div>
            <ul className="footer-links">
              {NAV.map(n => <li key={n.label}><a href={n.href}>{n.label}</a></li>)}
            </ul>
          </div>
          <div>
            <div className="footer-h">Contact</div>
            <div className="f-contact-item">
              <span className="icon">📍</span>
              <span>2728 D.S.Sennanayka mawatha, stage 3, Colombo</span>
            </div>
            <div className="f-contact-item">
              <span className="icon">✉️</span>
              <span>support@arctic44.com</span>
            </div>
            <div className="f-contact-item">
              <span className="icon">📞</span>
              <span>+1 (646) 509-5567</span>
            </div>
          </div>
        </div>
        <hr className="footer-divider" />
        <p className="footer-copy">© All Copyright 2025 by Novular Digital LLC</p>
      </footer>

      {/* ─── SCROLL TOP ─── */}
      <button className="scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
    </>
  );
}
