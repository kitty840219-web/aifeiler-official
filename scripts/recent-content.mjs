import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { relevant, taipeiDate } from './generate-maintenance-articles.mjs';

const sections = {
  '/story': /^(app\/(story|about|portfolio)\/|lib\/data\/(story|book|portfolioManifest)\.|components\/(About|StoryReader))/,
  '/shop': /^(app\/(shop|daily-quote)\/|lib\/(quotes\/|data\/quotes\.))/,
  '/horoscope': /^(app|lib)\/horoscope\//,
  '/tarot': /^(app\/(?:\(tarot\)\/)?tarot\/|lib\/data\/tarot|lib\/tarot\/(cards|deck|spreads))/,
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
const ids = source => new Set(Array.from(source.matchAll(/\bid["']?\s*:\s*["']([^"']+)["']/g), match => match[1]));
const articles = {};
const pages = {};
const days = {};
const log = git('log', '--first-parent', '--since=8 days ago', '--format=%x1e%H %ct %s', '--name-only');
for (const record of log.split('\x1e').slice(1)) {
  const [header, ...files] = record.trim().split(/\n+/);
  const [sha, seconds, ...subject] = header.split(' ');
  const time = Number(seconds) * 1000;
  if (relevant({ files, subject: subject.join(' ') })) days[taipeiDate(time)] ??= time;
  for (const [href, pattern] of Object.entries(sections)) {
    if (files.some(file => pattern.test(file))) pages[href] ??= time;
  }
  if (!files.includes(articleFile)) continue;
  // Compare IDs, so reordering, formatting and correcting an article never renew its badge.
  const before = ids(git('show', sha + '^:' + articleFile));
  for (const id of ids(git('show', sha + ':' + articleFile))) {
    if (!before.has(id)) articles[id] ??= time;
  }
}
const current = ids(readFileSync(articleFile, 'utf8'));
for (const id of Object.keys(articles)) if (!current.has(id)) delete articles[id];
pages['/works'] = Math.max(0, ...Object.values(articles));
pages['/shop#collaboration'] = pages['/shop'];
writeFileSync('lib/data/recentContent.json', JSON.stringify({ articles, pages, days }, null, 2) + '\n');
