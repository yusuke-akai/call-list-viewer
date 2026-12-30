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

function weightOf(item) {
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
