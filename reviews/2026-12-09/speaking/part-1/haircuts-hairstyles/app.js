(() => {
"use strict";
const DATA=window.HAIR_VOCAB||{items:[],images:{}};
const ITEMS=DATA.items||[];
const GROUPS=["全部分类",...Array.from(new Set(ITEMS.map(x=>x.group)))];
const STORE_KEY="iris-haircuts-hairstyles-20261209-v1";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let progress={};
try{progress=JSON.parse(localStorage.getItem(STORE_KEY)||"{}")||{}}catch(e){progress={}}
let state={tab:"cards",group:"全部分类",query:"",index:0,flipped:false,dictationChecked:false,dictationValue:"",rate:0.92,voice:"auto",autoSpeak:false,shuffle:false,deck:[]};
let voiceList=[];
function save(){try{localStorage.setItem(STORE_KEY,JSON.stringify(progress))}catch(e){}}
function getDeck(){
 let arr=ITEMS.filter(x=>(state.group==="全部分类"||x.group===state.group));
 const q=state.query.trim().toLowerCase();
 if(q)arr=arr.filter(x=>(x.term+" "+x.zh+" "+x.ipa+" "+x.note+" "+x.example+" "+x.group).toLowerCase().includes(q));
 if(state.shuffle)arr=arr.slice().sort(()=>Math.random()-.5);
 return arr;
}
function mastered(){return Object.values(progress).filter(v=>v===3||v===4).length}
function statsHtml(){return '<div class="stats"><div class="stat"><strong>'+ITEMS.length+'</strong><span>图片词条</span></div><div class="stat"><strong>'+mastered()+'</strong><span>已掌握</span></div><div class="stat"><strong>'+Object.keys(progress).length+'</strong><span>已复习</span></div></div>'}
function imageHtml(item,compact){
 const im=DATA.images[item.img]||{};
 const src=im.src||"";
 const credit=im.credit||"Wikimedia Commons";
 const source=im.source||"https://commons.wikimedia.org/";
 const license=im.license||"Source";
 const licenseUrl=im.licenseUrl||source;
 return '<figure class="photo '+(compact?"compact":"")+'"><img src="'+esc(src)+'" alt="'+esc(item.term)+' 图片示例" loading="lazy" onerror="this.closest(\'.photo\').classList.add(\'img-missing\')"><figcaption class="credit"><a href="'+esc(source)+'" target="_blank" rel="noopener">图片：'+esc(credit)+'</a> · <a href="'+esc(licenseUrl)+'" target="_blank" rel="noopener">'+esc(license)+'</a></figcaption></figure>';
}
function groupOptions(){return GROUPS.map(g=>'<option value="'+esc(g)+'" '+(state.group===g?"selected":"")+'>'+esc(g)+'</option>').join("")}
function toolbarHtml(){return '<div class="toolbar"><input id="search" type="search" placeholder="搜索英文、中文、音标或搭配…" value="'+esc(state.query)+'"><select id="group-filter">'+groupOptions()+'</select></div>'}
function updateShell(){
 const labels=[["cards","翻卡复习","F"],["dictation","默写复习","D"],["vocab","全部词汇","V"],["settings","学习设置","S"]];
 $("#app").innerHTML='<div class="shell"><aside class="sidebar"><div class="brand"><b>IELTS Vocabulary Lab</b><small>Speaking · Part 1</small></div><div class="side-label">STUDY MODULES</div><nav class="nav">'+labels.map(x=>'<button data-tab="'+x[0]+'" class="'+(state.tab===x[0]?"active":"")+'"><span>'+x[1]+'</span><span class="key">'+x[2]+'</span></button>').join("")+'</nav><div class="side-tip">图片词卡 · 英式音标 · 中译英默写<br>本页学习进度保存在当前浏览器。</div></aside><main class="main"><header class="hero"><div><div class="eyebrow">1209 · SPEAKING PART 1 VOCABULARY</div><h1>Haircuts &amp; Hairstyles</h1><p>理发与发型 · 从 hairdresser 延伸到发型、服务、工具和日常表达</p></div>'+statsHtml()+'</header><section id="view" class="view"></section><footer class="footer-note">图片来源与授权信息附在每张图片下方；图片由 Wikimedia Commons 提供。发音使用设备可用的英语语音，优先匹配 Google UK English Female 或 en-GB。学习进度仅保存在当前浏览器。</footer></main></div>';
 document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.tab)));
 renderView();
}
function switchTab(tab){state.tab=tab;state.index=0;state.flipped=false;state.dictationChecked=false;state.dictationValue="";updateShell()}
function attachFilters(){
 const s=$("#search"),g=$("#group-filter");
 if(s)s.addEventListener("input",e=>{const v=e.target.value,p=e.target.selectionStart;state.query=v;state.index=0;state.flipped=false;renderView();const n=$("#search");if(n){n.focus();try{n.setSelectionRange(p,p)}catch(err){}}});
 if(g)g.addEventListener("change",e=>{state.group=e.target.value;state.index=0;state.flipped=false;renderView()});
}
function currentDeck(){state.deck=getDeck();if(state.index>=state.deck.length)state.index=0;return state.deck}
function renderCards(){
 const deck=currentDeck();
 if(!deck.length){$("#view").innerHTML='<div class="empty">没有找到符合条件的词汇。试试其他关键词或分类。</div>'+toolbarHtml();attachFilters();return}
 const item=deck[state.index];
 const im=DATA.images[item.img]||{};
 const grade=progress[item.id]||0;
 const body=state.flipped
 ? '<div class="definition">'+esc(item.zh)+'</div><div class="tag">'+esc(item.pos)+'</div><div class="tag">'+esc(item.group)+'</div><div class="note">'+esc(item.note)+'</div><div class="example"><small>EXAMPLE</small><p>'+esc(item.example)+'</p></div>'
 : '<div class="term">'+esc(item.term)+'</div><div class="ipa">'+esc(item.ipa)+'</div><div class="tag">'+esc(item.pos)+'</div><div class="tag">'+esc(item.group)+'</div><p class="mini">先根据图片回忆含义，再翻卡核对。</p>';
 $("#view").innerHTML='<div class="view-head"><div><h2>翻卡复习</h2><p>Enter 翻卡 · Space 发音 · 1–4 标记熟练度 · ← / → 切换</p></div><div class="mini">'+(state.index+1)+' / '+deck.length+'</div></div>'+toolbarHtml()+'<div class="progress-line"><span style="width:'+((state.index+1)/deck.length*100)+'%"></span></div><div class="flash-layout"><article class="flashcard">'+imageHtml(item,false)+'<div class="flash-body"><div class="qnum">'+String(state.index+1).padStart(2,"0")+' / '+deck.length+' · '+esc(item.group)+'</div>'+body+'<div class="flash-actions"><button class="btn primary" id="flip">'+(state.flipped?"返回单词":"翻开释义")+' · Enter</button><button class="btn" id="speak">'+(state.flipped?"播放例句":"播放单词")+' · Space</button><button class="btn gold" id="next">下一张 →</button></div></div></article><aside class="flash-side"><h3>熟练度标记</h3><div class="grade-list">'+[[1,"Again","重来"],[2,"Hard","较难"],[3,"Good","掌握"],[4,"Easy","熟练"]].map(x=>'<button class="grade '+(grade===x[0]?"active":"")+'" data-grade="'+x[0]+'"><span>'+x[1]+'<small> · '+x[2]+'</small></span><kbd>'+x[0]+'</kbd></button>').join("")+'</div><div class="side-progress">本组已掌握：<strong>'+deck.filter(x=>progress[x.id]===3||progress[x.id]===4).length+'</strong> / '+deck.length+'<br>当前词条：<strong>'+(grade?["","Again","Hard","Good","Easy"][grade]:"未标记")+'</strong></div></aside></div><div class="nav-row"><button class="btn" id="prev">← 上一张</button><button class="btn" id="next-bottom">下一张 →</button></div>';
 attachFilters();
 $("#flip").onclick=()=>{state.flipped=!state.flipped;renderView();if(state.autoSpeak)speak(state.flipped?item.example:item.term)};
 $("#speak").onclick=()=>speak(state.flipped?item.example:item.term);
 $("#next").onclick=()=>move(1);$("#next-bottom").onclick=()=>move(1);$("#prev").onclick=()=>move(-1);
 document.querySelectorAll("[data-grade]").forEach(b=>b.onclick=()=>gradeItem(Number(b.dataset.grade)));
}
function move(delta){const deck=currentDeck();if(!deck.length)return;state.index=(state.index+delta+deck.length)%deck.length;state.flipped=false;renderView()}
function gradeItem(n){const deck=currentDeck();if(!deck.length)return;progress[deck[state.index].id]=n;save();state.flipped=false;move(1)}
function normalize(s){return String(s||"").toLowerCase().trim().replace(/[’']/g,"'").replace(/[^a-z0-9' -]/g,"").replace(/\s+/g," ").trim()}
function acceptedAnswers(item){return (item.accepted&&item.accepted.length?item.accepted:[item.term]).map(normalize)}
function checkDictation(){
 const deck=currentDeck();if(!deck.length)return;
 const item=deck[state.index],answer=normalize(state.dictationValue);
 state.dictationChecked=true;
 state.dictationCorrect=acceptedAnswers(item).includes(answer);
 if(state.dictationCorrect){progress[item.id]=Math.max(progress[item.id]||0,3);save()}
 renderView();
}
function renderDictation(){
 const deck=currentDeck();
 if(!deck.length){$("#view").innerHTML='<div class="empty">没有找到符合条件的词汇。</div>'+toolbarHtml();attachFilters();return}
 const item=deck[state.index];
 const result=state.dictationChecked?'<div class="result '+(state.dictationCorrect?"ok":"no")+'">'+(state.dictationCorrect?"正确，已标记为 Good。":"再记一次。正确表达："+esc(item.term))+'</div>':"";
 $("#view").innerHTML='<div class="view-head"><div><h2>默写复习</h2><p>根据中文释义和图片，默写英文单词或短语。按 Enter 检查。</p></div><div class="mini">'+(state.index+1)+' / '+deck.length+'</div></div>'+toolbarHtml()+'<div class="progress-line"><span style="width:'+((state.index+1)/deck.length*100)+'%"></span></div><article class="dictation-card">'+imageHtml(item,false)+'<div class="dictation-body"><div class="qnum">'+esc(item.group)+' · '+esc(item.pos)+'</div><div class="definition">'+esc(item.zh)+'</div><p class="mini">'+esc(item.note)+'</p><input class="dictation-input" id="dictation-answer" type="text" autocomplete="off" spellcheck="false" placeholder="在这里输入英文…" value="'+esc(state.dictationValue)+'" '+(state.dictationChecked?"disabled":"")+'> '+result+'<div class="flash-actions">'+(state.dictationChecked?'<button class="btn primary" id="dict-next">下一题 →</button><button class="btn" id="dict-retry">再写一次</button>':'<button class="btn primary" id="dict-check">检查答案 · Enter</button><button class="btn" id="dict-show">显示答案</button>')+'<button class="btn" id="dict-speak">播放发音</button></div></div></article>';
 attachFilters();
 const input=$("#dictation-answer");if(input)input.addEventListener("input",e=>state.dictationValue=e.target.value);
 const check=$("#dict-check");if(check)check.onclick=checkDictation;
 const show=$("#dict-show");if(show)show.onclick=()=>{state.dictationChecked=true;state.dictationCorrect=false;renderView()};
 const next=$("#dict-next");if(next)next.onclick=()=>{state.dictationValue="";state.dictationChecked=false;move(1)};
 const retry=$("#dict-retry");if(retry)retry.onclick=()=>{state.dictationValue="";state.dictationChecked=false;renderView();$("#dictation-answer")?.focus()};
 $("#dict-speak").onclick=()=>speak(item.term);
}
function renderVocab(){
 const deck=currentDeck();
 $("#view").innerHTML='<div class="view-head"><div><h2>全部词汇</h2><p>每个词条均配有对应图片、音标、中文释义和例句；可搜索、筛选并播放发音。</p></div><div class="mini">共 '+deck.length+' 条</div></div>'+toolbarHtml()+(deck.length?'<div class="vocab-grid">'+deck.map(item=>'<article class="vocab-card">'+imageHtml(item,true)+'<div class="vocab-card-body"><div class="term">'+esc(item.term)+'</div><div class="ipa">'+esc(item.ipa)+'</div><div class="tag">'+esc(item.group)+'</div><div class="definition">'+esc(item.zh)+'</div><div class="note">'+esc(item.note)+'</div><div class="example"><small>EXAMPLE</small><p>'+esc(item.example)+'</p></div><div class="flash-actions"><button class="btn soft" data-play="'+item.id+'">播放发音</button><button class="btn" data-review="'+item.id+'">去翻卡</button></div></div></article>').join("")+'</div>':'<div class="empty">没有找到符合条件的词汇。</div>');
 attachFilters();
 document.querySelectorAll("[data-play]").forEach(b=>b.onclick=()=>{const item=ITEMS.find(x=>x.id===b.dataset.play);if(item)speak(item.term)});
 document.querySelectorAll("[data-review]").forEach(b=>b.onclick=()=>{const id=b.dataset.review;state.tab="cards";state.group="全部分类";state.query="";state.index=Math.max(0,ITEMS.findIndex(x=>x.id===id));state.flipped=false;updateShell()});
}
function renderSettings(){
 $("#view").innerHTML='<div class="view-head"><div><h2>学习设置</h2><p>调整发音、复习方式和本地学习进度。</p></div></div><div class="setting-grid"><section class="setting-card"><h3>英语发音</h3><label class="setting-control">语音选择<select id="voice-select"><option value="auto">自动选择 · 优先 Google UK English Female</option>'+voiceList.map(v=>'<option value="'+esc(v.name)+'" '+(state.voice===v.name?"selected":"")+'>'+esc(v.name+' · '+v.lang)+'</option>').join("")+'</select></label><label class="setting-control">语速 <strong id="rate-value">'+state.rate.toFixed(2)+'</strong><input id="rate" type="range" min="0.65" max="1.15" step="0.05" value="'+state.rate+'"></label><button class="btn primary" id="voice-test">试听英语发音</button><p class="mini">如果列表中没有 Google UK English Female，将自动使用设备提供的 en-GB 英语声音。</p></section><section class="setting-card"><h3>复习方式</h3><label class="switch-row"><input id="auto-speak" type="checkbox" '+(state.autoSpeak?"checked":"")+'> 翻卡后自动朗读</label><label class="switch-row"><input id="shuffle" type="checkbox" '+(state.shuffle?"checked":"")+'> 随机排列词卡</label><label class="setting-control">默认复习分类<select id="default-group">'+groupOptions()+'</select></label><p class="mini">当前词库 '+ITEMS.length+' 条，每条都有图片。随机模式会在切换模块时重新排列。</p></section><section class="setting-card"><h3>快捷键</h3><table class="shortcut-table"><tr><td><kbd>Enter</kbd></td><td>翻开词卡 / 检查默写</td></tr><tr><td><kbd>Space</kbd></td><td>播放当前单词或例句</td></tr><tr><td><kbd>1–4</kbd></td><td>Again / Hard / Good / Easy</td></tr><tr><td><kbd>← / →</kbd></td><td>上一张 / 下一张</td></tr><tr><td><kbd>F</kbd> <kbd>D</kbd> <kbd>V</kbd> <kbd>S</kbd></td><td>翻卡 / 默写 / 词库 / 设置</td></tr><tr><td><kbd>/</kbd></td><td>聚焦搜索框</td></tr><tr><td><kbd>Esc</kbd></td><td>退出输入框</td></tr></table></section><section class="setting-card"><h3>学习进度</h3><p>已标记 '+Object.keys(progress).length+' 条；已掌握 '+mastered()+' 条。</p><p class="mini">进度只保存在当前浏览器，不会上传。清除浏览器网站数据后，进度可能丢失。</p><button class="btn gold" id="reset-progress">重置本页学习进度</button></section></div><div class="notice">图片由 Wikimedia Commons 提供；每张图片均在图片下方标注作者、来源页面和许可信息。发音效果取决于浏览器和操作系统中已安装的语音。</div>';
 const vs=$("#voice-select");if(vs)vs.onchange=e=>state.voice=e.target.value;
 const rate=$("#rate");if(rate)rate.oninput=e=>{state.rate=Number(e.target.value);$("#rate-value").textContent=state.rate.toFixed(2)};
 const auto=$("#auto-speak");if(auto)auto.onchange=e=>state.autoSpeak=e.target.checked;
 const sh=$("#shuffle");if(sh)sh.onchange=e=>state.shuffle=e.target.checked;
 const dg=$("#default-group");if(dg)dg.onchange=e=>state.group=e.target.value;
 $("#voice-test").onclick=()=>speak("I usually go to a hair salon near my home.");
 $("#reset-progress").onclick=()=>{if(confirm("确定重置本页所有词汇的熟练度记录吗？")){progress={};save();updateShell()}};
}
function renderView(){
 if(state.tab==="cards")renderCards();
 else if(state.tab==="dictation")renderDictation();
 else if(state.tab==="vocab")renderVocab();
 else renderSettings();
}
function populateVoices(){
 if(!("speechSynthesis" in window))return;
 voiceList=window.speechSynthesis.getVoices().filter(v=>/^en(-|_)/i.test(v.lang));
 if(state.voice==="auto"){
  const preferred=voiceList.find(v=>/Google UK English Female/i.test(v.name))||voiceList.find(v=>/^en-GB/i.test(v.lang));
  if(preferred)state.voice="auto";
 }
 if(state.tab==="settings")renderSettings();
}
function speak(text){
 if(!("speechSynthesis" in window)){alert("当前浏览器不支持语音朗读。");return}
 window.speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(String(text||""));
 const voices=window.speechSynthesis.getVoices();
 let v=state.voice==="auto"?(voices.find(x=>/Google UK English Female/i.test(x.name))||voices.find(x=>/^en-GB/i.test(x.lang))||voices.find(x=>/^en/i.test(x.lang))):voices.find(x=>x.name===state.voice);
 if(v)u.voice=v;
 u.lang=v?v.lang:"en-GB";u.rate=state.rate;u.pitch=1;
 window.speechSynthesis.speak(u);
}
function keyHandler(e){
 const t=e.target,typing=t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable);
 if(e.key==="Escape"&&typing){t.blur();return}
 if(typing)return;
 const k=e.key.toLowerCase();
 if(k==="f"){switchTab("cards");return}
 if(k==="d"){switchTab("dictation");return}
 if(k==="v"){switchTab("vocab");return}
 if(k==="s"){switchTab("settings");return}
 if(k==="/" ){e.preventDefault();const s=$("#search");if(s)s.focus();return}
 if(state.tab==="cards"){
  if(e.key==="Enter"){e.preventDefault();state.flipped=!state.flipped;renderView();if(state.autoSpeak){const deck=currentDeck(),item=deck[state.index];if(item)speak(state.flipped?item.example:item.term)}return}
  if(e.key===" "){e.preventDefault();const deck=currentDeck(),item=deck[state.index];if(item)speak(state.flipped?item.example:item.term);return}
  if(e.key==="ArrowRight"){move(1);return}
  if(e.key==="ArrowLeft"){move(-1);return}
  if(["1","2","3","4"].includes(e.key)){gradeItem(Number(e.key));return}
 }
 if(state.tab==="dictation"&&e.key==="Enter"){e.preventDefault();if(!state.dictationChecked)checkDictation();else{state.dictationValue="";state.dictationChecked=false;move(1)}}
}
document.addEventListener("keydown",keyHandler);
updateShell();
if("speechSynthesis" in window){populateVoices();window.speechSynthesis.onvoiceschanged=populateVoices}
})();