# Aung Kyaw Moe

[Visit the website](https://alexmoe525.github.io/me/) · [Read the longer story](https://alexmoe525.github.io/me/about.html)

The site uses plain HTML, CSS and a little JavaScript. Open `index.html` directly in a browser to preview it. There is no build step.

## Where to edit

| Content | File |
| --- | --- |
| “In brief”, current projects and selected writing | [index.html](index.html) |
| “The longer story” and chapter links | [about.html](about.html) |
| Four interests | [fintech.html](fintech.html), [research.html](research.html), [aviation.html](aviation.html), [chess.html](chess.html) |
| Memoir, articles and interviews | [writing.html](writing.html) |
| Colours and typography | [style.css](style.css) |
| Reading theme and progress line | [site.js](site.js) |

The Pine on mist palette is defined at the top of `style.css`. DM Sans is used for headings and navigation, and Lora for the body text. Both fonts are served from [fonts/](fonts/), along with their licences.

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

Keep chapter IDs and their links in sync. For example, a link to `about.html#flying` opens the section with `id="flying"`. The navigation and footer are repeated on each page.

## Publish changes

To sign in for pushes, use [GitHub CLI](https://cli.github.com/) with `gh auth login --hostname github.com --git-protocol https --web` and then `gh auth setup-git --hostname github.com`. Do this once on your computer.

In the repository folder, review your changes with `git status --short` and `git diff`. For example, to publish edits to both biographies, run the following commands.

```sh
git add index.html about.html
git diff --cached
```

Press **q** to exit the diff viewer. Once the staged text is ready to be public, commit it and push.

```sh
git commit -m "Revise the short and long biographies"
git push origin main
```

GitHub Pages publishes the root of `main` automatically. Check [deployment progress](https://github.com/alexmoe525/me/actions) and then refresh the live website. All committed files and their history are public.
