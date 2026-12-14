/**
 * Brand Core Field Manual -> Google Sheet sync
 * Black Flag Advisors
 *
 * Paste this into Extensions > Apps Script on a new Google Sheet,
 * then Deploy > New deployment > Web app:
 *   Execute as: Me
 *   Who has access: Anyone
 * Copy the web app URL into the quiz: Data > Google Sheet sync settings.
 *
 * Each client gets one row, updated in place every time answers change.
 */

const SHEET_NAME = 'Brand Core';

const CORE_FIELDS = [
  ['core_founder', 'Founder at their best'],
  ['core_build', 'How the business builds'],
  ['core_purpose', 'Purpose'],
  ['core_values', 'Core values'],
  ['core_customer', 'Best-fit customer'],
  ['core_problem', 'Their problem, in their words'],
  ['core_job', 'Job we are hired for'],
  ['core_onlyness', 'Onlyness statement'],
  ['core_level', 'Customer level by offer'],
  ['core_onebelief', 'One Belief'],
  ['core_archetype', 'Archetype'],
  ['core_voice', 'Voice'],
  ['core_promise', 'Brand promise'],
  ['core_rtb', 'Reasons to believe'],
  ['core_essence', 'Brand essence'],
  ['core_story', 'One-line story'],
  ['core_gap', 'Biggest perception gap']
];

const SCORE_FIELDS = ['0', '1', '2', '3', '4', '5', '6', '7'].map(function (n) {
  return ['score_' + n, 'Score ' + n];
});

function headers_() {
  return ['Client ID', 'Client', 'Session date', 'Last updated']
    .concat(CORE_FIELDS.map(function (f) { return f[1]; }))
    .concat(SCORE_FIELDS.map(function (f) { return f[1]; }))
    .concat(['All answers (JSON)']);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (!d || !d.id) throw new Error('Missing client id');

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) sh = ss.insertSheet(SHEET_NAME);
    const head = headers_();
    if (sh.getLastRow() === 0) {
      sh.appendRow(head);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, head.length).setFontWeight('bold').setBackground('#2b3035').setFontColor('#f3eee3');
    }

    const core = d.core || {};
    const scores = d.scores || {};
    let json = JSON.stringify(d.answers || {});
    if (json.length > 49000) json = json.slice(0, 49000) + ' ...[truncated: use the JSON backup for the full file]';

    const row = [d.id, d.name || '', d.session || '', d.updated ? new Date(d.updated) : new Date()]
      .concat(CORE_FIELDS.map(function (f) { return String(core[f[0]] || ''); }))
      .concat(SCORE_FIELDS.map(function (f) { return scores[f[0]] === '' || scores[f[0]] == null ? '' : scores[f[0]]; }))
      .concat([json]);

    const last = sh.getLastRow();
    const ids = last > 1 ? sh.getRange(2, 1, last - 1, 1).getValues().map(function (r) { return String(r[0]); }) : [];
    const i = ids.indexOf(String(d.id));
    if (i >= 0) {
      sh.getRange(i + 2, 1, 1, row.length).setValues([row]);
    } else {
      sh.appendRow(row);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
