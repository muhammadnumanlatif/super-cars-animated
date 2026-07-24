// Force scroll to top on page reload to ensure GSAP starts at the beginning
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

gsap.registerPlugin(ScrollTrigger);
// Initialize Lenis
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => { lenis.raf(time * 1000); });
gsap.ticker.lagSmoothing(0, 0);

// Custom Cursor
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.cursor-follower');
const magneticElements = document.querySelectorAll('.magnetic');

let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0.1, ease: 'power2.out' });
});

gsap.ticker.add(() => {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;
    gsap.set(follower, { x: followerX, y: followerY });
});

magneticElements.forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});


// Inventory Data and Detail Timelines
const inventoryData = [
    {
        id: 'ferrari',
        make: 'Ferrari',
        models: [
            { name: 'SF90 Stradale', price: '$650,000', mileage: '5,000 mi' },
            { name: '296 GTB', price: '$425,000', mileage: '1,800 mi' },
            { name: 'F8 Tributo', price: '$380,000', mileage: '3,400 mi' },
            { name: 'Daytona SP3', price: '$2,250,000', mileage: '450 mi' }
        ],
        videoSrc: 'ferrari.mp4',
        detailsTimeline: [
            {
                id: 'ferrari-intro',
                title: 'Overview',
                start: 0.0,
                end: 0.25,
                content: `<div class="glass-panel layout-left"><h2>Ferrari SF90 Stradale</h2><p style="font-size: 1.2rem;">Experience the pinnacle of Ferrari engineering.</p></div>`
            },
            {
                id: 'ferrari-specs',
                title: 'Specs',
                start: 0.35,
                end: 0.60,
                content: `<div class="glass-panel layout-right"><h3>Performance Stats</h3><ul style="list-style: none; padding: 0; font-size: 1.2rem; line-height: 2;"><li style="border-bottom: 1px solid rgba(255,255,255,0.2);"><strong class="accent">Top Speed:</strong> 211 mph</li><li style="border-bottom: 1px solid rgba(255,255,255,0.2);"><strong class="accent">0-60 mph:</strong> 2.5s</li><li><strong class="accent">Engine:</strong> 4.0L Twin-Turbo V8 Hybrid</li></ul></div>`
            },
            {
                id: 'ferrari-interior',
                title: 'Interior',
                start: 0.70,
                end: 0.95,
                content: `<div class="glass-panel layout-center"><h3>Racing Cockpit</h3><p style="font-size: 1.2rem;">Alcantara racing seats, carbon fiber trim, and a fully digital curved instrument cluster.</p><button class="btn btn-primary magnetic mt-3 inquire-btn" data-car="Ferrari SF90 Stradale">Inquire About This Car</button></div>`
            }
        ]
    },
    {
        id: 'lambo',
        make: 'Lamborghini',
        models: [
            { name: 'Aventador SVJ', price: '$890,000', mileage: '2,100 mi' },
            { name: 'Huracán STO', price: '$460,000', mileage: '1,500 mi' },
            { name: 'Revuelto V12', price: '$680,000', mileage: '800 mi' },
            { name: 'Urus Performante', price: '$295,000', mileage: '4,200 mi' }
        ],
        videoSrc: 'lambo.mp4',
        detailsTimeline: [
            {
                id: 'lambo-intro',
                title: 'Overview',
                start: 0.0,
                end: 0.25,
                content: `<div class="glass-panel layout-left"><h2>Aventador SVJ</h2><p style="font-size: 1.2rem;">Aerodynamic supremacy. The ultimate track-focused V12.</p></div>`
            },
            {
                id: 'lambo-specs',
                title: 'Specs',
                start: 0.35,
                end: 0.60,
                content: `<div class="glass-panel layout-right"><h3>Performance Stats</h3><ul style="list-style: none; padding: 0; font-size: 1.2rem; line-height: 2;"><li style="border-bottom: 1px solid rgba(255,255,255,0.2);"><strong class="accent">Top Speed:</strong> 217 mph</li><li style="border-bottom: 1px solid rgba(255,255,255,0.2);"><strong class="accent">0-60 mph:</strong> 2.8s</li><li><strong class="accent">Engine:</strong> 6.5L V12 Naturally Aspirated</li></ul></div>`
            },
            {
                id: 'lambo-interior',
                title: 'Interior',
                start: 0.70,
                end: 0.95,
                content: `<div class="glass-panel layout-center"><h3>Fighter Jet Inspired</h3><p style="font-size: 1.2rem;">Aggressive geometry, exposed carbon fiber, and the iconic red ignition cover.</p><button class="btn btn-primary magnetic mt-3 inquire-btn" data-car="Lamborghini Aventador SVJ">Inquire About This Car</button></div>`
            }
        ]
    },
    {
        id: 'porsche',
        make: 'Porsche',
        models: [
            { name: '911 GT3 RS', price: '$320,000', mileage: '1,200 mi' },
            { name: '911 Turbo S', price: '$270,000', mileage: '2,800 mi' },
            { name: 'GT2 RS', price: '$480,000', mileage: '950 mi' },
            { name: 'Carrera GT', price: '$1,450,000', mileage: '3,100 mi' }
        ],
        videoSrc: 'porsche.mp4',
        detailsTimeline: [
            {
                id: 'porsche-intro',
                title: 'Overview',
                start: 0.0,
                end: 0.25,
                content: `<div class="glass-panel layout-left"><h2>911 GT3 RS</h2><p style="font-size: 1.2rem;">A street-legal track weapon with unparalleled downforce.</p></div>`
            },
            {
                id: 'porsche-specs',
                title: 'Specs',
                start: 0.35,
                end: 0.60,
                content: `<div class="glass-panel layout-right"><h3>Performance Stats</h3><ul style="list-style: none; padding: 0; font-size: 1.2rem; line-height: 2;"><li style="border-bottom: 1px solid rgba(255,255,255,0.2);"><strong class="accent">Top Speed:</strong> 193 mph</li><li style="border-bottom: 1px solid rgba(255,255,255,0.2);"><strong class="accent">0-60 mph:</strong> 3.0s</li><li><strong class="accent">Engine:</strong> 4.0L Flat-6 Naturally Aspirated</li></ul></div>`
            },
            {
                id: 'porsche-interior',
                title: 'Interior',
                start: 0.70,
                end: 0.95,
                content: `<div class="glass-panel layout-center"><h3>Weissach Package</h3><p style="font-size: 1.2rem;">Full carbon bucket seats, titanium roll cage, and Race-Tex steering wheel.</p><button class="btn btn-primary magnetic mt-3 inquire-btn" data-car="Porsche 911 GT3 RS">Inquire About This Car</button></div>`
            }
        ]
    }
];

