/* =========================================================================
   ===== 1. Data & Config =====
   ========================================================================= */
var ITEMS = {
  apple:   {emoji:'🍎', base:10,  v:5},
  book:    {emoji:'📚', base:30,  v:15},
  tea:     {emoji:'🍵', base:80,  v:40},
  clothes: {emoji:'👕', base:150, v:70},
  phone:   {emoji:'📱', base:500, v:250}
};
var ITEM_KEYS = ['apple','book','tea','clothes','phone'];
var MARKETS = {east:'🏮', south:'🐟', west:'🐪', north:'🐴'};
var MARKET_KEYS = ['east','south','west','north'];

var CFG = {
  DAYS: 15,
  START_MONEY: 500,
  START_CAP: 20,
  DAY_SEC: 60,
  UP_BASE: 100,
  UP_ADD: 20,
  UP_MULT: 2,
  MAX_PLAYERS: 30,
  PEER_PREFIX: 'chang-an-'
};

var PEER_URLS = [
  'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',
  'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js'
];
var QR_URLS = [
  'https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'
];

/* =========================================================================
   ===== 2. i18n =====
   ========================================================================= */
var I18N = {
  zh: {
    appTitle:'小商人', room:'房间', dayOf:'第 {d}/{n} 天',
    leaderboard:'财富榜', watching:'正在围观', playersLabel:'玩家',
    noPlayers:'还没有商人加入', scanJoin:'扫描二维码加入',
    startGame:'开始游戏', forceNext:'强制进入下一天', restart:'重新开始',
    joinTitle:'加入小商人集市', nameLabel:'英文 / 昵称', namePh:'例如 David',
    cnLabel:'中文名', cnPh:'例如 大卫', joinBtn:'加入',
    needNames:'请把两个名字都填上',
    connecting:'正在连接…', connLost:'连接已中断',
    connFail:'连接失败，请刷新页面重试', roomNotFound:'房间不存在，请核对房间号',
    roomFull:'房间已满（最多 30 人）',
    lobbyTitle:'已加入，等待房主开始', lobbySub:'房间里已有 {n} 位商人',
    cash:'现金', bag:'背包', news:'今日市况', chooseMarket:'选择集市',
    buy1:'买 1', buyAll:'全买', sell1:'卖 1', sellAll:'全卖',
    upgrade:'升级背包', nextDay:'进入下一天',
    waitingOthers:'等待其他商人…', readyCount:'{r}/{n} 已就绪',
    price:'价格', stock:'库存', held:'持有',
    errMoney:'钱不够了！', errBag:'背包已满！', errStock:'这个集市没货了！',
    errSell:'你没有可卖的货', notNow:'现在还不能操作',
    bought:'买入 {n} 件', sold:'卖出 {n} 件',
    upgradedOk:'背包升级成功！容量 +20', upgradedNo:'钱不够升级背包',
    rankLabel:'你的名次', assetsLabel:'总资产', top3Label:'全场前三', finalLabel:'结算',
    title0:'血本无归 💸', title1:'街头走卒 🚶', title2:'富甲一方 💼', title3:'长安首富 👑',
    newsBoom:'{market}的{item}被疯狂抢购，价格暴涨！',
    newsCrash:'{market}的{item}大丰收，价格暴跌！',
    newsRobber:'{market}的{item}被洗劫一空，货品全无！',
    newsSale:'{market}今日大促，全场五折！',
    newsNormal:'今日各市风平浪静。',
    httpNote:'请通过 http/https 打开，file:// 无法建立 WebRTC 连接。',
    retry:'重试', close:'关闭', language:'语言', autoLang:'跟随房主',
    tip1:'💰 初始资金 500', tip2:'🎒 背包容量 20 件', tip3:'🏮 15 天，低买高卖',
    qrTitle:'扫码加入', qrSub:'用手机扫描二维码，房间号 {code}',
    item_apple:'苹果', item_book:'书', item_tea:'茶', item_clothes:'衣服', item_phone:'手机',
    mk_east:'东市', mk_south:'南市', mk_west:'西市', mk_north:'北市'
  },
  en: {
    appTitle:"Little Merchant", room:'ROOM', dayOf:'Day {d}/{n}',
    leaderboard:'Leaderboard', watching:'Watching', playersLabel:'PLAYERS',
    noPlayers:'No merchants yet', scanJoin:'Scan the QR code to join',
    startGame:'Start Game', forceNext:'Force Next Day', restart:'Restart',
    joinTitle:"Join the Little Merchant Market", nameLabel:'Display name', namePh:'e.g. David',
    cnLabel:'Chinese name', cnPh:'e.g. 大卫', joinBtn:'Join',
    needNames:'Please fill in both names',
    connecting:'Connecting…', connLost:'Connection lost',
    connFail:'Connection failed. Please refresh and try again.',
    roomNotFound:'Room not found. Check the room code.',
    roomFull:'Room is full (30 players).',
    lobbyTitle:'Joined! Waiting for the host to start', lobbySub:'{n} merchant(s) in the room',
    cash:'Cash', bag:'Bag', news:'Market News', chooseMarket:'Choose a market',
    buy1:'Buy 1', buyAll:'Buy All', sell1:'Sell 1', sellAll:'Sell All',
    upgrade:'Upgrade Bag', nextDay:'Next Day',
    waitingOthers:'Waiting for other merchants…', readyCount:'{r}/{n} ready',
    price:'Price', stock:'Stock', held:'Bag',
    errMoney:'Not enough money!', errBag:'Bag is full!', errStock:'Out of stock here!',
    errSell:'You have nothing to sell.', notNow:'Not available right now',
    bought:'Bought {n}', sold:'Sold {n}',
    upgradedOk:'Bag upgraded! +20 slots', upgradedNo:'Not enough money to upgrade',
    rankLabel:'Your rank', assetsLabel:'Total assets', top3Label:'Top 3', finalLabel:'Results',
    title0:'Broke 💸', title1:'Street Peddler 🚶', title2:'Rich Merchant 💼', title3:"Richest in Chang'an 👑",
    newsBoom:'{item} in {market} was frantically bought up — price soared!',
    newsCrash:'{item} in {market} had a bumper harvest — price crashed!',
    newsRobber:'{item} in {market} was robbed — goods are impossible to find!',
    newsSale:'Big sale in {market} today — everything half price!',
    newsNormal:'All markets are calm and peaceful today.',
    httpNote:'Open this page over http(s) — file:// breaks the WebRTC connection.',
    retry:'Retry', close:'Close', language:'Language', autoLang:'Follow host',
    tip1:'💰 Start with 500 cash', tip2:'🎒 Bag holds 20 items', tip3:'🏮 15 days to get rich',
    qrTitle:'Scan to join', qrSub:'Scan with your phone — room {code}',
    item_apple:'Apple', item_book:'Book', item_tea:'Tea', item_clothes:'Clothes', item_phone:'Phone',
    mk_east:'East Market', mk_south:'South Market', mk_west:'West Market', mk_north:'North Market'
  },
  tr: {
    appTitle:"Küçük Tüccar", room:'ODA', dayOf:'Gün {d}/{n}',
    leaderboard:'Liderlik Tablosu', watching:'İzleniyor', playersLabel:'OYUNCULAR',
    noPlayers:'Henüz tüccar yok', scanJoin:'Katılmak için QR kodu tara',
    startGame:'Oyunu Başlat', forceNext:'Sonraki Güne Geç', restart:'Yeniden Başlat',
    joinTitle:"Küçük Tüccar Pazarına Katıl", nameLabel:'Görünen ad', namePh:'örn. David',
    cnLabel:'Çince ad', cnPh:'örn. 大卫', joinBtn:'Katıl',
    needNames:'Lütfen iki adı da doldurun',
    connecting:'Bağlanıyor…', connLost:'Bağlantı kesildi',
    connFail:'Bağlantı başarısız. Sayfayı yenileyip tekrar deneyin.',
    roomNotFound:'Oda bulunamadı. Oda kodunu kontrol edin.',
    roomFull:'Oda dolu (30 oyuncu).',
    lobbyTitle:'Katıldın! Ev sahibinin başlatması bekleniyor', lobbySub:'Odada {n} tüccar var',
    cash:'Nakit', bag:'Çanta', news:'Pazar Haberleri', chooseMarket:'Pazar seç',
    buy1:'1 Al', buyAll:'Hepsini Al', sell1:'1 Sat', sellAll:'Hepsini Sat',
    upgrade:'Çantayı Yükselt', nextDay:'Sonraki Gün',
    waitingOthers:'Diğer tüccarlar bekleniyor…', readyCount:'{r}/{n} hazır',
    price:'Fiyat', stock:'Stok', held:'Çantada',
    errMoney:'Yeterli para yok!', errBag:'Çanta dolu!', errStock:'Burada stok yok!',
    errSell:'Satacak malın yok.', notNow:'Şu anda yapılamaz',
    bought:'{n} alındı', sold:'{n} satıldı',
    upgradedOk:'Çanta yükseltildi! +20 yer', upgradedNo:'Yükseltmek için para yetmiyor',
    rankLabel:'Sıralaman', assetsLabel:'Toplam varlık', top3Label:'İlk 3', finalLabel:'Sonuçlar',
    title0:'Beş Parasız 💸', title1:'Sokak Satıcısı 🚶', title2:'Zengin Tüccar 💼', title3:"Çang'an'ın En Zengini 👑",
    newsBoom:'{market}: {item} çılgınca kapışıldı — fiyat fırladı!',
    newsCrash:'{market}: {item} bol hasat geldi — fiyat çakıldı!',
    newsRobber:'{market}: {item} soyuldu — mal bulmak imkânsız!',
    newsSale:'{market}: büyük indirim — her şey yarı fiyatına!',
    newsNormal:'Bugün tüm pazarlar sakin.',
    httpNote:'Bu sayfayı http(s) üzerinden açın — file:// WebRTC bağlantısını bozar.',
    retry:'Yeniden Dene', close:'Kapat', language:'Dil', autoLang:'Ev sahibini izle',
    tip1:'💰 500 nakit ile başla', tip2:'🎒 Çanta 20 eşya taşır', tip3:'🏮 Zenginleşmek için 15 gün',
    qrTitle:'Katılmak için tara', qrSub:'Telefonunla tara — oda {code}',
    item_apple:'Elma', item_book:'Kitap', item_tea:'Çay', item_clothes:'Kıyafet', item_phone:'Telefon',
    mk_east:'Doğu Pazarı', mk_south:'Güney Pazarı', mk_west:'Batı Pazarı', mk_north:'Kuzey Pazarı'
  },
  ru: {
    appTitle:'Маленький торговец', room:'КОМНАТА', dayOf:'День {d}/{n}',
    leaderboard:'Таблица лидеров', watching:'Наблюдаем', playersLabel:'ИГРОКИ',
    noPlayers:'Пока нет торговцев', scanJoin:'Сканируйте QR-код, чтобы войти',
    startGame:'Начать игру', forceNext:'Следующий день', restart:'Перезапустить',
    joinTitle:'Войти на рынок', nameLabel:'Отображаемое имя', namePh:'напр. David',
    cnLabel:'Китайское имя', cnPh:'напр. 大卫', joinBtn:'Войти',
    needNames:'Заполните оба имени',
    connecting:'Подключение…', connLost:'Соединение потеряно',
    connFail:'Не удалось подключиться. Обновите страницу и попробуйте снова.',
    roomNotFound:'Комната не найдена. Проверьте код комнаты.',
    roomFull:'Комната заполнена (30 игроков).',
    lobbyTitle:'Вы в комнате! Ждём старта от ведущего', lobbySub:'Торговцев в комнате: {n}',
    cash:'Наличные', bag:'Сумка', news:'Новости рынка', chooseMarket:'Выберите рынок',
    buy1:'Купить 1', buyAll:'Купить всё', sell1:'Продать 1', sellAll:'Продать всё',
    upgrade:'Улучшить сумку', nextDay:'Следующий день',
    waitingOthers:'Ждём других торговцев…', readyCount:'Готовы {r}/{n}',
    price:'Цена', stock:'Запас', held:'В сумке',
    errMoney:'Не хватает денег!', errBag:'Сумка переполнена!', errStock:'Здесь нет товара!',
    errSell:'Вам нечего продавать.', notNow:'Сейчас это недоступно',
    bought:'Куплено: {n}', sold:'Продано: {n}',
    upgradedOk:'Сумка улучшена! +20 мест', upgradedNo:'Не хватает денег на улучшение',
    rankLabel:'Ваше место', assetsLabel:'Всего активов', top3Label:'Топ-3', finalLabel:'Итоги',
    title0:'Разорён 💸', title1:'Уличный торговец 🚶', title2:'Богатый купец 💼', title3:'Богатейший в Чанъане 👑',
    newsBoom:'{market}: {item} — паническая скупка, цена взлетела!',
    newsCrash:'{market}: {item} — огромный урожай, цена рухнула!',
    newsRobber:'{market}: {item} — украли всё, товара не найти!',
    newsSale:'{market}: большая распродажа, всё за полцены!',
    newsNormal:'Сегодня на всех рынках спокойно.',
    httpNote:'Открывайте страницу через http(s) — file:// нарушает WebRTC.',
    retry:'Повторить', close:'Закрыть', language:'Язык', autoLang:'Как у ведущего',
    tip1:'💰 Начните с 500 монет', tip2:'🎒 Сумка на 20 товаров', tip3:'🏮 15 дней до богатства',
    qrTitle:'Сканируйте, чтобы войти', qrSub:'Сканируйте телефоном — комната {code}',
    item_apple:'Яблоко', item_book:'Книга', item_tea:'Чай', item_clothes:'Одежда', item_phone:'Телефон',
    mk_east:'Восточный рынок', mk_south:'Южный рынок', mk_west:'Западный рынок', mk_north:'Северный рынок'
  }
};

