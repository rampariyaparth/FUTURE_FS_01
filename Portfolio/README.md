# Rampariya Parth — Portfolio

A responsive personal portfolio website built with HTML5, CSS3, JavaScript and Bootstrap 5.

## Project structure

```text
Parth-Portfolio/
├── index.html
├── assets/
│   ├── vendor/
│   │   └── bootstrap/
│   │       ├── css/bootstrap.min.css
│   │       └── js/bootstrap.bundle.min.js
│   ├── css/
│   │   ├── style.css
│   │   └── responsive.css
│   ├── js/
│   │   └── main.js
│   ├── images/
│   │   └── profile.jpg   # Add your own profile photo here
│   └── fonts/
├── README.md
└── .gitignore
```

## Run locally

1. Download or clone this repository.
2. Add your profile picture at `assets/images/profile.jpg`.
3. Open `index.html` in a browser. For development, you can use the VS Code Live Server extension.

## Bootstrap

Bootstrap 5.3.6 CSS and JavaScript are included locally in `assets/vendor/bootstrap/`. The portfolio does not need a CDN connection to load Bootstrap. Google Fonts may still use an internet connection; the site will fall back to system fonts if unavailable.

## Customize

- Update your profile image in `assets/images/profile.jpg`.
- Edit personal information and project details in `index.html`.
- Change colors and layout in `assets/css/style.css`.
- Change mobile breakpoints in `assets/css/responsive.css`.
- Add custom behavior in `assets/js/main.js`.
- Use the sun/moon button in the header to switch between dark and light mode. The selected theme is saved in the browser.
- Subtle entrance and scroll-reveal animations are included. Visitors who prefer reduced motion will get simplified animations.

## Publish with GitHub Pages

1. Push the complete project folder to a GitHub repository.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder, then save.