// Data-Driven Content Generation
let currentSiteData = [
    {
        id: 'home',
        title: 'Home',
        start: 0.0,
        end: 0.20,
        content: `
            <div class="text-center">
                <h1 class="split-text">Experience Pure <br><span class="accent">Adrenaline.</span></h1>
                <p class="subtitle" style="font-size: 1.2rem; margin-top: 2rem;">Scroll to begin the journey</p>
            </div>
        `
    },
    {
        id: 'about',
        title: 'About',
        start: 0.25,
        end: 0.45,
        content: `
            <div class="about-content">
                <div class="glass-panel">
                    <h2>Our <span class="accent">Story</span></h2>
                    <p>Born from an unyielding passion for automotive excellence. We don't just sell cars; we preserve automotive history. Curating the world's most exclusive masterpieces.</p>
                    <ul class="trust-list mt-4">
                        <li><i class="fas fa-check"></i> Certified Authentication Process</li>
                        <li><i class="fas fa-check"></i> White-glove Delivery Worldwide</li>
                        <li><i class="fas fa-check"></i> Exclusive Sourcing Network</li>
                    </ul>
                </div>
            </div>
        `
    },
    {
        id: 'inventory',
        title: 'Inventory',
        start: 0.50,
        end: 0.70,
        content: `
            <div class="inventory-content" style="width: 100%; max-width: 1200px; padding: 0 5%;">
                <h2 class="mb-4 text-center">Featured <span class="accent">Inventory</span></h2>
                <div class="grid-layout">
                    ${inventoryData.map(car => `
                        <div class="inventory-card" data-car-id="${car.id}">
                            <div class="inventory-card-media">
                                <video src="${car.videoSrc}" autoplay loop muted playsinline></video>
                                <div class="inventory-card-title">
                                    <h3>${car.make}</h3>
                                    <div class="model-select-wrapper">
                                        <select class="custom-model-select" data-car-id="${car.id}">
                                            ${car.models.map((m, idx) => `<option value="${idx}">${m.name}</option>`).join('')}
                                        </select>
                                        <i class="fa-solid fa-chevron-down select-icon"></i>
                                    </div>
                                </div>
                            </div>
                            <div class="inventory-card-details">
                                <p class="card-price-text" id="price-text-${car.id}">${car.models[0].price} | ${car.models[0].mileage}</p>
                                <button class="btn btn-primary btn-sm magnetic mt-2 inquire-btn w-100" id="inquire-btn-${car.id}" data-car="${car.make} ${car.models[0].name}" style="pointer-events: auto;">Inquire Now &rarr;</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `
    },
    {
        id: 'sell',
        title: 'Sell Your Car',
        start: 0.75,
        end: 0.85,
        content: `
            <div class="sell-content" style="width: 100%; max-width: 1000px; padding: 0 4%;">
                <div class="glass-panel" style="margin: 0 auto; max-width: 550px; padding: 1.5rem 1.2rem;">
                    
                    <!-- Smart Step Progress Bar -->
                    <div class="step-indicator-bar">
                        <span class="step-badge active" id="sell-badge-1">1. Vehicle</span>
                        <span class="step-line" id="sell-line-1"></span>
                        <span class="step-badge" id="sell-badge-2">2. Details</span>
                        <span class="step-line" id="sell-line-2"></span>
                        <span class="step-badge" id="sell-badge-3">3. Done</span>
                    </div>

                    <form id="multi-step-sell-form">
                        
                        <!-- Step 1: Vehicle Basics -->
                        <div class="form-step active" id="sell-step-1">
                            <h3 class="mb-1" style="font-size: 1.4rem;">Sell Your <span class="accent">Supercar</span></h3>
                            <p class="mb-3" style="font-size: 0.8rem; color: var(--text-secondary);">Concierge valuation offer in minutes.</p>

                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                                <div class="form-group mb-2">
                                    <label style="font-size: 0.8rem;">Make</label>
                                    <input type="text" required placeholder="e.g. Ferrari" style="padding: 0.6rem 0.8rem;">
                                </div>
                                <div class="form-group mb-2">
                                    <label style="font-size: 0.8rem;">Model</label>
                                    <input type="text" required placeholder="e.g. SF90" style="padding: 0.6rem 0.8rem;">
                                </div>
                            </div>

                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                                <div class="form-group mb-3">
                                    <label style="font-size: 0.8rem;">Year</label>
                                    <input type="number" required placeholder="e.g. 2023" style="padding: 0.6rem 0.8rem;">
                                </div>
                                <div class="form-group mb-3">
                                    <label style="font-size: 0.8rem;">Mileage</label>
                                    <input type="number" required placeholder="e.g. 1500" style="padding: 0.6rem 0.8rem;">
                                </div>
                            </div>
                            <button type="button" class="btn btn-primary magnetic w-100 mt-1" id="sell-btn-next-1">Next: Additional Details &rarr;</button>
                        </div>

                        <!-- Step 2: Additional Details -->
                        <div class="form-step" id="sell-step-2">
                            <h3 class="mb-1" style="font-size: 1.4rem;">Vehicle <span class="accent">Details</span></h3>
                            <p class="mb-3" style="font-size: 0.8rem; color: var(--text-secondary);">Provide VIN & service history.</p>

                            <div class="form-group mb-2">
                                <label style="font-size: 0.8rem;">VIN (Vehicle Identification Number)</label>
                                <input type="text" required placeholder="17-character VIN" style="padding: 0.6rem 0.8rem;">
                            </div>
                            <div class="form-group mb-3">
                                <label style="font-size: 0.8rem;">Modifications & History</label>
                                <textarea rows="2" placeholder="Aftermarket parts, PPF, or major services..."></textarea>
                            </div>

                            <div class="flex-buttons mt-2">
                                <button type="button" class="btn btn-outline magnetic" id="sell-btn-prev-2">Back</button>
                                <button type="submit" class="btn btn-primary magnetic" style="flex: 2;">Submit Details</button>
                            </div>
                        </div>

                        <!-- Step 3: Thank You / Success State -->
                        <div class="form-step text-center py-3" id="sell-step-3">
                            <i class="fa-solid fa-circle-check success-icon" style="font-size: 3rem; margin-bottom: 0.8rem;"></i>
                            <h3 class="mb-2" style="font-size: 1.4rem;">Valuation Request Sent!</h3>
                            <p class="mb-4" style="font-size: 0.85rem; color: var(--text-secondary);">Thank you! Our acquisition specialists will review your vehicle details and contact you within 24 hours.</p>
                            <button type="button" class="btn btn-outline magnetic" id="sell-btn-reset">Submit Another Vehicle</button>
                        </div>
                    </form>
                </div>
            </div>
        `
    },
    {
        id: 'contact',
        title: 'Contact',
        start: 0.90,
        end: 1.0,
        content: `
            <div class="contact-content" style="width: 100%; max-width: 1000px; padding: 0 4%;">
                <div class="glass-panel" style="margin: 0 auto; max-width: 550px; padding: 1.5rem 1.2rem;">
                    
                    <!-- Smart Step Progress Bar -->
                    <div class="step-indicator-bar">
                        <span class="step-badge active" id="contact-badge-1">1. Contact</span>
                        <span class="step-line" id="contact-line-1"></span>
                        <span class="step-badge" id="contact-badge-2">2. Inquiry</span>
                        <span class="step-line" id="contact-line-2"></span>
                        <span class="step-badge" id="contact-badge-3">3. Done</span>
                    </div>

                    <form id="multi-step-contact-form">
                        <!-- Step 1: Basic Info -->
                        <div class="form-step active" id="contact-step-1">
                            <h3 class="mb-1" style="font-size: 1.4rem;">Get in <span class="accent">Touch</span></h3>
                            <p class="mb-3" style="font-size: 0.8rem; color: var(--text-secondary);">100 Luxury Dr, Beverly Hills &bull; +1 (800) SUPERCARS</p>

                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                                <div class="form-group mb-2">
                                    <label style="font-size: 0.8rem;">Name</label>
                                    <input type="text" required placeholder="Your Name" style="padding: 0.6rem 0.8rem;">
                                </div>
                                <div class="form-group mb-2">
                                    <label style="font-size: 0.8rem;">Email</label>
                                    <input type="email" required placeholder="Your Email" style="padding: 0.6rem 0.8rem;">
                                </div>
                            </div>
                            <div class="form-group mb-3">
                                <label style="font-size: 0.8rem;">Phone Number (Optional)</label>
                                <input type="tel" placeholder="+1 (555) 000-0000" style="padding: 0.6rem 0.8rem;">
                            </div>
                            <button type="button" class="btn btn-primary magnetic w-100 mt-1" id="btn-next-step">Next: Inquiry Details &rarr;</button>
                        </div>

                        <!-- Step 2: Inquiry Details -->
                        <div class="form-step" id="contact-step-2">
                            <h3 class="mb-1" style="font-size: 1.4rem;">Inquiry <span class="accent">Details</span></h3>
                            <p class="mb-3" style="font-size: 0.8rem; color: var(--text-secondary);">Our specialists are ready to assist you.</p>

                            <div class="form-group mb-2">
                                <label style="font-size: 0.8rem;">Inquiry Type</label>
                                <select class="custom-select" required style="padding: 0.6rem 0.8rem;">
                                    <option value="">Select an option...</option>
                                    <option value="buy">Purchase a Vehicle</option>
                                    <option value="sell">Sell/Trade a Vehicle</option>
                                    <option value="finance">Financing Options</option>
                                    <option value="other">General Inquiry</option>
                                </select>
                            </div>
                            <div class="form-group mb-3">
                                <label style="font-size: 0.8rem;">Message</label>
                                <textarea rows="2" required placeholder="How can we assist you?"></textarea>
                            </div>
                            <div class="flex-buttons mt-2">
                                <button type="button" class="btn btn-outline magnetic" id="btn-prev-step">Back</button>
                                <button type="submit" class="btn btn-primary magnetic" style="flex: 2;">Send Message</button>
                            </div>
                        </div>

                        <!-- Step 3: Success -->
                        <div class="form-step text-center py-3" id="contact-step-3">
                            <i class="fa-solid fa-circle-check success-icon" style="font-size: 3rem; margin-bottom: 0.8rem;"></i>
                            <h3 class="mb-2" style="font-size: 1.4rem;">Message Sent!</h3>
                            <p class="mb-4" style="font-size: 0.85rem; color: var(--text-secondary);">Thank you for reaching out. A Flash Cars concierge will contact you shortly.</p>
                            <button type="button" class="btn btn-outline magnetic" id="btn-reset-contact">Send Another Message</button>
                        </div>
                    </form>
                </div>
            </div>
        `
    }
];

function generateContent() {
    const navContainer = document.getElementById('header-nav');
    const overlayContainer = document.getElementById('timeline-overlays');

    if (!navContainer || !overlayContainer) return;

    // Clear existing content to prevent appending duplicates
    navContainer.innerHTML = '';
    const mobileNavContainer = document.getElementById('mobile-nav-container');
    if (mobileNavContainer) mobileNavContainer.innerHTML = '';
    overlayContainer.innerHTML = '';
    
    // Clean up any old GSAP triggers so they don't conflict or animate deleted elements
    ScrollTrigger.getAll().forEach(t => t.kill());

    currentSiteData.forEach(section => {
        // Calculate the center of the scroll section for perfectly aligned clicking
        const targetPercent = (section.start + section.end) / 2;

        // Create nav link
        const navLink = document.createElement('a');
        navLink.className = 'nav-link magnetic';
        navLink.textContent = section.title;
        navLink.id = `nav-${section.id}`;
        
        // Correct scroll target calculation based on actual scrollable height
        navLink.onclick = () => {
            const scrollableHeight = document.body.scrollHeight - window.innerHeight;
            lenis.scrollTo(scrollableHeight * targetPercent);
        };
        
        navContainer.appendChild(navLink);

        // Also add to mobile menu
        if (mobileNavContainer) {
            const mobileNavLink = document.createElement('a');
            mobileNavLink.className = 'nav-link';
            mobileNavLink.textContent = section.title;
            mobileNavLink.onclick = () => {
                if (typeof closeMobileMenu === 'function') closeMobileMenu();
                const scrollableHeight = document.body.scrollHeight - window.innerHeight;
                lenis.scrollTo(scrollableHeight * targetPercent);
            };
            mobileNavContainer.appendChild(mobileNavLink);
        }

        // Create overlay section
        const overlay = document.createElement('div');
        overlay.className = 'overlay-section';
        overlay.id = `overlay-${section.id}`;
        overlay.innerHTML = section.content;
        overlayContainer.appendChild(overlay);
    });

    // Re-apply magnetic hover logic for new elements
    const newMagnetic = document.querySelectorAll('.magnetic');
    newMagnetic.forEach((el) => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
    
    // ALWAYS map the newly created sections to their overlay animations!
    currentSiteData.forEach(section => {
        createOverlayAnimation(`#overlay-${section.id}`, section.start, section.end);
    });
}
generateContent();