/* =========================================================================
   ===== 3. Utilities =====
   ========================================================================= */
function T(key, vars, lg){
  var pack = I18N[lg] || I18N.zh;
  var s = pack[key];
  if(s === undefined) s = I18N.zh[key];
  if(s === undefined) return key;
  if(vars){
    for(var k in vars){
      if(Object.prototype.hasOwnProperty.call(vars,k)){
        s = s.split('{' + k + '}').join(String(vars[k]));
      }
    }
  }
  return s;
}
function esc(s){
  return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
  });
}
function fmtN(n){ return Number(n || 0).toLocaleString('en-US'); }
function randInt(a,b){ return a + Math.floor(Math.random() * (b - a + 1)); }
function pick(arr){ return arr[Math.floor(Math.random() * arr.length)]; }
function cleanStr(s, max){
  return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0, max || 16);
}
function titleKey(v){ return v < 500 ? 0 : (v < 2000 ? 1 : (v < 8000 ? 2 : 3)); }
function newsText(ev, lg){
  if(!ev || ev.type === 'normal') return T('newsNormal', null, lg);
  var vars = {market: T('mk_' + ev.market, null, lg), item: ev.item ? T('item_' + ev.item, null, lg) : ''};
  var key = 'news' + ev.type.charAt(0).toUpperCase() + ev.type.slice(1);
  return T(key, vars, lg);
}
function genRoomCode(){
  var pool = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  var s = '';
  for(var i=0;i<5;i++){ s += pool.charAt(Math.floor(Math.random()*pool.length)); }
  return s;
}
function loadScript(urls, ok, fail){
  var i = 0;
  (function next(){
    if(i >= urls.length){ fail(); return; }
    var s = document.createElement('script');
    s.src = urls[i++];
    s.async = true;
    s.onload = function(){ ok(); };
    s.onerror = function(){ s.remove(); next(); };
    document.head.appendChild(s);
  })();
}

/* =========================================================================
   ===== 4. Host Logic =====
   ========================================================================= */
