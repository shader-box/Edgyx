// Recovered Nexus 1.2.0 assets. Static markup only. No remote fonts or logo.

export const activationMarkup = `
<div id="nexus-overlay">
  <div class="nexus-bg-pattern"></div>
  <div class="nexus-grid-overlay"></div>
  <div class="nexus-particles"></div>

  <button class="nexus-close-btn" id="nexus-close-btn" title="Close">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  </button>

  <div class="nexus-page-wrapper">
    <!-- Header -->
    <header class="nexus-header">
      <a data-link="home" class="nexus-header-logo">

        <span class="nexus-header-logo-text">Nexus</span>
      </a>
      <nav class="nexus-header-nav">
        <a data-link="home" class="nexus-header-link">Purchase</a>
        <a data-link="support" class="nexus-header-link">Support</a>
        <button class="nexus-header-close" id="nexus-header-close" title="Close">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="nexus-main">
      <div class="nexus-container">
        <div class="nexus-hero">
          <div class="nexus-hero-badge">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            Secure Activation
          </div>
          <h1>Activate Your License</h1>
          <p>Enter your license key to unlock all Nexus features and start automating.</p>
        </div>

        <div class="nexus-card">
          <div class="nexus-input-group">
            <label class="nexus-input-label">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>
              </svg>
              License Key
            </label>
            <input
              type="text"
              id="auth-key"
              class="nexus-input"
              placeholder="Nexus-xxxxxxxxxxxxxxxxx"
              autocomplete="off"
              spellcheck="false"
            >
          </div>

          <div id="nexus-status" class="nexus-status"></div>

          <button id="nexus-redeem" class="nexus-btn">
            <span class="btn-text">Activate</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="arrow-icon">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>



          <div class="nexus-divider">
            <div class="nexus-divider-line"></div>
            <span class="nexus-divider-text">or try free</span>
            <div class="nexus-divider-line"></div>
          </div>

          <div class="nexus-trial-section">
            <div class="nexus-trial-header">
              <div class="nexus-trial-icon">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
              </div>
              <div class="nexus-trial-info">
                <h3>1 Day Free Trial</h3>
                <p>Get a free trial key via Discord</p>
              </div>
            </div>

            <div class="nexus-trial-steps">
              <div class="nexus-trial-step">
                <div class="nexus-step-number">1</div>
                <div class="nexus-step-content">Join our Discord server using the button below</div>
              </div>
              <div class="nexus-trial-step">
                <div class="nexus-step-number">2</div>
                <div class="nexus-step-content">Go to the <code>#ticket-support</code> channel and make a ticket</div>
              </div>
              <div class="nexus-trial-step">
                <div class="nexus-step-number">3</div>
                <div class="nexus-step-content">A staff member will provide you with a free trial key</div>
              </div>
            </div>

            <a data-link="support" class="nexus-btn-discord">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
              Join Discord Server
            </a>
          </div>
        </div>

        <!-- Help Links -->
        <div class="nexus-help-links">
          <a href="#" class="nexus-help-link" id="nexus-where-is-my-key">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            Where's my key?
          </a>
          <a data-link="support" class="nexus-help-link">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            Contact Support
          </a>
          <a href="#" class="nexus-help-link" id="nexus-how-to-disable">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
            </svg>
            How to Disable
          </a>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="nexus-footer">
      <p class="nexus-footer-text">
        Made with ❤️ by Luck & uninit.
        <a data-link="home/tos">Terms of Service</a> ·
        <a data-link="home/privacy">Privacy</a>
      </p>
    </footer>
  </div>
</div>

<div class="nexus-modal-overlay" id="nexus-loading-modal">
  <div class="nexus-modal">
    <div class="nexus-modal-spinner"></div>
    <h2>Activating License</h2>
    <p>Please wait while we reload<span class="nexus-modal-dots"><span></span><span></span><span></span></span></p>
  </div>
</div>
`;