// GSAP Orchestration for Overlays
function createOverlayAnimation(selector, startPercent, endPercent) {
    const el = document.querySelector(selector);
    if (!el) return;
    
    // Explicitly set initial state for the first section to avoid flashing/delay
    if (startPercent === 0) {
        gsap.set(el, { opacity: 1, visibility: 'visible' });
        el.classList.add('active-pointer');
    } else {
        gsap.set(el, { opacity: 0, visibility: 'hidden' });
    }

    gsap.to(el, {
        scrollTrigger: {
            trigger: "#main-scroll-container",
            start: "top top",
            end: "bottom bottom",
            scrub: 1, // Smooth scrub easing
            onUpdate: (self) => {
                const p = self.progress;
                
                // Toggle active state on the nav link
                const navId = selector.replace('#overlay-', 'nav-');
                const navLink = document.getElementById(navId);
                if (navLink) {
                    if (p >= startPercent && p <= endPercent) {
                        navLink.classList.add('active');
                    } else {
                        navLink.classList.remove('active');
                    }
                }

                if (p >= startPercent && p <= endPercent) {
                    el.classList.add('active-pointer');
                    
                    // Dynamically calculate fade zone so short sections don't instantly fade out
                    const duration = endPercent - startPercent;
                    const fadeZone = Math.min(0.05, duration * 0.25); // Cap at 5%, or 25% of section duration
                    
                    let opacity = 1;
                    
                    if (p < startPercent + fadeZone) {
                        // If it's the very first section, it should be fully visible initially, not faded to 0.
                        if (startPercent === 0) {
                            opacity = 1;
                        } else {
                            opacity = (p - startPercent) / fadeZone;
                        }
                    } else if (p > endPercent - fadeZone) {
                        // If it's the very last section, it should stay visible at the bottom of the page.
                        if (endPercent >= 1.0) {
                            opacity = 1;
                        } else {
                            opacity = (endPercent - p) / fadeZone;
                        }
                    }
                    
                    gsap.set(el, { opacity: opacity, visibility: 'visible' });
                } else {
                    el.classList.remove('active-pointer');
                    gsap.set(el, { opacity: 0, visibility: 'hidden' });
                }
            }
        }
    });
}

