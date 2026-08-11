export function initTooltips() {
    document.querySelectorAll('.school-name').forEach(schoolName => {
        const tooltip = schoolName.querySelector('.school-image-tooltip');

        schoolName.addEventListener('mouseenter', function() {
            tooltip.style.animation = 'tooltipSlideRotate 0.6s ease';
        });

        schoolName.addEventListener('mouseleave', function() {
            tooltip.style.animation = 'none';
        });

        if (window.innerWidth <= 768) {
            schoolName.addEventListener('click', function(e) {
                e.stopPropagation();
                document.querySelectorAll('.school-name').forEach(el => {
                    if (el !== this) {
                        el.classList.remove('active');
                    }
                });
                this.classList.toggle('active');
            });
        }
    });

    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!e.target.closest('.school-name')) {
                document.querySelectorAll('.school-name').forEach(el => {
                    el.classList.remove('active');
                });
            }
        }
    });

    if (window.innerWidth <= 768) {
        document.querySelectorAll('.skill-card').forEach(skillCard => {
            skillCard.addEventListener('click', function(e) {
                e.stopPropagation();
                document.querySelectorAll('.skill-card').forEach(card => {
                    if (card !== this) {
                        card.classList.remove('active');
                    }
                });
                this.classList.toggle('active');
            });
        });
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.skill-card')) {
                document.querySelectorAll('.skill-card').forEach(card => {
                    card.classList.remove('active');
                });
            }
        });
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes tooltipSlideRotate {
            0% {
                opacity: 0;
                transform: translateY(-50%) scale(0.95);
            }
            100% {
                opacity: 1;
                transform: translateY(-50%) scale(1);
            }
        }
    `;
    document.head.appendChild(style);

    ['its-campus.webp', 'man2-campus.webp'].forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

export function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const submitBtn = contactForm.querySelector('button[type="submit"]');

            if (!name || !email || !message) {
                alert('Por favor, rellene todos los campos.');
                return;
            }

            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        access_key: '870554e9-c995-42a8-af40-798669b8b90c',
                        name: name,
                        email: email,
                        message: message,
                        subject: `New Message from ${name} (WebPortofolio)`
                    })
                });

                const result = await response.json();
                
                if (response.status === 200) {
                    alert('¡Éxito! Tu mensaje ha sido enviado.');
                    contactForm.reset();
                } else {
                    alert('Error al enviar el mensaje. Por favor, inténtalo de nuevo.');
                    console.error(result);
                }
            } catch (error) {
                alert('Error al enviar el mensaje. Por favor, revisa tu conexión a internet.');
                console.error(error);
            } finally {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
}

export function initButtonRipple() {
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });
}
