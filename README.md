# Discover Rio

A tourist guide website for **Rio de Janeiro, Brazil**, created for the CPU4104 Web Development summative assessment (S1).

## Project overview

Discover Rio helps first-time visitors find the city's main sights. Visitors can browse six attractions, search and filter them, open extra visitor tips, save attractions to a favourites list and send an enquiry through a contact form.

This is a front-end project only. There is no backend, database or framework.

## Technologies used

- **HTML5** for the structure of the pages (semantic elements such as `header`, `nav`, `main`, `section`, `article`, `aside` and `footer`).
- **CSS3** for styling, using Flexbox and the mobile-first approach with media queries.
- **JavaScript (DOM manipulation only)** for interactivity, with `localStorage` to remember favourites.
- **Visual Studio Code** and the **Live Server** extension for development and testing.
- **Google Chrome DevTools and Lighthouse** for responsive and accessibility testing.

No frameworks or libraries (such as Bootstrap, React, Vue or jQuery) were used.

## Website structure

```
Website/
├── index.html          Home page: hero banner, introduction, featured attractions
├── attractions.html    Six attractions with search, category filter, details and favourites
├── favourites.html     Saved attractions, counter and remove buttons
├── about.html          About Rio de Janeiro, quick facts and getting around
├── contact.html        Enquiry form with JavaScript validation
├── css/
│   └── style.css       All styles (mobile first, then tablet and desktop media queries)
├── js/
│   └── script.js       All JavaScript for the five pages
├── media/
│   └── images/         Photographs, resized for the web, and the favicon
├── evidence/           Lighthouse before and after screenshots (Problem1/Fix1, Problem2/Fix2)
└── README.md           This file
```

## Implemented functionalities

| Feature | Where | How it works |
|---|---|---|
| Mobile navigation menu | All pages | The burger button toggles the `active` class on `<nav>`. |
| Search by name or keyword | attractions.html | The `input` event compares the typed text with each card's text. |
| Filter by category | attractions.html | Buttons store a category in `data-category`; cards that do not match are hidden. |
| Show and hide details | attractions.html | View Details toggles the `hidden` attribute on the details box. |
| Add to favourites | attractions.html | The card's information is saved in `localStorage`. |
| Remove from favourites | favourites.html (and attractions.html) | The attraction is removed from the saved array. |
| Favourites counter | All pages | Every `.fav-count` element shows the number of saved attractions. |
| Display saved attractions | favourites.html | Cards are built with `innerHTML` from the saved array. |
| Persistence | All pages | `localStorage` keeps favourites after refreshing or changing page. |
| Contact form validation | contact.html | Checks name, email and message, then shows error or success messages. |
| Simple analytics | All pages | A page visit counter saved in `localStorage` and shown in the footer. |

The contact form is a demonstration only. It checks the information in the browser but does not send or store any message.

## How to run the website

1. Open the `Website` folder in **Visual Studio Code**.
2. Install the **Live Server** extension (by Ritwick Dey) if it is not installed.
3. Right-click `index.html` and choose **Open with Live Server**.
4. The website opens in your browser, usually at `http://127.0.0.1:5500/index.html`.

To test the mobile and tablet layouts, open Chrome DevTools (right-click, **Inspect**) and use the device toolbar.

To clear saved favourites and visit counts, open DevTools, go to **Application > Local Storage** and clear the entries.

## Accessibility

- Semantic HTML and a correct heading order on every page (`h1` site title, `h2` page heading, `h3` sections).
- `lang="en-GB"` on every page and a unique `<title>` for each page.
- Meaningful `alt` text on every photograph.
- Every form field has a `<label>` linked with `for` and `id`.
- Error messages are linked to their fields with `aria-describedby`, and invalid fields are marked with `aria-invalid`.
- Status messages use `aria-live="polite"` so screen readers announce them.
- The burger menu is a real `<button>` with `aria-expanded`, `aria-controls` and `aria-label`, so it works with the keyboard.
- A "Skip to main content" link for keyboard users.
- Visible focus outlines (`:focus-visible`) and hover effects on links and buttons.
- Colours chosen for good contrast (for example white text on dark blue `#0b3d5c` and green `#1e6b3a`).
- The viewport meta tag allows zooming.

Two accessibility problems were found with Google Chrome Lighthouse and fixed. The before and after screenshots are in the `evidence` folder:

1. **Problem1.png / Fix1.png**: the `<html>` element had no `lang` attribute. Fixed by adding `lang="en-GB"`.
2. **Problem2.png / Fix2.png**: the Email field's `<label>` was not linked to its input. Fixed by adding `for="email"` to the label and `id="email"` to the input.

## SEO

Each page has a unique `<title>`, a `meta description` and Open Graph tags (`og:title`, `og:description`, `og:type`, `og:image`).

## Image credits

All photographs come from Wikimedia Commons and are stored locally in `media/images/`. I cropped and resized them for the web; no other changes were made.

| File | Subject | Author | Licence | Source |
|---|---|---|---|---|
| hero-rio-800.jpg / hero-rio-1600.jpg | View over Rio and Sugarloaf | Rafael Rabello de Barros | CC BY-SA 3.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cidade_Maravilhosa.jpg) |
| christ-the-redeemer.jpg | Christ the Redeemer | Arne Müseler | CC BY-SA 3.0 DE | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Christ_the_Redeemer_-_Cristo_Redentor.jpg) |
| sugarloaf-mountain.jpg | Sugarloaf Mountain | Arne Müseler | CC BY-SA 3.0 DE | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:P%C3%A3o_de_A%C3%A7ucar_-_Sugarloaf_Mountain_-_Zuckerhut_-_2022.jpg) |
| copacabana-beach.jpg | Copacabana Beach | bisonlux (Flickr) | CC BY 2.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Praia_de_Copacabana_-_Rio_de_Janeiro,_Brasil.jpg) |
| ipanema-beach.jpg | Ipanema Beach | chensiyuan | CC BY-SA 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:1_ipanema_beach_vidigal_sunset.jpg) |
| botanical-garden.jpg | Rio de Janeiro Botanical Garden | tsc_traveler (Flickr) | CC BY 2.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:JdBotanico3-CCBY.jpg) |
| selaron-steps.jpg | Selarón Steps | Carlos Erbs Jr / MTur Destinos | Public domain | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CarlosErbsJr_Escadaria_Selaron_Rio_de_Janeiro_RJ_(27092793898).jpg) |
| lapa-arches.jpg | Lapa Arches | Mike Peel (www.mikepeel.net) | CC BY-SA 4.0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:At_Rio_de_Janeiro_2019_129.jpg) |
| maracana-stadium.jpg | Maracanã Stadium | Arne Müseler | CC BY-SA 3.0 DE | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Maracana_2022.jpg) |

The favicon (`favicon.png`) was created for this project.

## Acknowledgements

### Reused classroom materials

This website was built from the CPU4104 lecturer's classroom code, mainly the **Week 3 Mobile First complete solution**:

- The page structure (`.container`, `header`, `#logo`, `.burger`, `nav`, `main`, `.sidebar`, `footer`).
- The CSS from `mobile.css` and `desktop.css`, combined into `style.css` with the same 720px breakpoint.
- The burger menu JavaScript (the "short version" IIFE from `js/main.js`).
- The form, table and definition list styles.
- JavaScript techniques from the Week 4 sessions (`querySelector`, `querySelectorAll`, `forEach`, `addEventListener`, arrays, `filter()` and `ev.preventDefault()`).
