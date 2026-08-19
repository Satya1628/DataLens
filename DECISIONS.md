# DataLens — Design Decisions

## 1. Why this product and approach?

I chose the premium-home-page track and created DataLens, an AI-powered data-analysis product. The interaction model is intentionally simple: bring in structured data, ask a question in natural language, and receive a useful answer/visualization.

The homepage takes inspiration from established AI/data products such as Julius, but the visual identity, copy, layout, interaction design, and implementation are original. The product UI is placed directly in the hero so the value proposition is demonstrated rather than only described.

## 2. Key design choices

- Dark, restrained SaaS aesthetic with a lime accent to create a distinctive visual anchor.
- Space Grotesk for display typography and DM Sans for readable interface/body text.
- Product-first hero: the dashboard is the main visual rather than a decorative illustration.
- One primary interaction: asking/selecting a data question updates the product result.
- Responsive CSS targets desktop layouts and narrow mobile widths without horizontal scrolling.
- Motion is deliberately restrained: reveal transitions, a subtle product-frame lift, and state-change feedback.
- Sample data is explicitly presented as demo/sample data. No fabricated customer logos, testimonials, user counts, or social proof are used.

## 3. Trade-off under the time limit

I implemented a front-end product simulation instead of a real analytics backend. This keeps the submission focused on the requested homepage and lets the reviewer experience the product interaction immediately.

With a real week, I would connect the interface to a real analysis service, add file upload validation, loading/error/empty states, persistent workspaces, accessibility testing, and performance profiling.

## 4. AI usage and verification

AI assistance was used for ideation, implementation acceleration, and code drafting. I personally reviewed the structure and behavior, and the final implementation was kept deliberately simple: semantic HTML, CSS, and vanilla JavaScript with no UI framework or dependency-heavy animation library.

Every visible product claim on the page is framed as product behavior or demo/sample content rather than a claim about real customers or measured adoption.
