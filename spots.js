const spots = [
  {
    id: "museum", name: "九州産業大学美術館", area: "松香台（学内）", category: "学内", icon: "🎨",
    minutes: 3, moods: ["relax", "focus"], zone: "campus", budget: "free", placeType: "indoor", mapX: 525, mapY: 198,
    address: "福岡県福岡市東区松香台2丁目3-1 九州産業大学15号館",
    mapQuery: "九州産業大学美術館 福岡県福岡市東区松香台2丁目3-1",
    photo: "images/ksu_museum.jpg",
    description: "いつもと違う作品を見てみよう。", mission: "気になる作品を1つ選んでみよう。"
  },
  {
    id: "library", name: "九州産業大学図書館", area: "松香台（学内）", category: "学内", icon: "📚",
    minutes: 4, moods: ["relax", "focus"], zone: "campus", budget: "free", placeType: "indoor", mapX: 545, mapY: 205,
    address: "福岡県福岡市東区松香台2丁目3-1 九州産業大学図書館",
    mapQuery: "九州産業大学図書館 福岡県福岡市東区松香台2丁目3-1",
    photo: "images/ksu_library.jpg",
    description: "ふだん見ない本棚をのぞいてみよう。", mission: "気になった本を1冊手に取ってみよう。"
  },
  {
    id: "nanpu", name: "楠風広場", area: "松香台（学内）", category: "学内", icon: "🌤️",
    minutes: 2, moods: ["relax", "energy"], zone: "campus", budget: "free", placeType: "outdoor", mapX: 508, mapY: 204,
    address: "福岡県福岡市東区松香台2丁目3-1 九州産業大学 北門付近",
    mapQuery: "九州産業大学 福岡県福岡市東区松香台2丁目3-1",
    photo: "images/image_2b8241.jpg",
    description: "北門を入ってすぐの広場で、授業の合間にひと息。", mission: "空を見上げて、深呼吸してみよう。"
  },
  {
    id: "ksu_garden", name: "2号館横の庭園", area: "松香台（学内）", category: "学内", icon: "💧",
    minutes: 5, moods: ["relax", "focus"], zone: "campus", budget: "free", placeType: "outdoor", mapX: 518, mapY: 224,
    address: "福岡県福岡市東区松香台2丁目3-1 九州産業大学2号館",
    mapQuery: "九州産業大学2号館 福岡県福岡市東区松香台2丁目3-1",
    description: "2号館と8号館の間を流れる水路に沿って歩こう。", mission: "水の音に10秒だけ耳をすませよう。"
  },
  {
    id: "park", name: "向の山公園", area: "香住ヶ丘", category: "公園", icon: "🌳",
    minutes: 15, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 468, mapY: 222,
    address: "福岡県福岡市東区香住ヶ丘2丁目46",
    photo: "images/02-Mukainoyama.jpg",
    description: "緑のある場所で、少しひと休み。", mission: "高台から東区の街を眺めてみよう。"
  },
  {
    id: "kasumi", name: "香住ヶ丘公園", area: "香住ヶ丘", category: "公園", icon: "🍃",
    minutes: 20, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 446, mapY: 214,
    address: "福岡県福岡市東区香住ヶ丘4丁目30",
    photo: "images/03-Kasumigaoka.jpg",
    description: "いつもと違う道を歩いてみよう。", mission: "いつもより少しゆっくり歩いてみよう。"
  },
  {
    id: "coast", name: "香住ヶ丘海岸緑地", area: "香住ヶ丘", category: "海辺", icon: "🌊",
    minutes: 35, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 414, mapY: 222,
    address: "福岡県福岡市東区香住ヶ丘7丁目3",
    photo: "images/kasumigaoka_coast.jpg",
    description: "海を眺めて、気分を変えてみよう。", mission: "海と空の景色を1枚撮ってみよう。"
  },
  {
    id: "shrine", name: "香椎宮", area: "香椎", category: "散歩", icon: "⛩️",
    minutes: 45, moods: ["focus", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 512, mapY: 294,
    address: "福岡県福岡市東区香椎4丁目16-1",
    photo: "images/kashiigu.jpg",
    description: "木々に囲まれた道を歩いてみよう。", mission: "大きな楠の下でひと息つこう。"
  },
  {
    id: "tonoharu_park", name: "唐原東公園", area: "唐原", category: "公園", icon: "🌳",
    minutes: 15, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 492, mapY: 174,
    address: "福岡県福岡市東区唐原4丁目12",
    photo: "images/08-Tonoharu-East.jpg",
    description: "身近な公園で、少し休憩しよう。", mission: "木漏れ日の下で空を見上げよう。"
  },
  {
    id: "biwabashi", name: "琵琶橋公園", area: "香住ヶ丘", category: "公園", icon: "🍃",
    minutes: 20, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 452, mapY: 196,
    address: "福岡県福岡市東区香住ヶ丘2丁目27",
    photo: "images/biwabashi_park.jpg",
    description: "いつもと違う場所でひと休み。", mission: "日当たりのいい場所を探してみよう。"
  },
  {
    id: "kasumi_west", name: "香住ヶ丘西公園", area: "香住ヶ丘", category: "公園", icon: "🌿",
    minutes: 20, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 432, mapY: 234,
    address: "福岡県福岡市東区香住ヶ丘5丁目6",
    photo: "images/04-Kasumigaoka-West.jpg",
    description: "緑を感じながらのんびり過ごそう。", mission: "小さな季節のしるしを探してみよう。"
  },
  {
    id: "kashii_station", name: "香椎駅周辺", area: "香椎", category: "散歩", icon: "🚶",
    minutes: 25, moods: ["energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 462, mapY: 278,
    address: "福岡県福岡市東区香椎駅前1丁目 JR香椎駅",
    mapQuery: "JR香椎駅 福岡県福岡市東区香椎駅前1丁目",
    photo: "images/kashii_station.jpg",
    description: "駅の周りを気ままに歩いてみよう。", mission: "気になるお店を1軒見つけてみよう。"
  },
  {
    id: "wajiro", name: "和白干潟", area: "和白", category: "海辺", icon: "🕊️",
    minutes: 30, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 382, mapY: 150,
    photo: "images/wajiro.jpg",
    address: "福岡県福岡市東区和白4丁目 海の広場",
    description: "潮の満ち引きと自然の風景を楽しもう。", mission: "水辺にいる野鳥を探してみよう。"
  },
  {
    id: "kashii_sando", name: "香椎宮参道", area: "香椎", category: "散歩", icon: "🌳",
    minutes: 35, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 486, mapY: 286,
    photo: "images/kashii_sando.jpg",
    address: "福岡県福岡市東区香椎1丁目 香椎宮参道",
    description: "クスノキの並木道を歩いてみよう。", mission: "楠並木の木漏れ日を探してみよう。"
  },
  {
    id: "kashii_walk", name: "香椎海岸遊歩道", area: "香椎", category: "海辺", icon: "🌊",
    minutes: 35, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 434, mapY: 274,
    photo: "images/香椎海岸遊歩道.jpg",
    address: "福岡県福岡市東区香椎浜 香椎海岸遊歩道",
    description: "海風を感じながら散歩しよう。", mission: "波の音に耳を傾けてみよう。"
  },
  {
    id: "kashiihama", name: "香椎浜北公園", area: "香椎浜", category: "公園", icon: "🌅",
    minutes: 45, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 396, mapY: 268,
    address: "福岡県福岡市東区香椎浜3丁目3",
    photo: "images/kashiihama_north_park.jpg",
    description: "海の近くでゆったりと過ごそう。", mission: "海に浮かぶ鳥居を探してみよう。"
  },
  {
    id: "island_park", name: "アイランドシティ中央公園", area: "香椎照葉", category: "公園", icon: "🌱",
    minutes: 50, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 336, mapY: 230,
    photo: "images/アイランドシティ中央公園.jpg",
    address: "福岡県福岡市東区香椎照葉4丁目1",
    description: "広い公園で自然を感じよう。", mission: "お気に入りの休憩場所を見つけよう。"
  },
  {
    id: "habataki", name: "アイランドシティはばたき公園", area: "香椎照葉", category: "公園", icon: "🦆",
    minutes: 60, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 358, mapY: 214,
    address: "福岡県福岡市東区香椎照葉7丁目14",
    photo: "images/10-Habataki.jpg",
    description: "水辺の自然や野鳥を観察しよう。", mission: "聞こえてくる鳥の声に耳をすませよう。"
  },
  {
    id: "najima_bridge", name: "名島橋", area: "名島", category: "散歩", icon: "🌉",
    minutes: 65, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 406, mapY: 318,
    photo: "images/img1540.jpg",
    address: "福岡県福岡市東区名島2丁目〜箱崎7丁目",
    mapQuery: "名島橋 福岡県福岡市東区箱崎7丁目",
    description: "川の流れを眺めながら歩こう。", mission: "水面に映る空や街を眺めてみよう。"
  },
  {
    id: "najima_coast", name: "名島海岸", area: "名島", category: "海辺", icon: "🌊",
    minutes: 65, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 382, mapY: 326,
    address: "福岡県福岡市東区名島1丁目 名島海岸",
    photo: "images/11-Najima.jpg",
    description: "海辺で静かな時間を過ごそう。", mission: "波のリズムに合わせて深呼吸しよう。"
  },
  {
    id: "mitoma", name: "三苫海岸", area: "三苫", category: "海辺", icon: "🏖️",
    minutes: 75, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 394, mapY: 96,
    address: "福岡県福岡市東区三苫 三苫海岸",
    photo: "images/mitoma.jpg",
    description: "広い海を眺めて気分を変えよう。", mission: "海と空が映る1枚を撮ってみよう。"
  },
  {
    id: "nata", name: "奈多海岸", area: "奈多", category: "海辺", icon: "🐚",
    minutes: 85, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 326, mapY: 112,
    address: "福岡県福岡市東区奈多1243-426",
    photo: "images/nata.jpg",
    description: "砂浜と海の景色を楽しもう。", mission: "広い水平線をぼんやり眺めてみよう。"
  },
  {
    id: "hakozaki", name: "筥崎宮", area: "箱崎", category: "散歩", icon: "⛩️",
    minutes: 100, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 356, mapY: 362,
    address: "福岡県福岡市東区箱崎1丁目22-1",
    photo: "images/main_spring_01.webp",
    description: "歴史を感じながら境内を歩こう。", mission: "楼門の細かな装飾を見上げてみよう。"
  },
  {
    id: "uminonakamichi", name: "海の中道海浜公園", area: "西戸崎", category: "公園", icon: "🌷",
    minutes: 150, moods: ["relax", "energy"], zone: "local", budget: "paid", placeType: "outdoor", mapX: 226, mapY: 128,
    address: "福岡県福岡市東区西戸崎 海の中道海浜公園",
    photo: "images/uminonakamichi.jpg",
    description: "花や緑に囲まれた一日を楽しもう。", mission: "今の気分に合う色の花を探してみよう。"
  },
  {
    id: "kinin", name: "金印公園", area: "志賀島", category: "公園", icon: "🏞️",
    minutes: 240, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 112, mapY: 92,
    address: "福岡県福岡市東区志賀島1865",
    photo: "images/img1392.jpg",
    description: "海の景色と歴史を楽しもう。", mission: "展望広場から博多湾を一望しよう。"
  },
  {
    id: "shikanoshima", name: "志賀島海水浴場", area: "志賀島", category: "海辺", icon: "🌊",
    minutes: 220, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 146, mapY: 116,
    address: "福岡県福岡市東区志賀島",
    photo: "images/shikanoshima.jpg",
    description: "少し遠くの海へ出かけてみよう。", mission: "波打ち際で貝殻や小石を探してみよう。"
  },
  {
    id: "kayoicho", name: "駕与丁公園", area: "駕与丁", category: "公園", icon: "🌳",
    minutes: 150, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 566, mapY: 334,
    photo: "images/kayoicho.jpg",
    ward: "粕屋町", address: "福岡県糟屋郡粕屋町駕与丁3丁目2-1",
    description: "池の周りを歩きながら自然を楽しもう。", mission: "池のほとりから風車を見つけてみよう。"
  },
  {
    id: "dazaifu", name: "太宰府天満宮", area: "太宰府", category: "散歩", icon: "⛩️",
    minutes: 300, moods: ["focus", "energy"], zone: "far", budget: "free", placeType: "outdoor", mapX: 682, mapY: 406,
    photo: "images/dazaifu.jpg",
    ward: "太宰府市", address: "福岡県太宰府市宰府 太宰府天満宮",
    description: "歴史のある街で、いつもと違う時間を過ごそう。", mission: "境内で一番落ち着く場所を探してみよう。"
  },
  {
    id: "futamigaura", name: "桜井二見ヶ浦", area: "志摩桜井", category: "海辺", icon: "🌊",
    minutes: 480, moods: ["relax", "energy"], zone: "far", budget: "free", placeType: "outdoor", mapX: 98, mapY: 402,
    ward: "糸島市", address: "福岡県糸島市志摩桜井 桜井二見ヶ浦",
    photo: "images/futamigaura.jpg",
    description: "海と空が広がる景色を楽しもう。", mission: "夫婦岩を眺めながらひと休みしよう。"
  },
  {
    id: "aitaka", name: "あいたか橋", area: "香住ヶ丘", category: "散歩", icon: "🌉",
    minutes: 30, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 392, mapY: 236,
    address: "福岡県福岡市東区香住ヶ丘7丁目",
    photo: "images/aitaka_bridge.jpg",
    description: "海の上を歩きながら、街の景色を楽しもう。", mission: "橋の上から海風と水面を眺めてみよう。"
  },
  {
    id: "tonoharu_west", name: "唐原西公園", area: "唐原", category: "公園", icon: "🌳",
    minutes: 8, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 468, mapY: 184,
    address: "福岡県福岡市東区唐原3丁目3",
    photo: "images/09-Tonoharu-West.jpg",
    description: "九産大前駅の西口から、少し足を延ばして公園へ。", mission: "公園をのんびり一周してみよう。"
  },
  {
    id: "tonoharu_suga", name: "須賀神社", area: "唐原", category: "文化", icon: "⛩️",
    minutes: 10, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 484, mapY: 194,
    address: "福岡県福岡市東区唐原1丁目8-14",
    photo: "images/tonoharu_suga.jpg",
    description: "唐原の「祇園宮」。江戸時代の鳥居が残る神社。", mission: "境内の古い石灯籠を探してみよう。"
  },
  {
    id: "kasumi_sakura", name: "香住ヶ丘サクラ通り", area: "香住ヶ丘", category: "散歩", icon: "🌸",
    minutes: 12, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 482, mapY: 242,
    address: "福岡県福岡市東区香住ヶ丘1丁目",
    photo: "images/06-Kasumigaoka-Sakura.jpg",
    description: "香住丘高校のそばを通る、桜の並木道。", mission: "枝のすき間から空を1枚撮ってみよう。"
  },
  {
    id: "branch_shimobaru", name: "ブランチ福岡下原", area: "下原", category: "散歩", icon: "🛍️",
    minutes: 15, moods: ["energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 594, mapY: 204,
    address: "福岡県福岡市東区下原4丁目2-1",
    photo: "images/branch_shimobaru.jpg",
    description: "下原のお店をのぞきながら、1階のイベント広場まで歩こう。", mission: "好きな看板の文字を1つ探してみよう。"
  },
  {
    id: "fullfull_kazenomori", name: "フルフル風の森", area: "香住ヶ丘", category: "カフェ", icon: "🥖",
    minutes: 25, moods: ["relax", "energy"], zone: "local", budget: "paid", placeType: "indoor", mapX: 422, mapY: 250,
    address: "福岡県福岡市東区香住ヶ丘7丁目4-2",
    photo: "images/07-FullFull-Kazenomori.jpg",
    description: "2階のテラスから海が見えるパン屋さん。", mission: "名前だけで気になるパンを選ぼう。"
  },
  {
    id: "makinohana", name: "牧の鼻公園", area: "香住ヶ丘", category: "公園", icon: "🌿",
    minutes: 30, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 454, mapY: 256,
    address: "福岡県福岡市東区香住ヶ丘5丁目12",
    photo: "images/05-Makinohana.jpg",
    description: "海のそばの高台にある、木々に囲まれた公園。", mission: "木々の緑を3色見つけてみよう。"
  }
];

const KSU_ORIGIN = "九州産業大学 福岡県福岡市東区松香台2丁目3-1";

for (const spot of spots) {
  spot.ward = spot.ward || "東区";
  spot.zone = spot.zone || "local";
  spot.budget = spot.budget || "free";
  spot.placeType = spot.placeType || "outdoor";
  spot.address = spot.address || "福岡県福岡市" + spot.ward + spot.area + " " + spot.name;
  spot.mapQuery = spot.mapQuery || (spot.name + " " + spot.address);
  spot.photo = spot.photo || "";
}

const STORAGE_KEY = "kibuntrip_collected_spots_v1";

function getCollectedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const valid = new Set(spots.map(s => s.id));
    return new Set(Array.isArray(parsed) ? parsed.filter(id => valid.has(id)) : []);
  } catch {
    return new Set();
  }
}

function saveCollectedIds(idSet) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...idSet]));
  } catch {
    // localStorage unavailable
  }
}

