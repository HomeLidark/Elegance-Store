/* ============================================
   Navbar Scroll Effect
============================================ */
const navbar = document.getElementById('mainNavbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* ============================================
   Active Nav Link on Scroll
============================================ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

if (sections.length && navLinks.length) {
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

/* ============================================
   Back to Top Button
============================================ */
const backToTop = document.getElementById('backToTop');

if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ============================================
   Smooth Scroll for Anchor Links
============================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

/* ============================================
   Billing Toggle (markiting.html)
============================================ */
let billingMode = 'monthly';

function switchBilling(mode, btn) {
    billingMode = mode;

    document.querySelectorAll('.billing-toggle button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.amount').forEach(amount => {
        const monthly = amount.dataset.monthly;
        const annual = amount.dataset.annual;
        if (monthly && annual) {
            amount.textContent = mode === 'monthly' ? monthly : annual;
        }
    });

    document.querySelectorAll('.price-amount .note').forEach(note => {
        note.textContent = mode === 'monthly' ? 'يُدفع شهرياً' : 'يُدفع سنوياً';
    });

    document.querySelectorAll('.annual-price').forEach(el => {
        if (el.textContent.includes('سنوياً')) {
            el.style.display = mode === 'annual' ? 'block' : 'none';
        }
    });
}

/* ============================================
   FAQ Toggle (markiting.html)
============================================ */
function toggleFaq(el) {
    el.parentElement.classList.toggle('active');
}

/* ============================================
   Request Package → WhatsApp
============================================ */
function requestPackage(packageName, event) {
    if (event) event.preventDefault();

    const phone = '970597514338';
    const billing = billingMode === 'monthly' ? 'شهري' : 'سنوي';
    const message = `مرحباً، أريد الاشتراك في باقة "${packageName}" (${billing}) من نظام متجر الأناقة.`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}