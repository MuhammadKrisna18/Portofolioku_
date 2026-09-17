import { initDynamicYear, initSmoothScroll } from './js/utils.js';
import { initSplashScreen, initScrollProgress, initBackToTop, initNavbar, initScrollAnimations } from './js/ui.js';
import { initTooltips, initContactForm, initButtonRipple } from './js/components.js';
import { renderProjects } from './js/projects.js';
import { initProjectModals } from './js/project-modal.js';
import { initImageSliders } from './js/slider.js';

// Utils
initDynamicYear();
initSmoothScroll();

// UI
initSplashScreen();
initScrollProgress();
initBackToTop();
initNavbar();

// Render Dynamic Projects
renderProjects();

// Animations
initScrollAnimations();

// Components
initTooltips();
initContactForm();
initButtonRipple();
initProjectModals();
initImageSliders();