var host = {
  peer: null,
  code: '',
  players: {},     // peerId -> player
  byToken: {},     // token  -> player
  phase: 'lobby',  // lobby | day | final
  day: 0,
  prices: null,
  event: null,
  endsAt: 0,
  lang: 'zh',
  focusPid: null,
  lockFocus: false,
  started: false,
  bootTries: 0
};

function joinedCount(){ return Object.keys(host.players).length; }
function readyCount(){
  var n = 0;
  for(var k in host.players){ if(host.players[k].ready) n++; }
  return n;
}
function bagUsed(p){
  var n = 0;
  for(var k in p.bag){ n += p.bag[k] || 0; }
  return n;
}
function netWorth(p){
  var n = p.money || 0;
  for(var k in p.bag){ if(p.bag[k]) n += p.bag[k] * ITEMS[k].base; }
  return n;
}
function sortedPlayers(){
  return Object.keys(host.players).map(function(k){ return host.players[k]; })
    .sort(function(a,b){
      var d = netWorth(b) - netWorth(a);
      if(d) return d;
      return String(a.name).localeCompare(String(b.name));
    });
}
function priceAt(market, item){
  if(!host.prices || !host.prices[market]) return ITEMS[item].base;
  return host.prices[market][item];
}
function stockAt(p, item){
  if(!p.stock || !p.stock[p.market]) return 0;
  return p.stock[p.market][item] || 0;
}
function timeLeft(){
  if(host.phase !== 'day') return 0;
  return Math.max(0, Math.ceil((host.endsAt - Date.now()) / 1000));
}

/* ---------- boot the host peer ---------- */
function startHost(){
  host.code = genRoomCode();
  var pid = CFG.PEER_PREFIX + host.code;
  try{ if(host.peer){ host.peer.destroy(); } }catch(e){}
  try{
    host.peer = new Peer(pid, {debug: 1});
  }catch(e){
    bootFail(); return;
  }
  var guard = setTimeout(function(){
    if(!host.peer || !host.peer.open) bootSlow();
  }, 22000);
  host.peer.on('open', function(){
    clearTimeout(guard);
    host.bootTries = 0;
    document.getElementById('boot').hidden = true;
    document.getElementById('hostView').hidden = false;
    document.getElementById('playerView').hidden = true;
    renderHost();
    // show the big QR once, right when the room is created
    if(!host.qrAutoShown){
      host.qrAutoShown = true;
      setTimeout(openQR, 300);
    }
  });
  host.peer.on('connection', function(conn){ bindConn(conn); });
  host.peer.on('disconnected', function(){
    try{ host.peer.reconnect(); }catch(e){}
  });
  host.peer.on('error', function(err){
    var type = err && err.type;
    if(type === 'unavailable-id'){
      host.bootTries++;
      if(host.bootTries < 4){ setTimeout(startHost, 400); }
      else { bootFail(); }
      return;
    }
    if(type === 'network' || type === 'server-error' || type === 'socket-error'){
      if(host.phase === 'lobby' && !host.peer.open){ bootFail(); }
    }
  });
}

function bindConn(conn){
  conn.on('data', function(data){
    try{ onHostMsg(conn, data); }catch(e){ console.warn('[host msg]', e); }
  });
  conn.on('close', function(){
    var p = playerByConn(conn);
    if(p){ p.online = false; renderHost(); }
  });
  conn.on('error', function(){});
}
function playerByConn(conn){
  for(var k in host.players){ if(host.players[k].conn === conn) return host.players[k]; }
    return null;
}

function onHostMsg(conn, msg){
  if(!msg || typeof msg !== 'object') return;
  if(msg.type === 'join'){ onJoin(conn, msg); return; }
  var p = playerByConn(conn);
  if(!p) return;
  if(msg.type === 'action') onAction(p, msg);
}

function onJoin(conn, msg){
  var token = cleanStr(msg.token, 64) || conn.peer;
  var existing = host.byToken[token];

  if(existing){
    // ---- reconnection: keep money / bag / stock, rebind the socket ----
    delete host.players[existing.id];
    existing.id = conn.peer;
    existing.conn = conn;
    existing.online = true;
    host.players[conn.peer] = existing;
    if(host.phase === 'day' && !existing.stock){
      existing.stock = genStock();
      applyStockEvent(existing.stock);
    }
    sendTo(existing, {type:'joined', id: existing.id, lang: host.lang});
    sendTo(existing, publicState(existing));
    sendTo(existing, {type:'phase', phase: host.phase, day: host.day, timeLeft: timeLeft(),
      players: joinedCount(), readyCount: readyCount()});
    renderHost();
    return;
  }

  if(joinedCount() >= CFG.MAX_PLAYERS){
    sendRaw(conn, {type:'err', key:'roomFull'});
    setTimeout(function(){ try{ conn.close(); }catch(e){} }, 400);
    return;
  }

  var p = {
    id: conn.peer,
    token: token,
    name: cleanStr(msg.name, 16) || 'Merchant',
    cn: cleanStr(msg.cnName, 10) || '',
    money: CFG.START_MONEY,
    cap: CFG.START_CAP,
    upgradeCost: CFG.UP_BASE,
    bag: {},
    market: 'east',
    stock: null,
    ready: false,
    online: true,
    conn: conn
  };
  if(host.phase === 'day'){
    p.stock = genStock();
    applyStockEvent(p.stock);
  }
  host.players[conn.peer] = p;
  host.byToken[token] = p;
  if(!host.focusPid) host.focusPid = p.id;

  sendTo(p, {type:'joined', id: p.id, lang: host.lang});
  sendTo(p, publicState(p));
  sendTo(p, {type:'phase', phase: host.phase, day: host.day, timeLeft: timeLeft(),
    players: joinedCount(), readyCount: readyCount()});
  broadcastPhase();
  renderHost();
}

function sendRaw(conn, msg){
  if(conn && conn.open){ try{ conn.send(msg); }catch(e){} }
}
function sendTo(p, msg){ sendRaw(p.conn, msg); }
function sendAll(msg){
  for(var k in host.players){ sendTo(host.players[k], msg); }
}
function broadcastPhase(){
  sendAll({type:'phase', phase: host.phase, day: host.day, timeLeft: timeLeft(),
    players: joinedCount(), readyCount: readyCount()});
}
function broadcastStates(){
  for(var k in host.players){ sendTo(host.players[k], publicState(host.players[k])); }
}

/* ---------- private state pushed to each phone ---------- */
function publicState(p){
  var st = {
    type: 'state',
    phase: host.phase,
    day: host.day,
    money: p.money,
    cap: p.cap,
    used: bagUsed(p),
    market: p.market || 'east',
    upgradeCost: p.upgradeCost,
    ready: !!p.ready,
    timeLeft: timeLeft(),
    players: joinedCount(),
    readyCount: readyCount(),
    event: host.event,
    items: []
  };
  if(host.phase === 'day' && host.prices){
    var m = st.market;
    st.items = ITEM_KEYS.map(function(k){
      return {
        k: k,
        price: priceAt(m, k),
        stock: stockAt(p, k),
        held: p.bag[k] || 0
      };
    });
  }
  if(host.phase === 'final'){ st.final = finalData(p); }
  return st;
}