export const updateMarkup = `
<div id="nexus-overlay">
  <div class="nexus-bg-pattern"></div>
  <div class="nexus-grid-overlay"></div>
  <div class="nexus-particles"></div>

  <button class="nexus-close-btn" id="nexus-close-btn" title="Close">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  </button>

  <div class="nexus-page-wrapper">
    <!-- Header -->
    <header class="nexus-header">
      <a data-link="home" class="nexus-header-logo">

        <span class="nexus-header-logo-text">Nexus</span>
      </a>
      <nav class="nexus-header-nav">
        <a data-link="home" class="nexus-header-link">Purchase</a>
        <a data-link="support" class="nexus-header-link">Support</a>
        <button class="nexus-header-close" id="nexus-header-close" title="Close">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="nexus-main">
      <div class="nexus-container">
        <div class="nexus-card">
          <div class="nexus-update-content">
            <div class="nexus-update-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
            </div>
            <p>A new update is available!</p>
            <a data-link="update" class="nexus-btn">
              <span class="btn-text">Download Update</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
            </a>
          </div>
        </div>

        <div class="nexus-help-links">
          <a href="#" class="nexus-help-link">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            Where's my key?
          </a>
          <a data-link="support" class="nexus-help-link">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            Contact Support
          </a>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="nexus-footer">
      <p class="nexus-footer-text">
        Made with ❤️ by Luck & uninit.
        <a data-link="home/tos">Terms of Service</a> ·
        <a data-link="home/privacy">Privacy</a>
      </p>
    </footer>
  </div>
</div>
`;

