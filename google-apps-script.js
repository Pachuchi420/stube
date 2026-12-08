// Paste into script.google.com (Extensions > Apps Script from a Google Sheet), then Deploy > Web app (Anyone).
const COLS = ["at","name","email","interest","freq","price","model","spend","wants"];
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (d.type === "visit") {
    const v = ss.getSheetByName("visits") || ss.insertSheet("visits");
    v.appendRow([new Date()]);
  } else {
    const s = ss.getSheetByName("responses") || ss.insertSheet("responses");
    if (s.getLastRow() === 0) s.appendRow(COLS);
    d.at = new Date().toISOString(); d.wants = (d.wants || []).join("; ");
    s.appendRow(COLS.map((c) => d[c] ?? ""));
  }
  return ContentService.createTextOutput("ok");
}