// Initialization handled internally by generateContent()


// Video Frame Extraction Script


  // ================= EDIT THESE =================
  const TARGET_W = 1280; // downscale frames to cap memory (0 = keep source res)
  // ==============================================

  function getFit() {
    return window.innerWidth > 1024 ? 'cover' : 'contain';
  }

  function initScrollVideo(container) {
    return new Promise((resolve) => {
      // Safety Timeout: GUARANTEE resolution within 1.2 seconds so screen NEVER deadlocks black
      const safetyTimer = setTimeout(() => {
        resolve();
      }, 1200);

      const safeResolve = () => {
        clearTimeout(safetyTimer);
        resolve();
      };

      const videoWidget = container.querySelector('.scrolling-video');
      const vid = videoWidget ? videoWidget.querySelector('video') : null;
      if (!vid) {
          safeResolve();
          return;
      }

      // === MEMORY CLEANUP & EVENT UNBINDING ===
      if (container._vsScrollHandler) {
          window.removeEventListener('scroll', container._vsScrollHandler);
          container._vsScrollHandler = null;
      }
      if (container._vsResizeHandler) {
          window.removeEventListener('resize', container._vsResizeHandler);
          container._vsResizeHandler = null;
      }
      if (container._vsFrames) {
        container._vsFrames.forEach(b => { 
            if (b && typeof b.close === 'function') {
                try { b.close(); } catch(e){}
            } 
        });
      }
      container._vsFrames = [];
      const frames = container._vsFrames;

      if (container._vsAbortController) {
        container._vsAbortController.abort();
      }
      container._vsAbortController = new AbortController();
      const signal = container._vsAbortController.signal;

      // Clean up existing spacer if re-initializing
      const existingSpacer = container.querySelector('.vs-spacer');
      if (existingSpacer) {
          existingSpacer.remove();
      }

      vid.muted = true;
      vid.setAttribute('playsinline', '');
      vid.removeAttribute('controls');
      vid.preload = 'auto';

      try {
        vid.crossOrigin = 'anonymous';
      } catch (e) {}

      const spacer = document.createElement('div');
      spacer.className = 'vs-spacer';

      const wrap = document.createElement('div');
      wrap.className = 'vs-cv-wrap';

      const cv = document.createElement('canvas');
      cv.className = 'vs-cv';

      const loading = document.createElement('div');
      loading.className = 'vs-loading';

      wrap.appendChild(cv);
      wrap.appendChild(loading);
      spacer.appendChild(wrap);
      container.appendChild(spacer);

      const ctx = cv.getContext('2d', { alpha: true });

      let N = 0;
      let iw = 0;
      let ih = 0;
      let drawn = -1;
      let total = 0;

      function syncSpacerHeight() {
        spacer.style.height = '1000vh';
      }

      function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        cv.width = Math.round(wrap.clientWidth * dpr);
        cv.height = Math.round(wrap.clientHeight * dpr);
        drawn = -1;
      }

      function draw(i) {
        const b = frames[i];
        if (!b) return;

        const cw = cv.width;
        const ch = cv.height;

        const fit = getFit();

        const s =
          fit === 'cover'
            ? Math.max(cw / iw, ch / ih)
            : Math.min(cw / iw, ch / ih);

        const dw = iw * s;
        const dh = ih * s;
        const dx = (cw - dw) / 2;
        const dy = (ch - dh) / 2;

        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(b, dx, dy, dw, dh);

        drawn = i;
      }

      function render() {
        if (!N) return;

        total = spacer.offsetHeight - wrap.offsetHeight;
        const rect = container.getBoundingClientRect();

        const p =
          total > 0
            ? Math.min(1, Math.max(0, -rect.top / total))
            : 0;

        const i = Math.round(p * (N - 1));

        if (i !== drawn) {
          if (frames[i]) {
              draw(i);
          } else {
              let closest = i;
              while (closest >= 0 && !frames[closest]) {
                  closest--;
              }
              if (closest >= 0 && closest !== drawn) {
                  draw(closest);
              }
          }
        }
      }

      container._vsScrollHandler = render;
      window.addEventListener('scroll', container._vsScrollHandler, { passive: true });

      container._vsResizeHandler = () => {
        syncSpacerHeight();
        resizeCanvas();
        render();
      };
      window.addEventListener('resize', container._vsResizeHandler);

      function bitmapOpts() {
        if (!TARGET_W || !vid.videoWidth) return undefined;

        return {
          resizeWidth: TARGET_W,
          resizeHeight: Math.round(
            TARGET_W * vid.videoHeight / vid.videoWidth
          ),
          resizeQuality: 'high'
        };
      }

      async function grab(slot) {
        try {
          const b = await createImageBitmap(vid, bitmapOpts());

          if (!iw) {
            iw = b.width;
            ih = b.height;
          }

          frames[slot] = b;

          if (slot === 0) {
            resizeCanvas();
            draw(0);
          }
        } catch (e) {
          // If createImageBitmap fails, ignore gracefully
        }
      }

      async function extractBySeek() {
        const dur = vid.duration || 1;
        const step = 1 / 15;
        let slot = 0;
        
        N = Math.ceil(dur / step);

        for (let t = 0; t < dur; t += step) {
          if (signal.aborted) {
            safeResolve();
            return;
          }

          vid.currentTime = t;

          // Safe seeked promise with 250ms fallback timeout
          await new Promise((r) => {
            const seekTimer = setTimeout(r, 250);
            vid.addEventListener('seeked', () => { clearTimeout(seekTimer); r(); }, { once: true });
          });

          if (signal.aborted) {
            safeResolve();
            return;
          }

          await grab(slot++);
          
          if (slot === 1) {
              loading.classList.add('vs-loaded');
              render();
              setTimeout(() => ScrollTrigger.refresh(), 100);
              safeResolve();
          }
        }
        
        if (!signal.aborted) {
            N = frames.length;
            render();
            safeResolve();
        }
      }

      function start() {
        syncSpacerHeight();
        resizeCanvas();
        extractBySeek();
      }

      if (vid.readyState >= 1) {
        start();
      } else {
        const loadTimer = setTimeout(start, 500); // 500ms fallback
        vid.addEventListener('loadedmetadata', () => { clearTimeout(loadTimer); start(); }, { once: true });
      }
    });
  }

  document
    .querySelectorAll('.scroling-video-container')
    .forEach(initScrollVideo);

