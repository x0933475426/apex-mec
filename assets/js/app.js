/* ============================================================
   APEX MEC — app.js
   Language toggle, Theme toggle, CountUp, Chart.js, Nav scroll
   ============================================================ */

'use strict';

/* ──────────────────────────────────────────
   VIDEO CONFIG  ← 只需修改這裡即可啟用影片
   ────────────────────────────────────────
   將 url 填入後，系統自動識別 YouTube / Vimeo / MP4：

   YouTube 範例：
     url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
     url: 'https://youtu.be/dQw4w9WgXcQ'

   Vimeo 範例：
     url: 'https://vimeo.com/123456789'

   本機 / CDN MP4 範例：
     url: 'assets/video/brand.mp4'
     url: 'https://cdn.example.com/brand.mp4'

   留空（''）= 顯示佔位框架
─────────────────────────────────────────── */
const VIDEO_CONFIG = {
  url: '',          // ← 填入影片網址
  autoplay: true,   // Modal 開啟後自動播放
  title: 'APEX MEC Brand Video',
};

/* ──────────────────────────────────────────
   1. LANGUAGE DATA
─────────────────────────────────────────── */
const LANG = {
  en: {
    /* Video */
    hero_cta_video:          'Watch Our Story',
    video_placeholder_title: 'Brand Video Coming Soon',
    video_placeholder_desc:  'Add your video URL to VIDEO_CONFIG in assets/js/app.js',

    /* Nav */
    nav_home:         'Home',
    nav_capabilities: 'Team',
    nav_functions:    'Functions',
    nav_advantages:   'Advantages',
    nav_kpi:          'KPI Dashboard',
    nav_contact:      'Contact',

    /* Hero */
    hero_badge:       'Manufacturing Excellence Center',
    hero_title:       'Manufacturing Excellence.\nDelivered.',
    hero_subtitle:    'End-to-end materials intelligence for global electronics OEM/ODM — from NB and AI Servers to mobile devices.',
    hero_cta1:        'Explore Capabilities',
    hero_cta2:        'View KPI Dashboard',

    /* KPI Ticker */
    ticker_turns:     'Inventory Turns',
    ticker_cost:      'Cost Reduction YoY',
    ticker_otd:       'On-Time Delivery',
    ticker_suppliers: 'Qualified Suppliers',

    /* Capabilities */
    cap_label:        'Who We Are',
    cap_title:        'Team Capabilities',
    cap_subtitle:     'A cross-disciplined team combining materials expertise, quality systems knowledge, IT integration skills, and sustainability practice.',

    cap1_title:       'Materials Planning & Control',
    cap1_desc:        'Advanced demand forecasting, MRP execution, and shortage prevention across NB, Server, AI Server, and Mobile product lines.',
    cap2_title:       'Quality System Compliance',
    cap2_desc:        'Multi-standard QMS expertise: ISO 9001, IATF 16949, ISO 13485, IECQ QC 080000 — audit-ready at all times.',
    cap3_title:       'Environmental & Sustainability',
    cap3_desc:        'ISO 14001 EMS management, ISO 14064 carbon accounting, RoHS/REACH compliance, and ESG reporting support.',
    cap4_title:       'Information Security',
    cap4_desc:        'ISO/IEC 27001 certified operations protecting client IP, BOM data, and supply chain intelligence.',
    cap5_title:       'Data Analytics & IT Integration',
    cap5_desc:        'ERP/WMS deep integration, KPI dashboard systems, inventory optimization models, and digital procurement tools.',
    cap6_title:       'Cross-functional Collaboration',
    cap6_desc:        'Embedded liaison across engineering, quality, global procurement, and customer program teams for seamless execution.',

    cert_label:       'Certifications',

    /* Functions */
    func_label:       'What We Do',
    func_title:       'Department Functions',
    func_subtitle:    'Four integrated functions forming a complete materials management ecosystem.',

    func1_title:      'Materials Management',
    func1_sub:        '',
    func1_b1:         'Demand planning & BOM management',
    func1_b2:         'Inventory level optimization & safety stock',
    func1_b3:         'Shortage escalation & allocation control',

    func2_title:      'Procurement',
    func2_sub:        '',
    func2_b1:         'Strategic sourcing & RFQ/RFP process',
    func2_b2:         'Supplier qualification & cost negotiation',
    func2_b3:         'Spot-buy portal & contract management',

    func3_title:      'Warehousing',
    func3_sub:        '',
    func3_b1:         'WMS-driven receiving / shipping / putaway',
    func3_b2:         'VMI / JIT / consignment coordination',
    func3_b3:         'Cycle count accuracy & 5S compliance',

    func4_title:      'Supply Chain',
    func4_sub:        '',
    func4_b1:         'End-to-end visibility & risk mitigation',
    func4_b2:         'Multi-tier supplier development programs',
    func4_b3:         'Logistics optimization & lead time reduction',

    /* Advantages */
    adv_label:        'Why Choose Us',
    adv_title:        'Competitive Advantages',
    adv_subtitle:     'Four pillars that make APEX MEC the partner of choice for global electronics brands.',

    adv1_tag:         'Multi-Product Expertise',
    adv1_title:       'Four Product Lines. One Team.',
    adv1_desc:        'From consumer notebooks to AI server infrastructure — we concurrently manage materials across 4 distinct product categories, each with unique lead times, component complexity, and regulatory requirements. No handoffs. No silos.',

    adv2_tag:         'Certification Stack',
    adv2_title:       'Seven Certifications. One Supplier.',
    adv2_desc:        'Our 7-certification portfolio is rare in contract manufacturing. A single supplier meeting automotive, medical, environmental, and security compliance simultaneously — dramatically reducing your vendor qualification burden.',

    adv3_tag:         'IT-Driven Operations',
    adv3_title:       'Real-Time Visibility. Zero Surprises.',
    adv3_desc:        'Materials management backed by IT expertise — real-time dashboards, automated alerts, and ERP/WMS deep integration. Your order status is never a black box. Decisions are data-driven, not reactive.',

    adv4_tag:         'Proven Results',
    adv4_title:       'Not Claims. Numbers.',
    adv4_desc:        'Industry-leading metrics that speak for themselves: 12x inventory turns, 98.5% on-time delivery, 15% year-on-year cost reduction, and a network of 200+ qualified suppliers globally.',

    /* KPI */
    kpi_label:        'Performance',
    kpi_title:        'KPI Dashboard',
    kpi_subtitle:     'Real-time operational metrics demonstrating our commitment to excellence.',
    kpi_turns_label:  'Inventory Turns',
    kpi_cost_label:   'Cost Reduction YoY',
    kpi_otd_label:    'On-Time Delivery',
    kpi_sup_label:    'Qualified Suppliers',

    chart1_title:     'Inventory Turns — Semi-gauge',
    chart2_title:     'Cost Reduction Trend (3-Year)',
    chart3_title:     'OTD Performance Rate',
    chart4_title:     'Monthly Inventory Turns Trend',

    /* Footer */
    footer_tagline:   'Manufacturing Excellence. Delivered.',
    footer_links:     'Quick Links',
    footer_contact:   'Get In Touch',
    footer_email:     'inquiry@apex-mec.example',
    footer_disclaimer:'For demonstration purposes only. All figures are illustrative and do not represent actual company data.',
    footer_copy:      '© 2025 APEX Manufacturing Excellence Center. All rights reserved.',
  },

  zh: {
    /* Video */
    hero_cta_video:          '觀看形象影片',
    video_placeholder_title: '形象影片即將上線',
    video_placeholder_desc:  '請將影片網址填入 assets/js/app.js 的 VIDEO_CONFIG',

    /* Nav */
    nav_home:         '首頁',
    nav_capabilities: '團隊',
    nav_functions:    '職能',
    nav_advantages:   '優勢',
    nav_kpi:          'KPI 儀表板',
    nav_contact:      '聯絡我們',

    /* Hero */
    hero_badge:       '卓越製造中心',
    hero_title:       '卓越製造，\n精準交付。',
    hero_subtitle:    '為全球電子 OEM/ODM 提供端到端物料智能管理——涵蓋筆電、AI 伺服器、Server 到智慧手機。',
    hero_cta1:        '探索我們的能力',
    hero_cta2:        '查看 KPI 儀表板',

    /* KPI Ticker */
    ticker_turns:     '庫存周轉率',
    ticker_cost:      '年度降本成果',
    ticker_otd:       '準時交付率',
    ticker_suppliers: '合格供應商',

    /* Capabilities */
    cap_label:        '關於我們',
    cap_title:        '團隊能力展示',
    cap_subtitle:     '跨領域團隊，整合物料管理專業、品質體系知識、IT 整合技術與永續實踐能力。',

    cap1_title:       '物料計劃與管控',
    cap1_desc:        '進階需求預測、MRP 執行，以及 NB、Server、AI Server、手機四大產品線的缺料預防管理。',
    cap2_title:       '品質體系合規',
    cap2_desc:        '多標準品質管理系統專業：ISO 9001、IATF 16949、ISO 13485、IECQ QC 080000，隨時稽核就緒。',
    cap3_title:       '環境與永續管理',
    cap3_desc:        'ISO 14001 環境管理系統、ISO 14064 碳盤查、RoHS/REACH 合規管理，以及 ESG 報告支援。',
    cap4_title:       '資訊安全管理',
    cap4_desc:        'ISO/IEC 27001 認證營運，保護客戶智慧財產、BOM 數據與供應鏈情報。',
    cap5_title:       '數據分析與 IT 整合',
    cap5_desc:        'ERP/WMS 深度整合、KPI 儀表板系統、庫存優化模型與數位採購工具。',
    cap6_title:       '跨職能協作',
    cap6_desc:        '嵌入工程、品質、全球採購與客戶專案團隊，確保無縫執行。',

    cert_label:       '認證資格',

    /* Functions */
    func_label:       '我們的工作',
    func_title:       '部門職能介紹',
    func_subtitle:    '四大整合職能，構成完整的物料管理生態系統。',

    func1_title:      '物料管理',
    func1_sub:        'Materials Management',
    func1_b1:         '需求規劃與 BOM 管理',
    func1_b2:         '庫存水位優化與安全庫存',
    func1_b3:         '缺料升級與分配管控',

    func2_title:      '採購管理',
    func2_sub:        'Procurement',
    func2_b1:         '戰略尋源與詢比報流程',
    func2_b2:         '供應商資格認定與成本談判',
    func2_b3:         '現貨採購平台與合約管理',

    func3_title:      '倉儲管理',
    func3_sub:        'Warehousing',
    func3_b1:         'WMS 驅動收貨 / 出貨 / 上架',
    func3_b2:         'VMI / JIT / 寄售庫存協調',
    func3_b3:         '循環盤點精度與 5S 合規',

    func4_title:      '供應鏈管理',
    func4_sub:        'Supply Chain',
    func4_b1:         '端到端可視化與風險緩解',
    func4_b2:         '多層供應商開發計畫',
    func4_b3:         '物流優化與前置時間縮短',

    /* Advantages */
    adv_label:        '為何選擇我們',
    adv_title:        '公司接單優勢',
    adv_subtitle:     '四大核心優勢，讓 APEX MEC 成為全球電子品牌的首選夥伴。',

    adv1_tag:         '多產品線專業',
    adv1_title:       '四條產品線，一個團隊。',
    adv1_desc:        '從消費性筆電到 AI 伺服器基礎設施，我們同步管理 4 種不同產品線的物料，各具差異化前置時間、零件複雜度與法規要求。無轉交，無孤島。',

    adv2_tag:         '認證護城河',
    adv2_title:       '七項認證，單一供應商。',
    adv2_desc:        '7 項認證組合在代工製造中實屬罕見，意味著單一供應商同時符合車規、醫療、環保與資安法規——大幅降低您的供應商資格認定負擔。',

    adv3_tag:         'IT 驅動運營',
    adv3_title:       '即時可視化，零意外。',
    adv3_desc:        '物料管理由 IT 專業支撐——即時儀表板、自動預警、ERP/WMS 深度整合。您的訂單狀態從不是黑盒子，決策由數據驅動，而非被動因應。',

    adv4_tag:         '實績數字',
    adv4_title:       '不是承諾，是數字。',
    adv4_desc:        '業界領先的指標自己說話：庫存周轉 12 次、準時交付率 98.5%、年度降本 15%，以及全球超過 200 家合格供應商網絡。',

    /* KPI */
    kpi_label:        '績效指標',
    kpi_title:        'KPI 動態儀表板',
    kpi_subtitle:     '即時營運指標，展示我們對卓越的承諾。',
    kpi_turns_label:  '庫存周轉率',
    kpi_cost_label:   '年度降本',
    kpi_otd_label:    '準時交付率',
    kpi_sup_label:    '合格供應商',

    chart1_title:     '庫存周轉 — 半圓指示計',
    chart2_title:     '成本降低趨勢（近三年）',
    chart3_title:     '準時交付率',
    chart4_title:     '月度庫存周轉趨勢',

    /* Footer */
    footer_tagline:   '卓越製造，精準交付。',
    footer_links:     '快速導覽',
    footer_contact:   '聯絡洽詢',
    footer_email:     'inquiry@apex-mec.example',
    footer_disclaimer:'本頁面僅供展示用途，所有數據均為示意性數值，不代表實際公司資料。',
    footer_copy:      '© 2025 APEX 卓越製造中心。版權所有。',
  }
};