function markSpotCollected(id) {
  const collected = getCollectedIds();
  const isNew = !collected.has(id);
  collected.add(id);
  saveCollectedIds(collected);
  return { isNew, count: collected.size, total: spots.length };
}

function unlockAllSpots() {
  const all = new Set(spots.map(s => s.id));
  saveCollectedIds(all);
  return all;
}

function resetCollectedSpots() {
  saveCollectedIds(new Set());
  return new Set();
}

function placeMapUrl(spot) {
  return "https://www.google.com/maps/search/?api=1&query="
    + encodeURIComponent(spot.mapQuery);
}

function placeRouteUrl(spot) {
  return "https://www.google.com/maps/dir/?api=1&origin="
    + encodeURIComponent(KSU_ORIGIN)
    + "&destination="
    + encodeURIComponent(spot.mapQuery)
    + "&travelmode=walking";
}

const COMPLETED_MISSIONS_KEY = "kibuntrip_completed_missions_v1";

function loadCompletedMissions() {
  try {
    const raw = localStorage.getItem(COMPLETED_MISSIONS_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch (e) {
    return new Set();
  }
}

function toggleMissionCompleted(id) {
  const set = loadCompletedMissions();
  if (set.has(id)) set.delete(id);
  else set.add(id);
  try {
    localStorage.setItem(COMPLETED_MISSIONS_KEY, JSON.stringify([...set]));
  } catch (e) {}
  return set;
}