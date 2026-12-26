// GitHub Actions refreshes this public list separately from the editable site.
const postsUrl = 'https://raw.githubusercontent.com/alexmoe525/me/substack-feed/posts.json';

async function showWriting() {
  const response = await fetch(postsUrl, { credentials: 'omit', referrerPolicy: 'no-referrer' });
  if (!response.ok) return;
  const posts = await response.json();
  if (!Array.isArray(posts)) return;

  const home = document.querySelector('#writing');
  const list = document.querySelector('#writing .archive, #essays .essays');
  const dateFormat = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: home ? 'short' : 'long', year: 'numeric', timeZone: 'Asia/Bangkok'
  });

  // Never insert feed HTML. Link only to posts from this publication.
  const rows = document.createDocumentFragment();
  for (const post of posts) {
    if (typeof post?.title !== 'string' || !post.title.trim() ||
        typeof post.url !== 'string' || typeof post.date !== 'string' ||
        !/^https:\/\/akmoe\.substack\.com\/p\/[\w-]+$/.test(post.url) ||
        !Number.isFinite(Date.parse(post.date))) continue;
    const row = document.createElement('li');
    const link = document.createElement('a');
    link.href = post.url;
    link.textContent = post.title;
    const date = document.createElement('time');
    date.className = 'hint';
    date.dateTime = post.date;
    date.textContent = dateFormat.format(new Date(post.date));
    row.append(date, link);
    if (!home && post.summary) {
      const excerpt = document.createElement('p');
      excerpt.textContent = post.summary;
      row.append(excerpt);
    }
    rows.append(row);
    if (home && rows.childElementCount === 5) break;
  }
  if (!rows.childElementCount) return;

  list.replaceChildren(rows);
  list.hidden = false;
  if (home) {
    home.querySelector('h2').textContent = 'Latest writing';
  } else {
    document.querySelector('#essays h2').textContent = 'Latest essays';
    const archive = document.querySelector('#essays .writing-links a');
    archive.href = 'https://akmoe.substack.com/archive';
    archive.textContent = 'All essays on Substack';
  }
}

// The links and selected work in the HTML also serve slow or offline readers.
showWriting().catch(() => { /* Leave the static page intact. */ });
