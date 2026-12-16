/**
 * Sajith & Suhara wedding invitation: RSVP + Wishes → Google Sheets
 *
 * Paste this whole file into Extensions → Apps Script (as Code.gs) of the spreadsheet,
 * then Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).
 * The "RSVP" and "Wishes" sheets (with headers) are created automatically on first use,
 * or immediately if you run setup() once from the editor.
 */

const SPREADSHEET_ID = '1jFN153umAny3_-k_mczWyOB8Ep14sAekeHkGMgGeD8g';
const TIMEZONE = 'Asia/Colombo';

const SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: ['Timestamp', 'Name', 'Attending', 'Number of Guests', 'Invited As'],
    widths: [170, 220, 110, 140, 220],
  },
  wish: {
    name: 'Wishes',
    headers: ['Timestamp', 'Name', 'Wish', 'Invited As'],
    widths: [170, 220, 480, 220],
  },
};

/** Receives a submission from the website. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const config = SHEETS[data.type];
    if (!config) return json_({ ok: false, error: 'Unknown form type' });

    const sheet = getSheet_(config);
    const now = Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm:ss');
    let row;

    if (data.type === 'rsvp') {
      const attending = data.attending === true;
      row = [now, clean_(data.name), attending ? 'Yes' : 'No', attending ? Number(data.guests) || 1 : 0, clean_(data.invitedAs)];
    } else {
      row = [now, clean_(data.name), clean_(data.message), clean_(data.invitedAs)];
    }

    sheet.appendRow(row);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Opening the web-app URL in a browser shows this: a quick way to check the deployment works. */
function doGet() {
  return json_({ ok: true, message: 'Wedding RSVP & Wishes endpoint is running.' });
}

/** Optional: run once from the editor to create both sheets right away. */
function setup() {
  Object.keys(SHEETS).forEach(function (key) {
    getSheet_(SHEETS[key]);
  });
}

/** Returns the sheet, creating it with a styled, frozen header row if it doesn't exist yet. */
function getSheet_(config) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(config.name);
  if (!sheet) sheet = ss.insertSheet(config.name);

  if (sheet.getLastRow() === 0) {
    const header = sheet.getRange(1, 1, 1, config.headers.length);
    header
      .setValues([config.headers])
      .setFontWeight('bold')
      .setBackground('#4A6151')
      .setFontColor('#FBF8F1')
      .setHorizontalAlignment('center');
    sheet.setFrozenRows(1);
    config.widths.forEach(function (w, i) {
      sheet.setColumnWidth(i + 1, w);
    });
    if (config.name === SHEETS.wish.name) sheet.getRange('C:C').setWrap(true);
  }
  return sheet;
}

/** Trims text and stops values like "=..." from being run as spreadsheet formulas. */
function clean_(value) {
  const s = String(value == null ? '' : value).trim().slice(0, 1000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