/* ---------- day generation ---------- */
function genStock(){
  var s = {};
  MARKET_KEYS.forEach(function(m){
    s[m] = {};
    ITEM_KEYS.forEach(function(k){ s[m][k] = randInt(0, 20); });
  });
  return s;
}
function genPrices(){
  var pr = {};
  MARKET_KEYS.forEach(function(m){
    pr[m] = {};
    ITEM_KEYS.forEach(function(k){
      var it = ITEMS[k];
      pr[m][k] = Math.max(1, it.base + randInt(-it.v, it.v));
    });
  });
  host.prices = pr;

  var types = ['boom','crash','robber','sale','normal','normal'];
  var ev = {type: pick(types)};
  if(ev.type === 'boom' || ev.type === 'crash' || ev.type === 'robber'){
    ev.market = pick(MARKET_KEYS);
    ev.item = pick(ITEM_KEYS);
  } else if(ev.type === 'sale'){
    ev.market = pick(MARKET_KEYS);
  }

  if(ev.type === 'boom'){
    pr[ev.market][ev.item] = Math.max(1, Math.round(pr[ev.market][ev.item] * 3));
  } else if(ev.type === 'crash'){
    pr[ev.market][ev.item] = Math.max(1, Math.round(pr[ev.market][ev.item] * 0.3));
  } else if(ev.type === 'sale'){
    ITEM_KEYS.forEach(function(k){
      pr[ev.market][k] = Math.max(1, Math.round(pr[ev.market][k] * 0.5));
    });
  }
  host.event = ev;
}
function applyStockEvent(stock){
  var ev = host.event;
  if(!ev || !stock) return;
  if(ev.type === 'boom'){ stock[ev.market][ev.item] = randInt(0, 2); }
  else if(ev.type === 'crash'){ stock[ev.market][ev.item] += 50; }
  else if(ev.type === 'robber'){ stock[ev.market][ev.item] = 0; }
  else if(ev.type === 'sale'){
    ITEM_KEYS.forEach(function(k){ stock[ev.market][k] += 10; });
  }
}

function resetPlayer(p){
  p.money = CFG.START_MONEY;
  p.cap = CFG.START_CAP;
  p.upgradeCost = CFG.UP_BASE;
  p.bag = {};
  p.stock = null;
  p.ready = false;
  p.market = 'east';
}
function startGame(){
  if(host.phase !== 'lobby') return;
  for(var k in host.players){ resetPlayer(host.players[k]); }
  host.day = 0;
  host.event = null;
  sendAll({type:'start'});
  nextDay();
}
function nextDay(){
  if(host.phase === 'final') return;
  if(host.day >= CFG.DAYS){ endGame(); return; }

  host.day++;
  genPrices();
  for(var k in host.players){
    var p = host.players[k];
    p.stock = genStock();
    applyStockEvent(p.stock);
    p.ready = false;
    p.market = p.market || 'east';
  }
  host.endsAt = Date.now() + CFG.DAY_SEC * 1000;
  host.phase = 'day';

  broadcastStates();
  broadcastPhase();
  updateTimers(CFG.DAY_SEC);
  renderHost();
}
function endGame(){
  host.phase = 'final';
  host.endsAt = 0;
  var list = sortedPlayers();
  list.forEach(function(p){
    var fd = finalData(p);
    sendTo(p, {type:'final', rank: fd.rank, money: fd.money, title: fd.title, top3: fd.top3});
    sendTo(p, publicState(p));
  });
  broadcastPhase();
  renderHost();
}
function restartGame(){
  host.phase = 'lobby';
  host.day = 0;
  host.endsAt = 0;
  host.event = null;
  host.prices = null;
  for(var k in host.players){ resetPlayer(host.players[k]); }
  updateTimers(0);
  broadcastStates();
  broadcastPhase();
  renderHost();
}
function finalData(p){
  var list = sortedPlayers();
  var rank = 1;
  for(var i=0;i<list.length;i++){ if(list[i].id === p.id){ rank = i + 1; break; } }
  var money = netWorth(p);
  return {
    rank: rank,
    money: money,
    title: titleKey(money),
    top3: list.slice(0,3).map(function(x){
      return {name: x.name, cn: x.cn, money: netWorth(x)};
    })
  };
}

/* ---------- player actions ---------- */
function onAction(p, msg){
  if(host.phase !== 'day'){
    sendTo(p, {type:'toast', key:'notNow'});
    return;
  }
  var a = msg.action;

  if(a === 'ready'){
    p.ready = true;
    sendTo(p, publicState(p));
    broadcastPhase();
    renderHost();
    maybeAdvance();
    return;
  }
  if(a === 'goto'){
    if(MARKET_KEYS.indexOf(msg.market) >= 0){ p.market = msg.market; }
    sendTo(p, publicState(p));
    return;
  }
  if(a === 'upgrade'){
    if(p.money < p.upgradeCost){
      sendTo(p, {type:'toast', key:'upgradedNo'});
      return;
    }
    p.money -= p.upgradeCost;
    p.cap += CFG.UP_ADD;
    p.upgradeCost *= CFG.UP_MULT;
    sendTo(p, {type:'toast', key:'upgradedOk'});
    sendTo(p, publicState(p));
    renderHost();
    return;
  }
  if(p.ready){
    // already pressed "Next Day" -> that merchant's day is over
    sendTo(p, {type:'toast', key:'notNow'});
    return;
  }
  if(!msg.item || !ITEMS[msg.item]){
    sendTo(p, {type:'toast', key:'notNow'});
    return;
  }
  var market = p.market;
  var item = msg.item;
  var price = priceAt(market, item);
  var stock = stockAt(p, item);

  if(a === 'buy' || a === 'buyAll'){
    var space = p.cap - bagUsed(p);
    var afford = Math.floor(p.money / price);
    var max = Math.min(stock, space, afford);
    var qty = (a === 'buyAll') ? max : Math.min(1, max);
    if(qty <= 0){
      var errKey = stock <= 0 ? 'errStock' : (space <= 0 ? 'errBag' : 'errMoney');
      sendTo(p, {type:'toast', key: errKey});
      return;
    }
    p.money -= price * qty;
    p.bag[item] = (p.bag[item] || 0) + qty;
    p.stock[market][item] -= qty;
    sendTo(p, {type:'toast', key:'bought', vars:{n: qty}});
    sendTo(p, publicState(p));
    renderHost();
    return;
  }

  if(a === 'sell' || a === 'sellAll'){
    var held = p.bag[item] || 0;
    var q2 = (a === 'sellAll') ? held : Math.min(1, held);
    if(q2 <= 0){
      sendTo(p, {type:'toast', key:'errSell'});
      return;
    }
    p.money += price * q2;
    p.bag[item] -= q2;
    if(p.bag[item] <= 0) delete p.bag[item];
    if(p.stock && p.stock[market]) p.stock[market][item] += q2;
    sendTo(p, {type:'toast', key:'sold', vars:{n: q2}});
    sendTo(p, publicState(p));
    renderHost();
    return;
  }
}
function maybeAdvance(){
  if(host.phase !== 'day') return;
  if(joinedCount() === 0) return;
  var all = true;
  for(var k in host.players){ if(!host.players[k].ready){ all = false; break; } }
  if(all) nextDay();
}

/* ---------- ticking ---------- */
setInterval(function(){
  if(host.phase !== 'day') return;
  var tl = timeLeft();
  updateTimers(tl);
  sendAll({type:'phase', phase:'day', day: host.day, timeLeft: tl,
    players: joinedCount(), readyCount: readyCount()});
  if(tl <= 0){ nextDay(); }
}, 1000);

setInterval(function(){
  if(!host.peer) return;
  var list = Object.keys(host.players).map(function(k){ return host.players[k]; })
    .filter(function(p){ return p.online; });
  if(!list.length) return;
  if(host.lockFocus) return;
  var idx = -1;
  for(var i=0;i<list.length;i++){ if(list[i].id === host.focusPid) idx = i; }
  host.focusPid = list[(idx + 1) % list.length].id;
  renderMirror();
  renderCaps();
}, 4000);

function updateTimers(tl){
  var t = document.getElementById('hTimer');
  var running = (host.phase === 'day');
  if(t) t.textContent = running ? (tl + 's') : '—';
  var ring = document.getElementById('hRing');
  if(ring){
    var c = 113.1;
    var frac = running ? Math.max(0, Math.min(CFG.DAY_SEC, tl)) / CFG.DAY_SEC : 0;
    ring.style.strokeDashoffset = String(c * (1 - frac));
  }
  var nodes = document.querySelectorAll('[data-cd]');
  for(var i=0;i<nodes.length;i++){ nodes[i].textContent = tl + 's'; }
  var chips = document.querySelectorAll('.chip.time');
  for(var j=0;j<chips.length;j++){ chips[j].classList.toggle('low', running && tl <= 10); }
}

/* =========================================================================
   ===== 5. Player Logic =====
   ========================================================================= */