// === Immersive View Details Logic ===

// Save original siteData for going back
const originalSiteData = currentSiteData;

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('view-details-btn')) {
        const carId = e.target.getAttribute('data-car-id');
        loadCarDetails(carId);
    } else if (e.target.classList.contains('back-to-inventory-btn')) {
        backToInventory();
    } else if (e.target.classList.contains('inquire-btn')) {
        openOrderModal(e.target.getAttribute('data-car'));
    } else if (e.target.closest('.modal-close') || e.target.classList.contains('modal-overlay')) {
        closeOrderModal();
    }
});

// === Dynamic Model Selection & Price Animation Logic ===
document.addEventListener('change', (e) => {
    if (e.target.classList.contains('custom-model-select')) {
        const carId = e.target.getAttribute('data-car-id');
        const selectedIndex = parseInt(e.target.value, 10);
        const car = inventoryData.find(c => c.id === carId);
        if (!car || !car.models[selectedIndex]) return;

        const selectedModel = car.models[selectedIndex];
        const priceElem = document.getElementById(`price-text-${carId}`);
        const btnElem = document.getElementById(`inquire-btn-${carId}`);

        if (priceElem) {
            priceElem.classList.add('price-updating');
            setTimeout(() => {
                priceElem.textContent = `${selectedModel.price} | ${selectedModel.mileage}`;
                priceElem.classList.remove('price-updating');
            }, 150);
        }

        if (btnElem) {
            btnElem.setAttribute('data-car', `${car.make} ${selectedModel.name}`);
        }
    }
});

