// このファイルを config.js という名前でコピーして、値を入れる。
// config.js は GitHub に上がらない設定になっている（.gitignore）。
window.CONFIG = {
  // スプレッドシートに付けた Apps Script ウェブアプリのURL（末尾が /exec）
  url: 'https://script.google.com/macros/s/XXXXXXXX/exec',
  // Apps Script 側の TOKEN と同じ合言葉
  token: 'XXXXXXXX',
  // 読むシートのタブ名。空なら一番左のタブ
  sheet: ''
};