var P = {
  room: '',
  lang: 'zh',
  hostLang: 'zh',    // language the host last broadcast
  langAuto: true,    // true = follow the host, false = player picked their own
  token: '',
  names: {name: '', cn: ''},
  peer: null,
  conn: null,
  joined: false,
  connected: false,
  view: 'join',      // join | connecting | game
  state: null,
  phase: 'lobby',
  timeLeft: 0,
  tAt: 0,
  busy: false,
  err: '',
  final: null
};

function detectLang(){
  var l = (navigator.language || 'zh').toLowerCase();
  if(l.indexOf('tr') === 0) return 'tr';
  if(l.indexOf('ru') === 0) return 'ru';
  if(l.indexOf('zh') === 0) return 'zh';
  if(l.indexOf('en') === 0) return 'en';
  return 'zh';
}
function getToken(room){
  var key = 'cam_tok_' + room;
  var t = null;
  try{ t = sessionStorage.getItem(key); }catch(e){}
  if(!t){
    t = Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    try{ sessionStorage.setItem(key, t); }catch(e){}
  }
  return t;
}

function bindLangSheet(){
  var sheet = document.getElementById('langSheet');
  if(!sheet) return;
  sheet.addEventListener('click', function(e){
    var item = e.target && e.target.closest ? e.target.closest('[data-langset]') : null;
    if(item){ setPlayerLang(item.getAttribute('data-langset')); return; }
    if(e.target === sheet || (e.target.closest && e.target.closest('#lsClose'))){ closeLangSheet(); }
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') closeLangSheet();
  });
}

function initPlayer(room){
  P.room = (room || '').toUpperCase();
  P.lang = detectLang();
  P.token = getToken(P.room);
  document.getElementById('playerView').hidden = false;
  document.getElementById('hostView').hidden = true;
  document.getElementById('boot').hidden = true;

  // a language this player picked earlier wins over the host broadcast
  var savedLang = null;
  try{ savedLang = sessionStorage.getItem('cam_lang_' + P.room); }catch(e){}
  if(savedLang === 'auto'){ P.langAuto = true; }
  else if(savedLang && I18N[savedLang]){ P.langAuto = false; P.lang = savedLang; }

  document.getElementById('ovBtn').onclick = function(){ location.reload(); };
  bindLangSheet();

  // auto-rejoin after a reload: same tab keeps the token + names
  var saved = null;
  try{ saved = sessionStorage.getItem('cam_names_' + P.room); }catch(e){}
  if(saved){
    try{
      var o = JSON.parse(saved);
      if(o && o.name && o.cn){
        P.names = {name: String(o.name), cn: String(o.cn)};
        connectToHost();
        return;
      }
    }catch(e){}
  }
  P.view = 'join';
  renderPhone();
}

function setView(v){
  P.view = v;
  renderPhone();
}

function connectToHost(){
  P.err = '';
  setView('connecting');
  if(P.peer){ try{ P.peer.destroy(); }catch(e){} }
  P.conn = null;
  P.joined = false;

  try{
    P.peer = new Peer();
  }catch(e){
    P.err = 'connFail'; renderPhone(); return;
  }

  var guard = setTimeout(function(){
    if(!P.conn || !P.conn.open){
      if(P.view !== 'game'){ P.err = 'connFail'; renderPhone(); if(P.peer){ try{P.peer.destroy();}catch(e){} } }
    }
  }, 16000);

  P.peer.on('open', function(){
    var conn = P.peer.connect(CFG.PEER_PREFIX + P.room, {reliable: true});
    P.conn = conn;
    conn.on('open', function(){
      clearTimeout(guard);
      P.connected = true;
      sendToHost({type:'join', name: P.names.name, cnName: P.names.cn, token: P.token});
    });
    conn.on('data', onPlayerMsg);
    conn.on('close', function(){
      P.connected = false;
      if(P.view === 'game'){ showOverlay(T('connLost', null, P.lang)); }
    });
    conn.on('error', function(){});
  });

  P.peer.on('error', function(err){
    clearTimeout(guard);
    var type = err && err.type;
    if(P.view === 'game'){
      showOverlay(T('connLost', null, P.lang));
      return;
    }
    P.err = (type === 'peer-unavailable') ? 'roomNotFound' : 'connFail';
    renderPhone();
  });

  P.peer.on('disconnected', function(){
    if(P.view === 'game'){ showOverlay(T('connLost', null, P.lang)); }
  });
}

function sendToHost(msg){
  if(P.conn && P.conn.open){ try{ P.conn.send(msg); }catch(e){} }
}

function onPlayerMsg(msg){
  if(!msg || typeof msg !== 'object') return;
  switch(msg.type){
    case 'joined':
      P.joined = true;
      P.connected = true;
      if(msg.lang){ P.hostLang = msg.lang; if(P.langAuto) P.lang = msg.lang; }
      P.view = 'game';
      renderPhone();
      break;
    case 'lang':
      if(msg.lang){
        P.hostLang = msg.lang;
        if(P.langAuto) P.lang = msg.lang;
        P.view = 'game';
        renderPhone();
      }
      break;
    case 'state':
      P.state = msg;
      P.phase = msg.phase || P.phase;
      P.timeLeft = (typeof msg.timeLeft === 'number') ? msg.timeLeft : P.timeLeft;
      P.tAt = Date.now();
      if(msg.final) P.final = msg.final;
      P.view = 'game';
      renderPhone();
      break;
    case 'phase':
      P.phase = msg.phase;
      if(msg.lang) P.lang = msg.lang;
      if(typeof msg.timeLeft === 'number'){ P.timeLeft = msg.timeLeft; P.tAt = Date.now(); }
      if(P.state){
        P.state.phase = msg.phase;
        P.state.players = msg.players || P.state.players;
        P.state.readyCount = msg.readyCount || 0;
        P.state.timeLeft = P.timeLeft;
      }
      P.view = 'game';
      renderPhone();
      break;
    case 'start':
      P.phase = 'day';
      P.view = 'game';
      renderPhone();
      break;
    case 'final':
      P.final = {rank: msg.rank, money: msg.money, title: msg.title, top3: msg.top3 || []};
      if(P.state){ P.state.final = P.final; P.state.phase = 'final'; P.phase = 'final'; }
      renderPhone();
      break;
    case 'toast':
      showToast(T(msg.key, msg.vars, P.lang));
      break;
    case 'err':
      showToast(T(msg.key, null, P.lang));
      if(msg.key === 'roomFull'){
        P.err = 'roomFull';
        P.view = 'connecting';
        renderPhone();
      }
      break;
  }
}

function act(payload){
  if(!P.conn || !P.conn.open) return;
  if(P.busy) return;
  P.busy = true;
  setTimeout(function(){ P.busy = false; }, 220);
  sendToHost(payload);
}

var toastTimer = null;
function showToast(text){
  var el = document.getElementById('toast');
  if(!el) return;
  el.textContent = text;
  el.classList.add('show');
  if(toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ el.classList.remove('show'); }, 1500);
}
function showOverlay(text){
  var ov = document.getElementById('overlay');
  document.getElementById('ovMsg').textContent = text;
  ov.hidden = false;
}

/* local countdown tick for the phone */
setInterval(function(){
  if(P.view !== 'game' || P.phase !== 'day') return;
  if(!P.timeLeft) return;
  var tl = Math.max(0, P.timeLeft - Math.floor((Date.now() - P.tAt) / 1000));
  var chips = document.querySelectorAll('.chip.time');
  for(var i=0;i<chips.length;i++){ chips[i].classList.toggle('low', tl <= 10); }
  var nodes = document.querySelectorAll('[data-cd]');
  for(var j=0;j<nodes.length;j++){ nodes[j].textContent = tl + 's'; }
}, 1000);

/* =========================================================================
   ===== 6. Rendering =====
   ========================================================================= */

/* ---------- 6.a host ---------- */
function renderHost(){
  if(!document.getElementById('hostView')) return;
  renderHead();
  renderBoard();
  renderCaps();
  renderMirror();
  fitMirror();
  updateTimers(host.phase === 'day' ? timeLeft() : 0);
}

