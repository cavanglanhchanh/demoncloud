// =============================================
// DATA LAYER & LOCAL STORAGE PRESET
// =============================================
const defaultData = {
  fullName: "Bùi Uyển Thu",
  firstName: "Bùi",
  lastName: "Uyển Thu",
  position: "Trợ Lý Nhân Viên Văn Phòng",
  address: "Phường Tân Khánh, TP HCM",
  phone: "+84 342 375 294",
  email: "buiuyenthu08@gmail.com",
  about1: "Bùi Uyển Thu có khả năng sử dụng thành thạo máy tính cùng các phần mềm văn phòng cơ bản. Thông qua kinh nghiệm dạy thêm, bạn đã rèn luyện được các kỹ năng quan trọng như giao tiếp, quản lý thời gian, làm việc có trách nhiệm và hỗ trợ người khác một cách hiệu quả.",
  about2: "Bạn cũng tự đánh giá mình là một người cẩn thận, luôn chủ động học hỏi và nỗ lực hết mình để hoàn thành tốt các công việc được giao.",
  cvUrl: "", // base64 or object URL stored in localStorage
  cvFileName: "CV_BuiUyenThu.pdf",
  avatarUrl: "avatar.png",
  education: [
    {
      school: "THPT Tân Phước Khánh (Niên khóa 2023-2026)",
      level: "Trung học Phổ thông",
      grade: "Giỏi",
      ach1: "Hoàn thành chương trình phổ thông với nền tảng kiến thức tốt về Tin học và kỹ năng văn phòng",
      ach2: "Tích cực tham gia các hoạt động học tập, rèn luyện kỹ năng mềm",
      ach3: "Đạt giải học sinh giỏi môn Vật Lí"
    }
  ],
  skills: {
    officePct: 90,
    docsPct: 85,
    managePct: 80,
    adminPct: 75,
    commPct: 88,
    timePct: 85
  }
};

// Retrieve data from localStorage or seed it
let portfolioData = localStorage.getItem('portfolioData');
if (!portfolioData) {
  localStorage.setItem('portfolioData', JSON.stringify(defaultData));
  portfolioData = defaultData;
} else {
  portfolioData = JSON.parse(portfolioData);
}

// Function to populate standard tags dynamically
function applyPortfolioData(data) {
  if (!data) return;

  // Render text elements
  const elementsToUpdate = {
    '.hero-name': `${data.firstName || ''} <span class="gradient-text">${data.lastName || ''}</span>`,
    '.hero-position': data.position,
    '#stat-3 .stat-value': data.position,
    '#stat-2 .stat-value': data.education?.[0]?.grade || "Giỏi",
    '#stat-1 .stat-value': data.address,
    '.hero-chip:nth-of-type(1) span': data.address,
    '#contact-address .contact-value': data.address,
    '.hero-chip:nth-of-type(2) span': data.phone,
    '#contact-phone .contact-value': data.phone,
    '#contact-email .contact-value': data.email,
    '.about-card.main-about p:nth-of-type(1)': data.about1,
    '.about-card.main-about p:nth-of-type(2)': data.about2,
    '.edu-school': data.education?.[0]?.school || "",
    '.edu-grade-badge': data.education?.[0]?.grade || "Giỏi",
    '.achievement-item:nth-of-type(1) span': data.education?.[0]?.ach1 || "",
    '.achievement-item:nth-of-type(2) span': data.education?.[0]?.ach2 || "",
    '.achievement-item:nth-of-type(3) span': `🏆 ${data.education?.[0]?.ach3 || ""}`,
  };

  for (const [selector, value] of Object.entries(elementsToUpdate)) {
    const el = document.querySelector(selector);
    if (el) {
      if (selector === '.hero-name') {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    }
  }

  // Update dynamic links
  const emailLink = document.querySelector('#contact-email a');
  if (emailLink) {
    emailLink.textContent = data.email;
    emailLink.setAttribute('href', `mailto:${data.email}`);
  }
  const phoneLink = document.querySelector('#contact-phone a');
  if (phoneLink) {
    phoneLink.textContent = data.phone;
    phoneLink.setAttribute('href', `tel:${data.phone.replace(/\s+/g, '')}`);
  }
  const footerCta = document.getElementById('btn-email');
  if (footerCta) {
    footerCta.setAttribute('href', `mailto:${data.email}`);
  }

  // CV Download Button
  const cvBtn = document.getElementById('btn-download-cv');
  if (cvBtn) {
    if (data.cvUrl) {
      cvBtn.setAttribute('href', data.cvUrl);
      cvBtn.setAttribute('download', data.cvFileName || 'CV_BuiUyenThu.pdf');
    } else {
      cvBtn.setAttribute('href', '#');
      cvBtn.addEventListener('click', (e) => {
        if (cvBtn.getAttribute('href') === '#') {
          e.preventDefault();
          alert('Vui lòng tải lên CV trong trang quản trị trước!');
        }
      });
    }
  }

  // Avatar URL
  const avatarImg = document.getElementById('avatar-img');
  if (avatarImg && data.avatarUrl) {
    avatarImg.src = data.avatarUrl;
  }

  // Skills
  if (data.skills) {
    const skillsMap = {
      'office': data.skills.officePct,
      'docs': data.skills.docsPct,
      'manage': data.skills.managePct,
      'admin': data.skills.adminPct,
      'comm': data.skills.commPct,
      'time': data.skills.timePct
    };

    for (const [key, pct] of Object.entries(skillsMap)) {
      const card = document.getElementById(`skill-${key}`);
      if (card) {
        const bar = card.querySelector('.skill-bar');
        const pctSpan = card.querySelector('.skill-pct');
        if (bar) {
          bar.style.setProperty('--pct', `${pct}%`);
        }
        if (pctSpan) {
          pctSpan.textContent = `${pct}%`;
        }
      }
    }
  }
}

// Initialise page details
applyPortfolioData(portfolioData);

// =============================================
// ACTIVE NAV LINK ON SCROLL
// =============================================
const sections = document.querySelectorAll('.section');
const navItems = document.querySelectorAll('.nav-item');

const sectionMap = {
  'hero': 'nav-hero',
  'about': 'nav-about',
  'education': 'nav-education',
  'skills': 'nav-skills',
  'contact': 'nav-contact',
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(n => n.classList.remove('active'));
      const navId = sectionMap[entry.target.id];
      if (navId) document.getElementById(navId)?.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));