/* ──────────────────────────────────────────
   2. STATE
─────────────────────────────────────────── */
let currentLang  = 'en';
let currentTheme = 'dark';
let chartsInitialized = false;
let chartInstances = {};

/* ──────────────────────────────────────────
   3. LANGUAGE
─────────────────────────────────────────── */
function applyLanguage(lang) {
  currentLang = lang;
  const L = LANG[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (L[key] !== undefined) {
      // Preserve line breaks in titles
      if (el.tagName === 'H1' || el.classList.contains('hero-title-text')) {
        el.innerHTML = L[key].replace(/\n/g, '<br>');
      } else {
        el.textContent = L[key];
      }
    }
  });

  // Update html lang attribute
  document.documentElement.lang = lang === 'zh' ? 'zh-TW' : 'en';

  // Update lang toggle button text
  document.querySelector('.btn-lang').textContent = lang === 'en' ? '中文' : 'EN';

  // Update chart labels if charts exist
  if (chartsInitialized) updateChartLabels();
}

function toggleLanguage() {
  applyLanguage(currentLang === 'en' ? 'zh' : 'en');
}

/* ──────────────────────────────────────────
   4. THEME
─────────────────────────────────────────── */
function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.querySelector('.btn-theme');
  btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  // Rebuild charts with new colors if initialized
  if (chartsInitialized) rebuildCharts();
}

