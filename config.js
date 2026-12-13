// 講師設定檔
// endpoint：開店挑戰專用的 Google Apps Script 網頁應用程式網址（設定方式見 README）。
//   填 'off' = 不連線模式：學員完成後會看到「成績碼」，講師在 leaderboard.html 手動輸入。
// playUrl：學員遊戲網址，排行榜頁面會用它產生 QR Code。留空則使用與排行榜同資料夾的 index.html。
window.SHOP_CONFIG = {
  endpoint: 'https://script.google.com/macros/s/AKfycbyhhMX_4fMzlKV0sjTTO34mrvfe_UtL6uP1Wj4zCxRpAtiVPiY0lKK7Zc1bcy3W_Jil/exec',
  playUrl: ''
};
