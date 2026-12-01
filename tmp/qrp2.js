/* QR-PLAYER v0.1 — QuantumRecall.tv website player (hosted HLS from the shared TV feed + YouTube Live tab) */
(function(){
'use strict';
var VERSION='0.5.0';
var STORE_RE=/^https:\/\/(apps\.apple\.com|channelstore\.roku\.com|play\.google\.com|(www\.)?amazon\.com)\//;
var HLS_URL='https://cdn.jsdelivr.net/npm/hls.js@1.5.17/dist/hls.min.js';
var YT_CHANNEL='UC3yjQC-tw24TmF464qZc-ZA';
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var ICON={
 play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
 back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V2L7 6l5 4V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/><text x="12" y="16" font-size="6.5" text-anchor="middle" fill="currentColor" font-family="sans-serif" font-weight="700">10</text></svg>',
 fwd:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V2l5 4-5 4V7a6 6 0 1 0 6 6h2a8 8 0 1 1-8-8z"/><text x="12" y="16" font-size="6.5" text-anchor="middle" fill="currentColor" font-family="sans-serif" font-weight="700">30</text></svg>',
 vol:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
 mute:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm18.6 6.2L20.2 16.6 17.6 14l-2.6 2.6-1.4-1.4 2.6-2.6-2.6-2.6 1.4-1.4 2.6 2.6 2.6-2.6 1.4 1.4-2.6 2.6z"/></svg>',
 cc:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-8 7H9.5v-.5h-2v3h2V13H11v1a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1zm7 0h-1.5v-.5h-2v3h2V13H18v1a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1z"/></svg>',
 share:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 16a3 3 0 0 0-2.4 1.2l-6.7-3.4a3 3 0 0 0 0-1.6l6.7-3.4A3 3 0 1 0 15 7c0 .3 0 .5.1.8L8.4 11.2a3 3 0 1 0 0 3.6l6.7 3.4-.1.8a3 3 0 1 0 3-3z"/></svg>',
 chap:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h2v2H3zm4 0h14v2H7zM3 11h2v2H3zm4 0h14v2H7zM3 17h2v2H3zm4 0h14v2H7z"/></svg>',
 close:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3 6.3-6.3z"/></svg>',
 up:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v2H7.4l5.3 5.3-1.4 1.4L6 7.4V11H4zm16 16h-7v-2h3.6l-5.3-5.3 1.4-1.4 5.3 5.3V13h2z"/></svg>',
 cast:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 18v3h3a3 3 0 0 0-3-3zm0-4v2a5 5 0 0 1 5 5h2a7 7 0 0 0-7-7zm0-4v2a9 9 0 0 1 9 9h2A11 11 0 0 0 1 10zm20-7H3a2 2 0 0 0-2 2v3h2V5h18v14h-7v2h7a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/></svg>',
 air:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 22h12l-6-6-6 6zM21 3H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4v-2H3V5h18v12h-4v2h4a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/></svg>',
 fs:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>',
 refresh:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>'
};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fmt(t){t=Math.max(0,Math.floor(t||0));var h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s).padStart(2,'0')}
function dur(s){s=+s||0;var h=Math.floor(s/3600),m=Math.round(s%3600/60);return h?h+'h '+m+'m':m+'m'}
function niceDate(d){try{var x=new Date(d+'T12:00:00');return x.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}catch(e){return d}}
function uuid(){try{return crypto.randomUUID()}catch(e){return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0;return (c=='x'?r:(r&3|8)).toString(16)})}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
var SESSION=ss('qrp_sid')||(function(){var id=uuid();ss('qrp_sid',id);return id})();
var hlsLoading=null;
function loadHls(){if(window.Hls)return Promise.resolve(window.Hls);if(hlsLoading)return hlsLoading;hlsLoading=new Promise(function(res,rej){var s=document.createElement('script');s.src=HLS_URL;s.async=true;s.crossOrigin='anonymous';s.onload=function(){res(window.Hls)};s.onerror=rej;document.head.appendChild(s)});return hlsLoading}

