// ============================================
// THEME SWITCHING
// ============================================

const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;

// Load saved theme preference
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        updateThemeIcon();
    }
}

// Update theme icon
function updateThemeIcon() {
    const icon = themeToggle.querySelector('i');
    if (body.classList.contains('dark-theme')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Toggle theme
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    const isDark = body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon();
});

// Load theme on page load
loadTheme();

// ============================================
// MOBILE MENU
// ============================================

const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-menu a');

// Function to close mobile menu
function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    menuToggle.classList.remove('active');
}

if (menuToggle && mobileMenu) {
    // Toggle menu on hamburger click
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        mobileMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Close menu when clicking on a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        const isMenuOpen = mobileMenu.classList.contains('active');
        const isClickOnMenu = mobileMenu.contains(e.target);
        const isClickOnToggle = menuToggle.contains(e.target);
        
        if (isMenuOpen && !isClickOnMenu && !isClickOnToggle) {
            closeMobileMenu();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
}

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

const scrollToTopBtn = document.getElementById('scrollToTopBtn');

// Show/hide scroll to top button based on scroll position
window.addEventListener('scroll', () => {
    if (window.pageYOffset > window.innerHeight / 2) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

// Scroll to top when button is clicked
if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


// ============================================
// SLIDER FUNCTIONALITY
// ============================================

let currentSlide = 0;

function showSlide(n) {
    const slider = document.getElementById('casesSlider');
    const wrapper = document.querySelector('.slider-wrapper');
    const dots = document.querySelectorAll('.dot');
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;

    if (!slider || !wrapper || totalSlides === 0) return;

    // Calculate pixel shift based on visible wrapper width — robust across breakpoints
    const shift = wrapper.clientWidth * n;
    slider.style.transform = `translateX(-${shift}px)`;

    // Update dots
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[n]) {
        dots[n].classList.add('active');
    }
}

function nextSlide() {
    const slides = document.querySelectorAll('.slide');
    const total = slides.length || 1;
    currentSlide = (currentSlide + 1) % total;
    showSlide(currentSlide);
}

function prevSlide() {
    const slides = document.querySelectorAll('.slide');
    const total = slides.length || 1;
    currentSlide = (currentSlide - 1 + total) % total;
    showSlide(currentSlide);
}

function goToSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const total = slides.length || 1;
    currentSlide = Math.max(0, Math.min(n, total - 1));
    showSlide(currentSlide);
}

// Auto-slide every 8 seconds
let autoSlideInterval = setInterval(nextSlide, 8000);

// Recompute position on resize (keeps current slide correctly aligned)
window.addEventListener('resize', () => showSlide(currentSlide));

// ============================================
// SCROLL TO SECTIONS
// ============================================

function scrollToConsultation() {
    const consultationSection = document.getElementById('contacts');
    consultationSection.scrollIntoView({ behavior: 'smooth' });
}

function scrollToContact() {
    const consultationSection = document.getElementById('contacts');
    consultationSection.scrollIntoView({ behavior: 'smooth' });
}

// Scroll to the phone contact element ("Позвоните нам") and focus it
function scrollToCall() {
    const phoneLink = document.querySelector('.consultation-contacts .contact-item a[href^="tel:"]');
    if (phoneLink) {
        phoneLink.scrollIntoView({ behavior: 'smooth', block: 'center' });
        try { phoneLink.focus({preventScroll: true}); } catch (e) {}
    } else {
        // fallback to consultation section
        scrollToConsultation();
    }
}

// ============================================
// MODAL FUNCTIONALITY
// ============================================

const caseData = [
    {
        icon: 'fa-store',
        category: 'Разработка сайтов',
        title: 'Online-магазин TechHub',
        description: 'Создали полнофункциональный e-commerce платформу с интеграцией платежных систем и CRM.',
        task: 'Клиент нуждался в современной платформе для продажи электроники с интеграцией различных платежных систем, системой управления складом и CRM.',
        solution: 'Разработали custom e-commerce решение на React и Node.js с интеграцией Stripe, Yandex.Kassa, 1C. Внедрили систему рекомендаций, аналитику продаж и мобильный UI.',
        tech: 'React, Node.js, PostgreSQL, Stripe API, Yandex.Kassa, Redux, Docker',
        stat1: '+340%',
        stat1Text: 'Прирост продаж',
        stat2: '2.5х',
        stat2Text: 'Рост трафика',
        stat3: '12 недель',
        stat3Text: 'Длительность'
    },
    {
        icon: 'fa-chart-bar',
        category: 'Контекстная реклама',
        title: 'Компания SmartConsult',
        description: 'Запустили рекламную кампанию с точной таргетизацией и достигли минимальной стоимости клиента.',
        task: 'B2B компания нуждалась в генерации высококачественных лидов, но тратила большие бюджеты с низким ROI на старых кампаниях.',
        solution: 'Провели аудит существующих кампаний, переработали целевые аудитории, создали новые креативы и посадочные страницы. Внедрили пиксели отслеживания и настроили ROAS оптимизацию.',
        tech: 'Google Ads, Яндекс.Директ, Facebook Ads, Google Analytics 4, Tag Manager',
        stat1: '-45%',
        stat1Text: 'CPC снижен',
        stat2: '+180',
        stat2Text: 'Заявок в месяц',
        stat3: '3 месяца',
        stat3Text: 'Длительность'
    },
    {
        icon: 'fa-search',
        category: 'SEO продвижение',
        title: 'Студия интерьера LuxInterior',
        description: 'Вывели на первые позиции в Яндекс и Google по конкурентным запросам в сфере дизайна интерьера.',
        task: 'Компания была невидима в поиске по основным запросам. Конкуренты занимали ТОП позиции в Москве и области.',
        solution: 'Провели глубокий анализ ниши, создали контент-план, переработали техническое SEO, нарастили ссылочный профиль через PR и партнерства. Оптимизировали все страницы.',
        tech: 'Semrush, Ahrefs, Yandex Webmaster, Google Search Console, Screaming Frog',
        stat1: '15 ТОП',
        stat1Text: 'Позиций в Google',
        stat2: '+890%',
        stat2Text: 'Органический трафик',
        stat3: '8 месяцев',
        stat3Text: 'Длительность'
    },
    {
        icon: 'fa-comments',
        category: 'Telegram продвижение',
        title: 'EdTech проект Knowly',
        description: 'Развили канал с 0 до 50K подписчиков за 8 месяцев с систематизированной стратегией контента.',
        task: 'Новый образовательный проект нуждался в быстром наборе аудитории и построении сообщества для запуска платных программ.',
        solution: 'Разработали стратегию контента с учетом целевой аудитории, создали систему лид-магнитов, провели кросс-промоцию с партнерами, внедрили боты для взаимодействия.',
        tech: 'Telegram Bot API, Python, PostgreSQL, Mailchimp, Airtable',
        stat1: '50K+',
        stat1Text: 'Подписчиков',
        stat2: '12%',
        stat2Text: 'Средний engagement',
        stat3: '8 месяцев',
        stat3Text: 'Длительность'
    },
    {
        icon: 'fa-laptop',
        category: 'Разработка сайтов',
        title: 'SaaS платформа CloudDrive',
        description: 'Разработали облачное хранилище с интеграцией платежей, коллаборацией и API для партнеров.',
        task: 'Стартап нужна была веб-платформа для облачного хранения файлов с возможностью совместной работы и монетизацией через подписки.',
        solution: 'Создали масштабируемую архитектуру на AWS, реализовали WebSocket для real-time синхронизации, интегрировали Stripe, развернули микросервисы.',
        tech: 'React, Node.js, AWS S3, WebSocket, Stripe, MongoDB, Docker, Kubernetes',
        stat1: '10K+',
        stat1Text: 'Активных пользователей',
        stat2: '$50K',
        stat2Text: 'MRR за 6 месяцев',
        stat3: '16 недель',
        stat3Text: 'Длительность'
    },
    {
        icon: 'fa-bullseye',
        category: 'Контекстная реклама',
        title: 'Beauty бренд GlowUp',
        description: 'Масштабировали рекламную кампанию в Instagram и Facebook с 3% CPA до 1.5% за 3 месяца.',
        task: 'E-commerce бренд нужно было снизить стоимость привлечения клиента при росте объемов продаж.',
        solution: 'Внедрили динамические объявления, настроили аудиторию по поведению, создали серию креативов, использовали ИИ для оптимизации ставок.',
        tech: 'Facebook Ads Manager, Instagram Shopping, Pixel Tracking, A/B Testing, Lookalike Audience',
        stat1: '-50%',
        stat1Text: 'CPA снижена',
        stat2: '3x',
        stat2Text: 'ROAS увеличен',
        stat3: '3 месяца',
        stat3Text: 'Длительность'
    },
    {
        icon: 'fa-chart-line',
        category: 'SEO продвижение',
        title: 'Юридическое агентство LegalPro',
        description: 'Вывели в топ по 50+ коммерческим запросам в области корпоративного права за 10 месяцев.',
        task: 'Юридическое агентство не получало клиентов из поиска и полностью зависело от рефералов.',
        solution: 'Создали мощный контент-центр, оптимизировали техническое SEO, нарастили авторитет через публикации в соответствующих источниках.',
        tech: 'Technical SEO, Content Marketing, Link Building, RankTracker, Screaming Frog, Google Business Profile',
        stat1: '50+',
        stat1Text: 'ТОП-10 позиций',
        stat2: '+1200%',
        stat2Text: 'Лидов из поиска',
        stat3: '10 месяцев',
        stat3Text: 'Длительность'
    },
    {
        icon: 'fa-paper-plane',
        category: 'Telegram продвижение',
        title: 'Финтех проект MoneyFlow',
        description: 'Построили сообщество инвесторов в Telegram с 0 до 35K и заработали $200K на платных подписках.',
        task: 'Финтех сервис нужно было быстро создать лояльное сообщество и монетизировать через Telegram.',
        solution: 'Разработали контент-план по инвестициям, создали учебную программу, внедрили платные каналы, использовали ботов для автоматизации.',
        tech: 'Telegram Bot API, Python, Payment Systems (Stripe, QIWI), Content Calendar, Analytics',
        stat1: '35K+',
        stat1Text: 'Сообщество',
        stat2: '$200K',
        stat2Text: 'Доход за год',
        stat3: '12 месяцев',
        stat3Text: 'Длительность'
    }
];

function openCaseModal(index) {
    const modal = document.getElementById('caseModal');
    const data = caseData[index];
    
    document.getElementById('modalTitle').textContent = data.title;
    document.querySelector('.case-category').textContent = data.category;
    document.getElementById('modalDescription').textContent = data.description;
    document.getElementById('modalTask').textContent = data.task;
    document.getElementById('modalSolution').textContent = data.solution;
    document.getElementById('modalTech').textContent = data.tech;
    document.getElementById('stat1Strong').textContent = data.stat1;
    document.getElementById('stat1Text').textContent = data.stat1Text;
    document.getElementById('stat2Strong').textContent = data.stat2;
    document.getElementById('stat2Text').textContent = data.stat2Text;
    document.getElementById('stat3Strong').textContent = data.stat3;
    document.getElementById('stat3Text').textContent = data.stat3Text;
    
    // Update image icon
    const modalImage = document.querySelector('.modal-image');
    modalImage.innerHTML = `<i class="fas ${data.icon}" aria-hidden="true"></i>`;
    // make the image/icon act as a control that scrolls to phone contact
    modalImage.setAttribute('role', 'button');
    modalImage.setAttribute('tabindex', '0');
    modalImage.style.cursor = 'pointer';
    modalImage.onclick = () => { scrollToCall(); };
    modalImage.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') scrollToCall(); });
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCaseModal() {
    const modal = document.getElementById('caseModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('caseModal');
    if (e.target === modal) {
        closeCaseModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCaseModal();
    }
});

// ============================================
// SMOOTH SCROLL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // restore opacity (was set to 0 initially) and trigger animation
            entry.target.style.opacity = '';
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards, stage cards, pricing cards
document.querySelectorAll('.service-card, .stage-card, .pricing-card, .faq-item').forEach(el => {
    el.style.animation = 'none';
    el.style.opacity = '0';
    observer.observe(el);
});

// ============================================
// FAQ ACCORDION
// ============================================

const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        
        // Close other items
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== faqItem) {
                item.classList.remove('active');
            }
        });
        
        // Toggle current item
        faqItem.classList.toggle('active');
    });
});

