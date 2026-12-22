
/* TEMPORARY (22 Dec 2026): adds the colour photos and links each colour to its photo. Remove after running once. */
const TMP_COL = {"P-669A102B": {"first": "Black & gold", "add": [["Maroon & gold", "https://raw.githubusercontent.com/amkrys/makemeproto-preview/b5cd593f246167da5751b8c9433435fad3fdf1e0/tmp-shoot/col/gb-maroon.jpg"], ["Royal blue & gold", "https://raw.githubusercontent.com/amkrys/makemeproto-preview/b5cd593f246167da5751b8c9433435fad3fdf1e0/tmp-shoot/col/gb-blue.jpg"], ["Emerald & gold", "https://raw.githubusercontent.com/amkrys/makemeproto-preview/b5cd593f246167da5751b8c9433435fad3fdf1e0/tmp-shoot/col/gb-emerald.jpg"]]}, "P-C67EE78B": {"first": "Pearl white", "add": [["Gold", "https://raw.githubusercontent.com/amkrys/makemeproto-preview/b5cd593f246167da5751b8c9433435fad3fdf1e0/tmp-shoot/col/pw-gold.jpg"], ["Saffron", "https://raw.githubusercontent.com/amkrys/makemeproto-preview/b5cd593f246167da5751b8c9433435fad3fdf1e0/tmp-shoot/col/pw-saffron.jpg"], ["Rose pink", "https://raw.githubusercontent.com/amkrys/makemeproto-preview/b5cd593f246167da5751b8c9433435fad3fdf1e0/tmp-shoot/col/pw-pink.jpg"]]}, "P-EED30583": {"first": "White", "add": [["Black", "https://raw.githubusercontent.com/amkrys/makemeproto-preview/b5cd593f246167da5751b8c9433435fad3fdf1e0/tmp-shoot/col/wave-black.jpg"], ["Terracotta", "https://raw.githubusercontent.com/amkrys/makemeproto-preview/b5cd593f246167da5751b8c9433435fad3fdf1e0/tmp-shoot/col/wave-terracotta.jpg"], ["Sage green", "https://raw.githubusercontent.com/amkrys/makemeproto-preview/b5cd593f246167da5751b8c9433435fad3fdf1e0/tmp-shoot/col/wave-sage.jpg"], ["Sky blue", "https://raw.githubusercontent.com/amkrys/makemeproto-preview/b5cd593f246167da5751b8c9433435fad3fdf1e0/tmp-shoot/col/wave-blue.jpg"]]}, "P-E2602A63": {"first": "Black", "add": [["White", "https://raw.githubusercontent.com/amkrys/makemeproto-preview/b5cd593f246167da5751b8c9433435fad3fdf1e0/tmp-shoot/col/swirl-white.jpg"], ["Gold", "https://raw.githubusercontent.com/amkrys/makemeproto-preview/b5cd593f246167da5751b8c9433435fad3fdf1e0/tmp-shoot/col/swirl-gold.jpg"], ["Red", "https://raw.githubusercontent.com/amkrys/makemeproto-preview/b5cd593f246167da5751b8c9433435fad3fdf1e0/tmp-shoot/col/swirl-red.jpg"]]}};
function tmpColourPhotos() {
  const ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("SHEET_ID"));
  const who = { name: "Krishna", email: "makemeproto@gmail.com" }, folder = productFolder_();
  const all = rows_(ss, ADMIN_TAB_TITLES.products, ADMIN_TABS.products.length, 1000).map(productOut_), report = [];
  Object.keys(TMP_COL).forEach((id) => {
    const ex = all.find((x) => x.id === id), t = TMP_COL[id];
    if (!ex) { report.push("not found " + id); return; }
    if (ex.colours.some((c) => c.photo)) { report.push("already done " + ex.title); return; }
    const ids = [];
    for (const [name, url] of t.add) { const r = UrlFetchApp.fetch(url, { muteHttpExceptions: true }); if (r.getResponseCode() !== 200) { report.push("photo failed " + name); return; } ids.push(folder.createFile(r.getBlob().setName(ex.slug + "-" + name.toLowerCase().replace(/[^a-z]+/g, "-") + ".jpg")).getId()); }
    const photos = ex.photos.concat(ids).slice(0, 10);
    const colours = ex.colours.map((c) => { const k = t.add.findIndex((a) => a[0] === c.name); return Object.assign({}, c, { photo: c.name === t.first ? 1 : k >= 0 ? ex.photos.length + k + 1 : 0 }); });
    const res = adminSaveProduct_(ss, Object.assign({}, ex, { photos: photos, colours: colours }), who);
    report.push((res.ok ? "updated " : "FAILED ") + ex.title + (res.ok ? " · " + res.product.colours.map((c) => c.name + "@" + c.photo).join(", ") : " " + res.message));
  });
  console.log(report.join("\n"));
}
