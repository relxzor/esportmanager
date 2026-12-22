:root {
  --bg-base: #060b14;
  --bg-card: rgba(13, 21, 36, 0.88);
  --bg-input: #0b1220;
  --bg-option: rgba(18, 28, 46, 0.72);
  --bg-option-active: rgba(20, 62, 118, 0.34);

  --border-subtle: rgba(148, 163, 184, 0.16);
  --border-input: rgba(148, 163, 184, 0.22);
  --border-active: #1da1f2;

  --text-primary: #f8fafc;
  --text-secondary: #94a3b8;
  --text-muted: #64748b;

  --accent-blue: #1a6dff;
  --accent-cyan: #00b7ff;
  --accent-gold: #f5b935;
  --danger: #f43f5e;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

html, body {
  min-height: 100%;
  background-color: var(--bg-base);
  color: var(--text-primary);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  overflow-x: hidden;
}

/* Background Grid & Ambient Glow */
.bg-grid {
  position: fixed;
  inset: 0;
  z-index: 0;
  background-image:
    linear-gradient(rgba(56, 189, 248, 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(56, 189, 248, 0.045) 1px, transparent 1px);
  background-size: 38px 38px;
  mask-image: radial-gradient(circle at 50% 40%, rgba(0, 0, 0, 0.95) 25%, transparent 90%);
  -webkit-mask-image: radial-gradient(circle at 50% 40%, rgba(0, 0, 0, 0.95) 25%, transparent 90%);
  pointer-events: none;
}

.bg-glow {
  position: fixed;
  inset: 0;
  z-index: 0;
  background:
    radial-gradient(circle at 50% 18%, rgba(26, 109, 255, 0.18) 0%, transparent 45%),
    radial-gradient(circle at 12% 52%, rgba(0, 183, 255, 0.14) 0%, transparent 38%),
    radial-gradient(circle at 88% 52%, rgba(0, 183, 255, 0.14) 0%, transparent 38%),
    radial-gradient(circle at 50% 90%, rgba(26, 109, 255, 0.12) 0%, transparent 45%);
  pointer-events: none;
}

/* Main Layout */
.page-wrapper {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

/* Top Bar */
.top-bar {
  width: 100%;
  text-align: center;
  padding: 16px 20px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.1);
  background: rgba(6, 11, 20, 0.65);
  backdrop-filter: blur(8px);
}

.step-indicator {
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.11em;
  color: var(--text-secondary);
}

/* Center Container */
.container {
  width: 100%;
  max-width: 460px;
  margin: 0 auto;
  padding: 24px 20px 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
}

/* Brand Badge */
.brand-badge {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 24px;
  border-radius: 14px;
  background: linear-gradient(180deg, rgba(16, 28, 48, 0.9), rgba(10, 18, 32, 0.95));
  border: 1.5px solid rgba(38, 132, 255, 0.75);
  box-shadow:
    0 0 22px rgba(26, 109, 255, 0.28),
    inset 0 0 14px rgba(56, 189, 248, 0.1);
}

.brand-icon {
  width: 36px;
  height: 40px;
  flex-shrink: 0;
  filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.45));
}

.brand-icon svg {
  width: 100%;
  height: 100%;
}

.brand-text h1 {
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  line-height: 1.15;
  color: #ffffff;
}

.brand-text p {
  margin-top: 3px;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  color: var(--text-secondary);
}

/* Profile Card */
.profile-card {
  width: 100%;
  background: var(--bg-card);
  border: 1px solid rgba(56, 189, 248, 0.18);
  border-radius: 18px;
  padding: 26px 22px 22px;
  backdrop-filter: blur(14px);
  box-shadow:
    0 20px 45px rgba(0, 0, 0, 0.55),
    0 0 36px rgba(14, 165, 233, 0.09);
}

.card-header {
  text-align: center;
  margin-bottom: 24px;
}

.card-header h2 {
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: 0.03em;
  color: #ffffff;
}

.card-header p {
  margin-top: 6px;
  font-size: 0.82rem;
  color: var(--text-secondary);
  line-height: 1.45;
}