// =============================================
// FADE IN UP ANIMATION ON SCROLL
// =============================================
const fadeEls = document.querySelectorAll(
  '.about-card, .stat-card, .edu-card, .skill-card, .contact-card, .contact-cta, .section-header'
);

fadeEls.forEach(el => el.classList.add('fade-in-up'));

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80 * (Array.from(fadeEls).indexOf(entry.target) % 6));
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

fadeEls.forEach(el => fadeObserver.observe(el));

// =============================================
// SMOOTH SCROLL FOR ALL ANCHOR LINKS
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// =============================================
// SKILL BAR ANIMATION ON VISIBILITY
// =============================================
const skillBars = document.querySelectorAll('.skill-bar');
skillBars.forEach(bar => {
  bar.style.width = '0';
});

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bars = entry.target.querySelectorAll('.skill-bar');
      bars.forEach((bar, i) => {
        setTimeout(() => {
          bar.style.animation = 'none';
          bar.style.transition = 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)';
          bar.style.width = bar.style.getPropertyValue('--pct') ||
            getComputedStyle(bar).getPropertyValue('--pct').trim();
        }, i * 100);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-card').forEach(card => barObserver.observe(card));

// =============================================
// TOOLTIP FOR NAV ITEMS
// =============================================
navItems.forEach(item => {
  const title = item.getAttribute('title');
  if (!title) return;

  item.addEventListener('mouseenter', () => {
    const tooltip = document.createElement('div');
    tooltip.textContent = title;
    tooltip.style.cssText = `
      position: fixed;
      left: 80px;
      background: #1a1a2e;
      color: #f8f8ff;
      font-size: 12px;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 6px;
      pointer-events: none;
      z-index: 999;
      border: 1px solid rgba(255,255,255,0.1);
      font-family: 'Inter', sans-serif;
      white-space: nowrap;
    `;
    const rect = item.getBoundingClientRect();
    tooltip.style.top = (rect.top + rect.height / 2 - 14) + 'px';
    tooltip.id = 'nav-tooltip';
    document.body.appendChild(tooltip);
  });

  item.addEventListener('mouseleave', () => {
    document.getElementById('nav-tooltip')?.remove();
  });
});

// =============================================
// CURSOR GLOW EFFECT (subtle)
// =============================================
const glow = document.createElement('div');
glow.style.cssText = `
  position: fixed;
  width: 300px; height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
  transform: translate(-50%, -50%);
  transition: opacity 0.3s ease;
`;
document.body.appendChild(glow);

document.addEventListener('mousemove', (e) => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});
