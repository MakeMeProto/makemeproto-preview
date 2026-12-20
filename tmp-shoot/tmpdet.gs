
/* TEMPORARY (20 Dec 2026): colour photos, specs and photo upload for the new products. Remove after running once. */
const TMP_DET = {"Hammered Glow Lamp": {"specs": [{"k": "Light", "v": "Warm LED included"}, {"k": "Shade", "v": "3D printed PLA, glows evenly when lit"}, {"k": "Stand", "v": "Matte black"}, {"k": "Best for", "v": "Bedside, desk or living room"}]}, "Diamond Glow Lamp": {"specs": [{"k": "Light", "v": "Warm LED included"}, {"k": "Shade", "v": "3D printed PLA, glows evenly when lit"}, {"k": "Stand", "v": "Matte black"}, {"k": "Best for", "v": "Bedside, desk or living room"}]}, "Low-poly Planter": {"specs": [{"k": "Best for", "v": "Indoor plants, succulents, snake plants"}, {"k": "Finish", "v": "Matte, faceted geometric pattern"}, {"k": "Care", "v": "Wipe with a damp cloth"}]}, "Hammered Planter": {"specs": [{"k": "Best for", "v": "Ferns, herbs and small indoor plants"}, {"k": "Finish", "v": "Matte, hand-hammered texture"}, {"k": "Care", "v": "Wipe with a damp cloth"}]}, "Diamond Vase": {"specs": [{"k": "Best for", "v": "Dried flowers, pampas grass and stems"}, {"k": "Finish", "v": "Matte, fine diamond pattern"}, {"k": "Care", "v": "Wipe with a damp cloth"}]}, "Custom Photo Lithophane Lamp": {"photoUpload": true, "personalise": "", "specs": [{"k": "Your photo", "v": "Any clear photo: family, pets, places, anime or cartoon art"}, {"k": "How it works", "v": "Your picture appears when the lamp is switched on"}, {"k": "Light", "v": "Warm LED included"}, {"k": "Photo check", "v": "We confirm your photo on WhatsApp before printing"}], "description": "Your favourite photo, printed right into the lamp shade. Switched off, it looks like a plain white shade; switch it on and your picture appears in soft light and shadow.\n\nWe can print almost any photo you want, as long as it prints well: family and couple photos, pets, a place you love, or your favourite anime and cartoon art. Upload it here while ordering. We check every photo and confirm with you on WhatsApp before printing.\n\nWant artwork all around the lamp? We also make square lamps printed on all four sides, like an anime collage. Send us the art and we'll share a price.\n\nA personal gift for birthdays, anniversaries and housewarmings. Comes on a black base with a warm LED inside."}};
function tmpProductDetails() {
  const ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("SHEET_ID"));
  const who = { name: "Krishna", email: "makemeproto@gmail.com" };
  const all = rows_(ss, ADMIN_TAB_TITLES.products, ADMIN_TABS.products.length, 1000).map(productOut_);
  const report = [];
  Object.keys(TMP_DET).forEach((title) => {
    const ex = all.find((x) => x.title === title);
    if (!ex) { report.push("not found " + title); return; }
    const u = TMP_DET[title];
    const colours = ex.colours.map((c, i) => Object.assign({}, c, { photo: ex.photos.length >= ex.colours.length ? i + 1 : 0 }));
    const d = Object.assign({}, ex, { colours: colours }, u);
    const res = adminSaveProduct_(ss, d, who);
    report.push((res.ok ? "updated " : "FAILED ") + title + (res.ok ? " · colours " + res.product.colours.map((c) => c.name + "@" + c.photo).join(", ") + " · specs " + res.product.specs.length + " · photo " + res.product.photoUpload : " " + res.message));
  });
  console.log(report.join("\n"));
}
