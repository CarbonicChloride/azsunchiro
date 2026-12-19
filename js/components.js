const MAPS_URL = 'https://www.google.com/maps/place/Arizona+Sun+Chiropractic+%26+Rehab+AUTO+Injury+Clinic+in+Gilbert/@33.3202375,-111.7786329,17z/data=!3m1!4b1!4m6!3m5!1s0x872babe4fe6ee3f1:0xeb0207e2ed6a97d1!8m2!3d33.320233!4d-111.776058!16s%2Fg%2F1tfrbn9v';
const ICON_STYLE = 'flex-shrink:0;vertical-align:-3px;margin-right:2px';
const ICON_ATTRS = `class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="${ICON_STYLE}"`;

class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
    <div class="top-bar">
        <div class="top-bar-content">
            <div class="contact-info">
                <span><a href="/contact" style="color: inherit; text-decoration: none;"><svg ${ICON_ATTRS}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>(480) 222-6059</a></span>
                <span><a href="${MAPS_URL}" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: none;"><svg ${ICON_ATTRS}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>Gilbert, AZ</a></span>
            </div>
            <div>
                <a href="${MAPS_URL}" target="_blank" rel="noopener noreferrer" class="reviews-link"><svg ${ICON_ATTRS}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>Leave Us A Review</a>
            </div>
        </div>
    </div>

    <header>
        <div class="header-content">
            <a href="/" class="logo" style="flex-direction: row; align-items: center; gap: 14px;">
                <img src="/images/azsunlogo.png" alt="Arizona Sun Chiropractic Logo" width="70" height="70" fetchpriority="high" decoding="async" style="height: 70px; width: 70px; display: block; flex-shrink: 0; object-fit: contain;">
                <div style="display: flex; flex-direction: column; align-items: flex-start; line-height: 1;">
                    <span class="main-line">Arizona <span class="highlight">Sun</span></span>
                    <span class="sub-line">Chiropractic & Rehab</span>
                </div>
            </a>
            <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
                <span>Menu</span>
            </button>
            <nav id="site-nav">
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/about">About Dr. Wright</a></li>
                    <li class="dropdown">
                        <a href="#injuries">Injuries & Conditions <span aria-hidden="true" style="font-size:0.75em;">&#9662;</span></a>
                        <div class="dropdown-content">
                            <a href="/auto">Auto Injuries</a>
                            <a href="/work">Work Injuries</a>
                            <a href="/whiplash">Whiplash</a>
                            <a href="/neck-pain">Neck Pain</a>
                            <a href="/back-pain">Back Pain</a>
                            <a href="/headaches">Headaches & Migraines</a>
                            <a href="/shoulder-pain">Shoulder Pain</a>
                            <a href="/knee-pain">Knee Pain</a>
                            <a href="/ankle-pain">Ankle Pain</a>
                            <a href="/elbow-pain">Elbow Pain</a>
                            <a href="/sciatica">Sciatica</a>
                            <a href="/pregnancy">Pregnancy Care</a>
                        </div>
                    </li>
                    <li><a href="/office">Our Office</a></li>
                    <li><a href="/fees">Insurance & Fees</a></li>
                    <li><a href="/faq">FAQ</a></li>
                    <li><a href="/contact">Contact Us</a></li>
                </ul>
            </nav>
        </div>
    </header>`;
        var btn = this.querySelector('.menu-toggle');
        var nav = this.querySelector('#site-nav');
        if (btn && nav) {
            btn.addEventListener('click', function () {
                var open = nav.classList.toggle('nav-open');
                btn.setAttribute('aria-expanded', open ? 'true' : 'false');
                btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            });
        }
    }
}

class SiteFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
    <footer id="contact">
        <div class="footer-content">
            <div class="footer-section">
                <h3>About Us</h3>
                <p>If you are in need of a Gilbert, AZ chiropractor who offers personalized, thorough care in one convenient location, call Arizona Sun Chiropractic and Rehab to begin your recovery process.</p>
            </div>
            <div class="footer-section">
                <h3>Quick Links</h3>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/about">About Dr. Wright</a></li>
                    <li><a href="/office">Our Office</a></li>
                    <li><a href="/fees">Insurance & Fees</a></li>
                    <li><a href="/faq">FAQ</a></li>
                    <li><a href="/reviews">Patient Reviews</a></li>
                    <li><a href="/contact">Contact Us</a></li>
                    <li><a href="https://www.linkedin.com/in/gilbertchiropractor/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                </ul>
            </div>
            <div class="footer-section">
                <h3>Services</h3>
                <ul>
                    <li><a href="/auto">Car Accident & Whiplash</a></li>
                    <li><a href="/work">Work Injuries</a></li>
                    <li><a href="/techniques">Chiropractic Care</a></li>
                    <li><a href="/therapy">Rehabilitation</a></li>
                </ul>
            </div>
            <div class="footer-section">
                <h3>Service Areas</h3>
                <ul>
                    <li>Gilbert, AZ</li>
                    <li>Chandler, AZ</li>
                    <li>Mesa, AZ</li>
                    <li>Tempe, AZ</li>
                    <li>Queen Creek, AZ</li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; ${new Date().getFullYear()} Arizona Sun Chiropractic & Rehab | <a href="/privacy">Privacy Policy</a> &bull; <a href="/sitemap">Site Map</a></p>
        </div>
    </footer>`;
    }
}

customElements.define('site-header', SiteHeader);
customElements.define('site-footer', SiteFooter);