// ============================================
// FORM SUBMISSION
// ============================================

const consultationForm = document.getElementById('consultationForm');

consultationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values using name attributes
    const formData = new FormData(consultationForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const message = formData.get('message');
    
    // Show success message (in real project, send to server)
    const submitBtn = consultationForm.querySelector('button');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Спасибо! Мы скоро свяжемся';
    submitBtn.style.background = 'linear-gradient(135deg, #a8e6a1, #7ec97e)';
    
    // Reset form
    consultationForm.reset();
    
    // Restore button after 3 seconds
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
    }, 3000);
    
    console.log('Form data:', { name, email, phone, message });
});

// ============================================
// HEADER SCROLL EFFECT
// ============================================

const header = document.querySelector('.header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add subtle shadow on scroll
    if (scrollTop > 10) {
        header.style.borderBottomColor = 'var(--accent)';
        header.style.borderBottomWidth = '1px';
    } else {
        header.style.borderBottomColor = 'var(--border)';
        header.style.borderBottomWidth = '1px';
    }
    
    lastScrollTop = scrollTop;
});

// ============================================
// PARALLAX EFFECT ON SCROLL
// ============================================

const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {
    const scrollPosition = window.pageYOffset;
    if (hero) {
        hero.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }
});

// ============================================
// ACTIVE NAV LINK ON SCROLL
// ============================================

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = 'var(--accent)';
        } else {
            link.style.color = 'var(--text-secondary)';
        }
    });
});

