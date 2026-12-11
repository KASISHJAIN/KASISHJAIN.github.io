# kasishjain.github.io

Personal portfolio for **Kasish Jain** — Computer Engineering junior at UT Dallas, building embedded firmware, fault detection systems, and applied AI.

**Live:** [kasishjain.github.io](https://kasishjain.github.io)

Built with plain HTML, CSS and JavaScript — no framework, no build step. All page content lives in a single data file, so updating the site means editing one object rather than hunting through markup.

## Structure

```
index.html              page skeleton — sections and containers only
assets/
  css/style.css         theme variables at the top, then components
  js/content.js         ← all content lives here
  js/script.js          renders content.js into the page
  favicon.svg           KJ monogram
```

## Updating the site

Everything visible is defined in `assets/js/content.js`:

| Export | Controls |
|---|---|
| `HERO` | Name, tagline, bio, stat tiles, "Current Status" card |
| `ABOUT` | About Me paragraphs |
| `PROJECTS` | Project cards and their detail modals |
| `INVOLVEMENT` | Involvement grid |
| `SKILLS` | Skill pill groups |
| `UPDATES` | Floating Updates feed |
| `CONTACT` | Contact heading, press link, buttons |

### Adding a project

Add an entry to `PROJECTS`:

```js
myproject: {
  tag: 'Category · Context · Date',
  title: 'Project Name',
  winner: true,                       // optional — shows an award pill
  winnerLabel: '🏆 1st Place — Event',
  summary: 'One or two sentences for the card.',
  problem: 'What made this hard.',
  built: 'Section: what I did.\n\nSection: what I did.',  // \n\n splits paragraphs
  insight: 'What I actually learned.',
  tech: ['Thing', 'Thing'],           // first 5 show on the card, all show in the modal
  github: 'https://github.com/...',   // optional
  devpost: 'https://devpost.com/...', // optional — renders a badge on the card
  press: { label: 'Read the article ↗', url: '...' },  // optional
},
```

Then add its key to `ORDER` in `assets/js/script.js` — **a project not listed in `ORDER` will not render.** The array also sets display order.

### Before pushing

`content.js` is loaded as a plain script, so one syntax error blanks the entire page. Always check:

```bash
node --check assets/js/content.js
```

No output means it passed.

## Running locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Theme

Colors live as CSS variables at the top of `assets/css/style.css` — edit `--bg`, `--text`, `--accent` and the rest cascades.

## Contact

[iamkasishjain@gmail.com](mailto:iamkasishjain@gmail.com) · [LinkedIn](https://linkedin.com/in/kasishjain) · [GitHub](https://github.com/KASISHJAIN)

## License

MIT