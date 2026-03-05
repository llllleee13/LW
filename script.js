// ============================================
// LOVING HOMES - MAIN JAVASCRIPT
// Version: 3.3 (بدون أنيميشن - مع شريط إمكانية الوصول الجانبي)
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initSmoothScroll();
    initFormValidation();
    initTestimonialsSlider();
    initFaqAccordion();
    initAccessibilityToolbar(); // شريط إمكانية الوصول الجانبي مع الصوت
    initLightbox();
});

// ===== Mobile Menu =====
function initMobileMenu() {
    const header = document.querySelector('header .container');
    const nav = document.querySelector('nav');
    if (!header || !nav) return;
    
    // Remove existing mobile menu button if any
    const existingBtn = document.querySelector('.mobile-menu-btn');
    if (existingBtn) existingBtn.remove();
    
    const menuBtn = document.createElement('button');
    menuBtn.classList.add('mobile-menu-btn');
    menuBtn.innerHTML = '☰';
    menuBtn.setAttribute('aria-label', 'القائمة');
    
    header.insertBefore(menuBtn, nav);
    
    menuBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        nav.classList.toggle('active');
        this.innerHTML = nav.classList.contains('active') ? '✕' : '☰';
    });
    
    document.addEventListener('click', function(e) {
        if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
            nav.classList.remove('active');
            menuBtn.innerHTML = '☰';
        }
    });
}

// ===== Smooth Scroll =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ===== Form Validation =====
function initFormValidation() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        
        clearErrors();
        let isValid = true;
        
        // Name validation
        if (!name.value.trim()) {
            showError(name, 'الاسم مطلوب');
            isValid = false;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            showError(email, 'البريد الإلكتروني مطلوب');
            isValid = false;
        } else if (!emailRegex.test(email.value)) {
            showError(email, 'البريد الإلكتروني غير صحيح');
            isValid = false;
        }
        
        // Message validation
        if (!message.value.trim()) {
            showError(message, 'الرسالة مطلوبة');
            isValid = false;
        } else if (message.value.length < 10) {
            showError(message, 'الرسالة قصيرة جداً');
            isValid = false;
        }
        
        if (isValid) {
            showNotification('✅ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً', 'success');
            this.reset();
        }
    });
}

function showError(field, message) {
    field.style.borderColor = '#dc3545';
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.color = '#dc3545';
    errorDiv.style.fontSize = '0.9rem';
    errorDiv.style.marginTop = '0.3rem';
    field.parentNode.appendChild(errorDiv);
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    document.querySelectorAll('.form-control').forEach(el => {
        el.style.borderColor = '';
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        padding: 15px 30px;
        border-radius: 50px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 10002;
        direction: rtl;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ===== Testimonials Slider =====
function initTestimonialsSlider() {
    const slider = document.querySelector('.testimonials-slider');
    if (!slider) return;
    
    const slides = slider.querySelectorAll('.testimonial-slide');
    const dots = slider.querySelectorAll('.slider-dot');
    const prevBtn = slider.querySelector('.slider-prev');
    const nextBtn = slider.querySelector('.slider-next');
    
    if (!slides.length) return;
    
    let currentSlide = 0;
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        });
    }
    
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => showSlide(i));
    });
    
    // Auto slide
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);
}

// ===== FAQ Accordion =====
function initFaqAccordion() {
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            const item = this.parentElement;
            item.classList.toggle('active');
        });
    });
}

