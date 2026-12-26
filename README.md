# Aung Kyaw Moe

[Visit the website](https://alexmoe525.github.io/me/) · [Read the longer story](https://alexmoe525.github.io/me/about.html)

The site uses plain HTML, CSS and a little JavaScript. Open `index.html` directly in a browser to preview it. There is no build step.

## Where to edit

| Content | File |
| --- | --- |
| “In brief”, current projects and selected writing | [index.html](index.html) |
| “The longer story” and the space for new paragraphs | [about.html](about.html) |
| Four interests | [fintech.html](fintech.html), [research.html](research.html), [aviation.html](aviation.html), [chess.html](chess.html) |
| Memoir, articles and interviews | [writing.html](writing.html) |
| Colours and typography | [style.css](style.css) |
| Instagram address and reading theme | [site.js](site.js) |

The Pine on mist palette is defined at the top of `style.css`. DM Sans is used for headings and navigation, and Lora for the body text. Both fonts are served from [fonts/](fonts/), along with their licences.

## Add bullets

Open `index.html` for “In brief” or `about.html` for “The longer story”. Search for `BULLETS` and type between `<li>` and `</li>`. Each page has its own list. You can copy a line for another bullet or leave it empty to hide it.

## Add Instagram

Open `site.js` and put the full profile address, including `https://`, between the quotes in `const instagramUrl = "";`. Until then, Instagram appears as plain text in each footer. Save and push `site.js` to update every page.

## Edit the About page

Open `about.html` in VS Code and press **⌘F** to find `WRITE HERE`. Type inside either empty paragraph, like this.

```html
<p>My first computer was ...</p>
```

Copy the line to add another paragraph. Empty paragraphs stay invisible. Keep private notes outside this public repository.

To add a photo, replace `portrait.jpg` beside `about.html` with your own JPEG using the same lowercase filename. A square headshot around 500 × 500 pixels works well. The site crops it into a circle automatically. Preview with `open about.html` and refresh after saving changes.

## Edit on a Mac

Clone once. If you already have this repository, open your copy instead.

```sh
cd ~/Documents
git clone https://github.com/alexmoe525/me.git
cd me
open -a "Visual Studio Code" .
open index.html
```

For later sessions, go to `cd ~/Documents/me` in Terminal and run `git pull --ff-only` before starting fresh edits.

Find the sentence in the editor with **⌘F**. Change the words between `<p>` and `</p>`, leaving any link tags in place. Save with **⌘S**. Switch to the local browser tab and refresh with **⌘R**. The local address starts with `file://`.

A new paragraph looks like this.

```html
<p>I'm learning to write code again.</p>
```

Keep IDs like `id="flying"` in place so links from other pages still work. The navigation and footer are repeated on each page.

## Publish changes

To sign in for pushes, use [GitHub CLI](https://cli.github.com/) with `gh auth login --hostname github.com --git-protocol https --web` and then `gh auth setup-git --hostname github.com`. Do this once on your computer.

In the repository folder, review your changes with `git status --short` and `git diff`. For example, to publish your biography and portrait, run the following commands.

```sh
git add about.html portrait.jpg
git diff --cached
```

Press **q** to exit the diff viewer. Once the staged text is ready to be public, commit it and push.

```sh
git commit -m "Update my biography and portrait"
git push origin main
```

GitHub Pages publishes the root of `main` automatically. Check [deployment progress](https://github.com/alexmoe525/me/actions) and then refresh the live website. All committed files and their history are public.