function Player(root){
 var C={feed:root.dataset.feed,promos:root.dataset.promos||'',poster:root.dataset.poster||'',posterAlt:root.dataset.posterAlt||'',posterKicker:root.dataset.posterKicker||'Latest episode',source:root.dataset.source||'homepage_player',start:root.dataset.episode||'',analytics:root.dataset.analytics||'',logo:root.dataset.logo||'',target:root.dataset.target||'website_homepage_player'};
 var S={ch:{},pendingSeek:0,miniOff:false,eps:[],promos:[],ins:null,cur:null,started:false,hls:null,tab:'episodes',mode:'episodes',lists:{episodes:[],clips:[]},feedUpdated:null,etag:null,seeking:false,waiting:false,lastTick:0,watchMs:0,lastFlush:0,yt:null,ytTimer:null,liveMs:0,fired:{}};
 root.classList.add('qrp');if(!root.id&&!document.getElementById('qr-player'))root.id='qr-player';root.setAttribute('role','region');root.setAttribute('aria-label','Quantum Recall video player');
 root.innerHTML=
 '<div class="qrp-bar"><div class="qrp-tabs" role="tablist" aria-label="Player">'+
  '<button class="qrp-tab" role="tab" aria-selected="true" data-tab="episodes">Episodes</button>'+
  '<button class="qrp-tab" role="tab" aria-selected="false" data-tab="clips">Clips</button>'+
  '<button class="qrp-tab" role="tab" aria-selected="false" data-tab="live"><span class="dot"></span>Live</button></div>'+
  '<div class="qrp-brand">'+(C.logo?'<img src="'+esc(C.logo)+'" alt="QuantumRecall.tv" width="160" height="15">':'')+'</div>'+
  '<button class="qrp-refresh" type="button" aria-label="Refresh episodes" title="Refresh episodes">'+ICON.refresh+'</button></div>'+
 '<div class="qrp-stage">'+
  '<video playsinline preload="none" x-webkit-airplay="allow" aria-label="Episode video"></video>'+
  '<div class="qrp-poster" role="button" tabindex="-1" aria-hidden="true"><div class="bk"></div><img alt=""></div>'+
  '<div class="qrp-meta"><div class="qrp-kick"></div><div class="qrp-title"></div></div>'+
  '<button class="qrp-play" type="button" aria-label="Play">'+ICON.play+'</button>'+
  '<div class="qrp-spin" aria-hidden="true"></div>'+
  '<div class="qrp-msg" role="alert"><div><b class="m1"></b><p class="m2"></p></div></div>'+
  '<div class="qrp-ctl"><div class="qrp-chapnow" aria-live="off"></div><div class="qrp-seekwrap"><input class="qrp-range qrp-seek" type="range" min="0" max="1000" step="1" value="0" aria-label="Seek"><div class="qrp-marks" aria-hidden="true"></div><div class="qrp-tip" aria-hidden="true"></div></div>'+
   '<div class="qrp-row"><button class="qrp-btn b-play" type="button" aria-label="Play">'+ICON.play+'</button>'+
   '<button class="qrp-btn b-back" type="button" aria-label="Back 10 seconds">'+ICON.back+'</button>'+
   '<button class="qrp-btn b-fwd" type="button" aria-label="Forward 30 seconds">'+ICON.fwd+'</button>'+
   '<button class="qrp-btn b-mute" type="button" aria-label="Mute">'+ICON.vol+'</button>'+
   '<input class="qrp-range qrp-vol" type="range" min="0" max="1" step="0.05" value="1" aria-label="Volume">'+
   '<span class="qrp-time" aria-live="off">0:00 / 0:00</span><span class="qrp-sp"></span>'+
   '<button class="qrp-btn b-speed" type="button" aria-label="Playback speed 1×" title="Playback speed">1×</button>'+
   '<button class="qrp-btn b-chap" type="button" aria-label="Chapters" aria-expanded="false" title="Chapters" hidden>'+ICON.chap+'</button>'+
   '<button class="qrp-btn b-share" type="button" aria-label="Share this moment" aria-expanded="false" title="Share this moment">'+ICON.share+'</button>'+
   '<button class="qrp-btn b-cc" type="button" aria-label="Captions" aria-pressed="false" hidden>'+ICON.cc+'</button>'+
   '<button class="qrp-btn b-air" type="button" aria-label="AirPlay" title="AirPlay" hidden>'+ICON.air+'</button>'+
   '<button class="qrp-btn b-cast" type="button" aria-label="Cast to TV" title="Cast to TV" hidden>'+ICON.cast+'</button>'+
   '<button class="qrp-btn b-fs" type="button" aria-label="Full screen">'+ICON.fs+'</button></div></div>'+
  '<div class="qrp-chlist" role="dialog" aria-label="Chapters" hidden><div class="hd"><b>Chapters</b><button class="qrp-btn b-chclose" type="button" aria-label="Close chapters">'+ICON.close+'</button></div><ol></ol></div>'+
  '<div class="qrp-sharebox" role="dialog" aria-label="Share this moment" hidden><div class="hd"><b>Share</b><button class="qrp-btn b-shclose" type="button" aria-label="Close share">'+ICON.close+'</button></div>'+
   '<label class="chk"><input type="checkbox"> Start at <span class="at">0:00</span></label>'+
   '<div class="lnk"><input type="text" readonly aria-label="Link to share"><button class="b-copy" type="button">Copy link</button></div>'+
   '<div class="sns"><a class="sn x" target="_blank" rel="noopener">X</a><a class="sn fb" target="_blank" rel="noopener">Facebook</a><a class="sn em">Email</a><button class="sn b-native" type="button" hidden>More…</button></div></div>'+
  '<div class="qrp-resume" hidden><span></span><button type="button">Start over</button></div>'+
  '<div class="qrp-minibar"><button class="qrp-btn b-miniup" type="button" aria-label="Back to player" title="Back to player">'+ICON.up+'</button><button class="qrp-btn b-miniclose" type="button" aria-label="Close mini player" title="Close">'+ICON.close+'</button></div>'+
  '<div class="qrp-live" role="tabpanel" aria-label="Live"></div>'+
 '</div>'+
 '<div class="qrp-railhead"><h4>All <span>Episodes</span></h4><small class="qrp-count"></small></div>'+
 '<div class="qrp-railwrap"><button class="qrp-arr l" type="button" aria-label="Scroll episodes left" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 4 6 12l10 8z"/></svg></button><div class="qrp-rail" role="list" aria-label="Episodes"></div><button class="qrp-arr r" type="button" aria-label="Scroll episodes right" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l10 8-10 8z"/></svg></button></div>'+
 '<div class="qrp-toast" role="status"></div><span class="qrp-sr" aria-live="polite"></span>';
 var $=function(s){return root.querySelector(s)};
 var v=$('video'),poster=$('.qrp-poster'),pimg=poster.querySelector('img'),pbk=poster.querySelector('.bk'),playBig=$('.qrp-play'),seek=$('.qrp-seek'),vol=$('.qrp-vol'),timeEl=$('.qrp-time'),rail=$('.qrp-rail'),live=$('.qrp-live'),msg=$('.qrp-msg'),sr=$('.qrp-sr');
 var arL=$('.qrp-arr.l'),arR=$('.qrp-arr.r');
 function arrows(){var m=rail.scrollWidth-rail.clientWidth;arL.hidden=rail.scrollLeft<=24;arR.hidden=m<=24||rail.scrollLeft>=m-24}
 function nudge(d){rail.scrollBy({left:d*Math.max(200,rail.clientWidth*.8),behavior:'smooth'})}
 arL.addEventListener('click',function(){nudge(-1)});arR.addEventListener('click',function(){nudge(1)});
 rail.addEventListener('scroll',arrows,{passive:true});window.addEventListener('resize',arrows);
 if(window.MutationObserver)new MutationObserver(function(){setTimeout(arrows,60)}).observe(rail,{childList:true});setTimeout(arrows,400);

 /* ---------- analytics (soft-fail) ---------- */
 function track(ev,p){if(!C.analytics)return;try{var e=Object.assign({schema:'qr.playback.v1',event:ev,ts:new Date().toISOString(),platform:'website',session_id:SESSION,source:C.source,player_version:VERSION,tab:S.tab,page:location.pathname},p||{});
  if(S.cur&&!('episode_id' in e)&&ev.indexOf('promo')!==0&&ev.indexOf('live')!==0){e.episode_id=S.cur.id;e.show_id=S.cur.show;e.stream_id=S.cur.streamId;e.duration_sec=Math.round(S.cur.durationSec||v.duration||0);e.position_sec=Math.round(v.currentTime||0)}
  var body=JSON.stringify(e);if(navigator.sendBeacon&&navigator.sendBeacon(C.analytics,new Blob([body],{type:'text/plain'})))return;fetch(C.analytics,{method:'POST',body:body,keepalive:true,mode:'no-cors',headers:{'content-type':'text/plain'}}).catch(function(){})}catch(err){}}
 function once(key){var k='qrp_f_'+key;if(S.fired[k]||ss(k))return false;S.fired[k]=1;ss(k,'1');return true}
 function flushWatch(force){if(S.watchMs>=1000&&(force||S.watchMs>=15000)){track('watch_time',{ms:Math.round(S.watchMs)});S.watchMs=0}}
 track('player_impression');

 /* ---------- feed ---------- */
 function normalize(feed){var out=[];(feed.shows||[]).forEach(function(sh){if(sh.id!=='quantum-recall')return;(sh.episodes||[]).forEach(function(e){if(e.streamFormat!=='hls'||!e.videoUrl)return;out.push({id:e.id,show:sh.id,title:e.title,desc:e.shortDescription||'',date:e.releaseDate||'',thumb:e.thumbnailUrl||e.heroUrl||'',hero:e.heroUrl||e.thumbnailUrl||'',url:e.videoUrl,durationSec:+e.durationSec||0,streamId:e.streamId||'',captions:e.captionsUrl||'',webUrl:e.webUrl||'',bif:e.bifUrlHD||''})})});
  out.sort(byDate);return out}
 function byDate(a,b){return a.date<b.date?1:a.date>b.date?-1:(a.id<b.id?1:a.id>b.id?-1:0)}
 function normClips(feed){var out=[];(feed.clips||[]).forEach(function(e){if(e.streamFormat!=='hls'||!e.videoUrl)return;out.push({id:e.id,show:'clips',clip:true,title:e.title,desc:e.shortDescription||'',date:e.releaseDate||'',thumb:e.thumbnailUrl||e.heroUrl||'',hero:e.heroUrl||e.thumbnailUrl||'',url:e.videoUrl,durationSec:+e.durationSec||0,streamId:e.streamId||'',captions:e.captionsUrl||'',webUrl:e.webUrl||'',bif:e.bifUrlHD||''})});
  out.sort(byDate);return out}
 function listOf(e){return e&&e.clip?S.lists.clips:S.lists.episodes}
 function noun(n){return S.mode==='clips'?(n===1?'clip':'clips'):(n===1?'episode':'episodes')}
 function setMode(m){S.mode=m;S.eps=S.lists[m]||[];var h=$('.qrp-railhead h4');if(h)h.innerHTML='All <span>'+(m==='clips'?'Clips':'Episodes')+'</span>';rail.setAttribute('aria-label',m==='clips'?'Clips':'Episodes');arL.setAttribute('aria-label','Scroll '+noun(2)+' left');arR.setAttribute('aria-label','Scroll '+noun(2)+' right');root.classList.toggle('mode-clips',m==='clips')}
 function loadFeed(force){var key='qrp_feed_v1',cached=null;try{cached=JSON.parse(ss(key)||'null')}catch(e){}
  if(!force&&cached&&Date.now()-cached.t<180000)return Promise.resolve(cached.f);
  return fetch(C.feed,{mode:'cors',cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error('feed '+r.status);return r.json()}).then(function(f){try{ss(key,JSON.stringify({t:Date.now(),f:f}))}catch(e){}return f})}
 function loadPromos(){if(!C.promos)return Promise.resolve(null);if(C.promos.charAt(0)==='#'){try{var el=document.querySelector(C.promos);return Promise.resolve(el?JSON.parse(el.textContent):null)}catch(e){return Promise.resolve(null)}}return fetch(C.promos,{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})}
 function promoOk(p){var now=new Date();if(!p||p.enabled!==true||p.status!=='live')return false;if(p.targets&&p.targets.indexOf(C.target)<0)return false;if(p.validFrom&&new Date(p.validFrom)>now)return false;if(p.validTo&&new Date(p.validTo)<now)return false;if(!p.imageUrl||/^PENDING/i.test(p.imageUrl))return false;if(p.layout==='quad'){p.stores=(p.stores||[]).filter(function(x){return x&&x.storeUrlStatus==='validated'&&STORE_RE.test(x.storeUrl||'')});return p.stores.length>0}return true}

 /* ---------- rail ---------- */
 function renderRail(){var latest=S.lists.episodes[0]&&S.lists.episodes[0].id,seenLatest=ls('qrp_seen_latest');var html='',n=0,ins=S.ins||{},every=Math.max(2,ins.everyNEpisodes||4),off=ins.startOffset||2,max=ins.maxPerViewportSession||2,used=0,pi=0,lastPromo=-9;
  S.eps.forEach(function(e,i){
   if(S.promos.length&&used<max&&i>=off&&(i-off)%every===0&&!(ins.avoidBackToBack&&i-lastPromo<2)){var p=S.promos[pi%S.promos.length];pi++;used++;lastPromo=i;html+=promoCard(p,i+used)}
   var isNew=S.mode==='episodes'&&e.id===latest&&seenLatest&&seenLatest!==latest;
   html+='<button class="qrp-card" type="button" role="listitem" data-id="'+esc(e.id)+'" aria-current="'+(S.cur&&S.cur.id===e.id)+'"><div class="th"><img src="'+esc(e.thumb)+'" alt="" loading="lazy" decoding="async" width="320" height="180">'+(isNew?'<span class="new">NEW</span>':(i===0?'<span class="now">LATEST</span>':''))+'<span class="dur">'+(e.clip?fmt(e.durationSec):dur(e.durationSec))+'</span>'+cardProg(e)+'</div><div class="tx"><b>'+esc(e.title)+'</b><small>'+cardSub(e)+'</small></div></button>'});
  rail.innerHTML=html||'<div class="qrp-empty">'+(S.mode==='clips'?'Clips':'Episodes')+' are on their way. Check back soon.</div>';
  $('.qrp-count').textContent=S.eps.length?S.eps.length+' '+noun(S.eps.length):'';
  observePromos()}
 function promoCard(p,pos){if(p.layout==='quad')return quadCard(p,pos);var url=p.storeUrlStatus==='validated'&&STORE_RE.test(p.storeUrl||'')?p.storeUrl:'';
  var inner='<div class="th"><img src="'+esc(p.imageUrl)+'" alt="'+esc(p.alt||'')+'" loading="lazy" decoding="async" width="320" height="180" onerror="this.closest(\'.qrp-card\').remove()"><span class="tag">ON YOUR TV</span></div><div class="tx"><b>'+esc(p.headline||'')+'</b><small>'+esc(url?(p.cta||'Get the app'):'Coming soon')+(url?' ↗':'')+'</small></div>';
  return url?'<a class="qrp-card promo" role="listitem" href="'+esc(url)+'" target="_blank" rel="noopener" data-promo="'+esc(p.id)+'" data-plat="'+esc((p.platforms||[]).join(','))+'" data-pos="'+pos+'" data-status="'+esc(p.storeUrlStatus)+'">'+inner+'</a>':'<div class="qrp-card promo teaser" role="listitem" data-promo="'+esc(p.id)+'" data-plat="'+esc((p.platforms||[]).join(','))+'" data-pos="'+pos+'" data-status="'+esc(p.storeUrlStatus)+'">'+inner+'</div>'}
 /* one tile split into store areas (e.g. Apple TV / Roku / Google TV / Fire TV); each area links to its own store */
 function quadCard(p,pos){var areas=(p.stores||[]).map(function(x,i){return '<a class="qa" href="'+esc(x.storeUrl)+'" target="_blank" rel="noopener" style="grid-area:'+esc(x.area||('a'+i))+'" data-promo="'+esc(p.id)+'" data-plat="'+esc(x.platform||'')+'" data-pos="'+pos+'" data-status="validated" aria-label="'+esc(x.label||('Get the app on '+(x.platform||'your TV')))+'"></a>'}).join('');
  return '<div class="qrp-card promo quad" role="listitem"><div class="th"><img src="'+esc(p.imageUrl)+'" alt="'+esc(p.alt||'')+'" loading="lazy" decoding="async" width="320" height="180" onerror="this.closest(\'.qrp-card\').remove()"><span class="tag">ON YOUR TV</span><div class="qmap" style="grid-template-areas:'+esc(p.gridAreas||'"tl tr" "bl br"')+'">'+areas+'</div></div><div class="tx"><b>'+esc(p.headline||'')+'</b><small>'+esc(p.cta||'Pick your TV')+' ↗</small></div></div>'}
 var io=null;function observePromos(){if(!('IntersectionObserver' in window))return;if(io)io.disconnect();var timers={};io=new IntersectionObserver(function(es){es.forEach(function(en){var el=en.target,id=el.dataset.promo;if(en.isIntersecting&&en.intersectionRatio>=.5){timers[id]=setTimeout(function(){if(once('pi_'+id))track('promo_impression',{promo_id:id,promo_platform:el.dataset.plat,position_in_rail:+el.dataset.pos,storeUrlStatus:el.dataset.status})},1000)}else{clearTimeout(timers[id])}})},{threshold:[0,.5]});rail.querySelectorAll('[data-promo]').forEach(function(el){io.observe(el)})}
 rail.addEventListener('click',function(ev){var pr=ev.target.closest('[data-promo]');if(pr){if(pr.tagName==='A')track('promo_click',{promo_id:pr.dataset.promo,promo_platform:pr.dataset.plat,position_in_rail:+pr.dataset.pos,storeUrlStatus:pr.dataset.status});return}
  var c=ev.target.closest('.qrp-card[data-id]');if(!c)return;var e=S.eps.filter(function(x){return x.id===c.dataset.id})[0];if(!e)return;if(S.tab==='live')setTab(S.mode);select(e,true)});

 /* ---------- selection / poster ---------- */
 function setPoster(src,alt,wide){pimg.src=src;pimg.alt=alt||'';pbk.style.backgroundImage='url("'+src.replace(/"/g,'%22')+'")';poster.classList.toggle('wide',!!wide)}
 function select(e,play){var changing=!S.cur||S.cur.id!==e.id;if(changing){flushWatch(true);teardown();S.cur=e;tip.classList.remove('has-pv','on');pvImg.removeAttribute('src');S.started=false;S.pendingSeek=0;hideResume();loadChapters(e);root.classList.remove('playing-ui','paused');poster.style.display='';playBig.style.display='';
   $('.qrp-kick').textContent=e===listOf(e)[0]?(e.clip?'Latest clip · ':'Latest episode · ')+niceDate(e.date):(e.clip?'Clip · ':'')+niceDate(e.date);$('.qrp-title').textContent=e.title;
   if(play||!C.poster)setPoster(e.hero,e.title,true);else setPoster(C.poster,C.posterAlt,false);
   rail.querySelectorAll('.qrp-card[data-id]').forEach(function(c){c.setAttribute('aria-current',String(c.dataset.id===e.id))});sr.textContent='Selected: '+e.title}
  if(play)start()}
 function teardown(){try{v.pause()}catch(e){}if(S.hls){S.hls.destroy();S.hls=null}v.removeAttribute('src');try{v.load()}catch(e){}[].slice.call(v.querySelectorAll('track')).forEach(function(t){t.remove()});$('.b-cc').hidden=true;hideMsg()}
 function showMsg(a,b){msg.querySelector('.m1').textContent=a;msg.querySelector('.m2').textContent=b||'';msg.classList.add('on')}
 function hideMsg(){msg.classList.remove('on')}

 /* ---------- playback ---------- */
 function attach(e){return new Promise(function(res,rej){
  if(e.captions){var t=document.createElement('track');t.kind='captions';t.label='English';t.srclang='en';t.src=e.captions;v.appendChild(t);$('.b-cc').hidden=false}
  v.crossOrigin='anonymous';var nativeOk=!!v.canPlayType('application/vnd.apple.mpegurl');
  var isSafari=/^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
  var hasMSE=!!(window.MediaSource||window.ManagedMediaSource);
  if(nativeOk&&(isSafari||!hasMSE)){v.src=e.url;res();return}
  loadHls().then(function(Hls){if(!Hls||!Hls.isSupported()){if(nativeOk){v.src=e.url;res()}else rej(new Error('HLS not supported'));return}
   var h=new Hls({startPosition:S.pendingSeek>0?S.pendingSeek:-1,capLevelToPlayerSize:true,maxBufferLength:30,maxMaxBufferLength:60,startLevel:-1});S.hls=h;h.loadSource(e.url);h.attachMedia(v);
   h.on(Hls.Events.ERROR,function(_,d){if(!d.fatal)return;if(d.type===Hls.ErrorTypes.NETWORK_ERROR&&!S._retried){S._retried=1;h.startLoad();return}if(d.type===Hls.ErrorTypes.MEDIA_ERROR&&!S._recovered){S._recovered=1;h.recoverMediaError();return}track('error',{code:String(d.type),message:String(d.details).slice(0,120)});showMsg('This episode won’t play right now.','Please try again in a moment, or pick another episode.')});
   res()},function(){if(nativeOk){v.src=e.url;res()}else{rej(new Error('hls.js failed to load'))}})})}
 function start(){if(!S.cur)return;if(S.tab==='live')setTab(S.mode);
  if(castSession()){castLoad(S.cur,0);return}
  if(!S.started){if(!S.pendingSeek){var sv=posGet(S.cur.id);if(sv&&!sv.done&&sv.t>30&&(!sv.d||sv.t<sv.d-60)){S.pendingSeek=sv.t;showResume(sv.t)}}S.started=true;S._retried=0;S._recovered=0;poster.style.display='none';playBig.style.display='none';root.classList.add('playing-ui','buffering');
   attach(S.cur).then(function(){var p=v.play();if(p&&p.catch)p.catch(function(){root.classList.remove('buffering');root.classList.add('paused')})},function(){root.classList.remove('buffering');track('error',{code:'unsupported'});showMsg('Your browser can’t play this video.','Try Safari, Chrome, Edge or Firefox.')})}
  else{var p=v.play();if(p&&p.catch)p.catch(function(){})}}
 function toggle(){if(!S.started||v.paused)start();else v.pause()}
 playBig.addEventListener('click',function(){if(!S.started&&S.cur&&pimg.src.indexOf(S.cur.hero)<0)setPoster(S.cur.hero,S.cur.title,true);start()});
 poster.addEventListener('click',function(){start()});
 $('.b-play').addEventListener('click',toggle);
 $('.b-back').addEventListener('click',function(){v.currentTime=Math.max(0,v.currentTime-10)});
 $('.b-fwd').addEventListener('click',function(){v.currentTime=Math.min(v.duration||1e9,v.currentTime+30)});
 $('.b-mute').addEventListener('click',function(){v.muted=!v.muted});
 vol.addEventListener('input',function(){v.volume=+vol.value;v.muted=+vol.value===0;vol.style.setProperty('--p',vol.value*100+'%')});vol.style.setProperty('--p','100%');
 seek.addEventListener('input',function(){S.seeking=true;var d=v.duration||S.cur&&S.cur.durationSec||0;timeEl.textContent=fmt(seek.value/1000*d)+' / '+fmt(d);seek.style.setProperty('--p',seek.value/10+'%')});
 seek.addEventListener('change',function(){var d=v.duration||0;if(d)v.currentTime=seek.value/1000*d;S.seeking=false});
 $('.b-cc').addEventListener('click',function(){var t=v.textTracks&&v.textTracks[0];if(!t)return;var on=t.mode!=='showing';t.mode=on?'showing':'hidden';this.setAttribute('aria-pressed',String(on))});
 var fsBtn=$('.b-fs');fsBtn.addEventListener('click',function(){track('fullscreen_request');var fsEl=document.fullscreenElement||document.webkitFullscreenElement;if(fsEl){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
  if(root.requestFullscreen)root.requestFullscreen().catch(function(){});else if(root.webkitRequestFullscreen)root.webkitRequestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()});
 ['fullscreenchange','webkitfullscreenchange'].forEach(function(n){document.addEventListener(n,function(){if(document.fullscreenElement===root||document.webkitFullscreenElement===root)track('fullscreen_success')})});
 v.addEventListener('webkitbeginfullscreen',function(){track('fullscreen_success')});
 if(window.WebKitPlaybackTargetAvailabilityEvent){$('.b-air').hidden=false;
  $('.b-air').addEventListener('click',function(){track('airplay_request');try{v.webkitShowPlaybackTargetPicker()}catch(e){}});
  v.addEventListener('webkitcurrentplaybacktargetiswirelesschanged',function(){if(v.webkitCurrentPlaybackTargetIsWireless)track('airplay_success')})}
 /* ---------- Google Cast (Chromecast / Google TV / Cast-enabled TVs) ---------- */
 var castBtn=$('.b-cast');
 function castCtx(){try{return window.cast&&cast.framework?cast.framework.CastContext.getInstance():null}catch(e){return null}}
 function castSession(){var c=castCtx();return c?c.getCurrentSession():null}
 function castLoad(e,at){var ss=castSession();if(!ss||!e)return;
  var mi=new chrome.cast.media.MediaInfo(e.url,'application/x-mpegURL');mi.streamType=chrome.cast.media.StreamType.BUFFERED;
  try{mi.hlsSegmentFormat=chrome.cast.media.HlsSegmentFormat.FMP4;mi.hlsVideoSegmentFormat=chrome.cast.media.HlsVideoSegmentFormat.FMP4}catch(x){}
  var md=new chrome.cast.media.GenericMediaMetadata();md.title=e.title;md.subtitle='Quantum Recall';if(e.hero)md.images=[new chrome.cast.Image(e.hero)];mi.metadata=md;
  var rq=new chrome.cast.media.LoadRequest(mi);rq.autoplay=true;rq.currentTime=at||0;
  try{v.pause()}catch(x){}
  ss.loadMedia(rq).then(function(){var n=ss.getCastDevice&&ss.getCastDevice().friendlyName;showMsg('Playing on '+(n||'your TV'),e.title+' — use the Cast button to stop.')},function(){showMsg('Couldn’t start casting.','Please try again, or play it here.')})}
 window.__onGCastApiAvailable=function(ok){if(!ok)return;var c=castCtx();if(!c)return;
  c.setOptions({receiverApplicationId:chrome.cast.media.DEFAULT_MEDIA_RECEIVER_APP_ID,autoJoinPolicy:chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED});
  var CS=cast.framework.CastState;function upd(st){castBtn.hidden=false;castBtn.classList.toggle('on',st===CS.CONNECTED)}
  upd(c.getCastState());c.addEventListener(cast.framework.CastContextEventType.CAST_STATE_CHANGED,function(ev){upd(ev.castState)});
  c.addEventListener(cast.framework.CastContextEventType.SESSION_STATE_CHANGED,function(ev){var SS=cast.framework.SessionState;
   if(ev.sessionState===SS.SESSION_STARTED||ev.sessionState===SS.SESSION_RESUMED){if(ev.sessionState===SS.SESSION_STARTED)track('cast_success');if(S.cur&&S.started)castLoad(S.cur,v.currentTime||0)}
   else if(ev.sessionState===SS.SESSION_ENDED)hideMsg()})};
 castBtn.addEventListener('click',function(){var c=castCtx();if(!c)return;if(castSession()){c.endCurrentSession(true);return}track('cast_request');
  c.requestSession().then(function(){if(S.cur&&!S.started)castLoad(S.cur,0)},function(){})});
 if(window.chrome&&!/iPhone|iPad|iPod/.test(navigator.userAgent)&&!document.querySelector('script[src*="cast_sender.js"]')){var cs=document.createElement('script');cs.src='https://www.gstatic.com/cv/js/sender/v1/cast_sender.js?loadCastFramework=1';cs.async=true;document.head.appendChild(cs)}
 function setPlayIcons(){var playing=!v.paused&&!v.ended;$('.b-play').innerHTML=playing?ICON.pause:ICON.play;$('.b-play').setAttribute('aria-label',playing?'Pause':'Play');root.classList.toggle('paused',!playing)}
 function setMuteIcon(){$('.b-mute').innerHTML=v.muted||v.volume===0?ICON.mute:ICON.vol;$('.b-mute').setAttribute('aria-label',v.muted?'Unmute':'Mute');vol.value=v.muted?0:v.volume;vol.style.setProperty('--p',(v.muted?0:v.volume*100)+'%')}
 v.addEventListener('playing',function(){if(v.playbackRate!==S.rate)v.playbackRate=S.rate;showCtl();root.classList.remove('buffering');S.waiting=false;hideMsg();S.lastTick=performance.now();setPlayIcons();if(!S.cur)return;if(!S['ps_'+S.cur.id]){S['ps_'+S.cur.id]=1;track('play_start')}
  if(!S.cur.clip)ls('qrp_seen_latest',S.lists.episodes[0]&&S.lists.episodes[0].id)});
 v.addEventListener('pause',function(){accrue();flushWatch(true);setPlayIcons();showCtl();if(S.cur&&v.duration&&v.currentTime>5){posSave(S.cur.id,v.currentTime,v.duration);updCard(S.cur)}});
 v.addEventListener('waiting',function(){accrue();S.waiting=true;root.classList.add('buffering')});
 v.addEventListener('seeking',function(){accrue();S.seeking=true});
 v.addEventListener('seeked',function(){S.seeking=false;S.lastTick=performance.now()});
 v.addEventListener('volumechange',setMuteIcon);
 v.addEventListener('ended',function(){accrue();flushWatch(true);setPlayIcons();if(S.cur){posSave(S.cur.id,v.duration||0,v.duration||0);updCard(S.cur)}setMini(false);if(S.cur&&once('fin_'+S.cur.id))track('finish')});
 v.addEventListener('error',function(){if(S.hls)return;root.classList.remove('buffering');track('error',{code:'media_'+(v.error&&v.error.code)});showMsg('This episode won’t play right now.','Please try again in a moment, or pick another episode.')});
 function accrue(){if(S.lastTick&&!v.paused&&!S.waiting&&!S.seeking){var now=performance.now(),d=now-S.lastTick;if(d>0&&d<5000)S.watchMs+=d;S.lastTick=now}else S.lastTick=performance.now()}
 v.addEventListener('timeupdate',function(){accrue();flushWatch(false);var d=v.duration||0,t=v.currentTime||0;if(!S.seeking&&d){seek.value=Math.round(t/d*1000);seek.style.setProperty('--p',t/d*100+'%')}timeEl.textContent=fmt(t)+' / '+fmt(d);chapNow(t);if(S.cur&&d&&t>5&&Date.now()-(S.lastSave||0)>4000){S.lastSave=Date.now();posSave(S.cur.id,t,d)}
  if(d&&S.cur&&!S.seeking){var r=t/d;[25,50,75].forEach(function(m){if(r>=m/100&&once('p'+m+'_'+S.cur.id))track('progress_'+m)});if(r>=.95&&once('fin_'+S.cur.id))track('finish')}});
 var ctlT=null;function showCtl(){root.classList.add('show-ctl');clearTimeout(ctlT);ctlT=setTimeout(function(){if(!v.paused)root.classList.remove('show-ctl')},2600)}
 $('.qrp-stage').addEventListener('pointermove',showCtl);$('.qrp-stage').addEventListener('pointerleave',function(ev){if(ev.pointerType!=='mouse')return;clearTimeout(ctlT);ctlT=setTimeout(function(){if(!v.paused)root.classList.remove('show-ctl')},500)});
 $('.qrp-ctl').addEventListener('pointerup',function(ev){if(ev.pointerType==='mouse'){var b=ev.target.closest('button');if(b)setTimeout(function(){b.blur()},0)}});$('.qrp-stage').addEventListener('touchstart',showCtl,{passive:true});
 v.addEventListener('click',function(){toggle();showCtl()});
 root.addEventListener('keydown',function(ev){var t=ev.target;if(t&&(t.tagName==='INPUT'||t.isContentEditable))return;if(S.tab==='live'||!S.cur)return;var k=ev.key;
  if(k===' '||k==='k'){if(t.tagName==='BUTTON'&&t!==v&&!t.closest('.qrp-stage'))return;ev.preventDefault();toggle();showCtl()}
  else if(k==='ArrowLeft'&&S.started){ev.preventDefault();v.currentTime=Math.max(0,v.currentTime-10);showCtl()}
  else if(k==='ArrowRight'&&S.started){ev.preventDefault();v.currentTime=Math.min(v.duration||1e9,v.currentTime+10);showCtl()}
  else if(k==='f'||k==='F'){ev.preventDefault();fsBtn.click()}else if(k==='m'||k==='M'){ev.preventDefault();v.muted=!v.muted}});
 window.addEventListener('pagehide',function(){accrue();flushWatch(true);liveAccrue(true)});
 document.addEventListener('visibilitychange',function(){if(document.hidden){accrue();flushWatch(true);liveAccrue(true)}});

 /* ---------- tabs / live ---------- */
 function setTab(t){if(S.tab===t)return;var was=S.tab;S.tab=t;root.querySelectorAll('.qrp-tab').forEach(function(b){b.setAttribute('aria-selected',String(b.dataset.tab===t))});root.classList.toggle('tab-live',t==='live');
  if(t==='live'){if(!v.paused)v.pause();renderLive();track('tab_select');if(once('lto'))track('live_tab_open')}
  else{if(was==='live')stopLive();if(t!==S.mode){setMode(t);if(!C.start)ls('qrp_mode',t);if(S.eps.length&&(!S.started||!S.cur)){var pick=(t==='episodes'&&C.start&&S.eps.filter(function(e){return e.id===C.start})[0])||S.eps[0];select(pick,false);if(pick.clip)setPoster(pick.hero,pick.title,true)}renderRail();rail.scrollLeft=0;sr.textContent='Showing '+S.eps.length+' '+noun(S.eps.length)}track('tab_select')}}
 root.querySelectorAll('.qrp-tab').forEach(function(b){b.addEventListener('click',function(){setTab(b.dataset.tab)})});
 function renderLive(){var L=S.live||{},net=S.net||{};live.innerHTML='<div class="card'+(L.posterUrl?' has-poster':'')+'" style="background-image:url(\''+esc(L.posterUrl||'')+'\')"><div><h3 class="'+(L.posterUrl?'qrp-sr':'')+'">'+esc(L.title||'Quantum Recall LIVE')+'</h3><p class="'+(L.posterUrl?'qrp-sr':'')+'">'+esc(net.liveSchedule||'')+'. '+esc(L.subtitle||L.offAirMessage||'')+'</p><div class="qrp-cd"></div><div class="acts"><button class="qrp-cta b-golive" type="button">▶ Watch live</button><a class="qrp-cta ghost" href="https://www.youtube.com/@QuantumRecallTV/live" target="_blank" rel="noopener">Open on YouTube ↗</a></div><small class="hint">Not live right now? The player will show when the next stream starts.</small></div></div>';
  var gl=live.querySelector('.b-golive');
  if(S.liveErr){gl.textContent='▶ Watch the latest episode';gl.addEventListener('click',function(){S.liveErr=0;setTab('episodes');if(S.lists.episodes[0])select(S.lists.episodes[0],true)});var hn=live.querySelector('.hint');if(hn){hn.textContent='The live stream isn’t loading here right now. Catch it on YouTube.';hn.style.display='block'}}
  else gl.addEventListener('click',function(){goLive(false)});showtime();
  if(S.liveErr){var cd=live.querySelector('.qrp-cd');if(cd)cd.innerHTML='Live stream unavailable here · <b>watch on YouTube</b>'}}
 function goLive(muted){live.innerHTML='<iframe id="qrp-yt-'+SESSION.slice(0,8)+'" title="Quantum Recall live on YouTube" src="https://www.youtube.com/embed/live_stream?channel='+YT_CHANNEL+'&enablejsapi=1&autoplay=1'+(muted?'&mute=1':'')+'&rel=0&playsinline=1&origin='+encodeURIComponent(location.origin)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  var f=live.querySelector('iframe');function hook(){try{S.yt=new YT.Player(f,{events:{onError:function(e){track('error',{code:'live_embed_'+(e&&e.data)});liveFallback()},onStateChange:function(e){liveAccrue(false);if(e.data===1){S.liveTick=performance.now();if(!S.livePlayingSent){S.livePlayingSent=1;track('live_embed_playing')}}else if(e.data===2){S.liveTick=0;track('live_embed_paused')}else S.liveTick=0}}})}catch(e){}}
  if(window.YT&&YT.Player)hook();else{var prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=function(){if(prev)try{prev()}catch(e){}hook()};if(!document.querySelector('script[src*="youtube.com/iframe_api"]')){var s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s)}}
  clearInterval(S.ytTimer);S.ytTimer=setInterval(function(){liveAccrue(false);if(S.liveMs>=30000){track('live_watch_time',{ms:Math.round(S.liveMs)});S.liveMs=0}},10000)}
 function liveFallback(){liveAccrue(true);clearInterval(S.ytTimer);S.liveTick=0;S.yt=null;S.liveErr=1;renderLive()}
 function liveAccrue(flush){if(S.liveTick){var n=performance.now(),d=n-S.liveTick;if(d>0&&d<15000)S.liveMs+=d;S.liveTick=n}if(flush&&S.liveMs>=1000){track('live_watch_time',{ms:Math.round(S.liveMs)});S.liveMs=0}}
 function stopLive(){liveAccrue(true);clearInterval(S.ytTimer);S.liveTick=0;try{S.yt&&S.yt.stopVideo&&S.yt.stopVideo()}catch(e){}S.yt=null;S.livePlayingSent=0;live.innerHTML=''}

 /* ---------- v0.2: continue watching ---------- */
 function posAll(){try{return JSON.parse(ls('qrp_pos')||'{}')||{}}catch(e){return {}}}
 function posGet(id){return posAll()[id]||null}
 function posSave(id,t,d){var a=posAll(),done=d&&t>=d*.95;a[id]={t:Math.round(t),d:Math.round(d||0),done:done?1:0,at:Date.now()};var ks=Object.keys(a);if(ks.length>40){ks.sort(function(x,y){return a[x].at-a[y].at});ks.slice(0,ks.length-40).forEach(function(k){delete a[k]})}ls('qrp_pos',JSON.stringify(a))}
 function cardProg(e){var p=posGet(e.id),d=p&&(p.d||e.durationSec);if(!p||!d||p.t<30)return '';return '<i class="pg"><i style="width:'+Math.min(100,p.done?100:p.t/d*100).toFixed(1)+'%"></i></i>'}
 function cardSub(e){var p=posGet(e.id);if(p&&p.done)return '<span class="seen">✓ Watched</span> · '+esc(niceDate(e.date));if(p&&p.t>=30)return '<span class="res">▶ Resume at '+fmt(p.t)+'</span>';return esc(niceDate(e.date))}
 function updCard(e){var c=rail.querySelector('.qrp-card[data-id="'+e.id+'"]');if(!c)return;var th=c.querySelector('.th'),old=th.querySelector('.pg');if(old)old.remove();th.insertAdjacentHTML('beforeend',cardProg(e));c.querySelector('.tx small').innerHTML=cardSub(e)}
 var resEl=$('.qrp-resume'),resT=null;
 function showResume(t){resEl.querySelector('span').textContent='Resumed at '+fmt(t);resEl.hidden=false;clearTimeout(resT);resT=setTimeout(hideResume,7000);track('resume',{position_sec:Math.round(t)})}
 function hideResume(){resEl.hidden=true}
 resEl.querySelector('button').addEventListener('click',function(){S.pendingSeek=0;try{v.currentTime=0}catch(e){}hideResume()});
 v.addEventListener('loadedmetadata',function(){if(v.playbackRate!==S.rate)v.playbackRate=S.rate;if(S.pendingSeek>0&&Math.abs(v.currentTime-S.pendingSeek)>3){try{v.currentTime=S.pendingSeek}catch(e){}}S.pendingSeek=0;drawMarks()});

 /* ---------- v0.2: speed ---------- */
 var RATES=[1,1.25,1.5,1.75,2,.75],spBtn=$('.b-speed');S.rate=+ls('qrp_rate')||1;if(RATES.indexOf(S.rate)<0)S.rate=1;
 function setRate(r,user){S.rate=r;v.playbackRate=r;spBtn.textContent=(r===1?'1':String(r).replace(/^0/,''))+'×';spBtn.setAttribute('aria-label','Playback speed '+r+'×');spBtn.classList.toggle('on',r!==1);if(user){ls('qrp_rate',String(r));track('speed_change',{code:String(r)})}}
 setRate(S.rate,false);spBtn.addEventListener('click',function(){setRate(RATES[(RATES.indexOf(S.rate)+1)%RATES.length],true);showCtl()});

 /* ---------- v0.2: chapters (from the episode's post on this site) ---------- */
 var chBtn=$('.b-chap'),chList=$('.qrp-chlist'),marks=$('.qrp-marks'),tip=$('.qrp-tip'),chNow=$('.qrp-chapnow');
 function epNum(t){var m=String(t||'').match(/\bEp(?:isode)?\.?\s*#?\s*(\d{1,4})\b/i);return m?+m[1]:0}
 function postIndex(){if(S._pi)return S._pi;var k='qrp_posts_v1',c=null;try{c=JSON.parse(ss(k)||'null')}catch(e){}
  if(c&&Date.now()-c.t<600000)return S._pi=Promise.resolve(c.p);
  return S._pi=fetch('/wp-json/wp/v2/posts?per_page=100&_fields=id,link,title',{credentials:'omit'}).then(function(r){return r.ok?r.json():[]}).then(function(a){var p=(a||[]).map(function(x){return {id:x.id,link:x.link,title:(x.title&&x.title.rendered||'').replace(/<[^>]+>/g,'')}});try{ss(k,JSON.stringify({t:Date.now(),p:p}))}catch(e){}return p}).catch(function(){return []})}
 function parseT(s){var p=String(s).split(':').map(Number);return p.length===3?p[0]*3600+p[1]*60+p[2]:p[0]*60+p[1]}
 function chaptersFrom(html){var d=new DOMParser().parseFromString(html,'text/html'),out=[];
  [].forEach.call(d.querySelectorAll('script[type="application/ld+json"]'),function(sc){try{var j=JSON.parse(sc.textContent);[].concat(j['@graph']||j).forEach(function(x){(x&&x.hasPart||[]).forEach(function(c){if(c&&c['@type']==='Clip'&&c.name!=null&&c.startOffset!=null)out.push({t:+c.startOffset,n:String(c.name)})})})}catch(e){}});
  if(!out.length)[].forEach.call(d.querySelectorAll('li,p'),function(el){var m=el.textContent.trim().match(/^\(?(\d{1,2}:\d{2}(?::\d{2})?)\)?\s*[-–—:]?\s*(.{2,90})$/);if(m)out.push({t:parseT(m[1]),n:m[2].trim()})});
  out.sort(function(a,b){return a.t-b.t});return out.filter(function(c,i){return i===0||c.t>out[i-1].t})}
 function loadChapters(e){renderChapters(null);if(!e)return;if(S.ch[e.id]!==undefined){renderChapters(S.ch[e.id]);return}var id=e.id;
  postIndex().then(function(posts){var path='';try{path=e.webUrl?new URL(e.webUrl).pathname:''}catch(x){}
   var hit=posts.filter(function(p){try{return path&&path!=='/'&&new URL(p.link).pathname===path}catch(x){return false}})[0];
   if(!hit){var n=epNum(e.title);if(n)hit=posts.filter(function(p){return epNum(p.title)===n&&!/pre-?show/i.test(p.title)})[0]}
   if(!hit)return [];var ck='qrp_ch_'+hit.id,c=ss(ck);if(c){try{return JSON.parse(c)}catch(x){}}
   return fetch('/wp-json/wp/v2/posts/'+hit.id+'?_fields=content',{credentials:'omit'}).then(function(r){return r.ok?r.json():null}).then(function(j){var ch=j&&j.content?chaptersFrom(j.content.rendered):[];if(ch.length<2)ch=[];try{ss(ck,JSON.stringify(ch))}catch(x){}return ch})})
  .then(function(ch){S.ch[id]=ch||[];if(S.cur&&S.cur.id===id)renderChapters(S.ch[id])}).catch(function(){S.ch[id]=[]})}
 function curCh(){return S.cur&&S.ch[S.cur.id]||[]}
 function renderChapters(ch){ch=ch||[];chBtn.hidden=!ch.length;root.classList.toggle('has-ch',!!ch.length);chList.hidden=true;chBtn.setAttribute('aria-expanded','false');chNow.textContent='';S._chk=-2;
  chList.querySelector('ol').innerHTML=ch.map(function(c,i){return '<li><button type="button" data-i="'+i+'"><time>'+fmt(c.t)+'</time><span>'+esc(c.n)+'</span></button></li>'}).join('');drawMarks()}
 function drawMarks(){var ch=curCh(),d=v.duration||S.cur&&S.cur.durationSec||0;marks.innerHTML=d?ch.slice(1).map(function(c){return c.t<d?'<i style="left:'+(c.t/d*100).toFixed(3)+'%"></i>':''}).join(''):''}
 function chAt(t){var ch=curCh(),k=-1;for(var i=0;i<ch.length;i++){if(ch[i].t<=t+.5)k=i;else break}return k}
 function chapNow(t){var k=chAt(t);if(k===S._chk)return;S._chk=k;var ch=curCh();chNow.textContent=k>=0?ch[k].n:'';[].forEach.call(chList.querySelectorAll('button[data-i]'),function(b){b.classList.toggle('on',+b.dataset.i===k)})}
 function seekTo(t){if(!S.started){S.pendingSeek=Math.max(.1,t);start()}else{try{v.currentTime=t}catch(e){}if(v.paused)v.play().catch(function(){})}hideResume()}
 chBtn.addEventListener('click',function(){var open=chList.hidden;if(open){var sb=root.querySelector('.qrp-sharebox');if(sb){sb.hidden=true;root.querySelector('.b-share').setAttribute('aria-expanded','false')}}chList.hidden=!open;chBtn.setAttribute('aria-expanded',String(open));if(open){var on=chList.querySelector('button.on');if(on)on.scrollIntoView({block:'nearest'})}});
 $('.b-chclose').addEventListener('click',function(){chList.hidden=true;chBtn.setAttribute('aria-expanded','false')});
 chList.addEventListener('click',function(ev){var b=ev.target.closest('button[data-i]');if(!b)return;var c=curCh()[+b.dataset.i];if(!c)return;track('chapter_select',{position_sec:c.t,message:c.n.slice(0,120)});seekTo(c.t);if(root.clientWidth<640){chList.hidden=true;chBtn.setAttribute('aria-expanded','false')}});
 /* ---------- v0.3: scrub previews (Roku BIF via range requests; Cloudflare Stream frame fallback) ---------- */
 tip.innerHTML='<div class="pvw"><img alt="" decoding="async"></div><b></b><span></span>';var pvImg=tip.querySelector('img'),pvW=tip.querySelector('.pvw'),tipB=tip.querySelector('b'),tipS=tip.querySelector('span');
 var TH={},pvReq=0;
 function thumbsFor(e){if(TH[e.id])return TH[e.id];var T={e:e,cache:{},order:[],idx:null,mult:10,ready:null};TH[e.id]=T;
  if(e.bif){T.ready=fetch(e.bif,{headers:{Range:'bytes=0-65535'}}).then(function(r){if(!(r.ok||r.status===206))throw 0;return r.arrayBuffer()}).then(function(buf){var dv=new DataView(buf);
    if(dv.getUint32(0,true)!==0x46494289)throw 0;var n=dv.getUint32(12,true),m=dv.getUint32(16,true)||1000;T.mult=m/1000;var need=64+(n+1)*8;
    var go=function(dv2){var idx=[];for(var i=0;i<=n;i++)idx.push(dv2.getUint32(64+i*8+4,true));T.idx=idx;T.n=n};
    if(need<=buf.byteLength){go(dv);return}
    return fetch(e.bif,{headers:{Range:'bytes=0-'+(need-1)}}).then(function(r){return r.arrayBuffer()}).then(function(b2){go(new DataView(b2))})}).catch(function(){T.idx=null;T.bifBad=1})}
  else T.ready=Promise.resolve();
  return T}
 function streamBase(e){try{return new URL(e.url).origin+'/'+e.streamId}catch(x){return ''}}
 function frameURL(T,t){var e=T.e;
  if(T.idx){var k=Math.min(T.n-1,Math.max(0,Math.floor(t/T.mult)));var key='b'+k;if(T.cache[key])return Promise.resolve(T.cache[key]);
   var p=fetch(e.bif,{headers:{Range:'bytes='+T.idx[k]+'-'+(T.idx[k+1]-1)}}).then(function(r){return r.blob()}).then(function(bl){var u=URL.createObjectURL(new Blob([bl],{type:'image/jpeg'}));T.cache[key]=u;T.order.push(key);if(T.order.length>160){var old=T.order.shift();try{URL.revokeObjectURL(T.cache[old])}catch(x){}delete T.cache[old]}return u});
   T.cache[key]=null;return p}
  if(!e.streamId)return Promise.resolve('');var q=Math.max(0,Math.round(t/10)*10),u=streamBase(e)+'/thumbnails/thumbnail.jpg?time='+q+'s&height=180';
  if(T.cache['s'+q])return Promise.resolve(u);return new Promise(function(res){var im=new Image();im.onload=function(){T.cache['s'+q]=1;res(u)};im.onerror=function(){res('')};im.src=u})}
 function warm(T,t){[1,-1,2].forEach(function(dk){var tt=t+dk*T.mult*(T.idx?1:1);if(tt>=0)frameURL(T,tt)})}
 function showTip(t,x,rw){var d=v.duration||S.cur&&S.cur.durationSec||0;if(!d||!S.cur)return;var k=chAt(t),ch=curCh();tipB.textContent=fmt(t);tipS.textContent=k>=0?ch[k].n:'';tipS.style.display=k>=0?'':'none';
  var half=(pvW.offsetWidth||176)/2+6;tip.style.left=Math.min(Math.max(x,half),rw-half)+'px';tip.classList.add('on');
  var T=thumbsFor(S.cur),my=++pvReq;T.ready.then(function(){return frameURL(T,t)}).then(function(u){if(my!==pvReq||!u)return;if(pvImg.getAttribute('src')!==u)pvImg.src=u;tip.classList.add('has-pv');warm(T,t)})}
 seek.addEventListener('pointermove',function(ev){var r=seek.getBoundingClientRect(),d=v.duration||S.cur&&S.cur.durationSec||0;if(!d)return;var x=Math.min(Math.max(0,ev.clientX-r.left),r.width);showTip(x/r.width*d,x,r.width)});
 seek.addEventListener('pointerleave',function(ev){if(!S.dragTip)tip.classList.remove('on')});
 seek.addEventListener('input',function(){var r=seek.getBoundingClientRect(),d=v.duration||S.cur&&S.cur.durationSec||0;if(!d)return;S.dragTip=true;var x=seek.value/1000*r.width;showTip(seek.value/1000*d,x,r.width)});
 ['change','pointerup','touchend'].forEach(function(n){seek.addEventListener(n,function(){S.dragTip=false;setTimeout(function(){if(!S.dragTip&&!seek.matches(':hover'))tip.classList.remove('on')},500)})});
 seek.addEventListener('pointerenter',function(){if(S.cur)thumbsFor(S.cur)});


 /* ---------- v0.2: share this moment ---------- */
 var shBox=$('.qrp-sharebox'),shIn=shBox.querySelector('input[type=text]'),shAt=shBox.querySelector('input[type=checkbox]'),shLbl=shBox.querySelector('.at'),shCopy=shBox.querySelector('.b-copy'),shT=0;
 function shLink(){var u=new URL(location.origin+location.pathname);u.searchParams.set('qrep',S.cur.id);if(shAt.checked&&shT>0)u.searchParams.set('qrt',String(shT));u.hash='qr-player';return u.toString()}
 function shFill(){var link=shLink(),txt=S.cur.title+' · Quantum Recall';shIn.value=link;shCopy.textContent='Copy link';shCopy.classList.remove('done');
  shBox.querySelector('.x').href='https://x.com/intent/post?text='+encodeURIComponent(txt)+'&url='+encodeURIComponent(link);
  shBox.querySelector('.fb').href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(link);
  shBox.querySelector('.em').href='mailto:?subject='+encodeURIComponent(txt)+'&body='+encodeURIComponent(link)}
 function shClose(){shBox.hidden=true;$('.b-share').setAttribute('aria-expanded','false')}
 $('.b-share').addEventListener('click',function(){if(!S.cur)return;if(!shBox.hidden){shClose();return}chList.hidden=true;chBtn.setAttribute('aria-expanded','false');
  shT=Math.floor(S.started?v.currentTime:0);shLbl.textContent=fmt(shT);shAt.checked=shT>0;shAt.disabled=shT<=0;shAt.parentNode.classList.toggle('off',shT<=0);shFill();shBox.querySelector('.b-native').hidden=!navigator.share;
  shBox.hidden=false;$('.b-share').setAttribute('aria-expanded','true');showCtl()});
 shAt.addEventListener('change',shFill);
 shBox.querySelector('.b-shclose').addEventListener('click',shClose);
 shIn.addEventListener('focus',function(){shIn.select()});
 shCopy.addEventListener('click',function(){var link=shIn.value,ok=false;shIn.focus();shIn.select();try{ok=document.execCommand('copy')}catch(e){}
  if(navigator.clipboard&&navigator.clipboard.writeText){try{navigator.clipboard.writeText(link).catch(function(){})}catch(e){}}
  shCopy.textContent=ok?'Copied ✓':'Press ⌘C / Ctrl+C';shCopy.classList.add('done');track('share_moment',{position_sec:shAt.checked?shT:0,code:'copy'})});
 shBox.querySelector('.b-native').addEventListener('click',function(){navigator.share({title:S.cur.title+' · Quantum Recall',url:shIn.value}).then(function(){track('share_moment',{position_sec:shAt.checked?shT:0,code:'native'})}).catch(function(){})});
 [].forEach.call(shBox.querySelectorAll('a.sn'),function(a){a.addEventListener('click',function(){track('share_moment',{position_sec:shAt.checked?shT:0,code:a.className.replace('sn ','')})})});
 root.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&!shBox.hidden)shClose()});
 function deepLink(){var q;try{q=new URLSearchParams(location.search)}catch(e){return}var id=q.get('qrep');if(!id)return;var e=S.lists.episodes.concat(S.lists.clips).filter(function(x){return x.id===id})[0];if(!e)return;if(e.clip!==(S.mode==='clips')){S.tab=e.clip?'clips':'episodes';root.querySelectorAll('.qrp-tab').forEach(function(b){b.setAttribute('aria-selected',String(b.dataset.tab===S.tab))});setMode(S.tab);renderRail()}var t=Math.max(0,parseInt(q.get('qrt')||'0',10)||0);
  select(e,false);setPoster(e.hero,e.title,true);S.pendingSeek=t;$('.qrp-kick').textContent=t?'Shared moment · starts at '+fmt(t):(e.clip?'Shared clip':'Shared episode');track('share_open',{position_sec:t});
  setTimeout(function(){try{root.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'})}catch(x){}},300);return true}

 /* ---------- v0.2: mini player ---------- */
 var stage=$('.qrp-stage'),ph=null;
 function setMini(on){if(on===root.classList.contains('mini'))return;if(on){ph=document.createElement('div');ph.className='qrp-ph';ph.style.height=stage.offsetHeight+'px';stage.parentNode.insertBefore(ph,stage);root.classList.add('mini');if(once('mini'))track('mini_player')}else{root.classList.remove('mini');if(ph){ph.remove();ph=null}}}
 function miniCheck(){var el=ph||stage,r=el.getBoundingClientRect(),off=r.bottom<r.height*.35;if(off&&S.started&&!v.paused&&!S.miniOff&&S.tab!=='live'&&!document.fullscreenElement&&!document.webkitFullscreenElement)setMini(true);else if(!off)setMini(false)}
 window.addEventListener('scroll',function(){if(S.started)miniCheck()},{passive:true});
 v.addEventListener('play',function(){S.miniOff=false;miniCheck()});
 $('.b-miniclose').addEventListener('click',function(ev){ev.stopPropagation();S.miniOff=true;v.pause();setMini(false)});
 $('.b-miniup').addEventListener('click',function(ev){ev.stopPropagation();var el=ph||stage;setMini(false);S.miniOff=true;setTimeout(function(){S.miniOff=false},1500);root.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'})});

 /* ---------- v0.2: ambient glow ---------- */
 var amb=document.createElement('canvas');amb.width=16;amb.height=9;var actx=null;try{actx=amb.getContext('2d',{willReadFrequently:true})}catch(e){}
 function avg(D,x0,x1){var r=0,g=0,b=0,n=0;for(var y=0;y<9;y++)for(var x=x0;x<x1;x++){var i=(y*16+x)*4;r+=D[i];g+=D[i+1];b+=D[i+2];n++}return boost([r/n,g/n,b/n])}
 function boost(c){var m=Math.max(c[0],c[1],c[2])||1,k=Math.min(2.2,190/m);return c.map(function(x){return Math.round(Math.min(255,x*k))})}
 function glowFrom(src){if(!actx||S.ambOff)return;try{actx.drawImage(src,0,0,16,9);var D=actx.getImageData(0,0,16,9).data,L=avg(D,0,5),R=avg(D,11,16),A=avg(D,0,16);
  root.style.setProperty('--gl','rgba('+L+',.55)');root.style.setProperty('--gr','rgba('+R+',.55)');root.style.setProperty('--ga','rgba('+A+',.45)');root.classList.add('amb')}catch(e){S.ambOff=true}}
 function glowPoster(src){if(!src)return;var im=new Image();im.crossOrigin='anonymous';im.onload=function(){glowFrom(im)};im.src=src}
 setInterval(function(){if(document.hidden||S.tab==='live'||!S.started||v.paused||v.readyState<2)return;glowFrom(v)},RM?1200:280);
 v.addEventListener('seeked',function(){if(v.paused&&v.readyState>=2)glowFrom(v)});

 /* ---------- v0.2: showtime mode (Thursdays 12:30pm MT) ---------- */
 var tabLive=root.querySelector('.qrp-tab[data-tab="live"]');
 function denver(d){var o={};try{new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',weekday:'short',hour:'numeric',minute:'numeric',second:'numeric',hourCycle:'h23'}).formatToParts(d).forEach(function(p){o[p.type]=p.value})}catch(e){return null}return {wd:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(o.weekday),m:(+o.hour)*60+(+o.minute),s:+o.second}}
 function showState(){var L=S.live||{};if(L.isLiveOverride===true)return {st:'live'};var z=denver(new Date());if(!z)return {st:'off',mins:-1};var start=12*60+30,nowM=z.m+z.s/60;
  if(L.isLiveOverride!==false&&z.wd===4&&nowM>=start-5&&nowM<start+120)return {st:'live'};
  var days=(4-z.wd+7)%7,mins=days*1440+start-nowM;if(mins<=0)mins+=7*1440;return {st:mins<=60?'soon':'off',mins:mins}}
 function cdText(m){m=Math.ceil(m);var d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60;return d?d+'d '+h+'h '+mm+'m':h?h+'h '+mm+'m':mm+'m'}
 function showtime(){var x=showState();root.classList.toggle('st-live',x.st==='live');root.classList.toggle('st-soon',x.st==='soon');
  tabLive.lastChild.textContent=x.st==='live'?'Live now':x.st==='soon'?'Live in '+cdText(x.mins):'Live';
  var cd=live.querySelector('.qrp-cd');if(cd)cd.innerHTML=x.st==='live'?'<b class="on">● We’re live right now</b>':x.mins>0?'Next live show in <b>'+cdText(x.mins)+'</b>':'';
  if(x.st==='live'&&!C.start&&!S.started&&!S.autoLived&&!ss('qrp_autolive')&&!/[?&]qrep=/.test(location.search)){S.autoLived=1;ss('qrp_autolive','1');track('showtime_auto_live');setTab('live');goLive(true)}}
 setInterval(showtime,30000);

 /* ---------- boot / refresh ---------- */
 function toast(t){var el=$('.qrp-toast');el.textContent=t;el.classList.add('on');setTimeout(function(){el.classList.remove('on')},3500)}
 function boot(force){var rb=$('.qrp-refresh');rb.classList.add('spin');var prevLatest=S.lists.episodes[0]&&S.lists.episodes[0].id;
  return Promise.all([loadFeed(force),loadPromos()]).then(function(r){var feed=r[0],pr=r[1];S.live=feed.live;S.net=feed.network;S.feedUpdated=feed.updated;S.lists={episodes:normalize(feed),clips:normClips(feed)};
   if(!S.booted){S.booted=1;var qm=null;try{qm=new URLSearchParams(location.search).get('qrtab')}catch(e){}var wantMode=root.dataset.tab||qm||(C.start?'':ls('qrp_mode'))||'episodes';if(C.start&&S.lists.clips.some(function(e){return e.id===C.start}))wantMode='clips';if(wantMode!=='clips'||!S.lists.clips.length)wantMode='episodes';S.tab=wantMode;root.querySelectorAll('.qrp-tab').forEach(function(b){b.setAttribute('aria-selected',String(b.dataset.tab===wantMode))});if(!S.lists.clips.length){var ct=root.querySelector('.qrp-tab[data-tab="clips"]');if(ct)ct.hidden=true}}
   setMode(S.mode==='clips'&&S.lists.clips.length?'clips':(S.tab==='clips'&&S.lists.clips.length?'clips':'episodes'));
   var cfg=pr&&(pr.websitePlayerPromos||pr);S.ins=cfg&&cfg.insertion||null;S.promos=(cfg&&cfg.cards||[]).filter(promoOk).sort(function(a,b){return (a.sortOrder||0)-(b.sortOrder||0)});
   var want=C.start&&S.lists.episodes.concat(S.lists.clips).filter(function(e){return e.id===C.start})[0];
   var first=!S.cur;if(!S.cur){select(want||S.eps[0],false);if(S.cur&&S.cur.clip)setPoster(S.cur.hero,S.cur.title,true)}else{var still=listOf(S.cur).filter(function(e){return e.id===S.cur.id})[0];if(still)S.cur=still}
   renderRail();var EP=S.lists.episodes,latest=EP[0]&&EP[0].id,seen=ls('qrp_seen_latest');
   if(force&&prevLatest&&latest!==prevLatest)toast('New episode is ready: '+EP[0].title);else if(!force&&seen&&latest&&seen!==latest&&once('newtoast'))toast('New episode: '+EP[0].title);
   if(!seen&&latest)ls('qrp_seen_latest',latest);
   if(first){deepLink();glowPoster(pimg.currentSrc||pimg.src);showtime()}
  }).catch(function(err){if(!S.eps.length){rail.innerHTML='<div class="qrp-empty">Episodes couldn’t load right now. <button class="qrp-cta ghost" type="button" data-retry>Try again</button></div>';var b=rail.querySelector('[data-retry]');if(b)b.onclick=function(){boot(true)};if(C.poster)setPoster(C.poster,C.posterAlt,false)}track('error',{code:'feed',message:String(err&&err.message||err).slice(0,120)})}).then(function(){rb.classList.remove('spin')})}
 $('.qrp-refresh').addEventListener('click',function(){boot(true).then(function(){sr.textContent='Episodes refreshed'})});
 if(C.poster)setPoster(C.poster,C.posterAlt,false);
 boot(false);
}
function init(){document.querySelectorAll('[data-qr-player]:not([data-qrp-ready])').forEach(function(el){el.setAttribute('data-qrp-ready','1');try{Player(el)}catch(e){if(window.console)console.warn('QR player',e)}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