function renderHead(){
  var el;
  el = document.getElementById('hCode'); if(el) el.textContent = host.code || '-----';
  el = document.getElementById('hTitle'); if(el) el.textContent = T('appTitle', null, host.lang);
  el = document.getElementById('hDay'); if(el) el.textContent = T('dayOf', {d: host.day, n: CFG.DAYS}, host.lang);
  el = document.getElementById('httpNote'); if(el) el.textContent = T('httpNote', null, host.lang);

  var hostView = document.getElementById('hostView');
  var nodes = hostView.querySelectorAll('[data-i18n]');
  for(var i=0;i<nodes.length;i++){
    nodes[i].textContent = T(nodes[i].getAttribute('data-i18n'), null, host.lang);
  }
  var lbtns = document.querySelectorAll('.langs button');
  for(var j=0;j<lbtns.length;j++){ lbtns[j].classList.toggle('on', lbtns[j].getAttribute('data-lang') === host.lang); }

  var sb = document.getElementById('startBtn');
  if(sb) sb.disabled = (host.phase !== 'lobby');
  var nb = document.getElementById('nextBtn');
  if(nb) nb.disabled = (host.phase !== 'day');
  var rb = document.getElementById('restartBtn');
  if(rb) rb.disabled = (host.phase === 'lobby' && host.day === 0);

  el = document.getElementById('pCount');
  if(el) el.textContent = joinedCount() + '/' + CFG.MAX_PLAYERS;
  el = document.getElementById('lbCount');
  if(el) el.textContent = joinedCount() ? String(joinedCount()) : '';

  el = document.getElementById('joinHint');
  if(el){
    if(host.phase === 'lobby'){
      el.textContent = T('scanJoin', null, host.lang) + '  ' + joinURL();
    } else {
      el.textContent = '';
    }
  }
}

function renderBoard(){
  var wrap = document.getElementById('lbList');
  if(!wrap) return;
  var top = wrap.scrollTop;
  var list = sortedPlayers();
  if(!list.length){
    wrap.innerHTML = '<div class="lb-empty">' + esc(T('noPlayers', null, host.lang)) + '</div>';
    return;
  }
  var html = '';
  for(var i=0;i<list.length;i++){
    var p = list[i];
    var rank = i + 1;
    html += '<div class="lb-row' + (rank === 1 ? ' top' : '') + (p.online ? '' : ' off') + '">' +
      '<span class="lb-rank">' + rank + '</span>' +
      '<span class="lb-name">' + esc(p.name) +
        (p.cn ? '<em class="lb-cn">' + esc(p.cn) + '</em>' : '') +
        (p.ready ? '<span class="lb-ok">✅</span>' : '') +
        (p.online ? '' : '<span class="lb-off">●</span>') +
      '</span>' +
      '<span class="lb-money">💰 ' + fmtN(netWorth(p)) + '</span>' +
    '</div>';
  }
  wrap.innerHTML = html;
  wrap.scrollTop = top;
}

function renderCaps(){
  var grid = document.getElementById('ppGrid');
  if(!grid) return;
  var keys = Object.keys(host.players);
  if(!keys.length){
    grid.innerHTML = '<div class="pp-empty">' + esc(T('noPlayers', null, host.lang)) + '</div>';
    return;
  }
  var html = '';
  keys.forEach(function(k){
    var p = host.players[k];
    html += '<button class="cap' + (p.online ? '' : ' off') + (host.focusPid === p.id ? ' on' : '') +
      '" data-pid="' + esc(p.id) + '">' +
      '<span class="cap-dot"></span>' +
      '<span class="cap-n">' + esc(p.name) + '</span>' +
      (p.cn ? '<span class="cap-cn">' + esc(p.cn) + '</span>' : '') +
      (p.ready ? '<span class="cap-cn">✅</span>' : '') +
    '</button>';
  });
  grid.innerHTML = html;
}

function renderMirror(){
  var p = host.focusPid ? host.players[host.focusPid] : null;
  if(!p){
    var keys = Object.keys(host.players);
    if(keys.length){ p = host.players[keys[0]]; host.focusPid = p.id; }
  }
  var nameEl = document.getElementById('watchName');
  var lockEl = document.getElementById('lockTag');
  var box = document.getElementById('mirrorPhone');
  if(!box) return;

  if(!p){
    if(nameEl) nameEl.textContent = '—';
    if(lockEl) lockEl.textContent = '';
    box.innerHTML = '<div class="mirror-empty">' + esc(T('noPlayers', null, host.lang)) + '</div>';
    return;
  }
  if(nameEl) nameEl.textContent = p.name + (p.cn ? ' ' + p.cn : '');
  if(lockEl) lockEl.textContent = host.lockFocus ? '🔒 LOCK' : '🔄 AUTO';
  box.innerHTML = phoneScreenHTML({
    lang: host.lang,
    st: publicState(p),
    timeLeft: timeLeft()
  });
}

function fitMirror(){
  var wrap = document.getElementById('mirrorWrap');
  var ph = document.getElementById('mirrorPhone');
  if(!wrap || !ph) return;
  var w = wrap.clientWidth - 18;
  var h = wrap.clientHeight - 12;
  if(w <= 0 || h <= 0) return;
  var s = Math.min(w / 375, h / 660);
  ph.style.transform = 'scale(' + s + ')';
  ph.style.left = Math.max(0, (wrap.clientWidth - 375 * s) / 2) + 'px';
  ph.style.top = Math.max(0, (wrap.clientHeight - 660 * s) / 2) + 'px';
}
window.addEventListener('resize', function(){ fitMirror(); });

/* ---------- 6.b phone screen (shared by phones AND the host mirror) ---------- */
function phoneScreenHTML(o){
  var st = o.st || {phase:'lobby', money: CFG.START_MONEY, cap: CFG.START_CAP, used: 0,
    market: 'east', upgradeCost: CFG.UP_BASE, ready: false, items: [], players: 0, readyCount: 0};
  var L = o.lang || 'zh';
  var phase = st.phase || 'lobby';
  var body = '';
  if(phase === 'lobby') body = phLobby(st, L);
  else if(phase === 'final') body = phFinal(st, L);
  else body = phDay(st, L, o.timeLeft == null ? 0 : o.timeLeft);
  return '<div class="ph phase-' + phase + '">' + body + '</div>';
}

function phLobby(st, L){
  return '<button class="globe-fab" data-act="langsheet" aria-label="language">🌐</button>' +
  '<div class="lob">' +
    '<div class="lob-lamp">🏮</div>' +
    '<div class="lob-title">' + esc(T('lobbyTitle', null, L)) + '</div>' +
    '<div class="lob-sub">' + esc(T('lobbySub', {n: st.players || 0}, L)) + '</div>' +
    '<div class="lob-dots"><i></i><i></i><i></i></div>' +
  '</div>';
}

function phFinal(st, L){
  var f = st.final || {rank: 0, money: 0, title: 0, top3: []};
  var rows = '';
  (f.top3 || []).forEach(function(x, i){
    rows += '<div class="fin-row' + (i === 0 ? ' gold' : '') + '">' +
      '<span class="fr-n">' + (i + 1) + '</span>' +
      '<span class="fr-name">' + esc(x.name) + (x.cn ? ' ' + esc(x.cn) : '') + '</span>' +
      '<span class="fr-m">💰 ' + fmtN(x.money) + '</span>' +
    '</div>';
  });
  return '<div class="ph-top">' +
      '<span class="chip">' + esc(T('finalLabel', null, L)) + '</span>' +
      '<span class="chip">' + esc(T('dayOf', {d: st.day || CFG.DAYS, n: CFG.DAYS}, L)) + '</span>' +
      '<button class="chip globe" data-act="langsheet" aria-label="language">🌐</button>' +
    '</div>' +
    '<div class="fin">' +
      '<div class="fin-label">' + esc(T('rankLabel', null, L)) + '</div>' +
      '<div class="fin-rank">#' + (f.rank || 0) + '</div>' +
      '<div class="fin-label" style="margin-top:10px">' + esc(T('assetsLabel', null, L)) + '</div>' +
      '<div class="fin-assets">💰 ' + fmtN(f.money) + '</div>' +
      '<div class="fin-title">' + esc(T('title' + (f.title || 0), null, L)) + '</div>' +
      '<div class="fin-sub">' + esc(T('top3Label', null, L)) + '</div>' +
      '<div class="fin-list">' + rows + '</div>' +
    '</div>';
}