async function loadCarDetails(carId) {
    const carData = inventoryData.find(c => c.id === carId);
    if (!carData) return;

    const curtain = document.getElementById('transition-curtain');
    try {
        curtain.classList.add('active');
        await new Promise(r => setTimeout(r, 600));

        currentSiteData = carData.detailsTimeline;
        generateContent();

        const nav = document.getElementById('header-nav');
        if (nav) {
            const backBtn = document.createElement('a');
            backBtn.className = 'nav-link magnetic back-to-inventory-btn';
            backBtn.textContent = '← Back to Inventory';
            backBtn.style.color = 'var(--accent)';
            backBtn.id = 'dynamic-back-btn';
            nav.prepend(backBtn);
            setTimeout(() => backBtn.classList.add('visible'), 100);
        }

        lenis.scrollTo(0, { immediate: true });

        const container = document.getElementById('main-scroll-container');
        const video = container.querySelector('video');
        if (video) {
            video.src = carData.videoSrc;
            video.load();
        }

        await initScrollVideo(container);
    } catch (err) {
        console.error("Error loading car details:", err);
    } finally {
        // ALWAYS raise curtain, guaranteed!
        if (curtain) curtain.classList.remove('active');
    }
}

async function backToInventory() {
    const curtain = document.getElementById('transition-curtain');
    const backBtn = document.getElementById('dynamic-back-btn');

    try {
        if (backBtn) backBtn.classList.remove('visible');
        if (curtain) curtain.classList.add('active');

        await new Promise(r => setTimeout(r, 600));

        currentSiteData = originalSiteData;
        generateContent();

        const inventorySection = originalSiteData.find(s => s.id === 'inventory');
        if (inventorySection) {
            const targetPercent = (inventorySection.start + inventorySection.end) / 2;
            const scrollableHeight = document.body.scrollHeight - window.innerHeight;
            lenis.scrollTo(targetPercent * scrollableHeight, { immediate: true });
        }

        const container = document.getElementById('main-scroll-container');
        const video = container.querySelector('video');
        if (video) {
            video.src = 'supercar.mp4';
            video.load();
        }

        await initScrollVideo(container);
    } catch (err) {
        console.error("Error returning to inventory:", err);
    } finally {
        if (curtain) curtain.classList.remove('active');
    }
}

