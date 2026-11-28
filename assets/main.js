const T={
 pop:{v:'ad_pop',b:'banner_pop',a:'bgm_pop',copy:'「シュワッと、ゆず。」',for:'新発売の告知や、若い層への最初の接点に。',look:'黄色い背景に、果物と水しぶきが飛び込む速いカット。',sound:'120BPMの、はねるプラックとキック。',alt:'ポップなトーンの静止画広告'},
 lux:{v:'ad_lux',b:'banner_lux',a:'bgm_lux',copy:'「静けさを、一滴。」',for:'ギフトや高価格帯、ブランドの格を上げたいときに。',look:'暗いスタジオに光を一本だけ入れ、泡をスローで見せる。',sound:'ゆっくり広がるパッドと、鈴の音。',alt:'高級なトーンの静止画広告'},
 emo:{v:'ad_emo',b:'banner_emo',a:'bgm_emo',copy:'「がんばった日の、夕方に。」',for:'日常の一場面に置いて、共感から覚えてもらいたいときに。',look:'夕方の窓辺。あとから手が入り、瓶を持ち上げる。',sound:'ピアノのアルペジオで、少し切ない進行。',alt:'エモーショナルなトーンの静止画広告'}};
const C={
 anime:{src:'mebu_anime',alt:'メブの設定画。アニメ調で手を振っている全身図',note:'基準にした設定画です。髪、双葉、服の色と形を、ほかのすべての絵でこの通りに保ちます。'},
 water:{src:'mebu_watercolor',alt:'メブの水彩絵本調イラスト。草原の石に座り、じょうろを持っている',note:'紙の質感を残した水彩調です。絵本や、やさしい雰囲気の商品に。'},
 '3d':{src:'mebu_3d',alt:'メブの3Dソフビ調イラスト。ジャンプしている',note:'立体のおもちゃのような3D調です。グッズの試作イメージや、明るい広告に。'},
 book:{src:'book_mebu',alt:'架空の絵本『メブと あめのひ』の表紙',note:'設定画のメブを場面に置き、題字を組んで表紙にしました。'}};
function tabs(group,fn){const bs=document.querySelectorAll(group+' [role=tab]');bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>x.setAttribute('aria-selected',x===b));fn(b.dataset);}));}
tabs('.tones .switch',d=>{const t=T[d.tone];const v=document.getElementById('tone-video');const playing=!v.paused;v.src='assets/video/'+t.v+'.mp4';v.poster='assets/img/poster_'+t.v+'.webp';if(playing)v.play();
 const i=document.getElementById('tone-banner');i.src='assets/img/'+t.b+'.webp';i.alt=t.alt;
 document.getElementById('tone-audio').src='assets/audio/'+t.a+'.mp3';
 document.getElementById('tone-copy').textContent=t.copy;document.getElementById('tone-for').textContent=t.for;document.getElementById('tone-look').textContent=t.look;document.getElementById('tone-sound').textContent=t.sound;});
tabs('.char-side .switch',d=>{const c=C[d.char];const i=document.getElementById('char-img');i.src='assets/img/'+c.src+'.webp';i.alt=c.alt;i.height=c.src==='book_mebu'?1600:1152;i.width=c.src==='book_mebu'?1200:864;document.getElementById('char-note').textContent=c.note;});
const BK={
 hand:{alt:'架空のパン屋「こむぎ灯」のA4チラシ。手描き風のパンかごのイラスト',k:'向いているお店',n:'家族で営むお店や、常連さんとの距離が近いお店に。'},
 nordic:{alt:'こむぎ灯のA4チラシ北欧ミニマル案。白い余白に田舎パンの写真と細い欧文',k:'向いているお店',n:'素材や製法にこだわる、少し価格帯の高いお店に。'},
 showa:{alt:'こむぎ灯のA4チラシ昭和レトロ案。赤と青緑の版ずれ風の店名と、ギンガムチェックの上のパン',k:'向いているお店',n:'商店街のお店や、懐かしさを売りにした催しに。'}};
const SK={
 clinical:{kv:'ねむのは クリニカル案のキービジュアル。淡い水色の背景に白いボトルと、必要なものを、必要なだけ。のコピー',pk:'ねむのは クリニカル案のパッケージ。白いポンプボトルに紺の欧文と和文のラベル',n:'成分や使い心地を、理屈で比べて選ぶ人に。'},
 natural:{kv:'ねむのは ナチュラル案のキービジュアル。麻の布と木漏れ日の中の茶色い瓶と、縦書きのコピー',pk:'ねむのは ナチュラル案のパッケージ。茶色の瓶にクラフト紙のラベルと縦書きの明朝',n:'植物由来のものや、ていねいな暮らしが好きな人に。'},
 luxury:{kv:'ねむのは ラグジュアリー案のキービジュアル。黒い大理石の上の金の蓋のクリーム容器と、眠るあいだに、満ちていく。のコピー',pk:'ねむのは ラグジュアリー案のパッケージ。黒い容器に金の欧文',n:'ギフトや、自分へのごほうびとして選ぶ人に。'}};
tabs('.brand-bk .switch',d=>{const b=BK[d.bk];const i=document.getElementById('bk-img');i.src='assets/img/flyer_ka_'+d.bk+'.webp';i.alt=b.alt;document.querySelector('#bk-note span').textContent=b.n;});
tabs('.brand-sk .switch',d=>{const b=SK[d.sk];const k=document.getElementById('sk-kv');k.src='assets/img/kv_nemu_'+d.sk+'.webp';k.alt=b.kv;const p=document.getElementById('sk-pkg');p.src='assets/img/pkg_nemu_'+d.sk+'.webp';p.alt=b.pk;document.querySelector('#sk-note span').textContent=b.n;});
// preload switch images
['banner_pop','banner_emo','mebu_watercolor','mebu_3d','flyer_ka_nordic','flyer_ka_showa','kv_nemu_natural','kv_nemu_luxury','pkg_nemu_natural','pkg_nemu_luxury'].forEach(n=>{const im=new Image();im.src='assets/img/'+n+'.webp';});
const sc=document.querySelector('.sticky-cta'),hc=document.querySelector('.hero .cta'),ct=document.querySelector('.contact');
if(sc&&'IntersectionObserver' in window){let a=true,b=false;const up=()=>sc.classList.toggle('show',!a&&!b);
 new IntersectionObserver(e=>{a=e[0].isIntersecting||e[0].boundingClientRect.top>0;up();}).observe(hc);
 new IntersectionObserver(e=>{b=e[0].isIntersecting;up();}).observe(ct);}
