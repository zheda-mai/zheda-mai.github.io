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
const newsYears = $('#news-years');
const yearLists = $$('#recent-news .news-list');

function updateNewsView() {
  const list = yearLists.find(item => !item.hidden);
  const expanded = recentNews.classList.contains('expanded');
  const count = list.children.length;
  newsToggle.hidden = !expanded && recentNews.scrollHeight <= recentNews.clientHeight;
  newsToggle.setAttribute('aria-expanded', String(expanded));
  newsLabel.textContent = expanded ? 'Show fewer' : 'Show all ' + count + ' updates';
  recentNews.tabIndex = expanded || newsToggle.hidden ? -1 : 0;
}

function selectNewsYear(selected) {
  for (const list of yearLists) list.hidden = list !== selected;
  for (const button of newsYears.children) {
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-controls') === selected.id));
  }
  recentNews.classList.remove('expanded');
  recentNews.scrollTop = 0;
  updateNewsView();
}

for (const list of yearLists) {
  const button = document.createElement('button');
  button.textContent = list.getAttribute('aria-label');
  button.setAttribute('aria-controls', list.id);
  button.addEventListener('click', () => selectNewsYear(list));
  newsYears.append(button);
}
newsYears.hidden = false;
selectNewsYear(yearLists[0]);
newsToggle.addEventListener('click', () => {
  recentNews.classList.toggle('expanded');
  recentNews.scrollTop = 0;
  updateNewsView();
});
new ResizeObserver(updateNewsView).observe(recentNews);

// The overview and the publication filters share the same theme names.
const topics = {};
// A paper can represent several thrusts while retaining a single catalog entry.
const paperTopics = new Map(papers.map(p => [p.id, new Set([p.topic])]));
for (const direction of $$('.direction')) {
  const filter = direction.querySelector('[data-filter]');
  const topic = filter.dataset.filter;
  const name = filter.textContent;
  topics[topic] = name;
  filter.title = 'Show all papers on ' + name;
  filter.setAttribute('aria-label', filter.title);

  const references = direction.querySelector('.references');
  const ids = references.dataset.papers.split(/\s+/);
  for (const id of ids) {
    const paper = papers.find(p => p.id === id);
    if (!paper?.paper) continue;
    paperTopics.get(id).add(topic);
    const ref = document.createElement('a');
    ref.href = paper.paper;
    ref.target = '_blank';
    ref.rel = 'noopener';
    ref.textContent = referenceLabel(paper);
    ref.title = paper.title;
    if (paper.challenge) {
      ref.className = 'challenge';
      ref.title += ' — ' + paper.honor + ', ' + paper.venue + ' ' + paper.year + ' ' + paper.challenge;
    }
    ref.setAttribute('aria-label', ref.textContent + ' — ' + ref.title);
    if (references.childElementCount) references.append(' ');
    references.append(ref);
  }
}
topics.other = 'Other Research';
const state = {scope:'selected',topic:null,group:'topic',query:''};
const results = $('#results');
const searchBox = $('#search-box');
const input = $('#query');
const escapeHTML = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const venue = p => p.venue + (p.type === 'Workshop' ? ' Workshop' : '');
const link = (url,body) => '<a href="' + escapeHTML(url) + '" target="_blank" rel="noopener">' + body + '</a>';
const authorLine = p => p.authors.split(', ').map(author => {
  const name = author.replace(/[*†‡]/g,'').trim();
  const profile = authorProfiles[name];
  const label = name === 'Zheda Mai' ? '<strong>'+escapeHTML(author)+'</strong>' : escapeHTML(author);
  if (!profile) return label;
  return '<a href="'+escapeHTML(profile.url)+'" target="_blank" rel="noopener" title="'+
    escapeHTML(name+' · '+profile.kind)+'">'+label+'</a>';
}).join(', ');
const venueOrder = [
  ['Main conferences',['NeurIPS','CVPR','ICLR','ECCV','AAAI','NAACL','ICASSP']],
  ['Journals',['TMLR','AIJ','Neurocomputing','JVCIR']],
  ['Workshops',['NeurIPS Workshop','CVPR Workshop','ICML Workshop','IROS Workshop']],
  ['Preprints',['Preprint']]
];
const ordered = venueOrder.flatMap(([,names])=>names);
const rank = v => ordered.includes(v) ? ordered.indexOf(v) : ordered.length;
const preprint = p => p.type === 'Preprint';
const source = p => !preprint(p) ? venue(p) : p.paper?.includes('arxiv.org') ? 'arXiv' : p.paper ? 'TechRxiv' : 'Manuscript';
const preprintRank = p => !preprint(p) ? 3 : source(p)==='arXiv' ? 0 : p.paper ? 1 : 2;
const byYear = (a,b) => b.year-a.year || preprintRank(a)-preprintRank(b) ||
  (source(a)==='arXiv' ? b.paper.localeCompare(a.paper) : rank(venue(a))-rank(venue(b)));
