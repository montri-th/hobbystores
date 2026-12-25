/**
 * CityMETER · Hobby Stores — what belongs to this dataset. Everything else in js/ is the code of the demo kind
 * (“branded shops”, docs/new-demo/STARTER.md of the demo hub) and reads its words from here.
 */

/** Identity. `key` is the dataset's name in the address (`d=`), a proposal until the dataset registry declares it. */
export const DATASET = Object.freeze({
  key: "hobbyStores",
  nameEn: "Hobby Stores",
  nameTh: "ร้านงานอดิเรก",
  nounTh: "ร้านงานอดิเรก",
  nounEn: "hobby stores",
  footName: "Hobby Stores Thailand",
  sourceTh: 'ชีตวิจัย CityMETER',
  sourceEn: 'CityMETER research register',
  repository: 'https://github.com/montri-th/hobbystores',
});

/** The name the page uses to remember the reader's theme for this demo (index.html data-theme-key). */
export const THEME_KEY = "citymeter-hobbystores-theme";

/**
 * Groups of the page, in the order of the categorical series (series.01–.06): built by scripts/build-data.py from the
 * research master's own values (scripts/dataset.json `segments`). Thai is the source text (English: js/lang-en.js).
 */
export const SEGMENTS = Object.freeze({
  gift: "ของขวัญ ไลฟ์สไตล์ และร้านวาไรตี้",
  books: "หนังสือและมังงะ",
  stationery: "เครื่องเขียน ศิลปะ และงานฝีมือ",
  toys: "ของเล่น อาร์ตทอย การ์ดและเกม",
  other: "ร้านอื่นในทะเบียน",
});

/** Short Thai labels for dense surfaces (matrix columns, chips). */
export const SEGMENT_SHORT = Object.freeze({
  gift: "ของขวัญ วาไรตี้",
  books: "หนังสือ",
  stationery: "เครื่องเขียน",
  toys: "ของเล่น",
  other: "อื่น ๆ",
  __unclassified__: 'ยังไม่จัดกลุ่ม',
});

/** The area context the overview reads from CityMETER · Administrative Area (js/trend-view.js). */
export const CONTEXT = Object.freeze({"kind": "pack", "measure": "population", "th": "คนในทะเบียน", "en": "Registered population", "sourceTh": "ทะเบียนราษฎร (CityMETER production)", "sourceEn": "civil register (CityMETER production)", "unitTh": "คน", "grainTh": "รายเดือน", "path": "../administrativearea/data/trend/population-pack/<CODE>.json"});
