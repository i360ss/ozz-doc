/* =========================================================
   Ozz Documentation runtime
   No dependencies. Builds the shell, navigation, TOC,
   search, theme switching and code tools.
   ========================================================= */
(function () {
  'use strict';

  const PHP_WORDS = ['abstract', 'and', 'array', 'as', 'break', 'callable', 'case', 'catch', 'class', 'clone', 'const', 'continue', 'declare', 'default', 'do', 'echo', 'else', 'elseif', 'empty', 'enddeclare', 'endfor', 'endforeach', 'endif', 'endswitch', 'endwhile', 'enum', 'extends', 'final', 'finally', 'fn', 'for', 'foreach', 'function', 'global', 'goto', 'if', 'implements', 'include', 'include_once', 'instanceof', 'insteadof', 'interface', 'isset', 'list', 'match', 'namespace', 'new', 'or', 'print', 'private', 'protected', 'public', 'readonly', 'require', 'require_once', 'return', 'static', 'switch', 'throw', 'trait', 'try', 'unset', 'use', 'var', 'while', 'xor', 'yield', 'true', 'false', 'null', 'void', 'int', 'string', 'bool', 'float', 'mixed', 'never', 'object', 'self', 'parent', 'this'];
  const JSON_WORDS = ['true', 'false', 'null'];
  const JS_WORDS = ['const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'new', 'class', 'extends', 'super', 'this', 'typeof', 'instanceof', 'in', 'of', 'try', 'catch', 'finally', 'throw', 'async', 'await', 'yield', 'import', 'export', 'from', 'default', 'true', 'false', 'null', 'undefined'];
  const BASH_WORDS = ['php', 'composer', 'cd', 'cp', 'mv', 'rm', 'mkdir', 'chmod', 'chown', 'export', 'source', 'curl', 'git', 'npm', 'node', 'ls', 'cat', 'echo', 'sudo', 'apt', 'brew', 'if', 'then', 'fi', 'for', 'do', 'done'];
  const SQL_WORDS = ['SELECT', 'FROM', 'WHERE', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE', 'TABLE', 'ALTER', 'DROP', 'INDEX', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'JOIN', 'LEFT', 'RIGHT', 'INNER', 'OUTER', 'ON', 'AND', 'OR', 'NOT', 'NULL', 'DEFAULT', 'AUTO_INCREMENT', 'UNIQUE', 'ORDER', 'BY', 'GROUP', 'LIMIT', 'OFFSET', 'AS', 'DISTINCT', 'COUNT', 'LIKE', 'IN', 'IS', 'BETWEEN', 'ENGINE', 'CHARSET', 'COLLATE'];

  const DOCS = {
    framework: {
      label: 'Framework',
      home: 'framework/introduction.html',
      groups: [
        {
          title: 'Start Here',
          items: [
            { id: 'framework/introduction', title: 'Introduction', path: 'framework/introduction.html', desc: 'What Ozz is, how it is put together, and the ideas behind it.' },
            { id: 'framework/requirements', title: 'Requirements', path: 'framework/requirements.html', desc: 'PHP version, extensions and server requirements.' },
            { id: 'framework/installation', title: 'Installation', path: 'framework/installation.html', desc: 'Create a project, install dependencies and boot the app.' },
            { id: 'framework/structure', title: 'Project Structure', path: 'framework/structure.html', desc: 'Every folder and file in an Ozz application.' },
            { id: 'framework/configuration', title: 'Configuration', path: 'framework/configuration.html', desc: 'env.ini, app/config.php, constants and paths.' }
          ]
        },
        {
          title: 'Essentials',
          items: [
            { id: 'framework/routing', title: 'Routing', path: 'framework/routing.html', desc: 'HTTP routes, parameters, groups, domains and middleware.' },
            { id: 'framework/controllers', title: 'Controllers', path: 'framework/controllers.html', desc: 'Organise request handling in controller classes.' },
            { id: 'framework/requests', title: 'Requests', path: 'framework/requests.html', desc: 'Read input, files, headers, parameters and client data.' },
            { id: 'framework/responses', title: 'Responses', path: 'framework/responses.html', desc: 'JSON, redirects, status codes and response headers.' },
            { id: 'framework/views', title: 'Views & Layouts', path: 'framework/views.html', desc: 'The phtml template engine, blocks and layouts.' },
            { id: 'framework/components', title: 'Components', path: 'framework/components.html', desc: 'Reusable view fragments and the component helpers.' },
            { id: 'framework/middleware', title: 'Middleware', path: 'framework/middleware.html', desc: 'Global and route middleware for cross-cutting logic.' }
          ]
        },
        {
          title: 'Data & Security',
          items: [
            { id: 'framework/database', title: 'Database', path: 'framework/database.html', desc: 'Connections, Medoo queries and multiple databases.' },
            { id: 'framework/models', title: 'Models', path: 'framework/models.html', desc: 'Small table-focused classes with common CRUD methods.' },
            { id: 'framework/validation', title: 'Validation', path: 'framework/validation.html', desc: 'Rules, error bags and validated input.' },
            { id: 'framework/authentication', title: 'Authentication', path: 'framework/authentication.html', desc: 'Users, login, registration, roles and account flows.' },
            { id: 'framework/sessions', title: 'Sessions & Cookies', path: 'framework/sessions.html', desc: 'Session drivers, flash data and cookie helpers.' },
            { id: 'framework/security', title: 'CSRF & Security', path: 'framework/security.html', desc: 'CSRF tokens, escaping, CSP and secure defaults.' },
            { id: 'framework/errors', title: 'Errors & Flash', path: 'framework/errors.html', desc: 'Error bags, flash messages and friendly error pages.' }
          ]
        },
        {
          title: 'Features',
          items: [
            { id: 'framework/forms', title: 'Forms', path: 'framework/forms.html', desc: 'Build forms from arrays, with groups and repeaters.' },
            { id: 'framework/files', title: 'File Uploads', path: 'framework/files.html', desc: 'Validation, image processing, S3 and R2 uploads.' },
            { id: 'framework/mail', title: 'Mail', path: 'framework/mail.html', desc: 'HTML email templates, SMTP and attachments.' },
            { id: 'framework/localization', title: 'Localization', path: 'framework/localization.html', desc: 'Messages, errors, language switching and locales.' },
            { id: 'framework/caching', title: 'Caching', path: 'framework/caching.html', desc: 'Page cache, exclusions and CMS config cache.' },
            { id: 'framework/migrations', title: 'Migrations', path: 'framework/migrations.html', desc: 'Version database schema with the Ozz CLI.' },
            { id: 'framework/cli', title: 'CLI', path: 'framework/cli.html', desc: 'Scaffolding, serving, migrations and helper commands.' }
          ]
        },
        {
          title: 'Reference',
          items: [
            { id: 'framework/helpers', title: 'Helpers', path: 'framework/helpers.html', desc: 'The most useful global helper functions.' },
            { id: 'framework/deployment', title: 'Deployment', path: 'framework/deployment.html', desc: 'Production configuration and a safe launch checklist.' }
          ]
        }
      ]
    },
    cms: {
      label: 'CMS',
      home: 'cms/introduction.html',
      groups: [
        {
          title: 'Start Here',
          items: [
            { id: 'cms/introduction', title: 'Introduction', path: 'cms/introduction.html', desc: 'A content layer built into Ozz, powered by JSON schemas.' },
            { id: 'cms/installation', title: 'Installation', path: 'cms/installation.html', desc: 'Scaffold the CMS, run migrations and create an admin.' },
            { id: 'cms/admin', title: 'Admin Panel', path: 'cms/admin.html', desc: 'A tour of the dashboard, posts, media, forms and settings.' },
            { id: 'cms/configuration', title: 'Configuration', path: 'cms/configuration.html', desc: 'cms-config.php, schemas and the schema resolver.' }
          ]
        },
        {
          title: 'Content',
          items: [
            { id: 'cms/post-types', title: 'Post Types', path: 'cms/post-types.html', desc: 'Define content models with JSON and read them on the frontend.' },
            { id: 'cms/taxonomies', title: 'Taxonomies', path: 'cms/taxonomies.html', desc: 'Categories, tags and post-term relationships.' },
            { id: 'cms/blocks', title: 'Blocks', path: 'cms/blocks.html', desc: 'Composable page sections rendered by components.' },
            { id: 'cms/forms', title: 'Forms & Entries', path: 'cms/forms.html', desc: 'Schema-driven forms, tracking and entry management.' },
            { id: 'cms/media', title: 'Media Library', path: 'cms/media.html', desc: 'Uploads, folders and the media picker field.' },
            { id: 'cms/settings', title: 'Settings', path: 'cms/settings.html', desc: 'Profile, password, system information and global content.' }
          ]
        },
        {
          title: 'Development',
          items: [
            { id: 'cms/frontend', title: 'Frontend Rendering', path: 'cms/frontend.html', desc: 'Render CMS pages, blocks and forms in your app.' },
            { id: 'cms/helpers', title: 'Helpers', path: 'cms/helpers.html', desc: 'The CMS helper functions and their return shapes.' }
          ]
        }
      ]
    },
    javascript: {
      label: 'JavaScript',
      home: 'javascript/introduction.html',
      groups: [
        {
          title: 'Start Here',
          items: [
            { id: 'javascript/introduction', title: 'Introduction', path: 'javascript/introduction.html', desc: 'Load the scripts, understand initialization and the markup contract.' }
          ]
        },
        {
          title: 'Form Components',
          items: [
            { id: 'javascript/repeaters', title: 'Repeaters', path: 'javascript/repeaters.html', desc: 'Clone, renumber and remove repeating form rows.' },
            { id: 'javascript/filter-fields', title: 'Filter Fields', path: 'javascript/filter-fields.html', desc: 'Searchable single and multi-select fields with hidden values.' },
            { id: 'javascript/conditional-fields', title: 'Conditional Fields', path: 'javascript/conditional-fields.html', desc: 'Show, hide, enable or repopulate fields from JSON rules.' },
            { id: 'javascript/file-previews', title: 'File Previews', path: 'javascript/file-previews.html', desc: 'Preview uploads, keep existing files and handle removal.' }
          ]
        },
        {
          title: 'Validation',
          items: [
            { id: 'javascript/validation', title: 'Validation', path: 'javascript/validation.html', desc: 'Register client-side rules, custom checks and submission guards.' }
          ]
        },
        {
          title: 'Reference',
          items: [
            { id: 'javascript/events', title: 'Events', path: 'javascript/events.html', desc: 'Widget events, payloads and lifecycle hooks.' },
            { id: 'javascript/api', title: 'API Reference', path: 'javascript/api.html', desc: 'OzzForm and OzzValidator methods, utilities and patterns.' }
          ]
        }
      ]
    }
  };

  const body = document.body;
  const root = body.dataset.root || './';
  const currentId = body.dataset.page || '';
  const currentSet = currentId.split('/')[0];
  const app = document.getElementById('docs-app');
  const template = document.getElementById('page-content');
  if (!app || !template || !DOCS[currentSet]) return;

  const currentItem = findItem(currentId);
  const setData = DOCS[currentSet];

  const icons = {
    search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.2-3.2"></path></svg>',
    chevron: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 18 6-6-6-6"></path></svg>',
    menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.7 6.7 0 0 0 21 12.8Z"></path></svg>',
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path></svg>',
    github: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .7a11.3 11.3 0 0 0-3.6 22c.6.1.8-.2.8-.5v-2c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.3-5.1-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.1 1.2a10.7 10.7 0 0 1 5.7 0c2.1-1.5 3.1-1.2 3.1-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.6 5.4-5.1 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5A11.3 11.3 0 0 0 12 .7Z"></path></svg>'
  };

  function findItem(id) {
    for (const setName of Object.keys(DOCS)) {
      for (const group of DOCS[setName].groups) {
        const item = group.items.find(i => i.id === id);
        if (item) return item;
      }
    }
    return null;
  }

  function allItems(setName) {
    return DOCS[setName].groups.flatMap(group => group.items);
  }

  function esc(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function slugify(value) {
    return String(value)
      .toLowerCase()
      .replace(/&[a-z]+;/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  function link(path) {
    return root + path;
  }

  function themeIcon() {
    return document.documentElement.dataset.theme === 'light' ? icons.moon : icons.sun;
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('ozz-doc-theme', theme); } catch (e) { /* ignore */ }
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.innerHTML = theme === 'light' ? icons.moon : icons.sun;
      btn.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    });
  }

  function toggleTheme() {
    applyTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
  }

  function navMarkup() {
    return setData.groups.map(group => `
      <div class="nav-group">
        <span class="nav-group__title">${esc(group.title)}</span>
        <ul class="nav-list">
          ${group.items.map(item => `
            <li>
              <a href="${link(item.path)}" class="${item.id === currentId ? 'is-active' : ''}" ${item.id === currentId ? 'aria-current="page"' : ''}>
                ${esc(item.title)}
                ${item.badge ? `<span class="nav-badge">${esc(item.badge)}</span>` : ''}
              </a>
            </li>`).join('')}
        </ul>
      </div>`).join('');
  }

  function shellMarkup() {
    return `
      <div class="sidebar-backdrop" data-close-nav></div>
      <aside class="sidebar" id="docs-sidebar" aria-label="Documentation navigation">
        <a class="sidebar__brand" href="${link('index.html')}" aria-label="Ozz documentation home">
          <span class="brand-mark">
            <img src="${root}assets/favicon.svg" alt="Ozz">
          </span>
          <span class="brand-name">Ozz <span>Docs</span></span>
          <span class="brand-version">v1.4</span>
        </a>
        <div class="sidebar__scroll">
          <div class="set-switch" role="tablist" aria-label="Documentation set">
            <button type="button" role="tab" class="${currentSet === 'framework' ? 'is-active' : ''}" data-switch-set="framework" aria-selected="${currentSet === 'framework'}">Framework</button>
            <button type="button" role="tab" class="${currentSet === 'cms' ? 'is-active' : ''}" data-switch-set="cms" aria-selected="${currentSet === 'cms'}">CMS</button>
            <button type="button" role="tab" class="${currentSet === 'javascript' ? 'is-active' : ''}" data-switch-set="javascript" aria-selected="${currentSet === 'javascript'}">JavaScript</button>
          </div>
          <button type="button" class="sidebar__search" data-open-search>
            ${icons.search}
            <span>Search documentation</span>
            <kbd>⌘K</kbd>
          </button>
          <nav>${navMarkup()}</nav>
        </div>
        <div class="sidebar__footer">
          <span>Ozz ${esc(setData.label)}</span>
          <a href="https://github.com/i360ss/ozz-doc" target="_blank" rel="noopener">GitHub</a>
        </div>
      </aside>
      <div class="main">
        <header class="topbar">
          <button type="button" class="topbar__menu" data-open-nav aria-label="Open navigation">${icons.menu}</button>
          <div class="breadcrumbs">
            <a class="crumb-home" href="${link('index.html')}">Docs</a>
            ${icons.chevron}
            <a href="${link(setData.home)}">${esc(setData.label)}</a>
            ${icons.chevron}
            <strong>${esc(currentItem ? currentItem.title : '')}</strong>
          </div>
          <div class="topbar__actions">
            <button type="button" class="topbar__search" data-open-search>
              ${icons.search}
              <span>Search</span>
              <kbd>⌘K</kbd>
            </button>
            <button type="button" class="icon-btn" data-theme-toggle aria-label="Toggle theme">${themeIcon()}</button>
            <a class="icon-btn" href="https://github.com/i360ss/ozz-doc" target="_blank" rel="noopener" aria-label="GitHub repository">${icons.github}</a>
          </div>
        </header>
        <div class="content-wrap">
          <article class="doc" id="doc-content"></article>
          <aside class="toc" id="toc" aria-label="On this page"></aside>
        </div>
        <footer class="doc-footer" id="doc-footer"></footer>
      </div>
      <div class="search-overlay" id="search-overlay" role="dialog" aria-modal="true" aria-label="Search documentation">
        <div class="search-modal">
          <div class="search-box">
            ${icons.search}
            <input type="search" id="search-input" placeholder="Search routes, forms, CMS helpers..." autocomplete="off" spellcheck="false">
            <kbd>Esc</kbd>
          </div>
          <div class="search-results" id="search-results"></div>
          <div class="search-foot">
            <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
            <span><kbd>↵</kbd> open</span>
            <span><kbd>Esc</kbd> close</span>
          </div>
        </div>
      </div>`;
  }

  app.innerHTML = shellMarkup();
  const doc = document.getElementById('doc-content');
  doc.appendChild(template.content.cloneNode(true));

  /* ---------- Headings, anchors and TOC ---------- */
  const usedIds = new Set();
  const headings = Array.from(doc.querySelectorAll('h2, h3'));

  headings.forEach((heading, index) => {
    let id = heading.id || slugify(heading.textContent);
    if (!id) id = `section-${index + 1}`;
    let unique = id;
    let n = 2;
    while (usedIds.has(unique)) unique = `${id}-${n++}`;
    usedIds.add(unique);
    heading.id = unique;

    const anchor = document.createElement('a');
    anchor.className = 'anchor-link';
    anchor.href = `#${unique}`;
    anchor.setAttribute('aria-label', `Link to ${heading.textContent.trim()}`);
    anchor.textContent = '#';
    heading.appendChild(anchor);
  });

  const toc = document.getElementById('toc');
  if (headings.length) {
    toc.innerHTML = `
      <p class="toc__title">On this page</p>
      <ul>
        ${headings.map(h => `<li class="toc-${h.tagName.toLowerCase()}"><a href="#${h.id}">${esc(h.textContent.replace(/#$/, '').trim())}</a></li>`).join('')}
      </ul>`;
  } else {
    toc.remove();
  }

  /* ---------- Code blocks ---------- */
  doc.querySelectorAll('pre > code').forEach(code => {
    const pre = code.parentElement;
    if (pre.parentElement && pre.parentElement.classList.contains('code-block')) return;
    const langClass = Array.from(code.classList).find(c => c.startsWith('language-'));
    const lang = (langClass ? langClass.replace('language-', '') : (code.dataset.lang || 'php')).toLowerCase();
    const raw = code.textContent.replace(/\n$/, '');
    code.innerHTML = highlight(raw, lang);

    const block = document.createElement('div');
    block.className = 'code-block';
    block.innerHTML = `
      <div class="code-head">
        <span class="dots"><i></i><i></i><i></i></span>
        <span class="code-lang">${esc(lang)}</span>
        <button type="button" class="copy-btn" data-copy>Copy</button>
      </div>`;
    pre.parentNode.insertBefore(block, pre);
    block.appendChild(pre);

    block.querySelector('[data-copy]').addEventListener('click', async event => {
      const button = event.currentTarget;
      try {
        await navigator.clipboard.writeText(raw);
      } catch (e) {
        const area = document.createElement('textarea');
        area.value = raw;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        try { document.execCommand('copy'); } catch (err) { /* ignore */ }
        area.remove();
      }
      button.textContent = 'Copied';
      button.classList.add('is-copied');
      window.setTimeout(() => {
        button.textContent = 'Copy';
        button.classList.remove('is-copied');
      }, 1400);
    });
  });

  /* ---------- Tables ---------- */
  doc.querySelectorAll('table').forEach(table => {
    if (table.parentElement.classList.contains('table-wrap')) return;
    const wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });

  /* ---------- Footer navigation ---------- */
  const items = allItems(currentSet);
  const index = items.findIndex(item => item.id === currentId);
  const prev = index > 0 ? items[index - 1] : null;
  const next = index >= 0 && index < items.length - 1 ? items[index + 1] : null;
  const footer = document.getElementById('doc-footer');
  footer.innerHTML = `
    ${prev ? `<a class="page-nav" href="${link(prev.path)}"><span>Previous</span><strong>${esc(prev.title)}</strong></a>` : '<span></span>'}
    ${next ? `<a class="page-nav page-nav--next" href="${link(next.path)}"><span>Next</span><strong>${esc(next.title)}</strong></a>` : '<span></span>'}
    <div class="doc-meta">
      <span>Last updated December 2026</span>
      <a href="https://github.com/i360ss/ozz-doc" target="_blank" rel="noopener">Edit on GitHub</a>
    </div>`;

  /* ---------- Theme, nav and set switching ---------- */
  document.querySelectorAll('[data-theme-toggle]').forEach(btn => btn.addEventListener('click', toggleTheme));
  document.querySelectorAll('[data-open-nav]').forEach(btn => btn.addEventListener('click', () => body.classList.add('nav-open')));
  document.querySelectorAll('[data-close-nav]').forEach(btn => btn.addEventListener('click', () => body.classList.remove('nav-open')));
  document.querySelectorAll('[data-switch-set]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.switchSet;
      if (target === currentSet) return;
      window.location.href = link(DOCS[target].home);
    });
  });
  document.querySelectorAll('.sidebar a').forEach(a => a.addEventListener('click', () => body.classList.remove('nav-open')));

  /* ---------- Search ---------- */
  const overlay = document.getElementById('search-overlay');
  const input = document.getElementById('search-input');
  const resultsBox = document.getElementById('search-results');
  let searchIndex = null;
  let searchLoading = false;
  let focused = 0;
  let currentResults = [];

  const fallbackIndex = Object.keys(DOCS).flatMap(setName =>
    DOCS[setName].groups.flatMap(group => group.items.map(item => ({
      id: item.id,
      title: item.title,
      set: DOCS[setName].label,
      path: item.path,
      text: `${item.title} ${item.desc} ${group.title} ${DOCS[setName].label}`,
      desc: item.desc
    })))
  );

  async function loadSearchIndex() {
    if (searchIndex || searchLoading) return;
    searchLoading = true;
    try {
      const response = await fetch(root + 'search.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('No search index');
      const data = await response.json();
      searchIndex = Array.isArray(data) ? data : fallbackIndex;
    } catch (e) {
      searchIndex = fallbackIndex;
    } finally {
      searchLoading = false;
      if (overlay.classList.contains('is-open') && input.value.trim()) {
        renderSearch(input.value);
      }
    }
  }

  function openSearch() {
    overlay.classList.add('is-open');
    input.value = '';
    renderSearch('');
    loadSearchIndex();
    window.setTimeout(() => input.focus(), 30);
  }

  function closeSearch() {
    overlay.classList.remove('is-open');
    input.blur();
  }

  function searchTerms(query) {
    return query.toLowerCase().split(/\s+/).filter(Boolean);
  }

  function score(item, terms) {
    const title = item.title.toLowerCase();
    const text = (item.text || '').toLowerCase();
    let total = 0;
    for (const term of terms) {
      if (title.startsWith(term)) total += 8;
      else if (title.includes(term)) total += 5;
      if (text.includes(term)) total += 2;
      if (!title.includes(term) && !text.includes(term)) return -1;
    }
    return total;
  }

  function snippet(item, terms) {
    const text = String(item.desc || item.text || '').replace(/\s+/g, ' ').trim();
    if (!terms.length) return text.slice(0, 150);
    const lower = text.toLowerCase();
    let at = -1;
    for (const term of terms) {
      const found = lower.indexOf(term);
      if (found !== -1 && (at === -1 || found < at)) at = found;
    }
    if (at === -1) return text.slice(0, 150);
    const start = Math.max(0, at - 48);
    return (start ? '…' : '') + text.slice(start, start + 160) + (text.length > start + 160 ? '…' : '');
  }

  function mark(value, terms) {
    let html = esc(value);
    terms.forEach(term => {
      if (!term) return;
      const safe = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      html = html.replace(new RegExp(`(${safe})`, 'ig'), '<mark>$1</mark>');
    });
    return html;
  }

  function renderSearch(query) {
    const terms = searchTerms(query);
    const source = searchIndex || fallbackIndex;
    currentResults = terms.length
      ? source
          .map(item => ({ item, score: score(item, terms) }))
          .filter(entry => entry.score >= 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 24)
          .map(entry => entry.item)
      : source.slice(0, 8);
    focused = 0;

    if (!currentResults.length) {
      resultsBox.innerHTML = `<div class="search-empty">No results for “${esc(query)}”. Try a broader term.</div>`;
      return;
    }

    resultsBox.innerHTML = currentResults.map((item, i) => `
      <a class="search-result ${i === 0 ? 'is-focused' : ''}" href="${link(item.path)}" data-result-index="${i}">
        <div class="search-result__top">
          <span class="search-result__set">${esc(item.set || 'Docs')}</span>
          <span class="search-result__title">${mark(item.title, terms)}</span>
        </div>
        <div class="search-result__desc">${mark(snippet(item, terms), terms)}</div>
      </a>`).join('');
  }

  function focusResult(nextIndex) {
    if (!currentResults.length) return;
    focused = (nextIndex + currentResults.length) % currentResults.length;
    resultsBox.querySelectorAll('.search-result').forEach((el, i) => el.classList.toggle('is-focused', i === focused));
    const el = resultsBox.querySelector(`[data-result-index="${focused}"]`);
    if (el) el.scrollIntoView({ block: 'nearest' });
  }

  document.querySelectorAll('[data-open-search]').forEach(btn => btn.addEventListener('click', openSearch));
  overlay.addEventListener('click', event => { if (event.target === overlay) closeSearch(); });
  input.addEventListener('input', () => renderSearch(input.value));
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') { closeSearch(); return; }
    if (event.key === 'ArrowDown') { event.preventDefault(); focusResult(focused + 1); }
    if (event.key === 'ArrowUp') { event.preventDefault(); focusResult(focused - 1); }
    if (event.key === 'Enter') {
      const item = currentResults[focused];
      if (item) window.location.href = link(item.path);
    }
  });

  document.addEventListener('keydown', event => {
    const target = event.target;
    const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
    if ((event.key === 'k' && (event.metaKey || event.ctrlKey)) || (event.key === '/' && !typing)) {
      event.preventDefault();
      openSearch();
    }
    if (event.key === 'Escape' && overlay.classList.contains('is-open')) closeSearch();
  });

  /* ---------- Scroll spy ---------- */
  if (headings.length) {
    const tocLinks = Array.from(toc.querySelectorAll('a'));
    let ticking = false;
    const updateSpy = () => {
      const offset = 100;
      let active = headings[0];
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= offset) active = heading;
        else break;
      }
      tocLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === `#${active.id}`));
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateSpy);
      }
    }, { passive: true });
    updateSpy();
  }

  /* ---------- Tiny syntax highlighter ---------- */
  function highlight(source, lang) {
    if (lang === 'html' || lang === 'xml' || lang === 'phtml') return highlightMarkup(source);
    if (lang === 'json') return highlightGeneric(source, JSON_WORDS, false);
    if (lang === 'js' || lang === 'javascript') return highlightGeneric(source, JS_WORDS, false);
    if (lang === 'bash' || lang === 'sh' || lang === 'shell' || lang === 'cli') return highlightGeneric(source, BASH_WORDS, true);
    if (lang === 'sql') return highlightGeneric(source, SQL_WORDS, true);
    if (lang === 'ini' || lang === 'env') return highlightIni(source);
    return highlightGeneric(source, PHP_WORDS, true);
  }

  function highlightGeneric(source, words, allowHashComment) {
    const wordSet = new Set(words.map(w => w.toLowerCase()));
    const re = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\$[A-Za-z_]\w*)|\b([A-Za-z_]\w*)\b|(\b\d+(?:\.\d+)?\b)/g;
    let out = '';
    let last = 0;
    let match;
    while ((match = re.exec(source)) !== null) {
      out += esc(source.slice(last, match.index));
      if (match[1]) {
        if (match[1][0] === '#' && !allowHashComment) {
          out += esc(match[1]);
        } else {
          out += `<span class="tok-comment">${esc(match[1])}</span>`;
        }
      } else if (match[2]) {
        out += `<span class="tok-string">${esc(match[2])}</span>`;
      } else if (match[3]) {
        out += `<span class="tok-variable">${esc(match[3])}</span>`;
      } else if (match[4]) {
        const word = match[4];
        const lower = word.toLowerCase();
        const after = source.slice(re.lastIndex);
        if (wordSet.has(lower)) {
          out += `<span class="tok-keyword">${esc(word)}</span>`;
        } else if (/^\s*\(/.test(after)) {
          out += `<span class="tok-function">${esc(word)}</span>`;
        } else {
          out += esc(word);
        }
      } else if (match[5]) {
        out += `<span class="tok-number">${esc(match[5])}</span>`;
      }
      last = re.lastIndex;
    }
    out += esc(source.slice(last));
    return out;
  }

  function highlightMarkup(source) {
    const re = /(<!--[\s\S]*?-->)|(<\/?)([A-Za-z][\w:-]*)([^>]*?)(\/?>)/g;
    let out = '';
    let last = 0;
    let match;
    while ((match = re.exec(source)) !== null) {
      out += esc(source.slice(last, match.index));
      if (match[1]) {
        out += `<span class="tok-comment">${esc(match[1])}</span>`;
      } else {
        out += `<span class="tok-tag">${esc(match[2] + match[3])}</span>`;
        out += highlightAttrs(match[4]);
        out += `<span class="tok-tag">${esc(match[5])}</span>`;
      }
      last = re.lastIndex;
    }
    out += esc(source.slice(last));
    return out;
  }

  function highlightAttrs(source) {
    return source.replace(/([\w:-]+)(\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)?/g, (all, name, eq, value) => {
      return `<span class="tok-attr">${esc(name)}</span>${esc(eq)}${value ? `<span class="tok-string">${esc(value)}</span>` : ''}`;
    }).replace(/[^<>&\w\s="'-]/g, m => esc(m));
  }

  function highlightIni(source) {
    return source.split('\n').map(line => {
      if (/^\s*[;#]/.test(line)) return `<span class="tok-comment">${esc(line)}</span>`;
      if (/^\s*\[.+\]\s*$/.test(line)) return `<span class="tok-keyword">${esc(line)}</span>`;
      const match = line.match(/^(\s*)([A-Za-z0-9_.\[\]-]+)(\s*=\s*)(.*)$/);
      if (match) {
        return `${esc(match[1])}<span class="tok-attr">${esc(match[2])}</span>${esc(match[3])}<span class="tok-string">${esc(match[4])}</span>`;
      }
      return esc(line);
    }).join('\n');
  }
})();
