const phoneInput = document.querySelector('input[name="phone"]');

if (phoneInput) {
    phoneInput.addEventListener('input', () => {
        const digits = phoneInput.value.replace(/\D/g, '').slice(0, 11);
        let normalized = digits;

        if (normalized.startsWith('8')) {
            normalized = `7${normalized.slice(1)}`;
        }

        if (!normalized.startsWith('7') && normalized.length > 0) {
            normalized = `7${normalized}`;
        }

        const part1 = normalized.slice(1, 4);
        const part2 = normalized.slice(4, 7);
        const part3 = normalized.slice(7, 9);
        const part4 = normalized.slice(9, 11);

        let value = '+7';
        if (part1) value += ` (${part1}`;
        if (part1.length === 3) value += ')';
        if (part2) value += ` ${part2}`;
        if (part3) value += `-${part3}`;
        if (part4) value += `-${part4}`;

        phoneInput.value = value;
    });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

const form = document.querySelector('form');
if (form) {
    form.addEventListener('submit', (event) => {
        const requiredFields = form.querySelectorAll('[required]');
        let hasError = false;

        requiredFields.forEach((field) => {
            const invalidCheckbox = field.type === 'checkbox' && !field.checked;
            if (!field.value || invalidCheckbox) {
                field.setAttribute('aria-invalid', 'true');
                hasError = true;
            } else {
                field.removeAttribute('aria-invalid');
            }
        });

        if (hasError) {
            event.preventDefault();
            const firstInvalid = form.querySelector('[aria-invalid="true"]');
            firstInvalid?.focus();
            return;
        }

        if (form.dataset.staticDemo === 'true') {
            event.preventDefault();
            const successMessage = document.querySelector('.static-success');
            if (successMessage) {
                successMessage.hidden = false;
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            form.reset();
        }
    });
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

async function bootMotion() {
    if (prefersReducedMotion) return;

    try {
        const { animate, inView, stagger } = await import('https://esm.sh/framer-motion@12.41.0?bundle');

        const easeOut = [0.16, 1, 0.3, 1];
        const heroItems = [
            '.hero .eyebrow',
            '.hero h1',
            '.hero-lead',
            '.hero-actions',
            '.hero-stage',
            '.hero-facts',
        ].map((selector) => document.querySelector(selector)).filter(Boolean);

        animate(heroItems, { opacity: [0, 1], y: [22, 0] }, {
            delay: stagger(0.08),
            duration: 0.82,
            ease: easeOut,
        });

        animate('.service-chip', { opacity: [0, 1], y: [12, 0], scale: [0.94, 1] }, {
            delay: stagger(0.12, { startDelay: 0.72 }),
            duration: 0.55,
            ease: easeOut,
        });

        document.querySelectorAll('.section-head, .shop-layout > *, .proof-layout > *, .contacts-layout > *').forEach((element) => {
            animate(element, { opacity: 0, y: 28 }, { duration: 0 });
            inView(element, () => {
                animate(element, { opacity: 1, y: 0 }, { duration: 0.72, ease: easeOut });
            }, { margin: '0px 0px -12% 0px' });
        });

        [
            '.service-card',
            '.shop-list span',
            '.gallery-card',
            '.advantage',
            '.strength-card',
            '.steps li',
            '.contact-list li',
        ].forEach((selector) => {
            const elements = document.querySelectorAll(selector);
            elements.forEach((element) => animate(element, { opacity: 0, y: 30 }, { duration: 0 }));
            inView(elements[0] || selector, () => {
                animate(elements, { opacity: 1, y: 0 }, {
                    delay: stagger(0.06),
                    duration: 0.62,
                    ease: easeOut,
                });
            }, { margin: '0px 0px -10% 0px' });
        });

        document.querySelectorAll('.btn, .service-cta, .service-card, .shop-list span, .gallery-card, .advantage, .strength-card, .steps li').forEach((element) => {
            element.addEventListener('pointerenter', () => {
                animate(element, { y: -5, scale: 1.01 }, { duration: 0.24, ease: easeOut });
            });
            element.addEventListener('pointerleave', () => {
                animate(element, { y: 0, scale: 1 }, { duration: 0.3, ease: easeOut });
            });
            element.addEventListener('pointerdown', () => {
                animate(element, { scale: 0.985 }, { duration: 0.1 });
            });
            element.addEventListener('pointerup', () => {
                animate(element, { scale: 1.01 }, { duration: 0.16, ease: easeOut });
            });
        });
    } catch (error) {
        console.warn('Framer Motion animations were skipped:', error);
    }
}

bootMotion();
