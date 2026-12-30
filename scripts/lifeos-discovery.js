// Only the public workbooks and guides linked from the two LifeOS indexes.
const origin = 'https://quanru.github.io';
const postRoutes = new Map([
  [
    "_posts/Obsidian-追踪项目标签.md",
    "2026/12/30/Obsidian-PARA-tag-trace/"
  ],
  [
    "_posts/Obsidian-复盘模板对照.md",
    "2026/12/30/Obsidian-LifeOS-review-blocks/"
  ],
  [
    "_posts/Obsidian-日记模板升级.md",
    "2026/12/30/Obsidian-LifeOS-template-update/"
  ]
]);
const paths = new Set([
  ...postRoutes.values(),
  "lifeos/aino-markdown-check/",
  "zh/lifeos/aino-markdown-check/",
  "zh/lifeos/reading-calendar/",
  "zh/lifeos/booklet-layout/",
  "zh/lifeos/metro-departure/",
  "zh/lifeos/pour-over/",
  "zh/lifeos/fabric-grid/",
  "zh/lifeos/piano-practice/",
  "lifeos/round-robin/",
  "lifeos/time-lapse/",
  "lifeos/audio-card/",
  "lifeos/print-run/",
  "lifeos/pair-review/",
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
  const collect = page => {
    const path = postRoutes.get(page.source) || page.path.replace(/^\/+|index\.html$/g, '');
    if (paths.has(path)) pages.set(path, page.title);
  };
  locals.pages.forEach(collect);
  locals.posts.forEach(collect);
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
      '# Obsidian LifeOS workbooks and guides',
      '',
      '> Interactive Markdown planners, template diagnostics and fictional examples with exercises and answer keys. The English and Chinese collections cover different situations.',
      '',
      '- [Open-source example vault](https://github.com/quanru/obsidian-example-lifeos)',
      ...links, ''
    ].join('\n') }
  ];
});
