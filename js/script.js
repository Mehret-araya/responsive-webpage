/*
// ============================================
// COMPLETE SCRIPT.JS - ALL FEATURES WORKING
// ============================================

// ============================================
// 1. CONTACT FORM VALIDATION (YOUR EXISTING CODE)
// ============================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = 'form-message mt-3';

        if (name === "") {
            messageDiv.innerHTML = `
                <div class="alert alert-danger" role="alert">
                    <i class="fas fa-exclamation-circle me-2"></i>
                    Please enter your name
                </div>
            `;
            contactForm.appendChild(messageDiv);
            return;
        }

        if (email === "") {
            messageDiv.innerHTML = `
                <div class="alert alert-danger" role="alert">
                    <i class="fas fa-exclamation-circle me-2"></i>
                    Please enter your email
                </div>
            `;
            contactForm.appendChild(messageDiv);
            return;
        }

        if (message === "") {
            messageDiv.innerHTML = `
                <div class="alert alert-danger" role="alert">
                    <i class="fas fa-exclamation-circle me-2"></i>
                    Please enter your message
                </div>
            `;
            contactForm.appendChild(messageDiv);
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            messageDiv.innerHTML = `
                <div class="alert alert-danger" role="alert">
                    <i class="fas fa-exclamation-circle me-2"></i>
                    Please enter a valid email address
                </div>
            `;
            contactForm.appendChild(messageDiv);
            return;
        }

        messageDiv.innerHTML = `
            <div class="alert alert-success" role="alert">
                <i class="fas fa-check-circle me-2"></i>
                Thank you <strong>${name}</strong>! Your message has been sent successfully.
            </div>
        `;
        contactForm.appendChild(messageDiv);
        contactForm.reset();

        setTimeout(() => {
            const msg = document.querySelector('.form-message');
            if (msg) {
                msg.style.transition = 'opacity 0.5s';
                msg.style.opacity = '0';
                setTimeout(() => msg.remove(), 500);
            }
        }, 5000);
    });
}

// ============================================
// 2. FIX: "SHOP NOW" BUTTONS - SCROLL TO PRODUCTS
// ============================================

// Wait for page to fully load
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Page loaded - fixing Shop Now buttons...');
    
    // Method 1: Find all buttons/links with text "Shop Now"
    const allElements = document.querySelectorAll('a, button, .btn');
    const shopButtons = [];
    
    allElements.forEach(element => {
        // Check if text content is exactly "Shop Now" (case insensitive)
        const text = element.textContent.trim();
        if (text.toLowerCase() === 'shop now') {
            shopButtons.push(element);
            console.log('✅ Found Shop Now button:', element);
        }
    });
    
    // Method 2: Find by specific classes
    document.querySelectorAll('.btn-shop-now, .shop-now-btn, .hero-btn, .btn-primary').forEach(btn => {
        const text = btn.textContent.trim();
        if (text.toLowerCase() === 'shop now' && !shopButtons.includes(btn)) {
            shopButtons.push(btn);
            console.log('✅ Found Shop Now button (by class):', btn);
        }
    });
    
    console.log(`📊 Total "Shop Now" buttons found: ${shopButtons.length}`);
    
    // Add click event to each Shop Now button
    shopButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault();
            event.stopPropagation();
            
            console.log('🛒 Shop Now button clicked!');
            
            // Try to find products section
            let target = document.querySelector('#products, #featured-products, .products, .product-grid, .featured-products');
            
            if (target) {
                console.log('✅ Found products section, scrolling...');
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            } else {
                console.log('⚠️ No products section found, scrolling down page');
                // Scroll to 60% of page (where products usually are)
                window.scrollTo({
                    top: document.body.scrollHeight * 0.5,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ============================================
    // 3. FIX: "ADD TO CART" BUTTONS
    // ============================================
    
    const cartButtons = document.querySelectorAll('.add-to-cart, .btn-add-to-cart, .btn-add');
    console.log(`🛒 "Add to Cart" buttons found: ${cartButtons.length}`);
    
    cartButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault();
            event.stopPropagation();
            
            console.log('🛒 Add to Cart clicked!');
            
            // Find product name
            const card = this.closest('.card, .product-card, .product-item');
            let productName = 'Product';
            
            if (card) {
                const nameEl = card.querySelector('.card-title, h5, h4, .product-name, .title');
                if (nameEl) {
                    productName = nameEl.textContent.trim();
                }
            }
            
            // Change button feedback
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check me-1"></i> Added!';
            this.classList.remove('btn-primary', 'btn-outline-primary');
            this.classList.add('btn-success');
            
            // Show notification
            showNotification(`${productName} added to cart! 🛒`);
            
            // Reset button after 2 seconds
            setTimeout(() => {
                this.innerHTML = originalText;
                this.classList.remove('btn-success');
                this.classList.add('btn-primary');
            }, 2000);
        });
    });
    
    // ============================================
    // 4. NOTIFICATION SYSTEM
    // ============================================
    
    function showNotification(message) {
        // Remove existing notification
        const existing = document.querySelector('.notification-toast');
        if (existing) existing.remove();
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = 'notification-toast';
        notification.innerHTML = `
            <div class="alert alert-success position-fixed top-0 end-0 m-3 shadow-lg" 
                 style="z-index: 9999; border-radius: 12px; background: #28a745; color: white; 
                        animation: slideIn 0.5s ease-out; min-width: 250px;">
                <i class="fas fa-check-circle me-2"></i>
                ${message}
            </div>
        `;
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            const el = document.querySelector('.notification-toast');
            if (el) {
                el.style.animation = 'slideOut 0.5s ease-out';
                setTimeout(() => el.remove(), 500);
            }
        }, 3000);
    }
    
    // ============================================
    // 5. DARK MODE TOGGLE (If you have it)
    // ============================================
    
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            const icon = this.querySelector('i');
            if (document.body.classList.contains('dark-mode')) {
                icon.className = 'fas fa-sun';
                localStorage.setItem('theme', 'dark');
            } else {
                icon.className = 'fas fa-moon';
                localStorage.setItem('theme', 'light');
            }
            console.log('🌓 Theme toggled');
        });
        
        // Load saved theme
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            const icon = themeToggle.querySelector('i');
            if (icon) icon.className = 'fas fa-sun';
        }
    }
    
    // ============================================
    // 6. SMOOTH SCROLL FOR ALL ANCHOR LINKS
    // ============================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                console.log(`📜 Scrolling to: ${href}`);
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ============================================
    // 7. ADD ANIMATION STYLES (If not in CSS)
    // ============================================
    
    // Check if styles already exist
    if (!document.querySelector('#dynamic-styles')) {
        const style = document.createElement('style');
        style.id = 'dynamic-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }






            
            body.dark-mode {
                background-color: #1a1a2e;
                color: #ffffff;
            }
            body.dark-mode .bg-light {
                background-color: #16213e !important;
            }
            body.dark-mode .card {
                background-color: #1a1a2e;
                color: #ffffff;
                border-color: #333;
            }
            body.dark-mode .text-muted {
                color: #aaa !important;
            }
            body.dark-mode .navbar {
                background-color: #0d1117 !important;
            }
            body.dark-mode .form-control {
                background-color: #2d2d44;
                color: #ffffff;
                border-color: #444;
            }
            body.dark-mode .form-control::placeholder {
                color: #888;
            }
            body.dark-mode .footer {
                background-color: #0d1117 !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    console.log('✅ All features initialized successfully!');
    console.log(`📊 Summary:
    - ${shopButtons.length} "Shop Now" buttons
    - ${cartButtons.length} "Add to Cart" buttons
    - ${themeToggle ? '✅' : '❌'} Dark Mode toggle
    - ${contactForm ? '✅' : '❌'} Contact form
    `);
});
*/




