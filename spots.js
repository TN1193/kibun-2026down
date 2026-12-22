const spots = [
  {
    id: "museum", name: "九州産業大学美術館", area: "松香台（学内）", category: "学内", icon: "🎨",
    minutes: 3, moods: ["relax", "focus"], zone: "campus", budget: "free", placeType: "indoor", mapX: 525, mapY: 198,
    address: "福岡県福岡市東区松香台2丁目3-1 九州産業大学15号館",
    mapQuery: "九州産業大学美術館 福岡県福岡市東区松香台2丁目3-1",
    description: "いつもと違う作品を見てみよう。", mission: "気になる作品を1つ選んでみよう。"
  },
  {
    id: "library", name: "九州産業大学図書館", area: "松香台（学内）", category: "学内", icon: "📚",
    minutes: 4, moods: ["relax", "focus"], zone: "campus", budget: "free", placeType: "indoor", mapX: 545, mapY: 205,
    address: "福岡県福岡市東区松香台2丁目3-1 九州産業大学図書館",
    mapQuery: "九州産業大学図書館 福岡県福岡市東区松香台2丁目3-1",
    description: "ふだん見ない本棚をのぞいてみよう。", mission: "気になった本を1冊手に取ってみよう。"
  },
  {
    id: "nanpu", name: "楠風広場", area: "松香台（学内）", category: "学内", icon: "🌤️",
    minutes: 2, moods: ["relax", "energy"], zone: "campus", budget: "free", placeType: "outdoor", mapX: 508, mapY: 204,
    address: "福岡県福岡市東区松香台2丁目3-1 九州産業大学 北門付近",
    mapQuery: "九州産業大学 福岡県福岡市東区松香台2丁目3-1",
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
    description: "緑のある場所で、少しひと休み。", mission: "高台から東区の街を眺めてみよう。"
  },
  {
    id: "kasumi", name: "香住ヶ丘公園", area: "香住ヶ丘", category: "公園", icon: "🍃",
    minutes: 20, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 446, mapY: 214,
    address: "福岡県福岡市東区香住ヶ丘4丁目30",
    description: "いつもと違う道を歩いてみよう。", mission: "いつもより少しゆっくり歩いてみよう。"
  },
  {
    id: "coast", name: "香住ヶ丘海岸緑地", area: "香住ヶ丘", category: "海辺", icon: "🌊",
    minutes: 35, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 414, mapY: 222,
    address: "福岡県福岡市東区香住ヶ丘7丁目3",
    photo: "images/kasumigaoka_coast.jpg", credit: "そらみみ · 2017 · CC BY-SA 4.0", imageAlt: "香住ヶ丘海岸から望む博多湾",
    description: "海を眺めて、気分を変えてみよう。", mission: "海と空の景色を1枚撮ってみよう。"
  },
  {
    id: "shrine", name: "香椎宮", area: "香椎", category: "散歩", icon: "⛩️",
    minutes: 45, moods: ["focus", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 512, mapY: 294,
    address: "福岡県福岡市東区香椎4丁目16-1",
    photo: "images/kashiigu.jpg", credit: "そらみみ · 2018 · CC BY-SA 4.0", imageAlt: "香椎宮の境内と楠",
    description: "木々に囲まれた道を歩いてみよう。", mission: "大きな楠の下でひと息つこう。"
  },
  {
    id: "tonoharu_park", name: "唐原東公園", area: "唐原", category: "公園", icon: "🌳",
    minutes: 15, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 492, mapY: 174,
    address: "福岡県福岡市東区唐原4丁目12",
    description: "身近な公園で、少し休憩しよう。", mission: "木漏れ日の下で空を見上げよう。"
  },
  {
    id: "biwabashi", name: "琵琶橋公園", area: "香住ヶ丘", category: "公園", icon: "🍃",
    minutes: 20, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 452, mapY: 196,
    address: "福岡県福岡市東区香住ヶ丘2丁目27",
    photo: "images/biwabashi_park.jpg", credit: "そらみみ · 2023 · CC BY-SA 4.0", imageAlt: "琵琶橋公園の桜",
    description: "いつもと違う場所でひと休み。", mission: "日当たりのいい場所を探してみよう。"
  },
  {
    id: "kasumi_west", name: "香住ヶ丘西公園", area: "香住ヶ丘", category: "公園", icon: "🌿",
    minutes: 20, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 432, mapY: 234,
    address: "福岡県福岡市東区香住ヶ丘5丁目6",
    description: "緑を感じながらのんびり過ごそう。", mission: "小さな季節のしるしを探してみよう。"
  },
  {
    id: "kashii_station", name: "香椎駅周辺", area: "香椎", category: "散歩", icon: "🚶",
    minutes: 25, moods: ["energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 462, mapY: 278,
    address: "福岡県福岡市東区香椎駅前1丁目 JR香椎駅",
    mapQuery: "JR香椎駅 福岡県福岡市東区香椎駅前1丁目",
    photo: "images/kashii_station.jpg", credit: "Fukuoka Photo · 2019 · CC BY-SA 4.0", imageAlt: "JR香椎駅の駅舎外観",
    description: "駅の周りを気ままに歩いてみよう。", mission: "気になるお店を1軒見つけてみよう。"
  },
  {
    id: "wajiro", name: "和白干潟", area: "和白", category: "海辺", icon: "🕊️",
    minutes: 30, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 382, mapY: 150,
    address: "福岡県福岡市東区和白4丁目 海の広場",
    photo: "images/wajiro.jpg", credit: "そらみみ · 2017 · CC BY-SA 4.0", imageAlt: "和白干潟の風景",
    description: "潮の満ち引きと自然の風景を楽しもう。", mission: "水辺にいる野鳥を探してみよう。"
  },
  {
    id: "kashii_sando", name: "香椎宮参道", area: "香椎", category: "散歩", icon: "🌳",
    minutes: 35, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 486, mapY: 286,
    address: "福岡県福岡市東区香椎1丁目 香椎宮参道",
    description: "クスノキの並木道を歩いてみよう。", mission: "楠並木の木漏れ日を探してみよう。"
  },
  {
    id: "kashii_walk", name: "香椎海岸遊歩道", area: "香椎", category: "海辺", icon: "🌊",
    minutes: 35, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 434, mapY: 274,
    address: "福岡県福岡市東区香椎浜 香椎海岸遊歩道",
    description: "海風を感じながら散歩しよう。", mission: "波の音に耳を傾けてみよう。"
  },
  {
    id: "kashiihama", name: "香椎浜北公園", area: "香椎浜", category: "公園", icon: "🌅",
    minutes: 45, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 396, mapY: 268,
    address: "福岡県福岡市東区香椎浜3丁目3",
    photo: "images/kashiihama_north_park.jpg", credit: "そらみみ · 2020 · CC BY-SA 4.0", imageAlt: "香椎浜北公園から望むアイランドシティ",
    description: "海の近くでゆったりと過ごそう。", mission: "海に浮かぶ鳥居を探してみよう。"
  },
  {
    id: "island_park", name: "アイランドシティ中央公園", area: "香椎照葉", category: "公園", icon: "🌱",
    minutes: 50, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 336, mapY: 230,
    address: "福岡県福岡市東区香椎照葉4丁目1",
    photo: "images/island_city_park.jpg", credit: "Hirho · 2023 · CC BY-SA 4.0", imageAlt: "アイランドシティ中央公園とタワーマンション",
    description: "広い公園で自然を感じよう。", mission: "お気に入りの休憩場所を見つけよう。"
  },
  {
    id: "habataki", name: "アイランドシティはばたき公園", area: "香椎照葉", category: "公園", icon: "🦆",
    minutes: 60, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 358, mapY: 214,
    address: "福岡県福岡市東区香椎照葉7丁目14",
    description: "水辺の自然や野鳥を観察しよう。", mission: "聞こえてくる鳥の声に耳をすませよう。"
  },
  {
    id: "najima_bridge", name: "名島橋", area: "名島", category: "散歩", icon: "🌉",
    minutes: 65, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 406, mapY: 318,
    address: "福岡県福岡市東区名島2丁目〜箱崎7丁目",
    mapQuery: "名島橋 福岡県福岡市東区箱崎7丁目",
    photo: "images/img1540.jpg", credit: "写真提供：福岡市（2025）", imageAlt: "名島橋の夜景",
    description: "川の流れを眺めながら歩こう。", mission: "水面に映る空や街を眺めてみよう。"
  },
  {
    id: "najima_coast", name: "名島海岸", area: "名島", category: "海辺", icon: "🌊",
    minutes: 65, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 382, mapY: 326,
    address: "福岡県福岡市東区名島1丁目 名島海岸",
    description: "海辺で静かな時間を過ごそう。", mission: "波のリズムに合わせて深呼吸しよう。"
  },
  {
    id: "mitoma", name: "三苫海岸", area: "三苫", category: "海辺", icon: "🏖️",
    minutes: 75, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 394, mapY: 96,
    address: "福岡県福岡市東区三苫 三苫海岸",
    description: "広い海を眺めて気分を変えよう。", mission: "海と空が映る1枚を撮ってみよう。"
  },
  {
    id: "nata", name: "奈多海岸", area: "奈多", category: "海辺", icon: "🐚",
    minutes: 85, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 326, mapY: 112,
    address: "福岡県福岡市東区奈多1243-426",
    description: "砂浜と海の景色を楽しもう。", mission: "広い水平線をぼんやり眺めてみよう。"
  },
  {
    id: "hakozaki", name: "筥崎宮", area: "箱崎", category: "散歩", icon: "⛩️",
    minutes: 100, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 356, mapY: 362,
    address: "福岡県福岡市東区箱崎1丁目22-1",
    photo: "images/hakozaki.jpg", credit: "そらみみ · 2023 · CC BY-SA 4.0", imageAlt: "筥崎宮の鳥居と参道",
    description: "歴史を感じながら境内を歩こう。", mission: "楼門の細かな装飾を見上げてみよう。"
  },
  {
    id: "uminonakamichi", name: "海の中道海浜公園", area: "西戸崎", category: "公園", icon: "🌷",
    minutes: 150, moods: ["relax", "energy"], zone: "local", budget: "paid", placeType: "outdoor", mapX: 226, mapY: 128,
    address: "福岡県福岡市東区西戸崎 海の中道海浜公園",
    photo: "images/uminonakamichi.jpg", credit: "そらみみ · 2019 · CC BY-SA 4.0", imageAlt: "海の中道海浜公園の海の中道駅口",
    description: "花や緑に囲まれた一日を楽しもう。", mission: "今の気分に合う色の花を探してみよう。"
  },
  {
    id: "kinin", name: "金印公園", area: "志賀島", category: "公園", icon: "🏞️",
    minutes: 240, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 112, mapY: 92,
    address: "福岡県福岡市東区志賀島1865",
    description: "海の景色と歴史を楽しもう。", mission: "展望広場から博多湾を一望しよう。"
  },
  {
    id: "shikanoshima", name: "志賀島海水浴場", area: "志賀島", category: "海辺", icon: "🌊",
    minutes: 220, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 146, mapY: 116,
    address: "福岡県福岡市東区志賀島",
    photo: "images/shikanoshima.jpg", credit: "Immanuelle · 2024 · CC BY 4.0", imageAlt: "志賀島の海辺",
    description: "少し遠くの海へ出かけてみよう。", mission: "波打ち際で貝殻や小石を探してみよう。"
  },
  {
    id: "kayoicho", name: "駕与丁公園", area: "駕与丁", category: "公園", icon: "🌳",
    minutes: 150, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 566, mapY: 334,
    ward: "粕屋町", address: "福岡県糟屋郡粕屋町駕与丁3丁目2-1",
    photo: "images/kayoicho.jpg", credit: "撮影：制作者", imageAlt: "駕与丁公園の風車",
    description: "池の周りを歩きながら自然を楽しもう。", mission: "池のほとりから風車を見つけてみよう。"
  },
  {
    id: "dazaifu", name: "太宰府天満宮", area: "太宰府", category: "散歩", icon: "⛩️",
    minutes: 300, moods: ["focus", "energy"], zone: "far", budget: "free", placeType: "outdoor", mapX: 682, mapY: 406,
    ward: "太宰府市", address: "福岡県太宰府市宰府 太宰府天満宮",
    photo: "images/dazaifu.jpg", credit: "撮影：制作者", imageAlt: "太宰府天満宮の楼門",
    description: "歴史のある街で、いつもと違う時間を過ごそう。", mission: "境内で一番落ち着く場所を探してみよう。"
  },
  {
    id: "futamigaura", name: "桜井二見ヶ浦", area: "志摩桜井", category: "海辺", icon: "🌊",
    minutes: 480, moods: ["relax", "energy"], zone: "far", budget: "free", placeType: "outdoor", mapX: 98, mapY: 402,
    ward: "糸島市", address: "福岡県糸島市志摩桜井 桜井二見ヶ浦",
    photo: "images/futamigaura.jpg", credit: "o331128 · 2019 · CC BY-SA 2.0", imageAlt: "糸島・二見ヶ浦の海辺",
    description: "海と空が広がる景色を楽しもう。", mission: "夫婦岩を眺めながらひと休みしよう。"
  },
  {
    id: "aitaka", name: "あいたか橋", area: "香住ヶ丘", category: "散歩", icon: "🌉",
    minutes: 30, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 392, mapY: 236,
    address: "福岡県福岡市東区香住ヶ丘7丁目",
    photo: "images/aitaka_bridge.jpg", credit: "そらみみ · 2017 · CC BY-SA 4.0", imageAlt: "香住ヶ丘海岸から望むあいたか橋とアイランドシティ",
    description: "海の上を歩きながら、街の景色を楽しもう。", mission: "橋の上から海風と水面を眺めてみよう。"
  },
  {
    id: "tonoharu_west", name: "唐原西公園", area: "唐原", category: "公園", icon: "🌳",
    minutes: 8, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 468, mapY: 184,
    address: "福岡県福岡市東区唐原3丁目3",
    description: "九産大前駅の西口から、少し足を延ばして公園へ。", mission: "公園をのんびり一周してみよう。"
  },
  {
    id: "tonoharu_suga", name: "須賀神社", area: "唐原", category: "文化", icon: "⛩️",
    minutes: 10, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 484, mapY: 194,
    address: "福岡県福岡市東区唐原1丁目8-14",
    description: "唐原の「祇園宮」。江戸時代の鳥居が残る神社。", mission: "境内の古い石灯籠を探してみよう。"
  },
  {
    id: "kasumi_sakura", name: "香住ヶ丘サクラ通り", area: "香住ヶ丘", category: "散歩", icon: "🌸",
    minutes: 12, moods: ["relax", "energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 482, mapY: 242,
    address: "福岡県福岡市東区香住ヶ丘1丁目",
    photo: "images/kasumigaoka_sakura.jpg", credit: "そらみみ · 2015 · CC BY-SA 3.0", imageAlt: "香住ヶ丘のサクラ通り",
    description: "香住丘高校のそばを通る、桜の並木道。", mission: "枝のすき間から空を1枚撮ってみよう。"
  },
  {
    id: "branch_shimobaru", name: "ブランチ福岡下原", area: "下原", category: "散歩", icon: "🛍️",
    minutes: 15, moods: ["energy"], zone: "local", budget: "free", placeType: "outdoor", mapX: 594, mapY: 204,
    address: "福岡県福岡市東区下原4丁目2-1",
    description: "下原のお店をのぞきながら、1階のイベント広場まで歩こう。", mission: "好きな看板の文字を1つ探してみよう。"
  },
  {
    id: "fullfull_kazenomori", name: "フルフル風の森", area: "香住ヶ丘", category: "カフェ", icon: "🥖",
    minutes: 25, moods: ["relax", "energy"], zone: "local", budget: "paid", placeType: "indoor", mapX: 422, mapY: 250,
    address: "福岡県福岡市東区香住ヶ丘7丁目4-2",
    description: "2階のテラスから海が見えるパン屋さん。", mission: "名前だけで気になるパンを選ぼう。"
  },
  {
    id: "makinohana", name: "牧の鼻公園", area: "香住ヶ丘", category: "公園", icon: "🌿",
    minutes: 30, moods: ["relax", "focus"], zone: "local", budget: "free", placeType: "outdoor", mapX: 454, mapY: 256,
    address: "福岡県福岡市東区香住ヶ丘5丁目12",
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

// 写真のない地点にはサイト内デザイン準拠のエリア概略図（SVG）を表示
function spotDrawing(spot) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="590" viewBox="-40 -25 880 590">
    <style>.svg-land{fill:#26394b;stroke:#58758a;stroke-width:2}.svg-road{fill:none;stroke:#5d788c;stroke-width:2.6;opacity:.85}</style>
    <rect x="-40" y="-25" width="880" height="590" fill="#112131"/>
    <path class="svg-land" d="M 78 102 C 110 82, 152 94, 156 124 C 158 146, 128 158, 102 152 C 74 144, 62 122, 78 102 Z"/>
    <path class="svg-land" d="M 148 134 C 214 148, 294 142, 386 120 C 414 114, 434 102, 456 80 L 474 116 C 436 146, 396 164, 344 176 C 276 190, 206 178, 144 156 Z"/>
    <path class="svg-land" d="M 456 40 L 800 40 L 800 540 L 210 540 C 232 478, 266 432, 312 396 C 350 366, 384 342, 412 312 C 402 284, 394 256, 408 228 C 424 196, 404 170, 388 152 C 412 120, 438 80, 456 40 Z"/>
    <path class="svg-land" d="M 314 236 C 338 214, 376 218, 388 242 C 394 262, 374 280, 346 278 C 318 276, 300 254, 314 236 Z"/>
    <g class="svg-road">
      <path d="M 498 40 L 456 184 L 424 276 L 372 372 L 318 462 L 288 540"/>
      <path d="M 382 146 L 456 184 L 548 216 L 690 228 L 800 236"/>
      <path d="M 424 276 L 520 318 L 620 374 L 748 418"/>
      <path d="M 372 372 L 490 426 L 560 540"/>
      <path d="M 346 254 L 424 276"/>
    </g>
    <g transform="translate(${spot.mapX} ${spot.mapY})">
      <circle r="46" fill="#d9c6a3" opacity=".16"/>
      <circle r="26" fill="none" stroke="#d9c6a3" stroke-width="2"/>
      <circle r="11" fill="#f2deb8" stroke="#ffffff" stroke-width="3.5"/>
    </g></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

for (const spot of spots) {
  if (!spot.photo) {
    spot.photo = spotDrawing(spot);
    spot.isFallbackMap = true;
  }
  spot.imageAlt = spot.imageAlt || (spot.name + "の位置（エリア概略図）");
}
