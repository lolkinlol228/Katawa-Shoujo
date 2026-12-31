(() => {
const tracks = [["15.mp3", "Wiosna", "4LS Sound Team"],
  ["02.mp3", "School Days", "4LS Sound Team"],
  ["03.mp3", "The Student Council", "4LS Sound Team"],
  ["05.mp3", "Daylight", "4LS Sound Team"],
  ["06.mp3", "Stride", "4LS Sound Team"],
  ["08.mp3", "Nocturne", "4LS Sound Team"],
  ["09.mp3", "Raindrops and Puddles", "4LS Sound Team"],
  ["14.mp3", "Romance in Andante", "4LS Sound Team"],
  ["17.mp3", "Afternoon", "4LS Sound Team"],
  ["18.mp3", "Air Guitar", "4LS Sound Team"],
  ["19.mp3", "Painful History", "4LS Sound Team"],
  ["20.mp3", "Aria de l'Etoile", "4LS Sound Team"],
  ["21.mp3", "To Become One", "4LS Sound Team"],
  ["22.mp3", "Cloudland Swing", "4LS Sound Team"],
  ["23.mp3", "Three Stars", "4LS Sound Team"],
  ["24.mp3", "Teatime, Fast Forward", "4LS Sound Team"],
  ["25.mp3", "2x400m Relay", "4LS Sound Team"],
  ["27.mp3", "Innocence", "4LS Sound Team"],
  ["30.mp3", "Comfort", "4LS Sound Team"],
  ["31.mp3", "Friendship", "4LS Sound Team"],
  ["34.mp3", "Romance in Andante II", "4LS Sound Team"],
  ["42.mp3", "Everyday Fantasy", "Blue123"],
  ["43.mp3", "Fripperies", "Blue123"],
  ["44.mp3", "Lullaby of Open Eyes", "NicolArmarfi & CplCrud"]];
const ui = {
 ru:'Музыка|Включить музыку?|Заиграют треки из игры — не все, но большая часть.|Принять|Отмена|Предыдущий трек|Играть|Пауза|Следующий трек|Перемешать|Без повтора|Повторять всё|Повторять трек|Громкость|Перемотка|Свернуть|Выключить музыку|Не удалось воспроизвести трек',
 en:'Music|Turn on music?|Tracks from the game will play — not all of them, but most.|Play music|Cancel|Previous track|Play|Pause|Next track|Shuffle|Repeat off|Repeat all|Repeat one|Volume|Seek|Minimize|Stop music|Couldn’t play this track',
 ja:'音楽|音楽を流しますか？|ゲームの曲が流れます。全曲ではありませんが、大半を収録しています。|再生する|キャンセル|前の曲|再生|一時停止|次の曲|シャッフル|リピートなし|全曲リピート|1曲リピート|音量|再生位置|最小化|音楽を止める|曲を再生できません',
 ko:'음악|음악을 재생할까요?|게임에 나오는 곡이 재생됩니다. 전부는 아니지만 대부분 들을 수 있습니다.|재생|취소|이전 곡|재생|일시 정지|다음 곡|셔플|반복 안 함|전체 반복|한 곡 반복|음량|재생 위치|접기|음악 끄기|곡을 재생할 수 없습니다',
 'zh-Hans':'音乐|要播放音乐吗？|将播放游戏中的音乐，虽不是全部，但收录了大部分曲目。|播放|取消|上一首|播放|暂停|下一首|随机播放|不循环|列表循环|单曲循环|音量|播放进度|收起|关闭音乐|无法播放此曲',
 'zh-Hant':'音樂|要播放音樂嗎？|將播放遊戲中的音樂，雖不是全部，但收錄了大部分曲目。|播放|取消|上一首|播放|暫停|下一首|隨機播放|不重複|全部重複|單曲重複|音量|播放進度|收合|關閉音樂|無法播放此曲',
 fr:'Musique|Lancer la musique ?|Vous entendrez les musiques du jeu : pas toutes, mais la plupart.|Écouter|Annuler|Piste précédente|Lecture|Pause|Piste suivante|Lecture aléatoire|Sans répétition|Répéter tout|Répéter la piste|Volume|Position|Réduire|Arrêter la musique|Lecture impossible',
 'es-419':'Música|¿Reproducir música?|Sonarán los temas del juego: no todos, pero sí la mayoría.|Aceptar|Cancelar|Pista anterior|Reproducir|Pausa|Pista siguiente|Orden aleatorio|Sin repetición|Repetir todo|Repetir pista|Volumen|Posición|Minimizar|Apagar la música|No se pudo reproducir la pista',
 'pt-BR':'Música|Tocar música?|Vão tocar as músicas do jogo: não todas, mas a maioria.|Aceitar|Cancelar|Faixa anterior|Tocar|Pausar|Próxima faixa|Ordem aleatória|Não repetir|Repetir tudo|Repetir faixa|Volume|Posição|Minimizar|Desligar a música|Não foi possível tocar esta faixa',
 de:'Musik|Musik einschalten?|Es laufen Stücke aus dem Spiel – nicht alle, aber die meisten.|Abspielen|Abbrechen|Vorheriger Titel|Abspielen|Pause|Nächster Titel|Zufallswiedergabe|Keine Wiederholung|Alle wiederholen|Titel wiederholen|Lautstärke|Wiedergabeposition|Minimieren|Musik ausschalten|Wiedergabe fehlgeschlagen',
 pl:'Muzyka|Włączyć muzykę?|Zagrają utwory z gry — nie wszystkie, ale większość.|Włącz|Anuluj|Poprzedni utwór|Odtwórz|Pauza|Następny utwór|Losowo|Bez powtarzania|Powtarzaj wszystko|Powtarzaj utwór|Głośność|Pozycja|Zwiń|Wyłącz muzykę|Nie udało się odtworzyć utworu',
 it:'Musica|Avviare la musica?|Ascolterai i brani del gioco: non tutti, ma la maggior parte.|Ascolta|Annulla|Brano precedente|Riproduci|Pausa|Brano successivo|Riproduzione casuale|Non ripetere|Ripeti tutto|Ripeti brano|Volume|Posizione|Riduci|Disattiva la musica|Impossibile riprodurre il brano',
 uk:'Музика|Увімкнути музику?|Заграють треки з гри — не всі, але більшість.|Прийняти|Скасувати|Попередній трек|Відтворити|Пауза|Наступний трек|Перемішати|Без повтору|Повторювати все|Повторювати трек|Гучність|Перемотування|Згорнути|Вимкнути музику|Не вдалося відтворити трек',
 tr:'Müzik|Müzik açılsın mı?|Oyundaki parçalar çalacak; hepsi değil ama çoğu.|Kabul et|İptal|Önceki parça|Oynat|Duraklat|Sonraki parça|Karıştır|Tekrar kapalı|Tümünü tekrarla|Parçayı tekrarla|Ses düzeyi|Çalma konumu|Küçült|Müziği kapat|Parça çalınamadı',
 id:'Musik|Putar musik?|Lagu-lagu dari game akan diputar; tidak semuanya, tetapi sebagian besar.|Putar|Batal|Lagu sebelumnya|Putar|Jeda|Lagu berikutnya|Acak|Tanpa pengulangan|Ulangi semua|Ulangi satu lagu|Volume|Posisi putar|Ciutkan|Matikan musik|Lagu tidak dapat diputar'
};
const t = (ui[document.documentElement.lang] || ui.en).split('|');
const base = new URL('.',document.currentScript.src);
const icons = {
 play:'M7 4L20 12L7 20Z', pause:'M8 5V19M16 5V19',
 prev:'M5 5V19M19 5L8 12L19 19Z', next:'M19 5V19M5 5L16 12L5 19Z',
 shuffle:'M3 5H6C11 5 13 19 18 19H21M18 16L21 19L18 22M3 19H6Q8 19 10 15M14 9Q16 5 18 5H21M18 2L21 5L18 8',
 repeat:'M3 11V9Q3 5 7 5H20L17 2M17 8L20 5M21 13V15Q21 19 17 19H4L7 22M7 16L4 19',
 close:'M6 6L18 18M6 18L18 6', fold:'M5 9L12 16L19 9',
 volume:'M3 9H7L12 4V20L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19',
 music:'M9 17V5L20 3V15M9 17a3 3 0 1 1-6 0a3 3 0 1 1 6 0M20 15a3 3 0 1 1-6 0a3 3 0 1 1 6 0'
};
const svg = name => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[name]+'"/></svg>';
const button = (name,i) => '<button type="button" data-audio="'+name+'" title="'+t[i]+'" aria-label="'+t[i]+'">'+svg(name)+'</button>';
const launcher = document.createElement('button');
launcher.className='music-toggle';
launcher.title=t[0];
launcher.setAttribute('aria-label',t[0]);
launcher.setAttribute('aria-haspopup','dialog');
const muted='<img alt="" width="36" height="36" src="'+new URL('art/mute.png',base)+'">';
launcher.innerHTML=muted;
document.querySelector('.language').before(launcher);
document.body.insertAdjacentHTML('beforeend', `
 <dialog id="listen" aria-labelledby="listen-title" aria-describedby="listen-text">
  <h2 id="listen-title">${t[1]}</h2>
  <p id="listen-text">${t[2]}</p><p class="ost-credit" lang="en">Enigmatic Box of Sound · Four Leaf Studios</p>
  <div><button class="start">${t[3]}</button><button autofocus class="cancel">${t[4]}</button></div>
 </dialog>
 <section id="player" aria-label="${t[0]}" hidden>
  <div class="track-row"><div aria-live="polite"><strong></strong><small></small></div>${button('fold',15)}${button('close',16)}</div>
  <div class="scrub"><time>0:00</time><input aria-label="${t[14]}" type="range" min="0" step="0.1" value="0"><time>0:00</time></div>
  <div class="transport">${button('shuffle',9)}${button('prev',5)}${button('play',6)}${button('next',8)}${button('repeat',10)}</div>
  <div class="loudness">${svg('volume')}<input aria-label="${t[13]}" type="range" min="0" max="100" value="30"><output>30%</output></div>
 </section>
 <div id="mini" hidden><button class="expand" aria-label="${t[0]}">${svg('music')}<span></span></button>${button('play',6)}</div>
`);
const dialog=document.querySelector('#listen'), panel=document.querySelector('#player'), mini=document.querySelector('#mini');
const get=selector=>panel.querySelector(selector);
const seek=get('.scrub input'), volume=get('.loudness input');
const audio=new Audio();
audio.preload='none';
panel.append(audio);
const sequence=tracks.map((_,i)=>i);
let order=sequence, pos=0, repeat=0;
function label(el,text) {
 el.title=text;
 el.setAttribute('aria-label',text);
}
function clock(seconds) {
 const s=Math.floor(seconds)||0;
 return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
}
function progress(){
 const duration=Number.isFinite(audio.duration)?audio.duration:0;
 seek.disabled=!duration;
 seek.max=duration;
 seek.value=audio.currentTime;
 get('time').textContent=clock(audio.currentTime);
 get('time:last-child').textContent=clock(duration);
 seek.setAttribute('aria-valuetext',clock(audio.currentTime)+' / '+clock(duration));
}
audio.ontimeupdate=audio.ondurationchange=progress;
seek.oninput=()=>{ audio.currentTime=Number(seek.value); progress(); };
volume.oninput=()=>{
 audio.volume=Number(volume.value)/100;
 get('output').value=volume.value+'%';
};
volume.oninput();
function playing(){
 for(const b of document.querySelectorAll('[data-audio="play"]')){
  label(b,t[audio.paused?6:7]);
  b.innerHTML=svg(audio.paused?'play':'pause');
 }
}
audio.onplay=audio.onpause=playing;
function play(){
 audio.play().catch(e=>{ if(e.name!=='AbortError') get('small').textContent=t[17]; });
}
function load(at=0,run=true){
 resumeAt=at;
 const [file,title,artist]=tracks[order[pos]];
 get('strong').textContent=mini.querySelector('span').textContent=title;
 get('small').textContent=artist+' · '+(pos+1)+' / '+tracks.length;
 audio.src=new URL('music/'+file,base);
 if(at) audio.addEventListener('loadedmetadata',()=>{ audio.currentTime=at; },{once:true});
 if(at && !run) audio.preload='metadata';
 progress();
 if(run) play();
}
function move(step){
 pos=(pos+step+order.length)%order.length;
 load();
}
audio.onended=()=>{
 if(repeat===2){audio.currentTime=0; play();}
 else if(pos<order.length-1 || repeat===1) move(1);
};
function fold(value){
 panel.hidden=value;
 mini.hidden=!value;
 (value?mini.querySelector('.expand'):get('[data-audio="fold"]')).focus({preventScroll:true});
}
function setRepeat(mode){
 repeat=mode;
 const b=get('[data-audio="repeat"]');
 label(b,t[10+mode]);
 b.dataset.mode=mode;
 b.setAttribute('aria-pressed',String(mode!==0));
}
function setShuffle(active){
 const current=order[pos];
 if(active){
  const rest=sequence.filter(i=>i!==current);
  for(let i=rest.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [rest[i],rest[j]]=[rest[j],rest[i]];
  }
  order=[current,...rest];
  pos=0;
 }else{
  order=sequence;
  pos=current;
 }
 get('[data-audio="shuffle"]').setAttribute('aria-pressed',String(active));
 get('small').textContent=tracks[current][2]+' · '+(pos+1)+' / '+tracks.length;
}
launcher.onclick=()=>{
 if(panel.hidden && mini.hidden)dialog.showModal();
 else fold(!panel.hidden);
};
dialog.querySelector('.cancel').onclick=()=>dialog.close();
dialog.querySelector('.start').onclick=()=>{
 dialog.close();
 pos=0;
 order=sequence;
 setShuffle(false);
 setRepeat(0);
 launcher.innerHTML=svg('music');
 fold(false);
 load();
};
// Another language or a route guide is another page: the player picks up there where it stopped here.
const key='katawa-shoujo.player';
addEventListener('pagehide',()=>{
 try{
  if(panel.hidden && mini.hidden) sessionStorage.removeItem(key);
  else sessionStorage.setItem(key,JSON.stringify({order,pos,repeat,at:audio.currentTime||resumeAt,on:!audio.paused||waiting,volume:volume.value,small:panel.hidden,shuffled:order!==sequence}));
 }catch{}
});
let resumeAt=0, waiting=false;
function resume(){
 let s;
 try{ s=JSON.parse(sessionStorage.getItem(key)); }catch{}
 if(!s || !Array.isArray(s.order) || !tracks[s.order[s.pos]]) return;
 order=s.shuffled?s.order:sequence;
 pos=s.pos;
 volume.value=s.volume;
 volume.oninput();
 setRepeat(s.repeat);
 get('[data-audio="shuffle"]').setAttribute('aria-pressed',String(s.shuffled));
 launcher.innerHTML=svg('music');
 panel.hidden=s.small;
 mini.hidden=!s.small;
 resumeAt=s.at;
 load(s.at,false);
 if(!s.on) return;
 waiting=true;
 // Some browsers want a click on every new page before sound: then it goes on with the first one.
 const go=e=>{
  if(e?.target.closest?.('[data-audio]')) return stop();
  audio.play().then(stop,()=>{});
 };
 const stop=()=>{ waiting=false; removeEventListener('pointerup',go); removeEventListener('keyup',go); };
 addEventListener('pointerup',go);
 addEventListener('keyup',go);
 go();
}
mini.querySelector('.expand').onclick=()=>fold(false);
for(const b of document.querySelectorAll('[data-audio]')){
 b.onclick=()=>{
  switch(b.dataset.audio){
   case 'play': if(audio.paused) play(); else audio.pause(); break;
   case 'prev': move(-1);break;
   case 'next': move(1);break;
   case 'repeat': setRepeat((repeat+1)%3);break;
   case 'shuffle': setShuffle(order===sequence);break;
   case 'fold': fold(true);break;
   case 'close':
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    panel.hidden=mini.hidden=true;
    launcher.innerHTML=muted;
    launcher.focus({preventScroll:true});
  }
 };
}
resume();
})();
