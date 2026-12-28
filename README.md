# Aung Kyaw Moe

[Visit the website](https://alexmoe525.github.io/me/) · [Read the longer story](https://alexmoe525.github.io/me/about.html)

The site uses plain HTML, CSS and a little JavaScript. Open `index.html` directly in a browser to preview it. There is no build step.

## Where to edit

| Content | File |
| --- | --- |
| Introduction, current updates and selected writing | [index.html](index.html) |
| “The longer story” and the space for new paragraphs | [about.html](about.html) |
| Project list | [projects.html](projects.html) |
| Project and interest pages | [fintech.html](fintech.html), [research.html](research.html), [aviation.html](aviation.html), [chess.html](chess.html) |
| Memoir, articles and interviews | [writing.html](writing.html) |
| Colours and typography | [style.css](style.css) |
| Instagram address and reading theme | [site.js](site.js) |

The Pine on mist palette is defined at the top of `style.css`. DM Sans is used for headings and navigation, and Lora for the body text. Both fonts are served from [fonts/](fonts/), along with their licences.

## Update the menu

On the live site, edit just the links inside `<nav aria-label="Main">` in [index.html](index.html) and push. [site.js](site.js) reads that menu on the other pages and highlights the current page. If JavaScript is disabled, the homepage cannot be reached, or you open a file directly on your Mac, the browser uses the menu written into each file. You can update those copies too if the menu changes.

## Update Projects

Open [projects.html](projects.html) and copy one whole `<section>` block, including its closing `</section>`. Give the copy a unique `id`, then edit the small label, title, link and paragraph. For a link to part of a page, use the section ID after a hash, such as `aviation.html#defying-gravity`.

The main menu highlights Projects on the chess, research and entrepreneurship pages. Their original URLs still work.

## Publish an essay

Publish on [Aung’s Substack](https://akmoe.substack.com/). You do not need to edit the site or push a commit. The homepage shows the five newest post titles and dates once posts appear. [Writing](writing.html) shows recent summaries and links to the full archive. The email form belongs to Substack. This repository stores no subscriber information.

[Refresh Substack](https://github.com/alexmoe525/me/actions/workflows/substack.yml) checks the public feed hourly at 23 minutes past the hour. The RSS2JSON reader, GitHub scheduling and browser caches can add a delay. To request a check, open that workflow and choose **Run workflow** on `main`. GitHub may pause scheduled jobs in a public repository after 60 days without activity. Choose **Enable workflow** there if that happens.

The workflow writes a short [list of posts](https://github.com/alexmoe525/me/blob/substack-feed/posts.json) to a separate branch, `substack-feed`, only when it changes. Keep editing on `main`. [writing.js](writing.js) uses that list on both pages. A failed refresh leaves the previous data in place. With no posts or no connection, visitors still have the selected writing and direct links in the HTML.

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

For later sessions, open the existing `me` folder in VS Code. In **Terminal → New Terminal**, run `git pull --ff-only` before starting fresh edits.

Find the sentence in the editor with **⌘F**. Change the words between `<p>` and `</p>`, leaving any link tags in place. Save with **⌘S**. Switch to the local browser tab and refresh with **⌘R**. The local address starts with `file://`.

A new paragraph looks like this.

```html
<p>I'm learning to write code again.</p>
```

Keep IDs like `id="flying"` in place so links from other pages still work. Each page includes local navigation and a footer so the links work even offline.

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
