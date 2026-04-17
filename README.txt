Shared UI Library

A reusable design system containing UI components, layout utilities, themes, scripts, and assets shared across all Steven Munich web projects.  
This library ensures consistency, reduces duplication, and allows updates to propagate across all sites instantly.

Folder Structure

shared-ui/
│
├── components/        # HTML fragments (navbar, footer, cards, etc.)
├── css/               # Shared styles (base, themes, utilities, grid)
├── js/                # Shared scripts (component loader, theme engine)
├── assets/            # Images, icons, theme backgrounds
└── docs/              # Documentation pages

Components

All components are pure HTML fragments (no <html>, <body>, etc.) and are loaded dynamically into any site.

Navbar`components/navbar.html 
Shared navigation bar used across all sites.

Footer
components/footer.html`  
Consistent footer with copyright.

Theme Selector
components/theme-selector.html  
Dropdown for switching themes.

Button
components/button.html 
Reusable button element.

Card
components/card.html  
Reusable content block.

Modal
components/modal.html 
Popup modal window with overlay.

Sidebar
components/sidebar.html 
Slide‑out navigation panel.



# 🎨 Themes

### Theme Engine
- `css/themes.css`  
- `js/theme.js`  
- `assets/themes/

Themes supported:

- Default  
- Lava  
- Space  
- Winter  
- Ocean  
- Garden  
- Moon  
- Monkey  
- Sky City  

Themes use CSS variables for:

- Background image  
- Text color  
- Transitions  

---

# 📐 Layout System

Grid Layout
css/grid.css

Provides:

- 1–6 column responsive grids  
- Automatic breakpoints  
- Grid item styling  

Example:

```html
<div class="ui-grid ui-grid-3">
    <div class="ui-grid-item">Item</div>
    <div class="ui-grid-item">Item</div>
    <div class="ui-grid-item">Item</div>
</div>
```

---

🧰 Utility Classes

`css/utilities.css`

Includes:

- Flexbox helpers  
- Centering utilities  
- Spacing utilities  
- Padding/margin helpers  

Example:

```html
<div class="flex center p-1">Centered Content</div>
```

---

# ⚙️ **Scripts**

### **Component Loader**
`js/load-component.js`

Loads shared components into any site:

```html
<script>
loadComponent("navbar", "components/navbar.html");
</script>
```

### **Theme Engine**
`js/theme.js`

Handles:

- Theme switching  
- LocalStorage persistence  
- Body class updates  

---

# 📦 **How to Use Shared UI in Any Site**

### **1. Include CSS**
```html
<link rel="stylesheet" href="https://YOUR_USERNAME.github.io/shared-ui/css/base.css">
<link rel="stylesheet" href="https://YOUR_USERNAME.github.io/shared-ui/css/themes.css">
<link rel="stylesheet" href="https://YOUR_USERNAME.github.io/shared-ui/css/utilities.css">
<link rel="stylesheet" href="https://YOUR_USERNAME.github.io/shared-ui/css/grid.css">
```

### **2. Include JS**
```html
<script src="https://YOUR_USERNAME.github.io/shared-ui/js/load-component.js"></script>
<script src="https://YOUR_USERNAME.github.io/shared-ui/js/theme.js"></script>
```

### **3. Add component containers**
```html
<nav id="navbar"></nav>
<div id="theme-selector"></div>
<footer id="footer"></footer>
```

### **4. Load components**
```html
<script>
loadComponent("navbar", "components/navbar.html");
loadComponent("theme-selector", "components/theme-selector.html");
loadComponent("footer", "components/footer.html");
</script>
```

---

# 🚀 **Benefits**

- One update → all sites update  
- Consistent UI across your ecosystem  
- Modular, scalable architecture  
- Professional design system foundation  
- Easy collaboration and PR workflow  

---

# 🛠️ Development Notes

- All components must remain pure HTML fragments  
- All styles should use CSS variables for theme compatibility  
- All scripts must be dependency‑free  
- New components should be added to `components/`  
- New utilities should be added to `css/utilities.css`  
- New themes should be added to `css/themes.css` and `assets/themes/`  

---

# 📄 License
MIT License (or whichever you choose)

---

If you want, I can also generate:

- A **demo gallery page**  
- A **component browser** (like Storybook Lite)  
- A **CLI tool** to scaffold new components  
- A **versioning strategy** for shared-ui  



HOW TO USE --this will fail locally if chrome blocks file:///

Here you go, Devon — a **brief, no‑nonsense “How to Use” appendix** written specifically for beginners.  
Drop this at the bottom of your README as an **Appendix**.

It’s simple, friendly, and explains exactly how to use your shared‑ui system without overwhelming anyone.

---

# 📎 **Appendix: How to Use (For Beginners)**

This section explains how to use the **Shared UI Library** even if you’ve never worked with shared components before.

---

## ✅ 1. What This Library Is  
This folder contains **reusable UI pieces** (navbar, footer, buttons, cards, themes, etc.) that you can plug into any website without rewriting them.

Think of it like a **toolbox**.  
Your website is the **project** that uses the tools.

---

## ✅ 2. How to Include the Shared UI in Your Website  
Add these lines inside your `<head>` tag:

```html
<link rel="stylesheet" href="https://stevenmunich.github.io/shared-ui/css/base.css">
<link rel="stylesheet" href="https://stevenmunich.github.io/shared-ui/css/themes.css">
<link rel="stylesheet" href="https://stevenmunich.github.io/shared-ui/css/utilities.css">
<link rel="stylesheet" href="https://stevenmunich.github.io/shared-ui/css/grid.css">
```

And these before `</body>`:

```html
<script src="https://stevenmunich.github.io/shared-ui/js/load-component.js"></script>
<script src="https://stevenmunich.github.io/shared-ui/js/theme.js"></script>
```

This gives your site access to all shared components.

---

## ✅ 3. Add “slots” where components will appear  
Put empty containers in your HTML:

```html
<nav id="navbar"></nav>
<div id="theme-selector"></div>
<div id="sidebar-container"></div>
<div id="button-demo"></div>
<div id="modal-container"></div>
<div id="card-1"></div>
<footer id="footer"></footer>
```

These are placeholders where components will be inserted.

---

## ✅ 4. Load the components  
Add this script at the bottom of your page:

```html
<script>
loadComponent("navbar", "components/navbar.html");
loadComponent("theme-selector", "components/theme-selector.html");
loadComponent("footer", "components/footer.html");
loadComponent("button-demo", "components/button.html");
loadComponent("modal-container", "components/modal.html");
loadComponent("sidebar-container", "components/sidebar.html");
loadComponent("card-1", "components/card.html");
</script>
```

Each line loads one shared component into the matching `<div>`.

---

## ✅ 5. That’s it  
Once the CSS + JS are linked and the components are loaded:

- The navbar appears  
- The footer appears  
- The theme selector works  
- Buttons, cards, modal, sidebar all work  
- Themes apply automatically  
- Updates to shared-ui instantly update all your sites  

You don’t need to copy/paste HTML anymore — everything is shared.



🧠 Quick Mental Model  
Your site = the house 
shared-ui = the furniture  
You don’t rebuild a couch every time you move — you reuse it.

Same idea here.


✅ 2. Remote Components (via GitHub Pages)
This is the shared‑ui magic.

Anyone can load the components directly from GitHub, without downloading anything:

javascript--'''


loadComponent("navbar", "https://stevenmunich.github.io/shared-ui/components/navbar.html");


--'''javascript