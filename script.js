:root {
  --ink: #132238;
  --text: #344155;
  --muted: #667085;
  --line: #d7dee9;
  --surface: #ffffff;
  --soft: #f4f7fb;
  --brand: #0f766e;
  --brand-dark: #115e59;
  --accent: #eab308;
  --sky: #e0f2fe;
  --shadow: 0 18px 45px rgba(19, 34, 56, 0.12);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  color: var(--text);
  font-family: Arial, Helvetica, sans-serif;
  line-height: 1.6;
  background: var(--surface);
}

img {
  display: block;
  width: 100%;
  max-width: 100%;
}

a {
  color: inherit;
  text-decoration: none;
}

h1,
h2,
h3,
p {
  margin-top: 0;
}

h1,
h2,
h3 {
  color: var(--ink);
  line-height: 1.15;
}

h1 {
  font-size: clamp(2.25rem, 6vw, 4.9rem);
  max-width: 920px;
}

h2 {
  font-size: clamp(1.75rem, 3vw, 2.6rem);
}

h3 {
  font-size: 1.25rem;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(255, 255, 255, 0.94);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(12px);
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: min(1120px, calc(100% - 32px));
  margin: 0 auto;
  min-height: 72px;
}

.logo {
  color: var(--ink);
  font-size: 1.45rem;
  font-weight: 800;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nav-links a {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 0 0.9rem;
  color: var(--text);
  border-radius: 6px;
  font-weight: 700;
}

.nav-links a:hover,
.nav-links a.active {
  color: var(--brand-dark);
  background: var(--sky);
}

.nav-toggle {
  display: none;
  width: 44px;
  height: 44px;
  padding: 10px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--surface);
}

.nav-toggle span:not(.sr-only) {
  display: block;
  height: 2px;
  margin: 5px 0;
  background: var(--ink);
}

.hero {
  min-height: calc(100vh - 72px);
  display: grid;
  align-items: end;
  padding: 7rem 0 5rem;
  color: #ffffff;
  background:
    linear-gradient(90deg, rgba(9, 18, 30, 0.88), rgba(9, 18, 30, 0.35)),
    url("https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&w=1600&q=80") center/cover;
}

.hero-content,
.page-hero > div,
.section {
  width: min(1120px, calc(100% - 32px));
  margin: 0 auto;
}

.hero h1,
.hero p {
  color: #ffffff;
}

.hero p {
  max-width: 640px;
  font-size: 1.12rem;
}

.eyebrow {
  color: var(--brand);
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0;
  text-transform: uppercase;
}

.hero .eyebrow,
.page-hero .eyebrow {
  color: var(--accent);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 2rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 0 1.2rem;
  border: 1px solid transparent;
  border-radius: 6px;
  font-weight: 800;
  cursor: pointer;
}

.btn.primary {
  color: #ffffff;
  background: var(--brand);
}

.btn.primary:hover {
  background: var(--brand-dark);
}

.btn.secondary {
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.65);
  background: rgba(255, 255, 255, 0.08);
}

.section {
  padding: 5rem 0;
}

.split-section,
.story-layout,
.contact-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: 2rem;
  align-items: center;
}

.feature-grid,
.values,
.project-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.feature-card,
.values article,
.project-card,
.contact-form,
.contact-info {
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface);
  box-shadow: var(--shadow);
}

.feature-card,
.values article {
  padding: 1.4rem;
}

.slider-section,
.faq-section,
.contact-layout {
  background: var(--soft);
}

.section-heading {
  max-width: 720px;
  margin-bottom: 1.6rem;
}

.slider {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  min-height: 500px;
  background: var(--ink);
  box-shadow: var(--shadow);
}

.slide {
  display: none;
  min-height: 500px;
  position: relative;
}

.slide.active {
  display: block;
}

.slide img {
  height: 500px;
  object-fit: cover;
}

.slide::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(19, 34, 56, 0), rgba(19, 34, 56, 0.82));
}

.slide-copy {
  position: absolute;
  left: 2rem;
  right: 2rem;
  bottom: 2rem;
  z-index: 1;
  max-width: 620px;
}

.slide-copy h3,
.slide-copy p {
  color: #ffffff;
}

.slider-btn {
  position: absolute;
  top: 50%;
  z-index: 2;
  transform: translateY(-50%);
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  color: var(--ink);
  background: #ffffff;
  font-size: 2rem;
  cursor: pointer;
}

