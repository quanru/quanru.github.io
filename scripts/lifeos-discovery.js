// Only the public workbooks linked from the two LifeOS indexes.
const origin = 'https://quanru.github.io';
const paths = new Set([
  "lifeos/",
  "lifeos/three-projects/",
  "lifeos/shared-calendar/",
  "lifeos/quarter-to-day/",
  "lifeos/inbox-triage/",
  "lifeos/archive-a-project/",
  "lifeos/source-trail/",
  "lifeos/markdown-migration/",
  "zh/lifeos/",
  "zh/lifeos/job-follow-up/",
  "zh/lifeos/mistake-log/",
  "zh/lifeos/evidence-matrix/",
  "zh/lifeos/rain-plan/",
  "zh/lifeos/oral-history/",
  "zh/lifeos/scope-change/"
]);

hexo.extend.filter.register('after_render:html', function workbookLinks(html) {
  return html.replace(/(<(?:link rel="canonical" href|meta property="og:url" content)=")https?:\/\/quanru\.github\.io\/([^"]+)"/g,
    (tag, prefix, route) => {
      const path = route.replace(/\/?$/, '/');
      return paths.has(path) ? prefix + origin + '/' + path + '"' : tag;
    });
}, 20);

hexo.extend.generator.register('lifeos-discovery', function workbookIndex(locals) {
  const pages = new Map();
  locals.pages.forEach(page => {
    const path = page.path.replace(/index\.html$/, '');
    if (paths.has(path)) pages.set(path, page.title);
  });
  const visible = [...paths].filter(path => pages.has(path));
  if (!visible.length) return [];
  const urls = visible.map(path => '  <url><loc>' + origin + '/' + path + '</loc></url>');
  const links = visible.map(path => '- [' + pages.get(path) + '](' + origin + '/' + path + ')');
  return [
    { path: 'lifeos-sitemap.xml', data: [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls, '</urlset>', ''
    ].join('\n') },
    { path: 'robots.txt', data: 'Sitemap: ' + origin + '/lifeos-sitemap.xml\n' },
    { path: 'llms.txt', data: [
      '# Obsidian LifeOS workbooks',
      '',
      '> Fictional Markdown examples with exercises and answer keys. The English and Chinese collections cover different situations.',
      '',
      '- [Open-source example vault](https://github.com/quanru/obsidian-example-lifeos)',
      ...links, ''
    ].join('\n') }
  ];
});
