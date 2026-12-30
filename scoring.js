// 点数のルール。順位の付け方を変えたい時は、このファイルだけを直す。
// 画面の見た目は index.html、データはスプレッドシートにある。

// 項目ごとの配点。スプレッドシート1行目の見出しと同じ名前で書く。
// ここに書いていない項目は DEFAULT_WEIGHT 点になる。
var WEIGHTS = {
  'エンジニア採用': 1,
  '資金調達': 1,
  '新サービス': 1,
  'イベント登壇': 1,
  'セキュリティインシデント': 1
};
var DEFAULT_WEIGHT = 1;

// 画面で変えた配点（このブラウザだけが覚える）。変えていない項目は上の WEIGHTS のまま。
var CUSTOM_WEIGHTS = {};

function weightOf(item) {
  if (CUSTOM_WEIGHTS.hasOwnProperty(item)) return CUSTOM_WEIGHTS[item];
  return WEIGHTS.hasOwnProperty(item) ? WEIGHTS[item] : DEFAULT_WEIGHT;
}

// 調査結果のセル1つを判定する。
// セルの1行目が「あり」で始まれば「あり」。空なら「未調査」。それ以外は「なし」。
function judge(cellText) {
  var first = String(cellText == null ? '' : cellText).trim().split('\n')[0].trim();
  if (!first) return '未調査';
  if (first.indexOf('あり') === 0) return 'あり';
  return 'なし';
}

// 1社の点数を出す。
//   found: { 項目名: 'あり' | 'なし' | '未調査' }
//   items: 点数に入れる項目名の一覧（画面で選んだ条件。何も選んでいなければ全項目）
// 「あり」の項目の配点を足した数が点数。
function scoreCompany(found, items) {
  var score = 0;
  items.forEach(function (item) {
    if (found[item] === 'あり') score += weightOf(item);
  });
  return score;
}

// 満点（選んだ項目の配点の合計）
function maxScore(items) {
  var max = 0;
  items.forEach(function (item) { max += weightOf(item); });
  return max;
}

// ---- 基本情報（Tier）----
// Tier はスプレッドシートの「Tier」列に入っている。この画面では計算しない。
// 並べる順番と、画面に出す名前だけをここで決める。
var TIER_ORDER = ['Tier1', 'Tier2', 'Tier3', 'Tier4', '未採点', '対象外'];

// 「Tier」列のセルを、上の一覧のどれかに直す。空なら「未採点」。
function tierOf(cellText) {
  var t = String(cellText == null ? '' : cellText).trim();
  if (!t) return '未採点';
  for (var i = 0; i < TIER_ORDER.length; i++) {
    if (t.indexOf(TIER_ORDER[i]) === 0) return TIER_ORDER[i];
  }
  return '未採点';
}

// 並べ替え用の数字。小さいほど上。
function tierRank(tier) {
  var i = TIER_ORDER.indexOf(tier);
  return i < 0 ? TIER_ORDER.length : i;
}