// ===== Lightbox for Gallery =====
function initLightbox() {
    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.addEventListener('click', function() {
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <img src="${this.src}" alt="${this.alt}">
                    <button class="lightbox-close">✕</button>
                </div>
            `;
            
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';
            
            lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
                lightbox.remove();
                document.body.style.overflow = '';
            });
            
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    lightbox.remove();
                    document.body.style.overflow = '';
                }
            });
        });
    });
}

// ===== Text-to-Speech Function =====
let speechSynthesis = window.speechSynthesis;
let speechUtterance = null;
let isSpeaking = false;

function speakText(text) {
    // Stop any ongoing speech
    if (isSpeaking && speechSynthesis) {
        speechSynthesis.cancel();
    }
    
    // Create new utterance
    speechUtterance = new SpeechSynthesisUtterance(text);
    speechUtterance.lang = 'ar-SA'; // Arabic
    speechUtterance.rate = 0.9; // Speed
    speechUtterance.pitch = 1; // Pitch
    
    // Get available voices and try to set an Arabic voice
    const voices = speechSynthesis.getVoices();
    const arabicVoice = voices.find(voice => voice.lang.includes('ar'));
    if (arabicVoice) {
        speechUtterance.voice = arabicVoice;
    }
    
    // Handle events
    speechUtterance.onstart = function() {
        isSpeaking = true;
    };
    
    speechUtterance.onend = function() {
        isSpeaking = false;
    };
    
    speechUtterance.onerror = function() {
        isSpeaking = false;
        showNotification('عذراً، حدث خطأ في تشغيل الصوت', 'error');
    };
    
    // Start speaking
    speechSynthesis.speak(speechUtterance);
}

function stopSpeaking() {
    if (speechSynthesis) {
        speechSynthesis.cancel();
        isSpeaking = false;
    }
}

// ===== Accessibility Toolbar (شريط جانبي مع الصوت) - الجهة اليسرى =====
function initAccessibilityToolbar() {
    // Create toolbar HTML
    const toolbarHTML = `
        <div class="accessibility-toolbar">
            <button class="toolbar-toggle" aria-label="إمكانية الوصول">♿</button>
            <div class="toolbar-panel">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                    <h3 style="color: var(--primary-blue);">إمكانية الوصول</h3>
                    <button class="toolbar-close" style="background: none; border: none; font-size: 1.2rem; cursor: pointer;">✕</button>
                </div>
                
                <div class="toolbar-section">
                    <h3>🔤 حجم الخط</h3>
                    <div class="font-size-controls">
                        <button class="font-size-btn" id="font-decrease">-</button>
                        <span class="font-size-display" id="font-size">100%</span>
                        <button class="font-size-btn" id="font-increase">+</button>
                        <button class="font-size-btn" id="font-reset">↺</button>
                    </div>
                </div>
                
                <div class="toolbar-section">
                    <h3>🎨 الألوان</h3>
                    <div class="theme-options">
                        <button class="theme-option light active" data-theme="light">فاتح</button>
                        <button class="theme-option dark" data-theme="dark">داكن</button>
                        <button class="theme-option high-contrast" data-theme="high-contrast">تباين عالي</button>
                        <button class="theme-option blue" data-theme="blue">أزرق</button>
                    </div>
                </div>
                
                <div class="toolbar-section">
                    <h3>🔊 الصوت</h3>
                    <div class="toolbar-buttons">
                        <button class="toolbar-btn" id="read-page">
                            <span>🔊</span> قراءة الصفحة
                        </button>
                        <button class="toolbar-btn" id="stop-reading">
                            <span>⏹️</span> إيقاف القراءة
                        </button>
                    </div>
                </div>
                
                <div class="toolbar-section">
                    <h3>⚙️ إعدادات إضافية</h3>
                    <div class="toolbar-buttons">
                        <button class="toolbar-btn" id="large-images">
                            <span>🔍</span> تكبير الصور
                        </button>
                        <button class="toolbar-btn" id="line-spacing">
                            <span>📏</span> تباعد الأسطر
                        </button>
                    </div>
                </div>
                
                <button class="btn btn-secondary" id="reset-all" style="width: 100%;">إعادة ضبط الكل</button>
            </div>
        </div>
    `;
    
    // Remove existing toolbar if any
    const existingToolbar = document.querySelector('.accessibility-toolbar');
    if (existingToolbar) existingToolbar.remove();
    
    // Insert toolbar at the beginning of body
    document.body.insertAdjacentHTML('afterbegin', toolbarHTML);
    
    // ===== Toggle panel =====
    const toggleBtn = document.querySelector('.toolbar-toggle');
    const panel = document.querySelector('.toolbar-panel');
    const closeBtn = document.querySelector('.toolbar-close');
    
    toggleBtn.addEventListener('click', () => {
        panel.classList.toggle('open');
        const isOpen = panel.classList.contains('open');
        toggleBtn.setAttribute('aria-expanded', isOpen);
        toggleBtn.setAttribute('aria-label', isOpen ? 'إغلاق شريط إمكانية الوصول' : 'فتح شريط إمكانية الوصول');
    });
    
    closeBtn.addEventListener('click', () => {
        panel.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-label', 'فتح شريط إمكانية الوصول');
    });
    
    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.accessibility-toolbar')) {
            panel.classList.remove('open');
            toggleBtn.setAttribute('aria-expanded', 'false');
        }
    });
    
    // ===== Font size controls =====
    const fontSizeDisplay = document.getElementById('font-size');
    let fontSize = 100;
    
    document.getElementById('font-increase').addEventListener('click', () => {
        if (fontSize < 200) {
            fontSize += 10;
            document.body.style.fontSize = fontSize + '%';
            fontSizeDisplay.textContent = fontSize + '%';
            
            // Add classes for accessibility
            document.body.classList.remove('large-text', 'xlarge-text');
            if (fontSize >= 150) {
                document.body.classList.add('xlarge-text');
            } else if (fontSize >= 120) {
                document.body.classList.add('large-text');
            }
            
            localStorage.setItem('lovingHomes_fontSize', fontSize);
        }
    });
    
    document.getElementById('font-decrease').addEventListener('click', () => {
        if (fontSize > 70) {
            fontSize -= 10;
            document.body.style.fontSize = fontSize + '%';
            fontSizeDisplay.textContent = fontSize + '%';
            
            document.body.classList.remove('large-text', 'xlarge-text');
            if (fontSize >= 150) {
                document.body.classList.add('xlarge-text');
            } else if (fontSize >= 120) {
                document.body.classList.add('large-text');
            }
            
            localStorage.setItem('lovingHomes_fontSize', fontSize);
        }
    });
    
    document.getElementById('font-reset').addEventListener('click', () => {
        fontSize = 100;
        document.body.style.fontSize = '100%';
        fontSizeDisplay.textContent = '100%';
        document.body.classList.remove('large-text', 'xlarge-text');
        localStorage.removeItem('lovingHomes_fontSize');
    });
    
    // ===== Theme options =====
    document.querySelectorAll('.theme-option').forEach(opt => {
        opt.addEventListener('click', function() {
            document.querySelectorAll('.theme-option').forEach(o => o.classList.remove('active'));
            this.classList.add('active');
            
            const theme = this.dataset.theme;
            document.body.classList.remove('dark-theme', 'high-contrast-theme', 'blue-theme');
            
            if (theme !== 'light') {
                document.body.classList.add(theme + '-theme');
            }
            
            localStorage.setItem('lovingHomes_theme', theme);
        });
    });
    
    // ===== Read page (Text-to-Speech) =====
    const readPageBtn = document.getElementById('read-page');
    readPageBtn.addEventListener('click', function() {
        // Get all text content from main content area
        const mainContent = document.querySelector('main');
        if (mainContent) {
            // Get text from main content, excluding scripts and styles
            const textContent = mainContent.innerText;
            speakText(textContent);
            this.classList.add('active');
            showNotification('جاري قراءة الصفحة...', 'success');
        }
    });
    
    // ===== Stop reading =====
    const stopReadingBtn = document.getElementById('stop-reading');
    stopReadingBtn.addEventListener('click', function() {
        stopSpeaking();
        readPageBtn.classList.remove('active');
        showNotification('تم إيقاف القراءة', 'info');
    });
    
    // ===== Large images =====
    const largeImagesBtn = document.getElementById('large-images');
    largeImagesBtn.addEventListener('click', function() {
        document.body.classList.toggle('large-images');
        this.classList.toggle('active');
        
        if (document.body.classList.contains('large-images')) {
            this.innerHTML = '<span>🔍</span> تصغير الصور';
            localStorage.setItem('lovingHomes_images', 'large');
        } else {
            this.innerHTML = '<span>🔍</span> تكبير الصور';
            localStorage.setItem('lovingHomes_images', 'normal');
        }
    });
    
    // ===== Line spacing =====
    const lineSpacingBtn = document.getElementById('line-spacing');
    let lineSpacing = 1.7;
    
    lineSpacingBtn.addEventListener('click', function() {
        if (!this.classList.contains('active')) {
            lineSpacing = 2.2;
            document.body.style.lineHeight = lineSpacing;
            this.classList.add('active');
            this.innerHTML = '<span>📏</span> تباعد عادي';
            localStorage.setItem('lovingHomes_lineSpacing', 'large');
        } else {
            lineSpacing = 1.7;
            document.body.style.lineHeight = lineSpacing;
            this.classList.remove('active');
            this.innerHTML = '<span>📏</span> تباعد الأسطر';
            localStorage.setItem('lovingHomes_lineSpacing', 'normal');
        }
    });
    
    // ===== Reset all =====
    document.getElementById('reset-all').addEventListener('click', () => {
        // Reset font size
        fontSize = 100;
        document.body.style.fontSize = '100%';
        fontSizeDisplay.textContent = '100%';
        document.body.classList.remove('large-text', 'xlarge-text');
        
        // Reset theme
        document.body.classList.remove('dark-theme', 'high-contrast-theme', 'blue-theme');
        document.querySelectorAll('.theme-option').forEach(o => o.classList.remove('active'));
        document.querySelector('[data-theme="light"]').classList.add('active');
        
        // Stop speaking if active
        stopSpeaking();
        readPageBtn.classList.remove('active');
        
        // Reset images
        document.body.classList.remove('large-images');
        largeImagesBtn.innerHTML = '<span>🔍</span> تكبير الصور';
        largeImagesBtn.classList.remove('active');
        
        // Reset line spacing
        lineSpacing = 1.7;
        document.body.style.lineHeight = lineSpacing;
        lineSpacingBtn.innerHTML = '<span>📏</span> تباعد الأسطر';
        lineSpacingBtn.classList.remove('active');
        
        // Clear localStorage
        localStorage.clear();
    });
    
    // ===== Load saved preferences =====
    function loadSavedPreferences() {
        const savedFontSize = localStorage.getItem('lovingHomes_fontSize');
        if (savedFontSize) {
            fontSize = parseInt(savedFontSize);
            document.body.style.fontSize = fontSize + '%';
            fontSizeDisplay.textContent = fontSize + '%';
            
            if (fontSize >= 150) {
                document.body.classList.add('xlarge-text');
            } else if (fontSize >= 120) {
                document.body.classList.add('large-text');
            }
        }
        
        const savedTheme = localStorage.getItem('lovingHomes_theme');
        if (savedTheme && savedTheme !== 'light') {
            document.body.classList.add(savedTheme + '-theme');
            document.querySelector(`[data-theme="${savedTheme}"]`).classList.add('active');
            document.querySelector('[data-theme="light"]').classList.remove('active');
        }
        
        const savedImages = localStorage.getItem('lovingHomes_images');
        if (savedImages === 'large') {
            document.body.classList.add('large-images');
            largeImagesBtn.innerHTML = '<span>🔍</span> تصغير الصور';
            largeImagesBtn.classList.add('active');
        }
        
        const savedLineSpacing = localStorage.getItem('lovingHomes_lineSpacing');
        if (savedLineSpacing === 'large') {
            lineSpacing = 2.2;
            document.body.style.lineHeight = lineSpacing;
            lineSpacingBtn.innerHTML = '<span>📏</span> تباعد عادي';
            lineSpacingBtn.classList.add('active');
        }
    }
    
    loadSavedPreferences();
}