const byTopic = (a,b) => preprintRank(a)-preprintRank(b) || byYear(a,b);
const byVenue = (a,b) => rank(venue(a))-rank(venue(b)) || byYear(a,b);
const field = p => state.group==='year' ? String(p.year) : venue(p);
const matchesFilter = (p,value) => {
  if(state.group==='topic') return p.tags.includes(value);
  if(state.group==='year' && value==='Preprints') return preprint(p);
  return field(p)===value;
};
state.filter = '';
function tagButton(key,label,active,attribute='facet') {
  const color = publicationTags[key]?.[1];
  return '<button data-'+attribute+'="'+escapeHTML(key)+'"'+
    (color?' style="--tone:'+color+'" class="colored"':'')+
    (attribute==='facet'?' aria-pressed="'+active+'"':'')+'>'+escapeHTML(label)+'</button>';
}
function renderFilters(pool) {
  const years = [...new Set(pool.map(p=>String(p.year)))].sort().reverse();
  years.unshift('Preprints');
  const groups = state.group==='venue' ? venueOrder : [['',state.group==='year'?years:Object.keys(publicationTags)]];
  const all = tagButton('', 'All '+state.group+'s',!state.filter);
  const facets = groups.map(([title,keys])=>{
    const buttons=keys.map(key=>{
      const count=pool.filter(p=>matchesFilter(p,key)).length;
      if(!count)return '';
      const label=publicationTags[key]?.[0] || key;
      return tagButton(key,label+' ('+count+')',state.filter===key);
    }).join('');
    return !buttons?'':title?'<div class="venue-group"><span>'+title+'</span><div>'+buttons+'</div></div>':buttons;
  }).join('');
  const filters=$('#pub-filters');
  const focused=filters.contains(document.activeElement)?document.activeElement.dataset.facet:null;
  filters.innerHTML=all+facets;
  if(focused!=null)$$('[data-facet]').find(b=>b.dataset.facet===focused)?.focus({preventScroll:true});
}
function affiliationLogos(p) {
  const logos = (paperInstitutions[p.id] || []).map(id => {
    const institution = institutions[id];
    const name = escapeHTML(institution.name);
    const body = institution.logo
      ? '<img src="/assets/home/institutions/'+escapeHTML(institution.logo)+'" width="22" height="22" alt="" loading="lazy">'
      : '<span class="institution-name">'+escapeHTML(institution.short)+'</span>';
    const attributes = ' class="institution" title="'+name+'" aria-label="'+name+'"';
    return institution.url
      ? '<a href="'+escapeHTML(institution.url)+'" target="_blank" rel="noopener"'+attributes+'>'+body+'</a>'
      : '<span'+attributes+'>'+body+'</span>';
  }).join('');
  return logos ? '<span class="affiliations" role="group" aria-label="Author institutions">'+logos+'</span>' : '';
}
function paperRow(p) {
  const mainLink = p.paper || p.project;
  const title = escapeHTML(p.title);
  const photo='<button class="paper-figure" data-figure="'+p.id+'" aria-label="Enlarge figure for '+title+'"><img src="/assets/home/figures/'+p.figure+'" loading="lazy" alt="'+escapeHTML(p.alt)+'"></button>';
  const badges=[
    state.group!=='venue' && '<span class="venue">'+source(p)+' '+p.year+'</span>',
    state.group==='venue' && '<time>'+p.year+'</time>',
    affiliationLogos(p),
    p.honor && '<strong class="award'+(p.challenge?'':' presentation')+'">'+escapeHTML([p.honor,p.challenge].filter(Boolean).join(', '))+'</strong>'
  ].filter(Boolean).join('');
  const resources = [
    p.paper && link(p.paper,icon('file') + 'Paper'),
    p.code && link(p.code,icon('github') + 'Code'),
    p.project && link(p.project,icon('link') + 'Project'),
    '<button data-cite="' + p.id + '" aria-label="Cite ' + title + '">BibTeX</button>'
  ].filter(Boolean).join('');
  const tags=p.tags.map(key=>tagButton(key,publicationTags[key][0],false,'tag')).join('');
  return '<article id="paper-'+p.id+'" class="publication">'+photo+
    '<div><div class="pub-badges">'+badges+'</div><h4>'+(mainLink?link(mainLink,title):title)+'</h4>'+
    '<p class="authors">'+authorLine(p)+'</p><p class="summary">'+escapeHTML(p.summary)+'</p>'+
    '<div class="paper-tags">'+tags+'</div><div class="pub-links">'+resources+'</div></div></article>';
}
function render() {
  const selected=state.scope==='selected';
  const terms=state.query.toLowerCase().trim().split(/\s+/);
  const pool=papers.filter(p=>{
    const memberships=paperTopics.get(p.id);
    if(selected&&!p.selected || state.topic&&!memberships.has(state.topic))return false;
    const text=[p.title,p.authors,p.venue,p.year,p.type,source(p),p.honor,p.challenge,p.alias,p.shortName,p.summary,
      ...p.tags.map(t=>publicationTags[t][0]),...Array.from(memberships,t=>topics[t])].join(' ').toLowerCase();
    return terms.every(t=>text.includes(t));
  });
  if(state.filter&&!pool.some(p=>matchesFilter(p,state.filter)))state.filter='';
  renderFilters(pool);
  const matches=pool.filter(p=>!state.filter||matchesFilter(p,state.filter))
    .sort({topic:byTopic,year:byYear,venue:byVenue}[state.group]);
  const key=p=>state.group==='venue'?venue(p):state.group==='topic'&&preprint(p)?'Preprints':String(p.year);
  const groups=[...new Set(matches.map(key))];
  results.innerHTML=groups.map(id=>{
    const rows=matches.filter(p=>key(p)===id);
    return '<div class="pub-group"><h3>'+escapeHTML(id)+' <span>('+rows.length+')</span></h3>'+rows.map(paperRow).join('')+'</div>';
  }).join('') || '<p class="empty">No matching publications. Try a different title, author, or year.</p>';
  $('#results-status').textContent=matches.length+' publications';
  for(const b of $$('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===state.group));
  for(const b of $$('[data-scope]')){
    const sel=b.dataset.scope==='selected';
    b.setAttribute('aria-pressed',String(sel===selected));
    b.textContent=(sel?'Selected':'All papers')+' ('+(sel?papers.filter(p=>p.selected).length:papers.length)+')';
  }
  $('#restriction').hidden=!state.topic;
  $('#restriction').className=state.topic||'';
  $('#restriction h3').textContent=state.topic?topics[state.topic]+' · '+matches.length:'';
  $('#show-all').hidden=!(selected||state.topic||state.query||state.filter);
  $('#show-all').textContent='View all '+papers.length+' publications';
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
  state.filter = '';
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
for(const b of $$('[data-mode]'))b.onclick=()=>{
  state.group=b.dataset.mode;
  state.filter='';
  render();
};
$('#pub-filters').onclick=event=>{
  const b=event.target.closest('[data-facet]');
  if(!b)return;
  state.filter=b.dataset.facet===state.filter?'':b.dataset.facet;
  render();
};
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
const figureDialog=$('#figure-dialog');
figureDialog.querySelector('button').onclick=()=>figureDialog.close();
figureDialog.onclick=e=>{if(e.target===figureDialog)figureDialog.close();};
results.onclick = event => {
  const tag=event.target.closest('[data-tag]');
  if(tag){
    state.group='topic';
    state.filter=tag.dataset.tag;
    state.topic=null;
    setSearch(false);
    render();
    goToPapers();
    return;
  }
  const figure=event.target.closest('[data-figure]');
  if(figure){
    const p=papers.find(item=>item.id===figure.dataset.figure);
    $('#figure-title').textContent=p.title;
    const img=figureDialog.querySelector('img');
    img.src='/assets/home/figures/'+p.figure;
    img.alt=p.alt;
    figureDialog.showModal();
    return;
  }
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