// ============================================
// COMPLETE SCRIPT.JS - ALL FEATURES WORKING
// ============================================

// ============================================
// 1. CONTACT FORM VALIDATION (YOUR EXISTING CODE)
// ============================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = 'form-message mt-3';

        if (name === "") {
            messageDiv.innerHTML = `
                <div class="alert alert-danger" role="alert">
                    <i class="fas fa-exclamation-circle me-2"></i>
                    Please enter your name
                </div>
            `;
            contactForm.appendChild(messageDiv);
            return;
        }

        if (email === "") {
            messageDiv.innerHTML = `
                <div class="alert alert-danger" role="alert">
                    <i class="fas fa-exclamation-circle me-2"></i>
                    Please enter your email
                </div>
            `;
            contactForm.appendChild(messageDiv);
            return;
        }

        if (message === "") {
            messageDiv.innerHTML = `
                <div class="alert alert-danger" role="alert">
                    <i class="fas fa-exclamation-circle me-2"></i>
                    Please enter your message
                </div>
            `;
            contactForm.appendChild(messageDiv);
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            messageDiv.innerHTML = `
                <div class="alert alert-danger" role="alert">
                    <i class="fas fa-exclamation-circle me-2"></i>
                    Please enter a valid email address
                </div>
            `;
            contactForm.appendChild(messageDiv);
            return;
        }

        messageDiv.innerHTML = `
            <div class="alert alert-success" role="alert">
                <i class="fas fa-check-circle me-2"></i>
                Thank you <strong>${name}</strong>! Your message has been sent successfully.
            </div>
        `;
        contactForm.appendChild(messageDiv);
        contactForm.reset();

        setTimeout(() => {
            const msg = document.querySelector('.form-message');
            if (msg) {
                msg.style.transition = 'opacity 0.5s';
                msg.style.opacity = '0';
                setTimeout(() => msg.remove(), 500);
            }
        }, 5000);
    });
}