// ============================================
// CURSOR EFFECTS FOR PREMIUM FEEL
// ============================================

document.addEventListener('mousemove', (e) => {
    // You can add custom cursor effects here if needed
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Lazy loading for images (if any)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// ACCESSIBILITY
// ============================================

// Keyboard navigation for buttons
document.querySelectorAll('.cta-button, .pricing-btn, .icon-btn').forEach(btn => {
    btn.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            btn.click();
        }
    });
});

// ============================================
// SMOOTH SCROLL ENHANCEMENT
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ============================================
// DYNAMIC BUTTON INTERACTIONS
// ============================================

document.querySelectorAll('.icon-btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-4px) scale(1.05)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// (header logo / pricing CTA handlers removed — reverting to original behavior)
// Header logo: scroll to very top of the page
const headerLogo = document.querySelector('.header .header-logo');
if (headerLogo) {
    headerLogo.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Pricing card buttons: scroll to contacts section
document.querySelectorAll('.pricing-cta').forEach(btn => {
    btn.addEventListener('click', () => {
        const contactsSection = document.getElementById('contacts');
        if (contactsSection) {
            contactsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            const firstControl = contactsSection.querySelector('.consultation-form input, .consultation-form textarea, .consultation-contacts a');
            if (firstControl) {
                try { firstControl.focus({ preventScroll: true }); } catch (e) {}
            }
        } else {
            scrollToConsultation();
        }
    });
});

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize slider
    showSlide(0);
    
    // Preload critical resources
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    document.head.appendChild(link);
});

// Add loading state to document
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('loaded');
});