function toggleTheme() {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
}

/* ──────────────────────────────────────────
   5. VIDEO MODAL
─────────────────────────────────────────── */
function buildVideoEmbed() {
  const url = VIDEO_CONFIG.url.trim();
  if (!url) return null;

  const ap = VIDEO_CONFIG.autoplay ? 1 : 0;

  // YouTube
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (ytMatch) {
    const id = ytMatch[1];
    return `<iframe
      src="https://www.youtube.com/embed/${id}?autoplay=${ap}&rel=0&modestbranding=1"
      title="${VIDEO_CONFIG.title}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen></iframe>`;
  }

  // Vimeo
  const vmMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vmMatch) {
    const id = vmMatch[1];
    return `<iframe
      src="https://player.vimeo.com/video/${id}?autoplay=${ap}&title=0&byline=0&portrait=0"
      title="${VIDEO_CONFIG.title}"
      allow="autoplay; fullscreen; picture-in-picture"
      allowfullscreen></iframe>`;
  }

  // MP4 / direct file
  if (url.match(/\.(mp4|webm|ogg)(\?|$)/i)) {
    return `<video controls ${ap ? 'autoplay' : ''} playsinline>
      <source src="${url}" type="video/mp4">
    </video>`;
  }

  return null;
}

function openVideoModal() {
  const modal       = document.getElementById('video-modal');
  const placeholder = document.getElementById('video-placeholder');
  const playerWrap  = document.getElementById('video-player-wrap');

  const embed = buildVideoEmbed();
  if (embed) {
    playerWrap.innerHTML  = embed;
    playerWrap.style.display = '';
    placeholder.style.display = 'none';
  } else {
    playerWrap.style.display  = 'none';
    placeholder.style.display = '';
  }

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.addEventListener('keydown', handleVideoEsc);
}

