import ts from 'typescript';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { relevant, taipeiDate } from './generate-maintenance-articles.mjs';

const sections = {
  '/ask': /^app\/ask\//,
  '/website-collaboration': /^(app\/website-collaboration\/|public\/images\/website-collaboration\/)/,
  '/story': /^(app\/(story|about|portfolio)\/|lib\/data\/(story|book|portfolioManifest)\.|components\/(About|StoryReader))/,
  '/works/catalog': /^(app\/works\/catalog\/|components\/(?:Product(?:Catalog|Detail)|CatalogPageContent)\.|lib\/data\/catalog\.|public\/images\/catalog\/)/,
  '/shop': /^(app\/(shop|daily-quote)\/|lib\/(quotes\/|data\/quotes\.))/,
  '/horoscope': /^(app|lib)\/horoscope\//,
  '/tarot': /^(app\/(?:\(tarot\)\/)?tarot\/|components\/tarot\/|lib\/data\/tarot|lib\/tarot\/(cards|deck|spreads))/,
  '/learn': /^(app\/(learn|games)\/|lib\/(learning|games)\/)/,
  '/contact': /^(app\/contact\/|components\/ContactInquiryForm)/,
  '/videos': /^app\/videos\//,
  '/phone-cases': /^(app\/phone-cases\/|lib\/data\/phoneCases\.)/,
  '/pricing': /^(app\/pricing\/|lib\/data\/(pricing|quoteCalculator)\.)/,
  '/line-guide': /^(app\/line-guide\/|components\/LineGuideCarousel)/,
  '/accounting': /^(app|lib)\/accounting\//,
};

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
const articleFile = 'lib/data/articles.ts';
// Read article literals without executing historical code. Ignore card order.
function entries(source, variable = 'ARTICLES', filename = articleFile) {
  const file = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest);
  const rows = new Map();
  for (const statement of file.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const decl of statement.declarationList.declarations) {
      if (decl.name.text !== variable || !ts.isArrayLiteralExpression(decl.initializer)) continue;
      for (const row of decl.initializer.elements) {
        const id = row.properties.find(p => p.name?.text === 'id')?.initializer.text;
        if (id) rows.set(id, row.getText(file));
      }
    }
  }
  return rows;
}
const current = entries(readFileSync(articleFile, 'utf8'));
const images = new Map();
for (const [id, row] of current) {
  for (const [, path] of row.matchAll(/["'](\/images\/[^"']+)["']/g)) {
    const file = 'public' + path;
    if (!images.has(file)) images.set(file, []);
    images.get(file).push(id);
  }
}
const catalogFile = 'lib/data/catalog.ts';
const currentProducts = entries(readFileSync(catalogFile, 'utf8'), 'CATALOG', catalogFile);
const productImages = new Map();
for (const [id, row] of currentProducts) {
  for (const [, path] of row.matchAll(/["'](\/images\/[^"']+)["']/g)) {
    const file = 'public' + path;
    if (!productImages.has(file)) productImages.set(file, []);
    productImages.get(file).push(id);
  }
}
function atRevision(revision, file, variable) {
  try { return entries(git('show', revision + ':' + file), variable, file); }
  catch { return new Map(); }
}
const products = {};
const articles = {};
const pages = {};
const days = {};
const log = git('log', process.env.RECENT_CONTENT_REF || 'HEAD', '--first-parent', '--since=8 days ago', '--format=%x1e%H %ct %s', '--name-only');
for (const record of log.split('\x1e').slice(1)) {
  const [header, ...files] = record.trim().split(/\n+/);
  const [sha, seconds, ...subject] = header.split(' ');
  const time = Number(seconds) * 1000;
  if (relevant({ files, subject: subject.join(' ') })) days[taipeiDate(time)] ??= time;
  for (const [href, pattern] of Object.entries(sections)) {
    if (files.some(file => pattern.test(file))) pages[href] ??= time;
  }
  for (const file of files) {
    for (const id of images.get(file) || []) articles[id] ??= time;
    for (const id of productImages.get(file) || []) products[id] ??= time;
  }
  if (files.includes(catalogFile)) {
    const previous = atRevision(sha + '^', catalogFile, 'CATALOG');
    for (const [id, row] of atRevision(sha, catalogFile, 'CATALOG')) {
      if (currentProducts.has(id) && previous.get(id) !== row) products[id] ??= time;
    }
  }
  if (!files.includes(articleFile)) continue;
  const before = entries(git('show', sha + '^:' + articleFile));
  for (const [id, row] of entries(git('show', sha + ':' + articleFile))) {
    if (current.has(id) && before.get(id) !== row) articles[id] ??= time;
  }
}
pages['/works/catalog'] = Math.max(pages['/works/catalog'] || 0, ...Object.values(products));
pages['/works/?category=catalog'] = pages['/works/catalog'];
pages['/works/?category=maintenance'] = Math.max(0, ...Object.values(days));
pages['/works'] = Math.max(0, ...Object.values(articles));
pages['/shop#collaboration'] = pages['/shop'];
writeFileSync('lib/data/recentContent.json', JSON.stringify({ articles, products, pages, days }, null, 2) + '\n');