// ============================================
// 2. FIX: "SHOP NOW" BUTTONS - SCROLL TO PRODUCTS
// ============================================

// Wait for page to fully load
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Page loaded - fixing Shop Now buttons...');
    
    // Method 1: Find all buttons/links with text "Shop Now"
    const allElements = document.querySelectorAll('a, button, .btn');
    const shopButtons = [];
    
    allElements.forEach(element => {
        // Check if text content is exactly "Shop Now" (case insensitive)
        const text = element.textContent.trim();
        if (text.toLowerCase() === 'shop now') {
            shopButtons.push(element);
            console.log('✅ Found Shop Now button:', element);
        }
    });
    
    // Method 2: Find by specific classes
    document.querySelectorAll('.btn-shop-now, .shop-now-btn, .hero-btn, .btn-primary').forEach(btn => {
        const text = btn.textContent.trim();
        if (text.toLowerCase() === 'shop now' && !shopButtons.includes(btn)) {
            shopButtons.push(btn);
            console.log('✅ Found Shop Now button (by class):', btn);
        }
    });
    
    console.log(`📊 Total "Shop Now" buttons found: ${shopButtons.length}`);
    
    // Add click event to each Shop Now button
    shopButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault();
            event.stopPropagation();
            
            console.log('🛒 Shop Now button clicked!');
            
            // Try to find products section
            let target = document.querySelector('#products, #featured-products, .products, .product-grid, .featured-products');
            
            if (target) {
                console.log('✅ Found products section, scrolling...');
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            } else {
                console.log('⚠️ No products section found, scrolling down page');
                // Scroll to 60% of page (where products usually are)
                window.scrollTo({
                    top: document.body.scrollHeight * 0.5,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ============================================
    // 3. FIX: "ADD TO CART" BUTTONS
    // ============================================
    
    const cartButtons = document.querySelectorAll('.add-to-cart, .btn-add-to-cart, .btn-add');
    console.log(`🛒 "Add to Cart" buttons found: ${cartButtons.length}`);
    
    cartButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault();
            event.stopPropagation();
            
            console.log('🛒 Add to Cart clicked!');
            
            // Find product name
            const card = this.closest('.card, .product-card, .product-item');
            let productName = 'Product';
            
            if (card) {
                const nameEl = card.querySelector('.card-title, h5, h4, .product-name, .title');
                if (nameEl) {
                    productName = nameEl.textContent.trim();
                }
            }
            
            // Change button feedback
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check me-1"></i> Added!';
            this.classList.remove('btn-primary', 'btn-outline-primary');
            this.classList.add('btn-success');
            
            // Show notification
            showNotification(`${productName} added to cart! 🛒`);
            
            // Reset button after 2 seconds
            setTimeout(() => {
                this.innerHTML = originalText;
                this.classList.remove('btn-success');
                this.classList.add('btn-primary');
            }, 2000);
        });
    });
    
    // ============================================
    // 4. NOTIFICATION SYSTEM
    // ============================================
    
    function showNotification(message) {
        // Remove existing notification
        const existing = document.querySelector('.notification-toast');
        if (existing) existing.remove();
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = 'notification-toast';
        notification.innerHTML = `
            <div class="alert alert-success position-fixed top-0 end-0 m-3 shadow-lg" 
                 style="z-index: 9999; border-radius: 12px; background: #28a745; color: white; 
                        animation: slideIn 0.5s ease-out; min-width: 250px;">
                <i class="fas fa-check-circle me-2"></i>
                ${message}
            </div>
        `;
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            const el = document.querySelector('.notification-toast');
            if (el) {
                el.style.animation = 'slideOut 0.5s ease-out';
                setTimeout(() => el.remove(), 500);
            }
        }, 3000);
    }
    
    // ============================================
    // 5. DARK MODE TOGGLE (If you have it)
    // ============================================
    
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            const icon = this.querySelector('i');
            if (document.body.classList.contains('dark-mode')) {
                icon.className = 'fas fa-sun';
                localStorage.setItem('theme', 'dark');
            } else {
                icon.className = 'fas fa-moon';
                localStorage.setItem('theme', 'light');
            }
            console.log('🌓 Theme toggled');
        });
        
        // Load saved theme
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            const icon = themeToggle.querySelector('i');
            if (icon) icon.className = 'fas fa-sun';
        }
    }
    
    // ============================================
    // 6. SMOOTH SCROLL FOR ALL ANCHOR LINKS
    // ============================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                console.log(`📜 Scrolling to: ${href}`);
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ============================================
    // 7. ADD ANIMATION STYLES (If not in CSS)
    // ============================================
    
    // Check if styles already exist
    if (!document.querySelector('#dynamic-styles')) {
        const style = document.createElement('style');
        style.id = 'dynamic-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            
            /* Dark Mode Styles (if not in CSS) */
            body.dark-mode {
                background-color: #1a1a2e;
                color: #ffffff;
            }
            body.dark-mode .bg-light {
                background-color: #16213e !important;
            }
            body.dark-mode .card {
                background-color: #1a1a2e;
                color: #ffffff;
                border-color: #333;
            }
            body.dark-mode .text-muted {
                color: #aaa !important;
            }
            body.dark-mode .navbar {
                background-color: #0d1117 !important;
            }
            body.dark-mode .form-control {
                background-color: #2d2d44;
                color: #ffffff;
                border-color: #444;
            }
            body.dark-mode .form-control::placeholder {
                color: #888;
            }
            body.dark-mode .footer {
                background-color: #0d1117 !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    console.log('✅ All features initialized successfully!');
    console.log(`📊 Summary:
    - ${shopButtons.length} "Shop Now" buttons
    - ${cartButtons.length} "Add to Cart" buttons
    - ${themeToggle ? '✅' : '❌'} Dark Mode toggle
    - ${contactForm ? '✅' : '❌'} Contact form
    `);
});