function closeVideoModal() {
  const modal      = document.getElementById('video-modal');
  const playerWrap = document.getElementById('video-player-wrap');

  modal.classList.remove('open');
  document.body.style.overflow = '';
  document.removeEventListener('keydown', handleVideoEsc);

  // Stop playback by clearing the player HTML after transition
  setTimeout(() => { playerWrap.innerHTML = ''; }, 350);
}

function closeVideoModalOnBackdrop(e) {
  if (e.target === document.getElementById('video-modal')) closeVideoModal();
}

function handleVideoEsc(e) {
  if (e.key === 'Escape') closeVideoModal();
}

/* ──────────────────────────────────────────
   6. NAV SCROLL BEHAVIOR
─────────────────────────────────────────── */
function initNav() {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // Hamburger
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks  = document.querySelector('.nav-links');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Close mobile nav on link click
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

/* ──────────────────────────────────────────
   7. SCROLL ANIMATIONS
─────────────────────────────────────────── */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.anim-in').forEach(el => observer.observe(el));
}

/* ──────────────────────────────────────────
   8. COUNTUP ANIMATIONS
─────────────────────────────────────────── */
function initCountUp() {
  const kpiSection = document.getElementById('kpi');
  if (!kpiSection) return;

  const fired = { hero: false, kpi: false };

  // Hero ticker (fires immediately if visible on load)
  function fireHeroCounters() {
    if (fired.hero) return;
    fired.hero = true;
    animateCounter('hero-turns',     12,    'x',  1, 2.0);
    animateCounter('hero-cost',      15,    '%',  0, 1.8);
    animateCounter('hero-otd',       98.5,  '%',  1, 2.2);
    animateCounter('hero-suppliers', 200,   '+',  0, 2.4);
  }

  // KPI section counters
  const kpiObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !fired.kpi) {
        fired.kpi = true;
        animateCounter('kpi-turns',     12,    'x',  0, 2.0);
        animateCounter('kpi-cost',      15,    '%',  0, 1.8);
        animateCounter('kpi-otd',       98.5,  '%',  1, 2.2);
        animateCounter('kpi-suppliers', 200,   '+',  0, 2.4);
        kpiObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  kpiObserver.observe(kpiSection);

  // Hero counters fire after short delay
  setTimeout(fireHeroCounters, 800);
}

