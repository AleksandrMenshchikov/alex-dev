// ===== ПЛАВНАЯ ПРОКРУТКА =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 60,
                behavior: 'smooth'
            });

            // Закрыть меню на мобильных
            closeMobileMenu();
        }
    });
});

// ===== ФИКСИРОВАННАЯ ШАПКА =====
window.addEventListener('scroll', function () {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===== МОБИЛЬНОЕ МЕНЮ =====
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('navMobile');
const navTablet = document.getElementById('navTablet');

function closeMobileMenu() {
    navMobile.classList.remove('active');
    navTablet.classList.remove('active');
    hamburger.textContent = '☰';
}

function openMobileMenu() {
    navMobile.classList.add('active');
    navTablet.classList.add('active');
    hamburger.textContent = '✕';
}

hamburger.addEventListener('click', () => {
    if (navMobile.classList.contains('active') || navTablet.classList.contains('active')) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
});

// ===== ЗАКРЫТИЕ МЕНЮ ПРИ КЛИКЕ =====
document.querySelectorAll('.nav-links-mobile a, .nav-links-tablet a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// ===== АНИМАЦИЯ ПРИ ПРОКРУТКЕ =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Наблюдаем за элементами
document.querySelectorAll('.skill-category, .project-card, .experience-item').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== ЗАКРЫТИЕ МЕНЮ ПРИ КЛИКЕ ВНЕ ЕГО =====
document.addEventListener('click', function (e) {
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;

    if (isMobile && !navMobile.contains(e.target) && !hamburger.contains(e.target) && navMobile.classList.contains('active')) {
        closeMobileMenu();
    }

    if (isTablet && !navTablet.contains(e.target) && !hamburger.contains(e.target) && navTablet.classList.contains('active')) {
        closeMobileMenu();
    }
});

// ===== АНИМАЦИЯ СТАТИСТИКИ ПРИ ПРОКРУТКЕ =====
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.textContent);
                let count = 0;
                const increment = target / 30;

                const updateCount = () => {
                    count += increment;
                    if (count < target) {
                        if (stat.textContent.includes('+')) {
                            stat.textContent = Math.floor(count) + '+';
                        } else {
                            stat.textContent = Math.floor(count).toString();
                        }
                        requestAnimationFrame(updateCount);
                    } else {
                        stat.textContent = target + (stat.textContent.includes('+') ? '+' : '');
                    }
                };

                setTimeout(updateCount, 100);
            });

            statsObserver.unobserve(entry.target);
        }
    });
}, {threshold: 0.5});

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}