/* Form Elements */
.form-group {
  margin-bottom: 18px;
}

.form-group label {
  display: block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  color: #cbd5e1;
  margin-bottom: 8px;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  background: var(--bg-input);
  border: 1px solid var(--border-input);
  border-radius: 10px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.input-wrapper:focus-within {
  border-color: var(--border-active);
  box-shadow: 0 0 0 3px rgba(29, 161, 242, 0.16);
}

.input-wrapper.error {
  border-color: var(--danger);
  box-shadow: 0 0 0 3px rgba(244, 63, 94, 0.16);
  animation: shake 0.3s ease;
}

.input-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  color: var(--text-muted);
  flex-shrink: 0;
}

.input-wrapper .input-icon {
  margin-left: 13px;
}

.input-wrapper input {
  width: 100%;
  background: transparent;
  border: none;
  outline: none;
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.88rem;
  padding: 13px 14px 13px 10px;
}

.input-wrapper input::placeholder {
  color: #6b7b93;
}

.field-error {
  display: block;
  font-size: 0.75rem;
  color: #fb7185;
  margin-top: 6px;
  min-height: 0;
}

/* Custom Searchable Country Dropdown */
.custom-select {
  position: relative;
}

.select-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--bg-input);
  border: 1px solid var(--border-input);
  border-radius: 10px;
  padding: 12px 13px;
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.9rem;
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.select-trigger:hover,
.custom-select.open .select-trigger {
  border-color: var(--border-active);
}

.custom-select.open .select-trigger {
  box-shadow: 0 0 0 3px rgba(29, 161, 242, 0.16);
}

.select-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.flag-badge {
  display: inline-flex;
  align-items: center;
  width: 20px;
  height: 14px;
  border-radius: 2px;
  overflow: hidden;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.15);
  flex-shrink: 0;
}

.flag-badge svg {
  width: 100%;
  height: 100%;
  display: block;
}

.chevron-icon {
  width: 18px;
  height: 18px;
  color: var(--text-secondary);
  transition: transform 0.2s ease;
}

.custom-select.open .chevron-icon {
  transform: rotate(180deg);
}

.select-dropdown {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 30;
  background: #0d1626;
  border: 1px solid rgba(56, 189, 248, 0.3);
  border-radius: 12px;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.65);
  overflow: hidden;
  display: none;
}

.custom-select.open .select-dropdown {
  display: block;
}

.dropdown-search {
  padding: 10px;
  border-bottom: 1px solid var(--border-subtle);
}

.dropdown-search input {
  width: 100%;
  background: #070d18;
  border: 1px solid var(--border-input);
  border-radius: 8px;
  padding: 9px 12px;
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.84rem;
  outline: none;
}

.dropdown-search input:focus {
  border-color: var(--border-active);
}

.country-list {
  list-style: none;
  max-height: 195px;
  overflow-y: auto;
}

.country-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  font-size: 0.86rem;
  color: #e2e8f0;
  cursor: pointer;
  transition: background 0.15s ease;
}

.country-item:hover,
.country-item.selected {
  background: rgba(29, 161, 242, 0.16);
  color: #ffffff;
}

.country-item-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.country-empty {
  padding: 14px;
  text-align: center;
  font-size: 0.82rem;
  color: var(--text-muted);
}

/* Age Stepper */
.age-stepper {
  display: inline-flex;
  align-items: center;
  background: var(--bg-input);
  border: 1px solid var(--border-input);
  border-radius: 10px;
  overflow: hidden;
  min-width: 196px;
}

.stepper-btn {
  width: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.02);
  border: none;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.stepper-btn svg {
  width: 16px;
  height: 16px;
}

.stepper-btn:hover {
  background: rgba(29, 161, 242, 0.14);
  color: #ffffff;
}

.stepper-btn:active {
  background: rgba(29, 161, 242, 0.25);
}

.age-display {
  flex: 1;
  text-align: center;
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--text-primary);
  padding: 0 14px;
  border-left: 1px solid var(--border-subtle);
  border-right: 1px solid var(--border-subtle);
  user-select: none;
}

