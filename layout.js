// Shared masthead + sticky author sidebar, injected so every page stays in sync.
(function () {
  const root = document.body.dataset.root || '';
  const page = document.body.dataset.page || '';
  const nav = [['index.html', 'Curriculum', 'cv'], ['projects.html', 'Projects', 'projects'], ['articles.html', 'Articles', 'articles'],['repositories.html', 'Repositories', 'repos']]
    .map(([href, label, key]) => `<a href="${root}${href}"${key === page ? ' class="active"' : ''}>${label}</a>`).join('');
  const icon = (d) => `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`;
  const I = {
    pin: 'M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z',
    mail: 'M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
    in: 'M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM8.3 18H5.7V9.8h2.6V18zM7 8.7a1.5 1.5 0 110-3 1.5 1.5 0 010 3zM18.3 18h-2.6v-4c0-1-.0-2.2-1.3-2.2-1.4 0-1.6 1-1.6 2.1V18h-2.6V9.8h2.5v1.1c.4-.7 1.2-1.3 2.4-1.3 2.6 0 3.1 1.7 3.1 3.9V18z',
    gh: 'M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0012 2z',
  };
  const header = document.createElement('header');
  header.className = 'masthead';
  header.innerHTML = `<div class="masthead-inner"><a class="site-title" href="${root}index.html">Mateus Lofrano's Log Book</a><nav class="site-nav">${nav}</nav></div>`;
  const aside = document.createElement('aside');
  aside.className = 'author';
  aside.innerHTML = `
    <img class="avatar" src="${root}assets/profile.jpg" alt="Mateus Lofrano" width="180" height="180">
    <div class="author-name">Mateus H. N. Lofrano</div>
    <div class="author-bio">Technical Lead Data Science · Production ML &amp; client-facing AI deployment</div>
    <ul class="author-links">
      <li>${icon(I.pin)}<span>Itu, São Paulo, Brazil</span></li>
      <li>${icon(I.mail)}<a href="mailto:mateus.lofrano@outlook.com">Email</a></li>
      <li>${icon(I.in)}<a href="https://www.linkedin.com/in/mateus-lofrano/" target="_blank" rel="noopener">LinkedIn</a></li>
      <li>${icon(I.gh)}<a href="https://github.com/aglar-flaneur" target="_blank" rel="noopener">GitHub</a></li>
    </ul>`;
  const main = document.querySelector('main');
  const layout = document.createElement('div');
  layout.className = 'layout';
  main.replaceWith(layout);
  layout.append(aside, main);
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.textContent = '© 2026 Mateus H. N. Lofrano';
  document.body.prepend(header);
  document.body.append(footer);
})();
