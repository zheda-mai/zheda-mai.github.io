'use strict';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const icon = id => '<svg class="icon" aria-hidden="true"><use href="#' + id + '"/></svg>';
const dark = () => document.documentElement.dataset.theme === 'dark';

function showTheme() {
  $('#theme').innerHTML = icon(dark() ? 'sun' : 'moon');
  $('#theme').setAttribute('aria-label', 'Switch to ' + (dark() ? 'light' : 'dark') + ' mode');
}
showTheme();
$('#theme').onclick = () => {
  document.documentElement.dataset.theme = dark() ? 'light' : 'dark';
  try { localStorage.setItem('theme', document.documentElement.dataset.theme); } catch {}
  showTheme();
};

const menu = $('#menu-toggle');
function toggleNav(open) {
  menu.setAttribute('aria-expanded', String(open));
  $('#nav').classList.toggle('open', open);
  menu.innerHTML = icon(open ? 'close' : 'menu');
}
menu.onclick = event => {
  const opening = !$('#nav').classList.contains('open');
  toggleNav(opening);
  if (opening && event.detail === 0) $('#nav a').focus();
};
document.addEventListener('click', event => {
  if ($('#nav').classList.contains('open') && !event.composedPath().includes(menu)) toggleNav(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if ($('#nav').classList.contains('open')) {
    toggleNav(false);
    menu.focus();
  } else if (event.target === $('#query')) {
    closeSearch();
  }
});
const sections = $$('main section');
const navLinks = $$('#nav a');
function markSection() {
  let current = sections.findLast(section => section.getBoundingClientRect().top <= innerHeight * .27) || sections[0];
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) current = sections.at(-1);
  for (const a of navLinks) {
    if (a.hash === '#' + current.id) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', markSection, {passive:true});
window.addEventListener('resize', markSection);
window.addEventListener('load', markSection);

const recentNews = $('#recent-news');
const newsToggle = $('#news-toggle');
const newsLabel = newsToggle.querySelector('span');
const expandLabel = 'Show all ' + recentNews.querySelectorAll('li').length + ' updates';
newsLabel.textContent = expandLabel;
newsToggle.hidden = false;
newsToggle.addEventListener('click', () => {
  const expanded = recentNews.classList.toggle('expanded');
  newsToggle.setAttribute('aria-expanded', String(expanded));
  newsLabel.textContent = expanded ? 'Show fewer' : expandLabel;
  recentNews.tabIndex = expanded ? -1 : 0;
  recentNews.scrollTop = 0;
});

// The overview and the publication filters share the same theme names.
const topics = {};
for (const direction of $$('.direction')) {
  const topic = direction.dataset.topic;
  const name = direction.querySelector('h3').textContent;
  topics[topic] = name;

  const references = direction.querySelector('.references');
  const ids = references.dataset.papers.split(/\s+/);
  for (const id of ids) {
    const paper = papers.find(p => p.id === id && p.topic === topic);
    if (!paper?.paper) continue;
    const label = paper.venue === 'Preprint' && paper.paper.includes('arxiv.org/') ? 'arXiv' : paper.venue;
    const year = String(paper.year).slice(-2);
    const shortName = paper.shortName ? paper.shortName + ' · ' : '';
    const ref = document.createElement('a');
    ref.href = paper.paper;
    ref.target = '_blank';
    ref.rel = 'noopener';
    ref.textContent = '[' + shortName + label + ' ’' + year + ']';
    ref.title = paper.title;
    ref.setAttribute('aria-label', paper.title + ', ' + label + ' ' + paper.year);
    references.append(ref);
  }

  const filter = document.createElement('button');
  filter.dataset.filter = topic;
  filter.textContent = 'All ' + papers.filter(p => p.topic === topic).length + ' papers';
  filter.setAttribute('aria-label', 'Show all papers on ' + name);
  references.append(filter);
}
topics.other = 'Other Research';
const state = {scope:'selected',topic:null,group:'topic',query:''};
const results = $('#results');
const searchBox = $('#search-box');
const input = $('#query');
const escapeHTML = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const venue = p => p.venue + (p.type === 'Workshop' ? ' Workshop' : '');
const link = (url,body) => '<a href="' + escapeHTML(url) + '" target="_blank" rel="noopener">' + body + '</a>';
const authorLine = p => escapeHTML(p.authors).replace('Zheda Mai','<strong>Zheda Mai</strong>');
const byYear = (a,b) => b.year - a.year;

function paperRow(p) {
  const mainLink = p.paper || p.project;
  const title = escapeHTML(p.title);
  const rich = state.scope === 'selected';
  let photo = '';
  if (rich && p.figure) {
    const img = '<img src="/assets/home/figures/' + p.figure + '" loading="lazy" alt="' + escapeHTML(p.alt) + '">';
    photo = mainLink ? link(mainLink,img) : img;
  }
  const summary = rich && p.summary ? '<p class="summary">' + escapeHTML(p.summary) + '</p>' : '';
  const resources = [
    '<span class="venue">' + venue(p) + ' ' + p.year + '</span>',
    p.honor && '<span class="award">' + p.honor + '</span>',
    p.paper && link(p.paper,icon('file') + 'Paper'),
    p.code && link(p.code,icon('github') + 'Code'),
    p.project && link(p.project,icon('link') + 'Project'),
    '<button data-cite="' + p.id + '" aria-label="Cite ' + title + '">BibTeX</button>'
  ].filter(Boolean).join('');
  return '<article id="paper-' + p.id + '" class="publication ' + p.topic + '">' + photo +
    '<div><h4>' + (mainLink ? link(mainLink,title) : title) + '</h4><p class="authors">' +
    authorLine(p) + '</p>' + summary + '<div class="pub-links">' + resources + '</div></div></article>';
}
function render() {
  const selected = state.scope === 'selected';
  const terms = state.query.toLowerCase().trim().split(/\s+/);
  const matches = papers.filter(p => {
    if (selected && !p.selected || state.topic && p.topic !== state.topic) return false;
    const text = [p.title,p.authors,p.venue,p.year,p.type,p.honor,p.alias,p.summary,topics[p.topic]].join(' ').toLowerCase();
    return terms.every(t => text.includes(t));
  }).sort(byYear);
  const key = p => state.group === 'venue' ? venue(p) : p[state.group];
  const groups = [...new Set(matches.map(key))];
  if (state.group === 'topic') {
    groups.sort((a,b) => Object.keys(topics).indexOf(a) - Object.keys(topics).indexOf(b));
  }
  if (state.group === 'venue') groups.sort((a,b) => a.localeCompare(b));
  results.classList.toggle('compact',!selected);
  results.innerHTML = groups.map(id => {
    const rows = matches.filter(p => key(p) === id);
    if (state.topic && state.group === 'topic') return rows.map(paperRow).join('');
    return '<div class="pub-group ' + (topics[id] ? id : '') + '"><h3>' +
      escapeHTML(topics[id] || id) + ' <span>' + rows.length + '</span></h3>' + rows.map(paperRow).join('') + '</div>';
  }).join('') || '<p class="empty">No matching publications. Try a different title, author, or year.</p>';
  $('#results-status').textContent = matches.length + ' publications';
  for (const button of $$('[data-scope]')) button.setAttribute('aria-pressed',String(state.scope === button.dataset.scope));
  $('#restriction').hidden = !state.topic;
  $('#restriction').className = state.topic || '';
  $('#restriction h3').textContent = state.topic ? topics[state.topic] + ' · ' + matches.length : '';
  $('#total').textContent = state.topic ? '' : ' (' + papers.length + ')';
  $('#show-all').hidden = !(selected || state.topic || state.query);
  $('#show-all').textContent = 'View all ' + papers.length + ' publications';
  $('#group').value = state.group;
  markSection();
}
function goToPapers() {
  $('#publications-title').focus({preventScroll:true});
  if (location.hash !== '#publications') history.pushState(null, '', '#publications');
  $('#publications').scrollIntoView({block:'start'});
}
function setSearch(open) {
  $('#search-toggle').setAttribute('aria-expanded', String(open));
  searchBox.hidden = !open;
  if (!open) input.value = state.query = '';
}
function closeSearch() {
  setSearch(false);
  $('#search-toggle').focus();
  render();
}
function choosePapers(scope,topic=null) {
  state.scope = scope;
  state.topic = topic;
  setSearch(false);
  render();
}
for (const button of $$('[data-filter]')) {
  button.onclick = () => {
    state.group = 'topic';
    choosePapers('all',button.dataset.filter);
    goToPapers();
  };
}
for (const button of $$('[data-scope]')) button.onclick = () => choosePapers(button.dataset.scope);
$('#group').onchange = event => { state.group = event.target.value; render(); };
$('#restriction button').onclick = () => { state.topic = null; render(); $('#publications-title').focus({preventScroll:true}); };
$('#show-all').onclick = () => { choosePapers('all'); goToPapers(); };
$('#search-toggle').onclick = () => {
  if (!searchBox.hidden) return closeSearch();
  choosePapers('all');
  setSearch(true);
  goToPapers();
  input.focus({preventScroll:true});
};
input.oninput = () => { state.query = input.value; render(); };
$('#close-search').onclick = closeSearch;
render();

const dialog = $('#cite-dialog');
const pre = dialog.querySelector('pre');
function bibtex(p) {
  const type = {Conference:'inproceedings',Journal:'article',Workshop:'inproceedings',Preprint:'misc'}[p.type];
  const fields = { title:'{' + p.title + '}', author:p.authors.replace(/[*†]/g,'').split(', ').join(' and '), year:p.year };
  const arxiv = p.paper?.match(/arxiv\.org\/abs\/([\d.]+)/);
  if (p.type === 'Journal') fields.journal = p.venue;
  else if (p.type !== 'Preprint') fields.booktitle = venue(p);
  else if (arxiv) { fields.eprint = arxiv[1]; fields.archivePrefix = 'arXiv'; }
  else fields.note = 'Preprint';
  if (p.paper) fields.url = p.paper;
  const key = fields.author.split(' and ')[0].split(' ').at(-1).toLowerCase() + p.year + p.id.replaceAll('-','');
  return '@' + type + '{' + key + ',\n' + Object.entries(fields).map(([name,value]) =>
    '  ' + name + ' = {' + value + '}').join(',\n') + '\n}';
}
results.onclick = event => {
  const button = event.target.closest('[data-cite]');
  if (!button) return;
  pre.textContent = bibtex(papers.find(p => p.id === button.dataset.cite));
  $('#copy-status').textContent = '';
  dialog.showModal();
};
$('#dismiss').onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
};
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(pre.textContent);
    $('#copy-status').textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(pre);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $('#copy-status').textContent = 'Text selected for manual copying';
  }
};