function animateCounter(id, target, suffix, decimals, duration) {
  const el = document.getElementById(id);
  if (!el) return;

  const start     = 0;
  const startTime = performance.now();
  const durationMs = duration * 1000;

  function update(currentTime) {
    const elapsed  = currentTime - startTime;
    const progress = Math.min(elapsed / durationMs, 1);
    // Ease out cubic
    const eased    = 1 - Math.pow(1 - progress, 3);
    const value    = start + (target - start) * eased;

    el.textContent = value.toFixed(decimals) + suffix;

    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toFixed(decimals) + suffix;
  }

  requestAnimationFrame(update);
}

/* ──────────────────────────────────────────
   9. CHART.JS INITIALIZATION
─────────────────────────────────────────── */
function getChartColors() {
  const isDark = currentTheme === 'dark';
  return {
    accent:    '#3B82F6',
    accentAlt: isDark ? '#2563EB' : '#1D4ED8',
    cyan:      '#06B6D4',
    green:     '#10B981',
    amber:     '#F59E0B',
    bg:        isDark ? '#162033' : '#FFFFFF',
    gridColor: isDark ? 'rgba(148,163,184,0.1)' : 'rgba(71,85,105,0.1)',
    tickColor: isDark ? '#64748B' : '#94A3B8',
    textColor: isDark ? '#94A3B8' : '#475569',
    fill1:     isDark ? 'rgba(59,130,246,0.12)' : 'rgba(37,99,235,0.08)',
    track:     isDark ? '#1E293B' : '#E2E8F0',
  };
}

