import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { LANGUAGES } from '../i18n.js';

test('education copy keeps coursework concise and emphasizes the Business Analytics minor', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /class="edu-dates">Aug 2027<\/p>/);
  const education = html.match(/<section[^>]+id="edu"[\s\S]*?<\/section>/)?.[0] ?? '';
  assert.doesNotMatch(education, /Aug 2025|May 2027|Wuhan Polytechnic University/);
  assert.match(html, /Relevant coursework: Social Media Strategies, Strategic Campaigns, Data Analytics, and Data Management\.<\/p>/);
  assert.match(html, /SUU GPA: 3\.66\/4\.0/);
  assert.doesNotMatch(html, /Degree awarded upon completion at SUU/);
  assert.match(html, /<p class="edu-secondary">Minor · Business Analytics<\/p>/);
  assert.match(html, /\.edu-secondary\{[^}]*font-size:clamp\(12px,1\.2vw,14px\)[^}]*font-weight:600[^}]*color:var\(--amber\)/);
  assert.doesNotMatch(html, /Data Management and Organization|Data Analytics II/);
  assert.doesNotMatch(html, /style="width:\s*(?:550|578)px\s*!important/);
});

test('the homepage introduction is concise and outside-work routes remain direct', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<p class="hero-education">Strategic Communication at Southern Utah University · Expected graduation August 2027<\/p>/);
  assert.match(html, /<a class="hero-primary" href="#experience">Explore my work/);
  assert.match(html, /href="music\.html"/);
  assert.match(html, /href="photography\.html"/);
  assert.match(html, /href="travel\.html"/);
  assert.doesNotMatch(html, /href="outside-work\.html(?:#outside-[^"]*)?"/);
});

test('English and Chinese dictionaries own the revised concise content', () => {
  assert.equal(LANGUAGES.en.copy['#edu .edu-coursework'], 'Relevant coursework: Social Media Strategies, Strategic Campaigns, Data Analytics, and Data Management.');
  assert.equal(LANGUAGES.zh.copy['#edu .edu-coursework'], '相关课程：社交媒体策略、战略传播活动、数据分析、数据管理。');
  for (const language of ['en', 'zh']) {
    const copy = LANGUAGES[language].copy;
    assert.equal(Object.hasOwn(copy, '#projects .project-row:nth-child(1) .project-evidence'), false);
    assert.equal(Object.hasOwn(copy, '#projects .project-row:nth-child(2) .project-evidence'), false);
    assert.equal(Object.hasOwn(copy, '#site-footer span:last-child'), false);
  }
  assert.equal(Object.hasOwn(LANGUAGES.en.copy, '#edu .edu-entry:nth-child(2) .edu-degree'), false);
  assert.equal(Object.hasOwn(LANGUAGES.en.copy, '#edu .edu-entry:nth-child(2) .edu-secondary'), false);
  assert.equal(Object.hasOwn(LANGUAGES.zh.copy, '#edu .edu-entry:nth-child(2) .edu-secondary'), false);
});

test('concise labels and footer match the edited direction', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /class="outside-action"/);
  assert.match(html, /<span class="contact-label">Email Me<\/span>/);
  assert.match(html, /<footer[^>]*>\s*<span>© 2026 Mukun Sun<\/span>\s*<\/footer>/s);
  assert.doesNotMatch(html, /A concise selection of product, event, print, and photographic work/);
});
