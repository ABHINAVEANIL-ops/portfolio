# Personal Portfolio Website: Abhinav E Anil

A responsive personal portfolio for a first-year BCA (Design Technology) student at Jain University, Kochi. It is built with plain **HTML, CSS and JavaScript**: no frameworks, no libraries, no build step.

The site is honest by design. Every achievement, project, certificate and activity is a clearly labelled **Sample** placeholder. Replace them with your real ones as you earn them.

---

## 1. Folder structure

```
portfolio/
├── index.html        <- page structure and your personal details
├── css/
│   └── style.css     <- colours, layout, animations
├── js/
│   └── script.js     <- interactivity + all the lists you edit
├── images/           <- (optional) create this for your photo and proof images
└── resume.pdf        <- (optional) your resume
```

Create the folders by hand, or unzip the zip file you downloaded. Keep the names exactly as shown, because `index.html` loads `css/style.css` and `js/script.js` by those paths.

> **Three theme versions exist** (Doomsday, Spider-Man colours, Valorant-style colours). They all have the same structure, features and editing steps. Only the colours and small style details differ. Use whichever one you like.

---

## 2. Running the website

1. Open the `portfolio` folder.
2. Double-click `index.html`. It opens in your browser. No internet or installation is needed.

**Tip for editing:** open the folder in VS Code and install the *Live Server* extension. Right-click `index.html` and choose *Open with Live Server*. The page then refreshes every time you save.

---

## 3. Customising your details

### A. In `index.html`

Search for the text `your-username` and `your.email@example.com`, or look for comments that say **EDIT ME**.

| What | Where to change it |
|---|---|
| GitHub link | Replace `your-username` in the Hero and Contact sections |
| LinkedIn link | Replace `your-username` in the Hero and Contact sections |
| Email address | Replace `your.email@example.com` in the Contact section (the contact form uses this same address) |
| Location | Contact section ("Kochi, Kerala, India") |
| Profile photo | Save your photo as `images/profile.jpg`, then replace the `photo-placeholder` block with `<img src="images/profile.jpg" alt="Photo of Abhinav E Anil" />` (the comment in the file shows exactly where) |
| About Me text | The four cards and the "Career aspirations" card in the About section |
| Education | The two timeline items in the Education section (graduation year, previous qualification) |
| Logo text | The `abhinav.dev` text in the navigation bar |

**Resume button:** put your PDF next to `index.html` and name it `resume.pdf`. Then open `js/script.js` and change `resumeReady: false` to `resumeReady: true`.

### B. In `js/script.js`

All editable lists are at the top of the file under **PART 1 - DATA**. You never need to touch anything below "PART 2".

#### Achievements (`ACHIEVEMENTS`)

```js
{ category: 'learning', sample: true, title: 'Online Course Completed',
  description: 'Template: ...',
  date: 'Add date', proof: '', link: '' },
```

To turn a sample into a real achievement:

1. Change `title`, `description` and `date` to your own.
2. Change `sample: true` to `sample: false`. This removes the "Sample" label.
3. Optional: `proof: 'images/my-certificate.jpg'` shows a picture of your proof.
4. Optional: `link: 'https://...'` adds a "View link" button.
5. Copy a whole `{ ... },` block to add more, or delete blocks you don't need.

Allowed `category` values: `academic`, `programming`, `projects`, `events`, `learning`, `leadership`.

The counters at the top of the section update automatically, and "Your real achievements" counts the cards where `sample` is `false`.

#### Projects (`PROJECTS`)

The seven projects are ideas, not finished work. When you build one, fill in:

```js
github: 'https://github.com/your-name/your-repo',
demo:   'https://your-live-link',
image:  'images/project1.png',   // optional screenshot
```

Until a link is added, the button shows a short reminder message instead of opening a broken page.

#### Certificates (`CERTIFICATES`)

Change `title`, `issuer` and `date`. Add `image: 'images/cert.jpg'` (shown in the preview window) and optionally `link:` (adds an "Open original" button). Set `sample: false` when it is real.

#### Activities timeline (`ACTIVITIES`)

Edit `title`, `date` and `text`, and set `sample: false`. List them newest first.

#### Skills (`DEFAULT_SKILLS`) and typing text (`CONFIG`)

- **Skills can be edited directly on the website.** Click a skill's level label to change it (Just starting, Beginner, Learning, Comfortable). Click **×** to remove a skill you haven't learned, or use the **+ Add** form to add one. These changes are saved in your browser only.
- To change the *default* list, edit `DEFAULT_SKILLS`, then click **Reset skills** on the page once, because your browser's saved list takes priority over the defaults.
- The starting levels are samples, so set them honestly.
- `CONFIG.typingPhrases` controls the phrases typed in the hero section.

### C. Colours (`css/style.css`)

Open `css/style.css` and find the section **"1. COLOUR PALETTE & DESIGN TOKENS"**. Change a colour value there and the whole site updates. There is one block for dark mode and one for light mode.

---

## 4. Features

- Responsive layout for phone, tablet and desktop
- Hamburger menu on small screens, smooth scrolling, active section highlighting
- Typing animation and floating code symbols in the hero section
- Dark / light mode toggle (remembered in your browser)
- Scroll progress bar, scroll-reveal animations and a back-to-top button
- Editable skills with level bars
- Achievements grouped into six categories, with a category filter and animated counters
- Expandable project cards with hover animations
- Certificate preview window (Esc closes it, and keyboard focus stays inside it)
- Contact form with validation
- Respects the "reduce motion" system setting and supports keyboard navigation

---

## 5. Things to know

- **The contact form does not send anything to a server.** There is no backend. After the checks pass, it opens your email app with the message ready to send. Until you replace the placeholder email, it only shows "All fields look good! (Demo mode)".
- **Placeholder links show a reminder** instead of opening. Once you replace `your-username` and `your.email@example.com`, they work normally.
- **Saved data lives in your browser** (theme choice and skill edits). If you open the site on another computer or clear your browser data, it starts from the defaults.
- **Images:** if a file name you gave doesn't exist, the site shows the placeholder instead of a broken image.
- **Fonts:** the site uses fonts already on your device, so it works offline. Look can vary slightly between Windows, macOS and phones.

---

## 6. Putting it online (optional)

**GitHub Pages**
1. Create a new GitHub repository (for example `portfolio`).
2. Upload `index.html`, the `css` and `js` folders, plus `images` and `resume.pdf` if you have them.
3. Go to *Settings → Pages*, choose the `main` branch and the root folder, then save.
4. Your site appears at `https://your-username.github.io/portfolio/` after a minute or two.

Netlify Drop (drag the whole folder onto the page) is another easy option.

---

## 7. Troubleshooting

| Problem | Fix |
|---|---|
| Page looks unstyled | Check that `css/style.css` exists and the folder names match exactly |
| Nothing is interactive | Check that `js/script.js` exists. Press F12 and look at the Console tab for errors |
| "Download Resume" only shows a message | Add `resume.pdf` and set `resumeReady: true` in `script.js` |
| Changes to `DEFAULT_SKILLS` don't show | Click **Reset skills** on the page |
| A project/achievement image doesn't show | Check the file path and spelling (use forward slashes, e.g. `images/pic.jpg`) |

---

Built with HTML, CSS and JavaScript. Keep learning, keep building.