/* Background Grid */
.background-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.bg-option {
  text-align: left;
  background: var(--bg-option);
  border: 1px solid var(--border-input);
  border-radius: 11px;
  padding: 13px 12px;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.bg-option:hover {
  border-color: rgba(56, 189, 248, 0.45);
  background: rgba(22, 36, 60, 0.85);
}

.bg-option.active {
  background: var(--bg-option-active);
  border-color: var(--border-active);
  box-shadow:
    0 0 16px rgba(29, 161, 242, 0.22),
    inset 0 0 10px rgba(56, 189, 248, 0.1);
}

.bg-option-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.bg-title {
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.25;
}

.check-mark {
  width: 16px;
  height: 16px;
  color: #38bdf8;
  opacity: 0;
  transform: scale(0.7);
  transition: all 0.18s ease;
  flex-shrink: 0;
}

.bg-option.active .check-mark {
  opacity: 1;
  transform: scale(1);
}

.bg-stats {
  font-size: 0.74rem;
  color: var(--text-secondary);
  line-height: 1.3;
}

.bg-option.active .bg-stats {
  color: #bae6fd;
}

/* Bonus Banner */
.bonus-banner {
  margin-top: 14px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 13px;
  background: rgba(11, 18, 32, 0.9);
  border: 1px solid var(--border-subtle);
  border-radius: 10px;
}

.bonus-star {
  width: 17px;
  height: 17px;
  color: var(--accent-gold);
  flex-shrink: 0;
  display: inline-flex;
}

.bonus-text {
  font-size: 0.78rem;
  color: #cbd5e1;
  line-height: 1.35;
}

.bonus-text strong {
  color: #ffffff;
  font-weight: 700;
}

/* Action Buttons */
.actions-area {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.btn-primary {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 15px 20px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(90deg, var(--accent-blue) 0%, var(--accent-cyan) 100%);
  color: #ffffff;
  font-family: inherit;
  font-size: 0.92rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  cursor: pointer;
  box-shadow: 0 10px 28px rgba(14, 165, 233, 0.35);
  transition: transform 0.15s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.btn-primary svg {
  width: 18px;
  height: 18px;
  transition: transform 0.2s ease;
}

.btn-primary:hover {
  filter: brightness(1.06);
  box-shadow: 0 12px 32px rgba(14, 165, 233, 0.48);
}

.btn-primary:hover svg {
  transform: translateX(3px);
}

.btn-primary:active {
  transform: scale(0.985);
}

.btn-load {
  background: transparent;
  border: none;
  color: var(--text-secondary);
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 8px;
  transition: color 0.2s ease, background 0.2s ease;
}

.btn-load:hover {
  color: #e2e8f0;
  background: rgba(148, 163, 184, 0.08);
}

.btn-load.has-save {
  color: #7dd3fc;
}

/* Footer */
.footer {
  width: 100%;
  text-align: center;
  padding: 16px 20px 22px;
  border-top: 1px solid rgba(148, 163, 184, 0.1);
}

.footer p {
  font-size: 0.74rem;
  color: var(--text-muted);
  letter-spacing: 0.02em;
}

/* Toast Notification */
.toast {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%) translateY(20px);
  background: #0f1b2e;
  border: 1px solid rgba(56, 189, 248, 0.45);
  color: #f8fafc;
  padding: 11px 18px;
  border-radius: 10px;
  font-size: 0.82rem;
  font-weight: 500;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.55);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease, transform 0.25s ease;
  z-index: 100;
  max-width: 90vw;
  text-align: center;
}

.toast.show {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.toast.toast-error {
  border-color: rgba(244, 63, 94, 0.55);
  color: #fecdd3;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  50% { transform: translateX(5px); }
  75% { transform: translateX(-3px); }
}

/* Responsive tweaks for smaller mobile screens */
@media (max-width: 390px) {
  .profile-card {
    padding: 20px 16px 18px;
  }

  .brand-badge {
    padding: 12px 18px;
  }

  .brand-text h1 {
    font-size: 1.1rem;
  }

  .bg-title {
    font-size: 0.8rem;
  }

  .bg-stats {
    font-size: 0.7rem;
  }
}