export const overlayStyles = `
/* Remote font import removed for offline use. */

/* Hard reset for overlay and all children */
#nexus-overlay *,
#nexus-overlay *::before,
#nexus-overlay *::after,
.nexus-modal-overlay *,
.nexus-modal-overlay *::before,
.nexus-modal-overlay *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box !important;
  font-family: 'Lexend', sans-serif !important;
  line-height: 1.5 !important;
  border: none !important;
  outline: none !important;
  text-decoration: none !important;
  list-style: none !important;
  -webkit-font-smoothing: antialiased !important;
  -moz-osx-font-smoothing: grayscale !important;
}

/* Re-apply specific backgrounds after reset */
#nexus-overlay {
  background: #0b0f1a !important;
}

:root {
  --bg-primary: #0b0f1a;
  --bg-secondary: #111827;
  --bg-tertiary: #1c1c2e;
  --accent-primary: #4a90e2;
  --accent-secondary: #0d6efd;
  --accent-glow: rgba(29, 78, 216, 0.4);
  --text-primary: #f0f0f0;
  --text-secondary: #a0a0b0;
  --text-muted: #606070;
  --border-color: rgba(255, 255, 255, 0.08);
  --border-hover: rgba(74, 144, 226, 0.4);
  --error: #f44336;
  --success: #4caf50;
  --discord: #5865F2;
  --glow-shadow: 0 0 30px rgba(29, 78, 216, 0.6);
}

#nexus-overlay {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  width: 100% !important;
  height: 100% !important;
  display: flex !important;
  flex-direction: column !important;
  z-index: 2147483647 !important;
  overflow-x: hidden !important;
  overflow-y: auto !important;
  background: #0b0f1a !important;
  /* Hard isolation: keep our overlay out of any host stacking context and
     make sure clicks/key events actually land on our inputs. Edgenuity's
     announcement drawer (a sibling .drawer at z-index 105000) was eating
     pointer events when open because its host page registers document /
     body listeners that swallow them. */
  isolation: isolate !important;
  pointer-events: auto !important;
}
#nexus-overlay input,
#nexus-overlay button,
#nexus-overlay a,
#nexus-overlay select,
#nexus-overlay textarea {
  pointer-events: auto !important;
}

/* Close Button */
.nexus-close-btn {
  position: fixed !important;
  top: 14px !important;
  right: 14px !important;
  width: 36px !important;
  height: 36px !important;
  background: rgba(255, 255, 255, 0.05) !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  border-radius: 8px !important;
  display: none !important;
  align-items: center !important;
  justify-content: center !important;
  cursor: pointer !important;
  transition: all 0.3s ease !important;
  z-index: 100 !important;
  touch-action: manipulation !important;
  -webkit-user-select: none !important;
  user-select: none !important;
}

.nexus-close-btn:hover {
  background: rgba(255, 255, 255, 0.1) !important;
  border-color: rgba(255, 255, 255, 0.2) !important;
}

.nexus-close-btn svg {
  width: 18px !important;
  height: 18px !important;
  color: #a0a0b0 !important;
  transition: color 0.3s ease !important;
}

.nexus-close-btn:hover svg {
  color: #f0f0f0 !important;
}

/* Animated Background */
.nexus-bg-pattern {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  width: 100% !important;
  height: 100% !important;
  z-index: 0 !important;
  overflow: hidden !important;
  pointer-events: none !important;
  background: #0b0f1a !important;
}

.nexus-bg-pattern::before {
  content: '' !important;
  position: absolute !important;
  top: -50% !important;
  left: -50% !important;
  width: 200% !important;
  height: 200% !important;
  background: 
    radial-gradient(ellipse 800px 600px at 20% 30%, rgba(74, 144, 226, 0.12) 0%, transparent 50%),
    radial-gradient(ellipse 600px 400px at 80% 70%, rgba(13, 110, 253, 0.08) 0%, transparent 50%),
    radial-gradient(ellipse 400px 300px at 50% 50%, rgba(29, 78, 216, 0.06) 0%, transparent 50%) !important;
  animation: bgShift 20s ease-in-out infinite !important;
}

@keyframes bgShift {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-1%, 2%); }
}

.nexus-grid-overlay {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  width: 100% !important;
  height: 100% !important;
  z-index: 1 !important;
  pointer-events: none !important;
  background-image: 
    linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px) !important;
  background-size: 60px 60px !important;
  -webkit-mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 70%) !important;
  mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 70%) !important;
}

.nexus-particles {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  width: 100% !important;
  height: 100% !important;
  z-index: 1 !important;
  pointer-events: none !important;
  overflow: hidden !important;
}

.nexus-particle {
  position: absolute !important;
  width: 4px !important;
  height: 4px !important;
  background: #4a90e2 !important;
  border-radius: 50% !important;
  opacity: 0 !important;
  animation: particleFloat 8s ease-in-out infinite !important;
}

@keyframes particleFloat {
  0% { transform: translateY(100vh) scale(0); opacity: 0; }
  10% { opacity: 0.5; }
  90% { opacity: 0.5; }
  100% { transform: translateY(-100vh) scale(1); opacity: 0; }
}

/* Page Wrapper for full-page layout */
.nexus-page-wrapper {
  position: relative !important;
  z-index: 200000 !important;
  width: 100% !important;
  min-height: 100% !important;
  display: flex !important;
  flex-direction: column !important;
  padding: 0 !important;
}

.nexus-container {
  position: relative !important;
  z-index: 10 !important;
  width: 100% !important;
  max-width: 460px !important;
  animation: fadeSlideUp 0.8s ease-out !important;
}

@keyframes fadeSlideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.nexus-hero {
  text-align: center !important;
  margin-bottom: 16px !important;
}

.nexus-hero-badge {
  display: inline-flex !important;
  align-items: center !important;
  gap: 6px !important;
  padding: 5px 12px !important;
  background: rgba(74, 144, 226, 0.1) !important;
  border: 1px solid rgba(74, 144, 226, 0.25) !important;
  border-radius: 100px !important;
  font-size: 12px !important;
  font-weight: 500 !important;
  color: #4a90e2 !important;
  margin-bottom: 10px !important;
}

.nexus-hero-badge svg {
  width: 14px !important;
  height: 14px !important;
}

.nexus-hero h1 {
  font-size: 26px !important;
  font-weight: 700 !important;
  color: #f0f0f0 !important;
  margin-bottom: 6px !important;
}

.nexus-hero p {
  color: #a0a0b0 !important;
  font-size: 14px !important;
  line-height: 1.5 !important;
}

.nexus-card {
  background: linear-gradient(145deg, #111827, #1c1c2e) !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  border-radius: 16px !important;
  padding: 20px !important;
  position: relative !important;
  overflow: hidden !important;
  box-shadow: 0 0 30px rgba(29, 78, 216, 0.6) !important;
}

.nexus-card::before {
  content: '' !important;
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  right: 0 !important;
  height: 1px !important;
  background: linear-gradient(90deg, transparent, #4a90e2, transparent) !important;
  opacity: 0.6 !important;
}

.nexus-input-group {
  margin-bottom: 14px !important;
}

.nexus-input-label {
  display: flex !important;
  align-items: center !important;
  gap: 6px !important;
  font-size: 13px !important;
  font-weight: 500 !important;
  color: #a0a0b0 !important;
  margin-bottom: 8px !important;
}

.nexus-input-label svg {
  width: 14px !important;
  height: 14px !important;
  color: #4a90e2 !important;
}

.nexus-input {
  width: 100% !important;
  background: #0b0f1a !important;
  border: 2px solid rgba(255, 255, 255, 0.08) !important;
  border-radius: 10px !important;
  padding: 12px 14px !important;
  font-family: 'JetBrains Mono', monospace !important;
  font-size: 13px !important;
  color: #f0f0f0 !important;
  transition: all 0.3s ease !important;
  -webkit-appearance: none !important;
  appearance: none !important;
  touch-action: manipulation !important;
  -webkit-user-select: text !important;
  user-select: text !important;
  position: relative !important;
  z-index: 1 !important;
}

.nexus-input::placeholder {
  color: #606070 !important;
}

.nexus-input:focus {
  border-color: #4a90e2 !important;
  box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.4) !important;
}

.nexus-input.error {
  border-color: #f44336 !important;
  box-shadow: 0 0 0 3px rgba(244, 67, 54, 0.2) !important;
}

.nexus-input.success {
  border-color: #4caf50 !important;
  box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.2) !important;
}

.nexus-status {
  display: none !important;
  align-items: center !important;
  gap: 6px !important;
  padding: 8px 12px !important;
  border-radius: 8px !important;
  font-size: 12px !important;
  font-weight: 500 !important;
  margin-bottom: 12px !important;
  animation: fadeIn 0.3s ease !important;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}

.nexus-status.error {
  display: flex !important;
  background: rgba(244, 67, 54, 0.1) !important;
  border: 1px solid rgba(244, 67, 54, 0.25) !important;
  color: #f44336 !important;
}

.nexus-status.success {
  display: flex !important;
  background: rgba(76, 175, 80, 0.1) !important;
  border: 1px solid rgba(76, 175, 80, 0.25) !important;
  color: #4caf50 !important;
}

.nexus-status svg {
  width: 14px !important;
  height: 14px !important;
  flex-shrink: 0 !important;
}

.nexus-btn {
  width: 100% !important;
  background: linear-gradient(145deg, #4a90e2, #0d6efd) !important;
  border: none !important;
  border-radius: 10px !important;
  padding: 12px 18px !important;
  font-family: 'Lexend', sans-serif !important;
  font-size: 15px !important;
  font-weight: 600 !important;
  color: #fff !important;
  cursor: pointer !important;
  transition: all 0.3s ease !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 8px !important;
  box-shadow: 0 0 30px rgba(29, 78, 216, 0.6) !important;
  position: relative !important;
  overflow: hidden !important;
  touch-action: manipulation !important;
  -webkit-user-select: none !important;
  user-select: none !important;
}

.nexus-btn:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 6px 25px rgba(29, 78, 216, 0.4) !important;
}

.nexus-btn:active {
  transform: translateY(0) !important;
}

.nexus-btn.disabled {
  pointer-events: none !important;
  opacity: 0.7 !important;
}

.nexus-btn svg {
  width: 18px !important;
  height: 18px !important;
  transition: transform 0.3s ease !important;
}

.nexus-btn:hover svg:not(.spinner-icon) {
  transform: translateX(3px) !important;
}

.nexus-btn .spinner-icon {
  animation: spin 1s linear infinite !important;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.nexus-btn .btn-text.hidden {
  visibility: hidden !important;
}

.nexus-divider {
  display: flex !important;
  align-items: center !important;
  gap: 12px !important;
  margin: 16px 0 !important;
}

.nexus-divider-line {
  flex: 1 !important;
  height: 1px !important;
  background: rgba(255, 255, 255, 0.08) !important;
}

.nexus-divider-text {
  font-size: 11px !important;
  color: #606070 !important;
  text-transform: uppercase !important;
  letter-spacing: 0.1em !important;
}

/* Trial Section - Discord Style */
.nexus-trial-section {
  background: rgba(88, 101, 242, 0.08) !important;
  border: 1px solid rgba(88, 101, 242, 0.2) !important;
  border-radius: 12px !important;
  padding: 14px !important;
}

.nexus-trial-header {
  display: flex !important;
  align-items: center !important;
  gap: 12px !important;
  margin-bottom: 12px !important;
}

.nexus-trial-icon {
  width: 38px !important;
  height: 38px !important;
  min-width: 38px !important;
  background: #5865F2 !important;
  border-radius: 8px !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}

.nexus-trial-icon svg {
  width: 20px !important;
  height: 20px !important;
  color: #fff !important;
}

.nexus-trial-info h3 {
  font-size: 15px !important;
  font-weight: 600 !important;
  color: #f0f0f0 !important;
  margin: 0 0 2px 0 !important;
}

.nexus-trial-info p {
  font-size: 12px !important;
  color: #606070 !important;
  margin: 0 !important;
}

.nexus-trial-steps {
  display: flex !important;
  flex-direction: column !important;
  gap: 6px !important;
  margin-bottom: 12px !important;
}

.nexus-trial-step {
  display: flex !important;
  align-items: flex-start !important;
  gap: 8px !important;
  font-size: 12px !important;
  color: #a0a0b0 !important;
}

.nexus-step-number {
  width: 18px !important;
  height: 18px !important;
  min-width: 18px !important;
  background: rgba(88, 101, 242, 0.2) !important;
  border-radius: 50% !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  font-size: 10px !important;
  font-weight: 600 !important;
  color: #5865F2 !important;
}

.nexus-step-content {
  line-height: 1.4 !important;
  padding-top: 1px !important;
}

.nexus-step-content code {
  background: rgba(88, 101, 242, 0.15) !important;
  padding: 2px 6px !important;
  border-radius: 4px !important;
  font-family: 'JetBrains Mono', monospace !important;
  font-size: 11px !important;
  color: #5865F2 !important;
}

.nexus-btn-discord {
  width: 100% !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 8px !important;
  padding: 10px 14px !important;
  background: #5865F2 !important;
  border: none !important;
  border-radius: 8px !important;
  font-family: 'Lexend', sans-serif !important;
  font-size: 13px !important;
  font-weight: 600 !important;
  color: #fff !important;
  cursor: pointer !important;
  transition: all 0.3s ease !important;
}

.nexus-btn-discord:hover {
  background: #4752c4 !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 4px 20px rgba(88, 101, 242, 0.4) !important;
}

.nexus-btn-discord svg {
  width: 18px !important;
  height: 18px !important;
}

/* Help Links */
.nexus-help-links {
  display: flex !important;
  justify-content: center !important;
  flex-wrap: wrap !important;
  gap: 16px 24px !important;
  margin-top: 20px !important;
}

.nexus-help-link {
  display: flex !important;
  align-items: center !important;
  gap: 5px !important;
  color: #606070 !important;
  font-size: 12px !important;
  transition: all 0.3s ease !important;
  cursor: pointer !important;
}

.nexus-help-link:hover {
  color: #4a90e2 !important;
}

.nexus-help-link svg {
  width: 14px !important;
  height: 14px !important;
}

/* Header */
.nexus-header {
  padding: 14px 24px !important;
  display: flex !important;
  justify-content: space-between !important;
  align-items: center !important;
  animation: fadeSlideDown 0.8s ease-out !important;
  flex-shrink: 0 !important;
}

@keyframes fadeSlideDown {
  from { opacity: 0; transform: translateY(-15px); }
  to { opacity: 1; transform: translateY(0); }
}

.nexus-header-logo {
  display: flex !important;
  align-items: center !important;
  gap: 8px !important;
  cursor: pointer !important;
}

.nexus-header-logo-icon {
  width: 36px !important;
  height: 36px !important;
  min-width: 36px !important;
  border-radius: 50% !important;
  object-fit: cover !important;
  box-shadow: 0 0 30px rgba(29, 78, 216, 0.6) !important;
  border: 2px solid rgba(74, 144, 226, 0.3) !important;
  transition: all 0.3s ease !important;
}

.nexus-header-logo:hover .nexus-header-logo-icon {
  transform: scale(1.05) !important;
  box-shadow: 0 0 25px rgba(29, 78, 216, 0.8) !important;
}

.nexus-header-logo-text {
  font-size: 20px !important;
  font-weight: 700 !important;
  background: linear-gradient(135deg, #f0f0f0, #4a90e2) !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  background-clip: text !important;
}

.nexus-header-nav {
  display: flex !important;
  gap: 20px !important;
  align-items: center !important;
}

.nexus-header-close {
  width: 32px !important;
  height: 32px !important;
  background: rgba(255, 255, 255, 0.05) !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  border-radius: 6px !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  cursor: pointer !important;
  transition: all 0.3s ease !important;
  margin-left: 4px !important;
  touch-action: manipulation !important;
  -webkit-user-select: none !important;
  user-select: none !important;
}

.nexus-header-close:hover {
  background: rgba(255, 255, 255, 0.1) !important;
  border-color: rgba(255, 255, 255, 0.2) !important;
}

.nexus-header-close svg {
  width: 16px !important;
  height: 16px !important;
  color: #a0a0b0 !important;
  transition: color 0.3s ease !important;
}

.nexus-header-close:hover svg {
  color: #f0f0f0 !important;
}

.nexus-header-link {
  color: #a0a0b0 !important;
  font-size: 13px !important;
  font-weight: 500 !important;
  transition: all 0.3s ease !important;
  position: relative !important;
  cursor: pointer !important;
}

.nexus-header-link:hover {
  color: #4a90e2 !important;
}

.nexus-header-link::after {
  content: '' !important;
  position: absolute !important;
  bottom: -2px !important;
  left: 0 !important;
  width: 0 !important;
  height: 1px !important;
  background: #4a90e2 !important;
  transition: width 0.3s ease !important;
}

.nexus-header-link:hover::after {
  width: 100% !important;
}

/* Main Content Area */
.nexus-main {
  flex: 1 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  padding: 20px 24px !important;
  min-height: 0 !important;
}

/* Footer */
.nexus-footer {
  padding: 12px 24px !important;
  text-align: center !important;
  animation: fadeSlideUp 0.8s ease-out 0.4s both !important;
  flex-shrink: 0 !important;
}

.nexus-footer-text {
  font-size: 12px !important;
  color: #606070 !important;
}

.nexus-footer-text a {
  color: #4a90e2 !important;
  transition: color 0.3s ease !important;
  cursor: pointer !important;
}

.nexus-footer-text a:hover {
  color: #f0f0f0 !important;
}

/* Update Overlay Specific */
.nexus-update-content {
  text-align: center !important;
  padding: 10px 0 !important;
}

.nexus-update-content p {
  color: #a0a0b0 !important;
  margin-bottom: 16px !important;
  font-size: 15px !important;
}

.nexus-update-icon {
  width: 56px !important;
  height: 56px !important;
  margin: 0 auto 18px !important;
  background: rgba(74, 144, 226, 0.1) !important;
  border-radius: 50% !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  animation: pulse 2s ease-in-out infinite !important;
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(74, 144, 226, 0.4); }
  50% { box-shadow: 0 0 0 10px rgba(74, 144, 226, 0); }
}

.nexus-update-icon svg {
  width: 28px !important;
  height: 28px !important;
  color: #4a90e2 !important;
}

/* Loading Modal */
.nexus-modal-overlay {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  width: 100% !important;
  height: 100% !important;
  background: rgba(0, 0, 0, 0.85) !important;
  backdrop-filter: blur(8px) !important;
  z-index: 2147483648 !important;
  display: none !important;
  align-items: center !important;
  justify-content: center !important;
}

.nexus-modal-overlay.active {
  display: flex !important;
}

.nexus-modal {
  background: linear-gradient(145deg, #111827, #1c1c2e) !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  border-radius: 16px !important;
  padding: 28px !important;
  max-width: 300px !important;
  width: 90% !important;
  text-align: center !important;
  animation: modalSlideUp 0.4s ease !important;
  box-shadow: 0 0 30px rgba(29, 78, 216, 0.6) !important;
}

@keyframes modalSlideUp {
  from { opacity: 0; transform: translateY(30px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.nexus-modal-spinner {
  width: 44px !important;
  height: 44px !important;
  margin: 0 auto 16px !important;
  border: 3px solid rgba(255, 255, 255, 0.08) !important;
  border-top-color: #4a90e2 !important;
  border-radius: 50% !important;
  animation: modalSpin 1s linear infinite !important;
}

@keyframes modalSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.nexus-modal h2 {
  font-size: 18px !important;
  font-weight: 700 !important;
  margin-bottom: 6px !important;
  color: #f0f0f0 !important;
}

.nexus-modal p {
  color: #a0a0b0 !important;
  font-size: 13px !important;
}

.nexus-modal-dots {
  display: inline-flex !important;
  gap: 3px !important;
  margin-left: 5px !important;
}

.nexus-modal-dots span {
  width: 4px !important;
  height: 4px !important;
  background: #a0a0b0 !important;
  border-radius: 50% !important;
  animation: dotPulse 1.4s ease-in-out infinite !important;
}

.nexus-modal-dots span:nth-child(2) { animation-delay: 0.2s !important; }
.nexus-modal-dots span:nth-child(3) { animation-delay: 0.4s !important; }

@keyframes dotPulse {
  0%, 80%, 100% { opacity: 0.3; transform: scale(1); }
  40% { opacity: 1; transform: scale(1.2); }
}

@media (max-width: 520px) {
  #nexus-overlay {
    align-items: flex-start !important;
  }
  
  .nexus-page-wrapper {
    min-height: auto !important;
    padding-bottom: 20px !important;
  }
  
  .nexus-container {
    max-width: 100% !important;
  }
  
  .nexus-hero {
    margin-bottom: 12px !important;
  }
  
  .nexus-hero h1 {
    font-size: 20px !important;
  }
  
  .nexus-hero p {
    font-size: 13px !important;
  }
  
  .nexus-help-links {
    flex-direction: column !important;
    gap: 10px !important;
    align-items: center !important;
  }
  
  .nexus-header {
    padding: 12px 16px !important;
    flex-shrink: 0 !important;
  }
  
  .nexus-header-nav {
    display: none !important;
  }
  
  .nexus-footer {
    padding: 10px 16px !important;
    flex-shrink: 0 !important;
  }
  
  .nexus-main {
    padding: 10px 16px 20px !important;
    align-items: flex-start !important;
  }
  
  .nexus-close-btn {
    display: flex !important;
    top: 12px !important;
    right: 12px !important;
  }
  
  .nexus-card {
    padding: 16px !important;
  }
  
  .nexus-trial-header {
    gap: 10px !important;
  }
  
  .nexus-trial-icon {
    width: 34px !important;
    height: 34px !important;
    min-width: 34px !important;
  }
  
  .nexus-header-logo-icon {
    width: 32px !important;
    height: 32px !important;
    min-width: 32px !important;
  }
  
  .nexus-header-logo-text {
    font-size: 18px !important;
  }
}
`;