function initCharts() {
  if (typeof Chart === 'undefined') {
    console.warn('Chart.js not loaded');
    return;
  }

  // Observe the KPI section to lazy-init charts
  const kpiSection = document.getElementById('kpi');
  if (!kpiSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !chartsInitialized) {
        chartsInitialized = true;
        buildAllCharts();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(kpiSection);
}

function buildAllCharts() {
  const C = getChartColors();

  // 1. Inventory Turns Gauge (half-doughnut)
  const gaugeCtx = document.getElementById('chart-gauge');
  if (gaugeCtx) {
    chartInstances.gauge = new Chart(gaugeCtx, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [12, 4],
          backgroundColor: [C.accent, C.track],
          borderWidth: 0,
          circumference: 180,
          rotation: 270,
        }]
      },
      options: {
        cutout: '72%',
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        animation: { animateRotate: true, duration: 1500, easing: 'easeOutCubic' }
      }
    });
  }

  // 2. Cost Reduction Bar (3-year trend)
  const barCtx = document.getElementById('chart-cost');
  if (barCtx) {
    chartInstances.bar = new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: ['Y-2', 'Y-1', 'Current'],
        datasets: [{
          label: 'Cost Reduction %',
          data: [8, 12, 15],
          backgroundColor: [
            'rgba(59,130,246,0.4)',
            'rgba(59,130,246,0.65)',
            C.accent,
          ],
          borderColor: [C.accentAlt, C.accentAlt, C.accent],
          borderWidth: 1,
          borderRadius: 6,
        }]
      },
      options: {
        indexAxis: 'y',
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.parsed.x}%`
            }
          }
        },
        scales: {
          x: {
            grid: { color: C.gridColor },
            ticks: { color: C.tickColor, callback: v => v + '%' },
            max: 20,
          },
          y: {
            grid: { display: false },
            ticks: { color: C.tickColor }
          }
        },
        animation: { duration: 1200, easing: 'easeOutCubic' }
      }
    });
  }

  // 3. OTD Ring
  const otdCtx = document.getElementById('chart-otd');
  if (otdCtx) {
    chartInstances.otd = new Chart(otdCtx, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [98.5, 1.5],
          backgroundColor: [C.green, C.track],
          borderWidth: 0,
        }]
      },
      options: {
        cutout: '76%',
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        animation: { animateRotate: true, duration: 1800, easing: 'easeOutCubic' }
      }
    });
  }

  // 4. Monthly trend line
  const lineCtx = document.getElementById('chart-trend');
  if (lineCtx) {
    chartInstances.line = new Chart(lineCtx, {
      type: 'line',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        datasets: [{
          label: 'Inventory Turns',
          data: [10.2, 10.8, 11.1, 11.5, 11.8, 12.0, 11.9, 12.1, 12.3, 12.0, 12.2, 12.4],
          borderColor: C.accent,
          backgroundColor: C.fill1,
          fill: true,
          tension: 0.42,
          pointRadius: 3,
          pointBackgroundColor: C.accent,
          pointHoverRadius: 5,
        }]
      },
      options: {
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: { label: ctx => ` ${ctx.parsed.y}x` }
          }
        },
        scales: {
          x: {
            grid: { color: C.gridColor },
            ticks: { color: C.tickColor, font: { size: 11 } }
          },
          y: {
            grid: { color: C.gridColor },
            ticks: { color: C.tickColor, callback: v => v + 'x' },
            min: 9,
            max: 14,
          }
        },
        animation: { duration: 1500, easing: 'easeOutCubic' }
      }
    });
  }
}

function rebuildCharts() {
  Object.values(chartInstances).forEach(chart => chart.destroy());
  chartInstances = {};
  buildAllCharts();
}

function updateChartLabels() {
  // Only need to update the trend chart dataset label in current lang
  if (chartInstances.line) {
    chartInstances.line.data.datasets[0].label =
      currentLang === 'zh' ? '庫存周轉率' : 'Inventory Turns';
    chartInstances.line.update('none');
  }
  if (chartInstances.bar) {
    chartInstances.bar.data.datasets[0].label =
      currentLang === 'zh' ? '成本降低 %' : 'Cost Reduction %';
    chartInstances.bar.update('none');
  }
}

/* ──────────────────────────────────────────
   10. INIT
─────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  applyTheme('dark');   // default dark
  applyLanguage('en');  // default English
  initScrollAnimations();
  initCountUp();
  initCharts();
});