// === Order Modal Logic ===
const orderModal = document.getElementById('order-modal');
const orderForm = document.getElementById('order-form');
const modalCarTitle = document.getElementById('modal-car-title');

function setModalStep(stepNum) {
    const b1 = document.getElementById('modal-badge-1');
    const b2 = document.getElementById('modal-badge-2');
    const b3 = document.getElementById('modal-badge-3');
    const l1 = document.getElementById('modal-line-1');
    const l2 = document.getElementById('modal-line-2');

    if (!b1 || !b2 || !b3) return;

    [b1, b2, b3].forEach(b => b.className = 'step-badge');
    if (l1) l1.className = 'step-line';
    if (l2) l2.className = 'step-line';

    if (stepNum === 1) {
        b1.className = 'step-badge active';
    } else if (stepNum === 2) {
        b1.className = 'step-badge completed';
        if (l1) l1.className = 'step-line active';
        b2.className = 'step-badge active';
    } else if (stepNum === 3) {
        b1.className = 'step-badge completed';
        if (l1) l1.className = 'step-line active';
        b2.className = 'step-badge completed';
        if (l2) l2.className = 'step-line active';
        b3.className = 'step-badge completed';
    }
}

function openOrderModal(carName) {
    if (!orderModal) return;
    
    // Reset steps
    const s1 = document.getElementById('modal-step-1');
    const s2 = document.getElementById('modal-step-2');
    const s3 = document.getElementById('modal-step-3');
    if (s1) s1.classList.add('active');
    if (s2) s2.classList.remove('active');
    if (s3) s3.classList.remove('active');
    setModalStep(1);

    if (orderForm) orderForm.reset();

    // Update title
    if (modalCarTitle && carName) {
        modalCarTitle.textContent = `Inquire About: ${carName}`;
    }
    
    // Stop scrolling
    lenis.stop();
    
    // Show modal
    orderModal.classList.add('active');
}

function closeOrderModal() {
    if (!orderModal) return;
    
    // Hide modal
    orderModal.classList.remove('active');
    
    // Resume scrolling after transition
    setTimeout(() => {
        lenis.start();
    }, 400); // matches CSS transition time
}

if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent page reload
        const s2 = document.getElementById('modal-step-2');
        const s3 = document.getElementById('modal-step-3');
        if (s2) s2.classList.remove('active');
        if (s3) s3.classList.add('active');
        setModalStep(3);
    });
}

// === Mobile Nav Logic ===
const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
const mobileMenuCloseBtn = document.getElementById('mobile-menu-close');
const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
const mobileNavContainer = document.getElementById('mobile-nav-container');
const desktopNav = document.getElementById('header-nav');

if (mobileMenuBtn && mobileNavOverlay) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileNavOverlay.classList.add('active');
        lenis.stop(); // Prevent background scrolling
    });

    mobileMenuCloseBtn.addEventListener('click', () => {
        closeMobileMenu();
    });
}

function closeMobileMenu() {
    mobileNavOverlay.classList.remove('active');
    lenis.start();
}

