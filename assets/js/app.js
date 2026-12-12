// Site state for Alpine.js: config, theme, hash routing and per-API metadata.
// Routes: "#/" (overview), "#/<api-id>" (documentation), "#/<api-id>/reference" (OpenAPI).

const THEME_KEY = 'api-docs-theme';
const HTTP_METHODS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace'];

/** First paragraph after the top-level "# Title" of a README. */
function readmeSummary(markdown) {
  const paragraph = [];
  let seenTitle = false;
  for (const raw of markdown.split(/\r?\n/)) {
    const line = raw.trim();
    if (!seenTitle) { seenTitle = line.startsWith('# '); continue; }
    const isText = line && !/^(#|<|\||`|- |\* |\d+\. )/.test(line);
    if (isText) paragraph.push(line);
    else if (paragraph.length) break;
  }
  return paragraph.join(' ');
}

function countOperations(spec) {
  return Object.values(spec?.paths ?? {})
    .reduce((n, item) => n + Object.keys(item).filter((k) => HTTP_METHODS.includes(k)).length, 0);
}

document.addEventListener('alpine:init', () => {
  /**
   * x-doc:<kind>="url" renders a document with the web component configured in
   * config.json -> renderers.<kind> (e.g. zero-md for markdown, rapi-doc for openapi)
   * and keeps it in sync with the current theme.
   */
  Alpine.directive('doc', (host, { value: kind, expression }, { evaluate, effect }) => {
    const r = evaluate('config').renderers[kind];
    const el = document.createElement(r.element);
    for (const [key, value] of Object.entries(r.attributes ?? {})) el.setAttribute(key, value);
    el.setAttribute(r.srcAttribute, evaluate(expression));
    if (r.styles) el.append(document.createElement('template'));
    host.replaceChildren(el);

    effect(() => {
      const theme = Alpine.store('theme').effective;
      for (const [key, value] of Object.entries(r.themeAttributes?.[theme] ?? {})) el.setAttribute(key, value);
      // Stylesheets go into the element's <template> (zero-md applies them inside its shadow DOM).
      if (r.styles) {
        el.querySelector('template').innerHTML = (r.styles[theme] ?? [])
          .map((href) => `<link rel="stylesheet" href="${href}">`).join('');
      }
    });

    import(r.script).catch(() => {
      host.innerHTML = `<p class="notice notice-error">Could not load ${r.element} from ${r.script}</p>`;
    });
  });

  const dark = window.matchMedia('(prefers-color-scheme: dark)');

  Alpine.store('theme', {
    default: 'auto',
    pref: localStorage.getItem(THEME_KEY) || 'auto',
    system: dark.matches ? 'dark' : 'light',
    get effective() { return this.pref === 'auto' ? this.system : this.pref; },
    set(pref) {
      this.pref = pref;
      if (pref === this.default) localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, pref);
    },
    init() {
      dark.addEventListener('change', (e) => { this.system = e.matches ? 'dark' : 'light'; });
      Alpine.effect(() => { document.documentElement.dataset.theme = this.effective; });
    },
  });

  Alpine.data('app', () => ({
    config: null,
    error: null,
    route: { id: null, tab: 'docs' },
    meta: {},
    copied: false,

    get site() { return this.config?.site ?? {}; },
    get apis() { return this.config?.apis ?? []; },
    get current() { return this.apis.find((a) => a.id === this.route.id) ?? null; },
    get totalEndpoints() {
      return Object.values(this.meta).reduce((n, m) => n + m.endpoints, 0);
    },
    get pageTitle() {
      return this.current ? `${this.current.name} \u00b7 ${this.site.title}` : (this.site.title ?? '');
    },

    async init() {
      try {
        const res = await fetch('config.json', { cache: 'no-cache' });
        if (!res.ok) throw new Error(`Could not load config.json (${res.status})`);
        this.config = await res.json();
      } catch (err) {
        this.error = err.message;
        return;
      }
      const theme = Alpine.store('theme');
      if (!localStorage.getItem(THEME_KEY) && this.config.theme?.default) {
        theme.default = theme.pref = this.config.theme.default;
      }
      window.addEventListener('hashchange', () => this.readRoute());
      this.readRoute();
      this.apis.forEach((api) => this.loadMeta(api));
    },

    readRoute() {
      const [id = '', tab = 'docs'] = window.location.hash.replace(/^#\/?/, '').split('/');
      this.route = { id: id || null, tab };
      this.copied = false;
      window.scrollTo(0, 0);
    },

    link(api, tab) { return `#/${api.id}${tab && tab !== 'docs' ? `/${tab}` : ''}`; },
    file(api, kind) { return `${api.folder}/${api.files?.[kind] ?? this.config.files[kind]}`; },
    absolute(path) { return new URL(path, window.location.href).href; },

    async loadMeta(api) {
      const [readme, spec] = await Promise.all([
        fetch(this.file(api, 'readme')).then((r) => (r.ok ? r.text() : '')).catch(() => ''),
        fetch(this.file(api, 'openapi')).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      ]);
      const endpoints = countOperations(spec);
      this.meta[api.id] = {
        endpoints,
        description: api.description || readmeSummary(readme) || spec?.info?.description || '',
        details: [
          endpoints && `${endpoints} endpoint${endpoints === 1 ? '' : 's'}`,
          spec?.info?.version && `v${spec.info.version}`,
        ].filter(Boolean).join(' \u00b7 '),
      };
    },


    async copy(text) {
      try {
        await navigator.clipboard.writeText(text);
        this.copied = true;
        setTimeout(() => { this.copied = false; }, 2000);
      } catch {
        window.prompt('Copy the collection URL:', text);
      }
    },
  }));
});
