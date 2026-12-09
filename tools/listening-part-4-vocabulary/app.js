'use strict';
const $ = id => document.getElementById(id);
const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function readStore(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function saveStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* the current session still works */ }
}
const rootKey = 'ielts-p4-vocabulary-v1';
const defaults = {voice:'',rate:0.9,front:'en',prompt:'both',numbers:false,ignoreCase:true,scope:'all'};
const settings = {...defaults, ...readStore(rootKey + '-settings', {})};
const progress = readStore(rootKey + '-progress', {});
const extraCategories = new Map([
  ['soil','植物、农业与土壤'],['rain','植物、农业与土壤'],['oxygen','动物、栖息地与保护'],
  ['insects','动物、栖息地与保护'],['transport','城市、交通与环境'],['market','饮食、媒体与消费']
]);
const spellingFocus = new Set(['oxygen','rectangular','soil','temperature','temperatures','cognitive','adaptation','currents','endangered','insects','potatoes','reputation','journalists','chefs','tourism','competition','sustainable','fungus','equator','discs','disease','shrimp','steam','migration','digestive','walls','photographs','interviews','consumer demand']);
const words = new Map();
function addWord(line, category, priority, source) {
  const [word, meaning, phrase, alternatives = '', choice = ''] = line.split('|');
  const id = `${word}|${meaning}`;
  let card = words.get(id);
  if (!card) {
    card = {id,word,meaning,categories:new Set(),phrases:[],priority,sources:[],alternatives:alternatives.split('/').filter(Boolean),numeric:/^\d+(?:\.\d+)?%?$/.test(word)};
    words.set(id,card);
  }
  card.categories.add(category);
  if (extraCategories.has(word)) card.categories.add(extraCategories.get(word));
  card.priority = Math.max(card.priority,priority);
  if (!card.phrases.includes(phrase)) card.phrases.push(phrase);
  if (source) card.sources.push({...source,choice});
}
lessons.forEach(([title,code,category,entries,url],index) => entries.split('\n').forEach((line,q) => {
  addWord(line,category,spellingFocus.has(line.split('|')[0]) ? 3 : 2,{index,title,code,q:q+31,url});
}));
extras.forEach(([category,priority,entries]) => entries.split('\n').forEach(line => addWord(line,category,priority)));
const vocabulary = [...words.values()];
const categories = [...new Set(vocabulary.flatMap(card => [...card.categories]))];
const sourcesCount = vocabulary.reduce((total,card) => total + card.sources.length,0);
const fills = vocabulary.reduce((total,card) => total + card.sources.filter(source=>!source.choice).length,0);
const views = {
  cards:['翻卡复习','先回想，再揭晓释义、搭配和原题。'],
  dictation:['默写复习','听音或看中文提示，写出英文。'],
  library:['全部词汇','查找答案词、场景扩词和它们在题里的出处。'],
  settings:['学习设置','调整提示、发音和练习范围。']
};
const filter = {category:'',priority:'0',source:'',search:''};
const visit = {cards:{index:0,revealed:false},dictation:{index:0,feedback:null,typed:''}};
let view = Object.hasOwn(views,location.hash.slice(1)) ? location.hash.slice(1) : 'cards';
let libraryPage = 0;
let shuffled = null;
let activeList = [];
let activeAudio = null;
let speechRequest = 0;
let focusAfterNavigation = null;
const pageSize = 25;
function asOptions(items) {
  return items.map(([value,label]) => `<option value="${safe(value)}">${safe(label)}</option>`).join('');
}
$('category').innerHTML = asOptions([['','全部场景'],...categories.map(name => [name,name])]);
$('source').innerHTML = asOptions([['','全部来源'],['original','全部原题词汇'],['fill','填空答案'],['choice','选择题关键词'],['extra','场景扩词'],...lessons.map(([title,code],index) => [String(index),[code,title].filter(Boolean).join(' · ')])]);
$('collection').textContent = `${lessons.length} 篇 · ${fills} 个填空 · ${sourcesCount-fills} 道选择题`;
for (const field of Object.keys(filter)) {
  $(field).addEventListener(field === 'search' ? 'input' : 'change', event => {
    filter[field] = event.target.value;
    resetQueues();
    rebuildPracticeList();
    render();
  });
}
function resetQueues() {
  for (const mode of Object.values(visit)) Object.assign(mode,{index:0,revealed:false,feedback:null,typed:''});
  libraryPage = 0;
  shuffled = null;
}
function selection() {
  const query = view === 'library' ? filter.search.trim().toLocaleLowerCase() : '';
  return vocabulary.filter(card => {
    if (filter.category && !card.categories.has(filter.category)) return false;
    if (+filter.priority && card.priority !== +filter.priority) return false;
    if (filter.source === 'original' && !card.sources.length) return false;
    if (filter.source === 'fill' && !card.sources.some(source => !source.choice)) return false;
    if (filter.source === 'choice' && !card.sources.some(source => source.choice)) return false;
    if (filter.source === 'extra' && card.sources.length) return false;
    if (/^\d+$/.test(filter.source) && !card.sources.some(source => source.index === +filter.source)) return false;
    if (view !== 'library') return settings.numbers || !card.numeric;
    return !query || [card.word,card.meaning,...card.phrases,...card.categories,...card.sources.flatMap(source => [source.title,source.code,`Q${source.q}`])].some(value => value.toLocaleLowerCase().includes(query));
  });
}
function rebuildPracticeList() {
  let rows = selection();
  if (settings.scope === 'again') rows = rows.filter(card => progress[card.id]?.rating <= 2 || progress[card.id]?.needsDictation);
  if (settings.scope === 'new') rows = rows.filter(card => !progress[card.id]);
  if (shuffled) {
    const order = new Map(shuffled.map((id,index) => [id,index]));
    rows.sort((a,b) => (order.get(a.id) ?? rows.length) - (order.get(b.id) ?? rows.length));
  }
  activeList = rows;
}
function remember(card, update) {
  progress[card.id] = {...progress[card.id], ...update};
  saveStore(rootKey + '-progress',progress);
}
function sourceLinks(card) {
  return card.sources.map(source => {
    const title = `${source.code ? `${source.code} · ` : ''}${source.title} Q${source.q}${source.choice ? `（${source.choice} 项）` : ''}`;
    const url = source.url.startsWith('https://') ? source.url : `../../${source.url}#quiz`;
    return `<a href="${safe(url)}" target="_blank" rel="noopener noreferrer">${safe(title)}</a>`;
  }).join(' / ');
}
function detail(card, primary) {
  return `<div class="detail"><strong>${safe(primary)}</strong><p>${card.phrases.map(safe).join(' · ')}</p><p class="source-note">${sourceLinks(card) || '场景扩词'}</p></div>`;
}
function soundButton(name, label = '播放词汇') {
  return `<button class="button icon-button" type="button" data-action="${name}" aria-label="${label}">🔊 <span>${label}</span></button>`;
}
function progressTop(card, mode) {
  return `<div class="card-top"><span class="tag">${safe([...card.categories].join(' / '))}</span><span>${mode.index+1} / ${activeList.length} <span class="stars" aria-label="${card.priority} 星">${'★'.repeat(card.priority)}</span></span></div><div class="track" aria-hidden="true"><span style="width:${100*(mode.index+1)/activeList.length}%"></span></div>`;
}
function navigation(mode) {
  return `<div class="practice-nav"><button class="button" data-action="prev" ${mode.index===0?'disabled':''}>上一题</button><button class="button" data-action="shuffle">打乱顺序</button><button class="button" data-action="next" ${mode.index===activeList.length-1?'disabled':''}>下一题</button></div>`;
}
function showCards(card, mode) {
  const chineseFront = settings.front === 'zh';
  const face = chineseFront ? card.meaning : card.word;
  const ratings = ['重来','困难','掌握','熟练'];
  return `<section class="panel practice-panel">${progressTop(card,mode)}<div class="card-face"><p class="face-name">${chineseFront ? '看中文想英文' : '看英文想释义与搭配'}</p><h2 ${chineseFront?'':'lang="en"'}>${safe(face)}</h2>${mode.revealed ? detail(card,chineseFront ? card.word : card.meaning) : ''}</div><div class="actions">${soundButton('speak')}${mode.revealed ? soundButton('phrase','播放搭配') : ''}<button class="button primary" data-action="flip">${mode.revealed?'返回正面':'揭晓答案'}</button></div>${mode.revealed ? `<div class="ratings" style="margin-top:12px">${ratings.map((rating,index) => `<button class="button rating-button" data-action="rate" data-rating="${index+1}">${index+1} · ${rating}</button>`).join('')}</div>` : ''}${navigation(mode)}<p class="keys">Enter 翻卡 · Space 发音 · 1–4 标记熟练度 · 方向键换题</p><p id="speech-status" class="keys" role="status" hidden></p></section>`;
}
function showDictation(card, mode) {
  const feedback = mode.feedback;
  const prompt = settings.prompt === 'audio' ? '听发音，写出英文' : card.meaning;
  return `<section class="panel practice-panel">${progressTop(card,mode)}<div class="dictation-area"><h2>${safe(prompt)}</h2>${settings.prompt !== 'zh' || feedback ? `<div class="actions">${soundButton('speak')}${feedback ? soundButton('phrase','播放搭配') : ''}</div>` : ''}<form id="answer-form" class="answer-form"><label for="answer">你的答案</label><input id="answer" class="answer-input" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" lang="en" value="${safe(mode.typed)}" ${feedback?'readonly':''}><div class="actions"><button class="button primary" type="submit">${feedback ? '重试本题' : '检查答案'}</button>${feedback ? '' : '<button type="button" class="button" data-action="reveal">显示答案</button>'}</div></form>${feedback ? `<div class="feedback ${feedback==='correct'?'good':feedback==='incorrect'?'bad':''}" role="status"><strong>${feedback==='correct'?'正确':feedback==='incorrect'?'再试一次':'参考答案'} · ${safe(card.word)}${card.alternatives.length ? ` / ${card.alternatives.map(safe).join(' / ')}`:''}</strong>${detail(card,card.meaning)}</div>`:''}</div>${navigation(mode)}<p class="keys">Enter 检查答案 · Shift + Enter 下一题 · Alt / Option + P 发音 · R 重试本题</p><p id="speech-status" class="keys" role="status" hidden></p></section>`;
}
function showLibrary(rows) {
  const pages = Math.max(1,Math.ceil(rows.length / pageSize));
  libraryPage = Math.min(libraryPage,pages-1);
  const current = rows.slice(libraryPage*pageSize,(libraryPage+1)*pageSize);
  const tableRows = current.map(card => `<tr><td class="term" lang="en">${safe(card.word)}</td><td>${safe(card.meaning)}</td><td class="context" lang="en">${card.phrases.map(safe).join(' · ')}</td><td><span class="stars" aria-label="${card.priority} 星">${'★'.repeat(card.priority)}</span></td><td class="origin"><span class="source-note">${sourceLinks(card) || safe([...card.categories].join(' / ') + ' · 场景扩词')}</span></td><td><button class="button small" data-action="word" data-id="${safe(card.id)}" aria-label="播放 ${safe(card.word)}">🔊</button></td></tr>`).join('');
  return `<section class="panel"><div class="table-toolbar"><strong>${rows.length} 个词条</strong><span class="source-note">★★★ 优先听写 · ★★ 熟悉搭配 · ★ 场景拓展</span></div>${rows.length ? `<div class="table-scroll"><table><thead><tr><th scope="col">词汇</th><th scope="col">中文释义</th><th scope="col">搭配</th><th scope="col">重要性</th><th scope="col">原题或场景</th><th scope="col">发音</th></tr></thead><tbody>${tableRows}</tbody></table></div><div class="pagination"><button class="button" data-action="pageprev" ${libraryPage===0?'disabled':''}>上一页</button><span>${libraryPage+1} / ${pages}</span><button class="button" data-action="pagenext" ${libraryPage===pages-1?'disabled':''}>下一页</button></div>` : '<div class="empty">没有符合条件的词汇。</div>'}</section><p id="speech-status" class="keys" role="status" hidden></p><details class="tip"><summary>Part 4 填空与同义替换提示</summary>${guides.map(([title,body])=>`<p><strong>${safe(title)}</strong>　${safe(body)}</p>`).join('')}</details>`;
}
function availableVoices() {
  return window.speechSynthesis?.getVoices().filter(voice => /^en(?:-|_)/i.test(voice.lang)) ?? [];
}
function populateVoices() {
  if (!$('voice')) return;
  const voices = availableVoices();
  $('voice').innerHTML = asOptions([['','自动选择（优先英式女声）'],...voices.map(voice => [voice.voiceURI,`${voice.name} · ${voice.lang}`]),['backup','内置美式发音']]);
  $('voice').value = settings.voice === 'backup' || voices.some(voice => voice.voiceURI === settings.voice) ? settings.voice : '';
}
function showSettings() {
  const option = (id, choices) => `<select id="${id}" data-setting="${id}">${asOptions(choices)}</select>`;
  return `<section class="panel" id="settings"><h2>发音</h2><label class="settings-row"><span>英语音色<small>优先 Google UK English Female，设备没有可用音色时使用内置美式发音。</small></span><select id="voice" data-setting="voice"></select></label><label class="settings-row"><span>语速 <output id="rate-value">${settings.rate.toFixed(2)}×</output></span><input type="range" id="rate" data-setting="rate" min="0.6" max="1.25" step="0.05" value="${settings.rate}"></label><div class="voice-test"><button class="button" type="button" data-action="test-voice">试听 soil quality</button><p id="speech-status" role="status" hidden></p></div><h2>练习</h2><label class="settings-row"><span>翻卡正面</span>${option('front',[['en','英文'],['zh','中文']])}</label><label class="settings-row"><span>默写提示</span>${option('prompt',[['both','中文 + 发音'],['audio','只听发音'],['zh','只看中文']])}</label><label class="settings-row"><span>练习范围</span>${option('scope',[['all','全部筛选结果'],['again','重来、困难或默写错词'],['new','未练词汇']])}</label><label class="settings-row"><span>练习数字与百分比<small>全部词汇始终保留原题数字答案。</small></span><input type="checkbox" data-setting="numbers" ${settings.numbers?'checked':''}></label><label class="settings-row"><span>默写忽略大小写</span><input type="checkbox" data-setting="ignoreCase" ${settings.ignoreCase?'checked':''}></label><p class="source-note" role="status" id="save-status">设置和熟练度在当前浏览器保存。</p></section>`;
}
function render() {
  $('page-title').textContent = views[view][0];
  $('page-description').textContent = views[view][1];
  $('sidebar-progress').textContent = `已练 ${Object.keys(progress).length} / ${vocabulary.length} 个词条`;
  $('filters').hidden = view === 'settings';
  $('search-wrap').hidden = view !== 'library';
  document.querySelectorAll('#navigation button').forEach(button => {
    if (button.dataset.view === view) button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  });
  if (view === 'library') $('content').innerHTML = showLibrary(selection());
  else if (view === 'settings') {
    $('content').innerHTML = showSettings();
    for (const id of ['front','prompt','scope']) $(id).value = settings[id];
    populateVoices();
  } else {
    const mode = visit[view];
    const card = activeList[mode.index];
    $('content').innerHTML = card ? (view === 'cards' ? showCards(card,mode) : showDictation(card,mode)) : '<section class="panel empty">当前范围的词已练完，或没有符合筛选条件的词。</section>';
  }
}
function switchView(next) {
  view = next;
  stopSpeech();
  rebuildPracticeList();
  if (visit[view]) visit[view].index = Math.min(visit[view].index,Math.max(activeList.length-1,0));
  render();
  if (focusAfterNavigation) {
    $(focusAfterNavigation)?.focus({preventScroll:true});
    focusAfterNavigation = null;
  }
}
$('navigation').addEventListener('click',event => {
  const button = event.target.closest('[data-view]');
  if (button && button.dataset.view !== view) location.hash = button.dataset.view;
});
window.addEventListener('hashchange',() => switchView(Object.hasOwn(views,location.hash.slice(1)) ? location.hash.slice(1) : 'cards'));
function speechStatus(message) {
  const status = $('speech-status');
  if (!status) return;
  status.textContent = message;
  status.hidden = !message;
}
function stopSpeech() {
  speechRequest++;
  activeAudio?.pause();
  activeAudio = null;
  window.speechSynthesis?.cancel();
}
function playBackup(text, request) {
  if (request !== speechRequest) return;
  const clip = audioIndex[text];
  if (!clip) { speechStatus('这条语音暂时无法播放。'); return; }
  const [file, start, end] = clip;
  const speaker = new Audio(`audio/${file}#t=${start},${end}`);
  speaker.addEventListener('loadedmetadata', () => {
    if (speaker.currentTime < start - 0.05) speaker.currentTime = start;
  }, {once: true});
  function stopAtEnd() {
    if (request !== speechRequest || speaker.paused) return;
    if (speaker.currentTime >= end) {
      speaker.pause();
      speechStatus('');
    } else {
      requestAnimationFrame(stopAtEnd);
    }
  }
  speaker.addEventListener('playing', stopAtEnd, {once: true});
  speaker.addEventListener('pause', () => {
    if (request === speechRequest) speechStatus('');
  });
  activeAudio = speaker;
  speaker.playbackRate = settings.rate;
  speaker.play().then(() => {
    if (request === speechRequest) speechStatus('正在播放内置美式发音');
  }).catch(() => {
    if (request === speechRequest) speechStatus('发音播放失败，请再点击一次播放。');
  });
  speaker.addEventListener('ended',() => { if (request === speechRequest) speechStatus(''); });
}
function speak(text) {
  stopSpeech();
  speechStatus('');
  const request = speechRequest;
  const voiceList = availableVoices();
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance || !voiceList.length || settings.voice === 'backup') {
    playBackup(text,request); return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = settings.rate;
  utterance.voice = voiceList.find(voice => voice.voiceURI === settings.voice)
    ?? voiceList.find(voice => voice.name === 'Google UK English Female')
    ?? voiceList.find(voice => voice.lang === 'en-GB')
    ?? voiceList[0];
  utterance.lang = utterance.voice.lang;
  utterance.onerror = event => {
    if (event.error !== 'canceled' && event.error !== 'interrupted') playBackup(text,request);
  };
  window.speechSynthesis.speak(utterance);
}
window.speechSynthesis?.addEventListener('voiceschanged',populateVoices);
function move(index) {
  const mode = visit[view];
  if (!mode || !activeList[index]) return;
  Object.assign(mode,{index,revealed:false,feedback:null,typed:''});
  render();
  if (view === 'dictation') $('answer')?.focus({preventScroll:true});
}
function act(action, button) {
  const mode = visit[view];
  const card = mode ? activeList[mode.index] : null;
  if (action === 'test-voice') { speak('Soil quality can decline over time.'); return; }
  if (action === 'word') { speak(words.get(button.dataset.id).word); return; }
  if (action === 'pageprev' || action === 'pagenext') {
    libraryPage += action === 'pageprev' ? -1 : 1; render(); return;
  }
  if (!card) return;
  const grade = Number(button?.dataset.rating);
  switch (action) {
    case 'speak': speak(card.word); break;
    case 'phrase': speak(card.phrases[0]); break;
    case 'flip': mode.revealed = !mode.revealed; render(); $('content').querySelector('[data-action=flip]')?.focus({preventScroll:true}); break;
    case 'prev': move(mode.index - 1); break;
    case 'next': move(mode.index + 1); break;
    case 'shuffle': {
      shuffled = activeList.map(item => item.id);
      for (let i = shuffled.length - 1; i > 0; i--) {
        const next = Math.floor(Math.random()*(i+1));
        [shuffled[i],shuffled[next]] = [shuffled[next],shuffled[i]];
      }
      rebuildPracticeList(); move(0); break;
    }
    case 'rate': {
      if (!mode.revealed || grade < 1 || grade > 4) break;
      remember(card,{rating:grade});
      if (mode.index < activeList.length-1) move(mode.index+1);
      else { mode.revealed = false; render(); }
      break;
    }
    case 'reveal': mode.feedback = 'revealed'; remember(card,{needsDictation:true}); render(); break;
  }
}
$('content').addEventListener('click',event => {
  const button = event.target.closest('[data-action]');
  if (button && !button.disabled) act(button.dataset.action,button);
});
function normalize(value) {
  const cleaned = value.normalize('NFC').trim().replace(/\s+/g,' ');
  return settings.ignoreCase ? cleaned.toLocaleLowerCase('en-GB') : cleaned;
}
$('content').addEventListener('input',event => {
  const target = event.target;
  if (target.id === 'answer') visit.dictation.typed = target.value;
  if (target.id === 'rate') {
    settings.rate = +target.value;
    $('rate-value').textContent = `${settings.rate.toFixed(2)}×`;
    saveStore(rootKey + '-settings',settings);
  }
});
$('content').addEventListener('change',event => {
  const control = event.target;
  const key = control.dataset.setting;
  if (!key || key === 'rate') return;
  settings[key] = control.type === 'checkbox' ? control.checked : control.value;
  saveStore(rootKey + '-settings',settings);
  resetQueues();
  $('save-status').textContent = '设置已保存。';
});
$('content').addEventListener('submit',event => {
  if (event.target.id !== 'answer-form') return;
  event.preventDefault();
  const mode = visit.dictation;
  const answer = $('answer');
  if (mode.feedback) { retryDictation(); return; }
  if (!answer.value.trim()) { answer.focus(); return; }
  const card = activeList[mode.index];
  const match = [card.word,...card.alternatives].some(value => normalize(value) === normalize(answer.value));
  mode.feedback = match ? 'correct' : 'incorrect';
  remember(card,{needsDictation:!match});
  render();
  $('content').querySelector('button[type=submit]')?.focus({preventScroll:true});
});
function retryDictation() {
  const mode = visit.dictation;
  if (!mode.feedback) return;
  mode.feedback = null;
  mode.typed = '';
  render();
  $('answer')?.focus({preventScroll:true});
}
const viewKeys = new Map([['f','cards'],['d','dictation'],['v','library'],['s','settings']]);
function openByKeyboard(next, field) {
  if (view === next) { $(field)?.focus({preventScroll:true}); return; }
  focusAfterNavigation = field;
  location.hash = next;
}
function handleShortcut(event) {
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.metaKey || event.ctrlKey || event.repeat) return;
  const target = event.target;
  const editing = target.matches('input:not([readonly]), textarea, select, [contenteditable="true"]');
  const mode = visit[view];
  const practising = mode && activeList.length > 0;
  const key = event.key.toLowerCase();
  if (event.altKey) {
    if (practising && event.code === 'KeyP' && !event.shiftKey && !target.matches('select')) {
      event.preventDefault();
      act('speak');
    }
    return;
  }
  if (key === 'escape' && (target.id === 'search' || target.id === 'answer')) {
    $('page-title').focus({preventScroll:true});
    return;
  }
  if (practising && view === 'dictation' && key === 'enter' && event.shiftKey) {
    event.preventDefault();
    act('next');
    return;
  }
  if (editing) return;
  if (key === '/') {
    event.preventDefault();
    openByKeyboard('library','search');
  } else if (viewKeys.has(key) && !event.shiftKey) {
    event.preventDefault();
    const next = viewKeys.get(key);
    openByKeyboard(next,next === 'dictation' ? 'answer' : 'page-title');
  } else if (practising) {
    handlePracticeShortcut(event,key,target);
  }
}
function handlePracticeShortcut(event,key,target) {
  if (event.code === 'Space' && !target.closest('nav, a, summary') && (!target.closest('button') || target.dataset.action === 'flip')) {
    event.preventDefault();
    act(view === 'cards' && visit.cards.revealed ? 'phrase' : 'speak');
  } else if (key === 'enter' && view === 'cards' && !target.closest('button, a, summary')) {
    event.preventDefault();
    act('flip');
  } else if (key === 'arrowleft' || key === 'arrowright') {
    event.preventDefault();
    act(key === 'arrowleft' ? 'prev' : 'next');
  } else if (view === 'cards' && /^[1-4]$/.test(key)) {
    event.preventDefault();
    act('rate',{dataset:{rating:key}});
  } else if (view === 'dictation' && key === 'r' && visit.dictation.feedback) {
    event.preventDefault();
    retryDictation();
  }
}
document.addEventListener('keydown',handleShortcut);
for (const control of ['source','priority','category']) $(control).value = filter[control];
switchView(view);