// === Multi-Step Contact Form Logic (Event Delegation) ===
document.addEventListener('click', (e) => {
    // === CONTACT MULTI-STEP LOGIC ===
    function setContactStep(stepNum) {
        const b1 = document.getElementById('contact-badge-1');
        const b2 = document.getElementById('contact-badge-2');
        const b3 = document.getElementById('contact-badge-3');
        const l1 = document.getElementById('contact-line-1');
        const l2 = document.getElementById('contact-line-2');

        if (!b1 || !b2 || !b3) return;

        [b1, b2, b3].forEach(b => b.className = 'step-badge');
        [l1, l2].forEach(l => l.className = 'step-line');

        if (stepNum === 1) {
            b1.className = 'step-badge active';
        } else if (stepNum === 2) {
            b1.className = 'step-badge completed';
            if (l1) l1.className = 'step-line active';
            b2.className = 'step-badge active';
        } else if (stepNum === 3) {
            b1.className = 'step-badge completed';
            if (l1) l1.className = 'step-line active';
            b2.className = 'step-badge completed';
            if (l2) l2.className = 'step-line active';
            b3.className = 'step-badge completed';
        }
    }

    // Next Step Contact
    const btnNextContact = e.target.closest('#btn-next-step');
    if (btnNextContact) {
        const form = document.getElementById('multi-step-contact-form');
        const inputs = form.querySelectorAll('#contact-step-1 input[required]');
        let valid = true;
        inputs.forEach(input => {
            if (!input.checkValidity()) {
                input.reportValidity();
                valid = false;
            }
        });
        
        if (valid) {
            document.getElementById('contact-step-1').classList.remove('active');
            document.getElementById('contact-step-2').classList.add('active');
            setContactStep(2);
        }
    }
    
    // Previous Step Contact
    const btnPrevContact = e.target.closest('#btn-prev-step');
    if (btnPrevContact) {
        document.getElementById('contact-step-2').classList.remove('active');
        document.getElementById('contact-step-1').classList.add('active');
        setContactStep(1);
    }
    
    // Reset Contact Form
    const btnResetContact = e.target.closest('#btn-reset-contact');
    if (btnResetContact) {
        const form = document.getElementById('multi-step-contact-form');
        if (form) form.reset();
        document.getElementById('contact-step-3').classList.remove('active');
        document.getElementById('contact-step-1').classList.add('active');
        setContactStep(1);
    }

    // === SELL MULTI-STEP LOGIC ===
    function setSellStep(stepNum) {
        const b1 = document.getElementById('sell-badge-1');
        const b2 = document.getElementById('sell-badge-2');
        const b3 = document.getElementById('sell-badge-3');
        const l1 = document.getElementById('sell-line-1');
        const l2 = document.getElementById('sell-line-2');

        if (!b1 || !b2 || !b3) return;

        // Reset
        [b1, b2, b3].forEach(b => b.className = 'step-badge');
        [l1, l2].forEach(l => l.className = 'step-line');

        if (stepNum === 1) {
            b1.className = 'step-badge active';
        } else if (stepNum === 2) {
            b1.className = 'step-badge completed';
            l1.className = 'step-line active';
            b2.className = 'step-badge active';
        } else if (stepNum === 3) {
            b1.className = 'step-badge completed';
            l1.className = 'step-line active';
            b2.className = 'step-badge completed';
            l2.className = 'step-line active';
            b3.className = 'step-badge completed';
        }
    }

    // Sell Next 1 -> 2
    const btnNext1 = e.target.closest('#sell-btn-next-1');
    if (btnNext1) {
        const form = document.getElementById('multi-step-sell-form');
        const inputs = form.querySelectorAll('#sell-step-1 input[required]');
        let valid = true;
        inputs.forEach(input => {
            if (!input.checkValidity()) {
                input.reportValidity();
                valid = false;
            }
        });
        
        if (valid) {
            document.getElementById('sell-step-1').classList.remove('active');
            document.getElementById('sell-step-2').classList.add('active');
            setSellStep(2);
        }
    }

    // === MODAL MULTI-STEP LOGIC ===
    const btnNextModal = e.target.closest('#modal-btn-next-1');
    if (btnNextModal) {
        const form = document.getElementById('order-form');
        const inputs = form.querySelectorAll('#modal-step-1 input[required]');
        let valid = true;
        inputs.forEach(input => {
            if (!input.checkValidity()) {
                input.reportValidity();
                valid = false;
            }
        });
        
        if (valid) {
            document.getElementById('modal-step-1').classList.remove('active');
            document.getElementById('modal-step-2').classList.add('active');
            setModalStep(2);
        }
    }

    const btnPrevModal = e.target.closest('#modal-btn-prev-2');
    if (btnPrevModal) {
        document.getElementById('modal-step-2').classList.remove('active');
        document.getElementById('modal-step-1').classList.add('active');
        setModalStep(1);
    }

    const btnCloseModalSuccess = e.target.closest('#modal-btn-close-success');
    if (btnCloseModalSuccess) {
        closeOrderModal();
    }

    // Sell Prev 2 -> 1
    const btnPrev2 = e.target.closest('#sell-btn-prev-2');
    if (btnPrev2) {
        document.getElementById('sell-step-2').classList.remove('active');
        document.getElementById('sell-step-1').classList.add('active');
        setSellStep(1);
    }

    // Reset Sell Form
    const btnResetSell = e.target.closest('#sell-btn-reset');
    if (btnResetSell) {
        const form = document.getElementById('multi-step-sell-form');
        if (form) form.reset();
        document.getElementById('sell-step-3').classList.remove('active');
        document.getElementById('sell-step-1').classList.add('active');
        setSellStep(1);
    }
});

// Submit Forms
document.addEventListener('submit', (e) => {
    // Contact Form
    if (e.target.id === 'multi-step-contact-form') {
        e.preventDefault();
        document.getElementById('contact-step-2').classList.remove('active');
        document.getElementById('contact-step-3').classList.add('active');
        const b1 = document.getElementById('contact-badge-1');
        const b2 = document.getElementById('contact-badge-2');
        const b3 = document.getElementById('contact-badge-3');
        const l1 = document.getElementById('contact-line-1');
        const l2 = document.getElementById('contact-line-2');
        if (b1 && b2 && b3) {
            b1.className = 'step-badge completed';
            if (l1) l1.className = 'step-line active';
            b2.className = 'step-badge completed';
            if (l2) l2.className = 'step-line active';
            b3.className = 'step-badge completed';
        }
    }

    // Sell Form
    if (e.target.id === 'multi-step-sell-form') {
        e.preventDefault();
        document.getElementById('sell-step-2').classList.remove('active');
        document.getElementById('sell-step-3').classList.add('active');
        const b1 = document.getElementById('sell-badge-1');
        const b2 = document.getElementById('sell-badge-2');
        const b3 = document.getElementById('sell-badge-3');
        const l1 = document.getElementById('sell-line-1');
        const l2 = document.getElementById('sell-line-2');
        if (b1 && b2 && b3) {
            b1.className = 'step-badge completed';
            if (l1) l1.className = 'step-line active';
            b2.className = 'step-badge completed';
            if (l2) l2.className = 'step-line active';
            b3.className = 'step-badge completed';
        }
    }
});