function phDay(st, L, tl){
  var top = '<div class="ph-top">' +
    '<span class="chip">' + esc(T('dayOf', {d: st.day || 0, n: CFG.DAYS}, L)) + '</span>' +
    '<span class="chip money">💰 ' + fmtN(st.money) + '</span>' +
    '<span class="chip bag">🎒 ' + (st.used || 0) + '/' + (st.cap || 0) + '</span>' +
    '<span class="chip time' + (tl <= 10 ? ' low' : '') + '">⏱ <span data-cd>' + tl + 's</span></span>' +
    '<button class="chip globe" data-act="langsheet" aria-label="language">🌐</button>' +
  '</div>';

  var news = '<div class="ph-news">' +
    '<span class="news-ico">📰</span>' +
    '<span class="news-t">' + esc(newsText(st.event, L)) + '</span>' +
  '</div>';

  if(st.ready){
    return top + news +
      '<div class="ph-wait">' +
        '<div class="spinner big"></div>' +
        '<span class="w-title">' + esc(T('waitingOthers', null, L)) + '</span>' +
        '<span class="w-sub">' + esc(T('readyCount', {r: st.readyCount || 1, n: st.players || 1}, L)) + '</span>' +
      '</div>';
  }

  var tabs = '<div class="ph-tabs">';
  MARKET_KEYS.forEach(function(m){
    tabs += '<button class="tab' + (st.market === m ? ' on' : '') + '" data-act="goto" data-market="' + m + '">' +
      '<span class="tab-e">' + MARKETS[m] + '</span>' +
      '<span class="tab-n">' + esc(T('mk_' + m, null, L)) + '</span>' +
    '</button>';
  });
  tabs += '</div>';

  var list = '<div class="ph-list">';
  var items = st.items || [];
  if(!items.length){
    list += '<div class="lob-sub" style="padding:24px 4px;text-align:center">…</div>';
  }
  items.forEach(function(it){
    list += prodCard(it, L);
  });
  list += '</div>';

  var foot = '<div class="ph-foot">' +
    '<button class="btn upg" data-act="upgrade"' + (st.money < st.upgradeCost ? ' disabled' : '') + '>' +
      '<span class="u1">' + esc(T('upgrade', null, L)) + '</span>' +
      '<span class="u2">💰 ' + fmtN(st.upgradeCost) + '</span>' +
    '</button>' +
    '<button class="btn primary" data-act="ready"><span>' + esc(T('nextDay', null, L)) + '</span></button>' +
  '</div>';

  return top + news + tabs + list + foot;
}

function prodCard(it, L){
  var I = ITEMS[it.k];
  var buyDis = it.stock <= 0;
  var sellDis = it.held <= 0;
  return '<div class="prod">' +
    '<div class="prod-top">' +
      '<span class="p-e">' + I.emoji + '</span>' +
      '<span class="p-n">' + esc(T('item_' + it.k, null, L)) + '</span>' +
      '<span class="p-p">💰 ' + fmtN(it.price) + '</span>' +
    '</div>' +
    '<div class="prod-meta">' +
      '<span>📦 ' + esc(T('stock', null, L)) + ' ' + it.stock + '</span>' +
      '<span>🎒 ' + esc(T('held', null, L)) + ' ' + it.held + '</span>' +
    '</div>' +
    '<div class="prod-acts">' +
      '<button class="b buy" data-act="buy" data-item="' + it.k + '"' + (buyDis ? ' disabled' : '') + '>' + esc(T('buy1', null, L)) + '</button>' +
      '<button class="b buy" data-act="buyAll" data-item="' + it.k + '"' + (buyDis ? ' disabled' : '') + '>' + esc(T('buyAll', null, L)) + '</button>' +
      '<button class="b sell" data-act="sell" data-item="' + it.k + '"' + (sellDis ? ' disabled' : '') + '>' + esc(T('sell1', null, L)) + '</button>' +
      '<button class="b sell" data-act="sellAll" data-item="' + it.k + '"' + (sellDis ? ' disabled' : '') + '>' + esc(T('sellAll', null, L)) + '</button>' +
    '</div>' +
  '</div>';
}

/* ---------- 6.c phone client screens ---------- */
function langBtns(){
  var out = '';
  ['en','tr','ru','zh'].forEach(function(l){
    out += '<button data-act="lang" data-lang="' + l + '" class="' + (P.lang === l ? 'on' : '') + '">' +
      (l === 'zh' ? '中文' : l.toUpperCase()) + '</button>';
  });
  return out;
}

function phJoin(){
  var L = P.lang;
  return '<div class="join">' +
    '<div class="join-lamp">🏮</div>' +
    '<h1 class="join-t">' + esc(T('joinTitle', null, L)) + '</h1>' +
    '<div class="join-room"><span class="jr-l">' + esc(T('room', null, L)) + '</span>' +
      '<b class="jr-c">' + esc(P.room) + '</b></div>' +
    '<div class="field"><span class="fl">' + esc(T('nameLabel', null, L)) + '</span>' +
      '<input id="inName" maxlength="16" autocomplete="off" placeholder="' + esc(T('namePh', null, L)) + '"></div>' +
    '<div class="field"><span class="fl">' + esc(T('cnLabel', null, L)) + '</span>' +
      '<input id="inCn" maxlength="10" autocomplete="off" placeholder="' + esc(T('cnPh', null, L)) + '"></div>' +
    '<button class="btn primary big" data-act="join"><span>' + esc(T('joinBtn', null, L)) + '</span></button>' +
    '<div class="join-err" id="joinErr">' + esc(P.err ? T(P.err, null, L) : '') + '</div>' +
    '<div class="join-tips">' +
      '<span class="jt">' + esc(T('tip1', null, L)) + '</span>' +
      '<span class="jt">' + esc(T('tip2', null, L)) + '</span>' +
      '<span class="jt">' + esc(T('tip3', null, L)) + '</span>' +
    '</div>' +
    '<div class="langs small">' + langBtns() + '</div>' +
    '<div class="foot-note">' + esc(T('httpNote', null, L)) + '</div>' +
  '</div>';
}

function phConnecting(){
  var L = P.lang;
  var body;
  if(P.err){
    body = '<div class="e">' + esc(T(P.err, null, L)) + '</div>' +
      '<button class="btn" data-act="retry" style="padding:10px 18px">↻ ' + esc(T('retry', null, L)) + '</button>';
  } else {
    body = '<div class="spinner big"></div><div class="t">' + esc(T('connecting', null, L)) + '</div>';
  }
  return '<div class="conn">' + body + '</div>';
}

function renderPhone(){
  var sc = document.getElementById('pscreen');
  if(!sc) return;

  // preserve typed names + list scroll across re-renders
  var n1 = document.getElementById('inName');
  var c1 = document.getElementById('inCn');
  var keepName = n1 ? n1.value : '';
  var keepCn = c1 ? c1.value : '';
  var oldList = sc.querySelector('.ph-list');
  var keepTop = oldList ? oldList.scrollTop : 0;

  var html = '';
  if(P.view === 'join'){ html = phJoin(); }
  else if(P.view === 'connecting'){ html = phConnecting(); }
  else {
    html = phoneScreenHTML({lang: P.lang, st: P.state, timeLeft: clientTimeLeft()});
  }
  sc.innerHTML = html;

  if(P.view === 'join'){
    var ni = document.getElementById('inName');
    var ci = document.getElementById('inCn');
    if(ni) ni.value = keepName;
    if(ci) ci.value = keepCn;
  }
  var newList = sc.querySelector('.ph-list');
  if(newList) newList.scrollTop = keepTop;

  var ovb = document.getElementById('ovBtn');
  if(ovb) ovb.textContent = '↻ ' + T('retry', null, P.lang);
}