.slider-btn.prev {
  left: 1rem;
}

.slider-btn.next {
  right: 1rem;
}

.page-hero {
  min-height: 440px;
  display: grid;
  align-items: end;
  padding: 6rem 0 4rem;
  background:
    linear-gradient(90deg, rgba(9, 18, 30, 0.84), rgba(9, 18, 30, 0.32)),
    url("https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1600&q=80") center/cover;
}

.about-hero {
  background:
    linear-gradient(90deg, rgba(9, 18, 30, 0.84), rgba(9, 18, 30, 0.32)),
    url("https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80") center/cover;
}

.projects-hero {
  background:
    linear-gradient(90deg, rgba(9, 18, 30, 0.84), rgba(9, 18, 30, 0.32)),
    url("https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?auto=format&fit=crop&w=1600&q=80") center/cover;
}

.contact-hero {
  background:
    linear-gradient(90deg, rgba(9, 18, 30, 0.84), rgba(9, 18, 30, 0.32)),
    url("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80") center/cover;
}

.page-hero h1,
.page-hero p {
  color: #ffffff;
}

.page-hero p {
  max-width: 700px;
}

.story-layout img {
  height: 420px;
  border-radius: 8px;
  object-fit: cover;
  box-shadow: var(--shadow);
}

.project-card {
  overflow: hidden;
}

.project-card img {
  height: 230px;
  object-fit: cover;
}

.project-card div {
  padding: 1.2rem;
}

.accordion {
  border: 1px solid var(--line);
  border-radius: 8px;
  overflow: hidden;
  background: var(--surface);
  box-shadow: var(--shadow);
}

.accordion-trigger {
  width: 100%;
  padding: 1rem 1.2rem;
  border: 0;
  border-bottom: 1px solid var(--line);
  color: var(--ink);
  background: var(--surface);
  font: inherit;
  font-weight: 800;
  text-align: left;
  cursor: pointer;
}

.accordion-trigger::after {
  content: "+";
  float: right;
}

.accordion-trigger[aria-expanded="true"]::after {
  content: "-";
}

.accordion-panel {
  display: none;
  padding: 1rem 1.2rem;
  border-bottom: 1px solid var(--line);
}

.accordion-panel.open {
  display: block;
}

.accordion-panel p {
  margin-bottom: 0;
}

.contact-info,
.contact-form {
  padding: 1.5rem;
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 0.35rem;
  color: var(--ink);
  font-weight: 800;
}

input,
select,
textarea {
  width: 100%;
  padding: 0.85rem;
  border: 1px solid var(--line);
  border-radius: 6px;
  color: var(--ink);
  font: inherit;
  background: #ffffff;
}

input:focus,
select:focus,
textarea:focus {
  outline: 3px solid var(--sky);
  border-color: var(--brand);
}

.error-message {
  display: block;
  min-height: 1.3rem;
  color: #b42318;
  font-weight: 700;
}

.form-status {
  margin: 1rem 0 0;
  color: var(--brand-dark);
  font-weight: 800;
}

.site-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.5rem max(16px, calc((100vw - 1120px) / 2));
  color: #ffffff;
  background: var(--ink);
}

.site-footer p {
  margin-bottom: 0;
}

.footer-links {
  display: flex;
  gap: 1rem;
  font-weight: 800;
}

@media (max-width: 840px) {
  .nav-toggle {
    display: block;
  }

  .nav-links {
    position: absolute;
    top: 72px;
    left: 0;
    right: 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    padding: 1rem;
    border-bottom: 1px solid var(--line);
    background: #ffffff;
  }

  .nav-links.open {
    display: flex;
  }

  .nav-links a {
    width: 100%;
  }

  .split-section,
  .story-layout,
  .contact-layout,
  .feature-grid,
  .values,
  .project-grid {
    grid-template-columns: 1fr;
  }

  .hero,
  .page-hero {
    min-height: 560px;
  }

  .site-footer {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 560px) {
  .hero,
  .page-hero {
    padding-top: 4rem;
  }

  .hero-actions,
  .footer-links {
    flex-direction: column;
    align-items: stretch;
  }

  .btn {
    width: 100%;
  }

  .slider,
  .slide,
  .slide img {
    min-height: 420px;
    height: 420px;
  }

  .slider-btn {
    top: auto;
    bottom: 1rem;
    transform: none;
  }

  .slide-copy {
    left: 1rem;
    right: 1rem;
    bottom: 4.5rem;
  }
}
