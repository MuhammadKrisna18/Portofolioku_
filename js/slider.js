export function initImageSliders(container = document) {
    const sliders = container.querySelectorAll('.slider-container');
    
    sliders.forEach(slider => {
        // If already initialized, don't re-add buttons and dots
        if (slider.dataset.sliderInitialized === 'true') return;
        
        const track = slider.querySelector('.slider-track');
        if (!track) return;
        const slides = track.querySelectorAll('.slider-slide');
        
        // If 1 or 0 slides, no need for arrows or dots
        if (slides.length <= 1) return;
        
        slider.dataset.sliderInitialized = 'true';
        
        // Create navigation elements
        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'slider-btn prev';
        prevBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>';
        prevBtn.setAttribute('aria-label', 'Previous slide');
        
        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'slider-btn next';
        nextBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>';
        nextBtn.setAttribute('aria-label', 'Next slide');
        
        const dotsContainer = document.createElement('div');
        dotsContainer.className = 'slider-dots';
        
        slider.appendChild(prevBtn);
        slider.appendChild(nextBtn);
        slider.appendChild(dotsContainer);
        
        let currentIndex = 0;
        
        // Create dots
        slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
            dot.addEventListener('click', (e) => {
                e.stopPropagation();
                goToSlide(i);
            });
            dotsContainer.appendChild(dot);
        });
        
        const dots = dotsContainer.querySelectorAll('.slider-dot');
        
        function updateSlider() {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
        }
        
        function goToSlide(index) {
            currentIndex = index;
            updateSlider();
        }
        
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            currentIndex = (currentIndex > 0) ? currentIndex - 1 : slides.length - 1;
            updateSlider();
        });
        
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            currentIndex = (currentIndex < slides.length - 1) ? currentIndex + 1 : 0;
            updateSlider();
        });
    });
}