function clientTimeLeft(){
  if(P.phase !== 'day' || !P.timeLeft) return 0;
  return Math.max(0, P.timeLeft - Math.floor((Date.now() - P.tAt) / 1000));
}

/* ---------- 6.d per-player language ---------- */
function saveLangPref(){
  try{ sessionStorage.setItem('cam_lang_' + P.room, P.langAuto ? 'auto' : P.lang); }catch(e){}
}
function setPlayerLang(lg){
  if(lg === 'auto'){
    P.langAuto = true;
    P.lang = P.hostLang || P.lang;
  } else if(I18N[lg]){
    P.langAuto = false;
    P.lang = lg;
  }
  saveLangPref();
  closeLangSheet();
  renderPhone();
}
function openLangSheet(){
  var row = document.getElementById('lsRow');
  var title = document.getElementById('lsTitle');
  if(!row) return;
  if(title) title.textContent = T('language', null, P.lang);
  var entries = [['auto', T('autoLang', null, P.lang), P.langAuto]];
  entries.push(['en', 'English', !P.langAuto && P.lang === 'en']);
  entries.push(['tr', 'Türkçe', !P.langAuto && P.lang === 'tr']);
  entries.push(['ru', 'Русский', !P.langAuto && P.lang === 'ru']);
  entries.push(['zh', '中文', !P.langAuto && P.lang === 'zh']);
  row.innerHTML = entries.map(function(e){
    return '<button class="ls-item' + (e[2] ? ' on' : '') + '" data-langset="' + e[0] + '">' + esc(e[1]) + '</button>';
  }).join('');
  document.getElementById('langSheet').hidden = false;
}
function closeLangSheet(){
  var el = document.getElementById('langSheet');
  if(el) el.hidden = true;
}

/* ---------- 6.e delegated click handling ---------- */
function onShellClick(e){
  var t = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
  if(!t) return;
  var a = t.getAttribute('data-act');

  if(a === 'join'){
    var nEl = document.getElementById('inName');
    var cEl = document.getElementById('inCn');
    var nm = nEl ? cleanStr(nEl.value, 16) : '';
    var cn = cEl ? cleanStr(cEl.value, 10) : '';
    if(!nm || !cn){
      var er = document.getElementById('joinErr');
      if(er) er.textContent = T('needNames', null, P.lang);
      return;
    }
    P.names = {name: nm, cn: cn};
    try{ sessionStorage.setItem('cam_names_' + P.room, JSON.stringify(P.names)); }catch(e){}
    connectToHost();
    return;
  }
  if(a === 'retry'){ connectToHost(); return; }
  if(a === 'lang'){
    var lg = t.getAttribute('data-lang');
    if(lg && lg !== P.lang){ setPlayerLang(lg); }
    return;
  }
  if(a === 'langsheet'){ openLangSheet(); return; }
  if(a === 'reload'){ location.reload(); return; }

  if(!P.joined) return;

  if(a === 'goto'){
    act({type:'action', action:'goto', market: t.getAttribute('data-market')});
    return;
  }
  if(a === 'buy' || a === 'buyAll' || a === 'sell' || a === 'sellAll'){
    act({type:'action', action: a, item: t.getAttribute('data-item')});
    return;
  }
  if(a === 'upgrade'){ act({type:'action', action:'upgrade'}); return; }
  if(a === 'ready'){ act({type:'action', action:'ready'}); return; }
}

/* =========================================================================
   ===== 7. Boot =====
   ========================================================================= */
function joinURL(){
  var path = location.pathname;
  if(!/\.html?$/i.test(path) && path.charAt(path.length - 1) !== '/'){ path += '/'; }
  return location.origin + path + '?room=' + host.code;
}
function bootFail(){
  var spin = document.getElementById('bootSpin');
  if(spin) spin.hidden = true;
  var msg = document.getElementById('bootMsg');
  if(msg){
    msg.innerHTML = '<b style="color:#ff8a8a">Network error — please refresh.</b><br>' +
      '<span style="color:#9d9da8">网络错误 / CDN 加载失败，请刷新重试。</span><br>' +
      '<span style="font-size:12px;color:#6e6e78">PeerJS / QRCode CDN unreachable.</span>';
  }
  var btn = document.getElementById('bootBtn');
  if(btn){
    btn.hidden = false;
    btn.onclick = function(){ location.reload(); };
  }
}

function bootSlow(){
  var msg = document.getElementById('bootMsg');
  if(msg){
    msg.innerHTML = '<b style="color:#FFD400">Still connecting…</b><br>' +
      '<span style="color:#9d9da8">仍在连接，请检查网络后刷新。</span>';
  }
  var btn = document.getElementById('bootBtn');
  if(btn){
    btn.hidden = false;
    btn.onclick = function(){ location.reload(); };
  }
}

function openQR(){
  var modal = document.getElementById('qrModal');
  modal.hidden = false;
  document.getElementById('qrTitle').textContent = T('qrTitle', null, host.lang);
  document.getElementById('qrSub').textContent = T('qrSub', {code: host.code}, host.lang);
  document.getElementById('qrClose').textContent = '✕ ' + T('close', null, host.lang);
  document.getElementById('joinURL').textContent = joinURL();

  var box = document.getElementById('qrBox');
  if(box.getAttribute('data-code') === host.code) return;
  box.setAttribute('data-code', host.code);
  box.innerHTML = '';
  if(!window.QRCode){
    box.innerHTML = '<div class="qr-fail">QR unavailable — open the link below</div>';
    return;
  }
  try{
    new QRCode(box, {
      text: joinURL(),
      width: 260,
      height: 260,
      colorDark: '#000000',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M
    });
  }catch(e){
    box.innerHTML = '<div class="qr-fail">QR unavailable — open the link below</div>';
  }
}

function bindHostUI(){
  document.getElementById('qrBtn').onclick = openQR;
  document.getElementById('qrClose').onclick = function(){
    document.getElementById('qrModal').hidden = true;
  };
  document.getElementById('qrModal').onclick = function(e){
    if(e.target === this) this.hidden = true;
  };
  document.getElementById('startBtn').onclick = function(){ startGame(); };
  document.getElementById('nextBtn').onclick = function(){
    if(host.phase === 'day') nextDay();
  };
  document.getElementById('restartBtn').onclick = function(){
    if(host.phase === 'lobby' && host.day === 0) return;
    if(confirm(T('restart', null, host.lang) + '?')) restartGame();
  };

  var lbtns = document.querySelectorAll('.langs button');
  for(var i=0;i<lbtns.length;i++){
    lbtns[i].onclick = function(){
      var lg = this.getAttribute('data-lang');
      if(lg === host.lang) return;
      host.lang = lg;
      renderHost();
      sendAll({type:'lang', lang: host.lang});
    };
  }

  document.getElementById('ppGrid').onclick = function(e){
    var cap = e.target && e.target.closest ? e.target.closest('.cap') : null;
    if(!cap) return;
    var pid = cap.getAttribute('data-pid');
    if(!pid || !host.players[pid]) return;
    if(host.focusPid === pid && host.lockFocus){
      host.lockFocus = false;
    } else {
      host.focusPid = pid;
      host.lockFocus = true;
    }
    renderCaps();
    renderMirror();
    fitMirror();
  };

  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape'){ document.getElementById('qrModal').hidden = true; }
  });
}

function init(){
  var params = new URLSearchParams(location.search);
  var room = (params.get('room') || '').trim();

  if(room){
    document.getElementById('shell').addEventListener('click', onShellClick);
    initPlayer(room);
    loadQrLib();
  } else {
    document.getElementById('hostView').hidden = false;
    bindHostUI();
    loadQrLib();
    startHost();
  }
}

var qrLoaded = false;
function loadQrLib(){
  loadScript(QR_URLS, function(){ qrLoaded = true; }, function(){ qrLoaded = false; });
}

loadScript(PEER_URLS, function(){ init(); }, function(){ bootFail(); });
