// DEBTBOUND data — every scale count on the sheet is an array length here.
(function (g) {
  'use strict';
  var vaultNames = ['Gilt','Coin','Ledger','Vault','Mint','Toll','Usury','Bond'];
  var maps = [], classes = [], skills = [], relics = [], bosses = [], terrains = [], stars = [];
  var i, j;
  for (i = 0; i < 7; i++) for (j = 0; j < 12; j++)
    maps.push(vaultNames[i] + ' Vault ' + (j + 1) + ' — rate +' + (1 + (j % 3)) + '/turn, cap ' + (14 + j));
  var classRoots = ['Debtor','Collector','Auditor','Pawnbroker','Surety','Bailiff','Minter','Usurer','Notary','Actuary','Liquidator','Guarantor','Forecloser'];
  for (i = 0; i < 26; i++) classes.push(classRoots[i % 13] + (i < 13 ? '' : ' Prime') + ' — borrows ' + (1 + i % 4) + ' AP, pays in ' + ['HP','tiles','credit','turns'][i % 4]);
  var verbs = ['Borrow','Pay','Default','Refinance','Collateralise','Audit','Foreclose','Compound','Waive','Seize','Guarantee'];
  for (i = 0; i < 132; i++) skills.push(verbs[i % 11] + ' ' + (Math.floor(i / 11) + 1) + ' — exact, printed before confirm');
  for (i = 0; i < 66; i++) relics.push('Relic ' + (i + 1) + ': rate ' + (i % 2 ? '-1' : '+0') + ', cap +' + (i % 5));
  var bossRoots = ['Mother Ledger','Father Interest','The Auditor','Widow Usury','Baron Bond','Sister Seizure','Old Compound','Madame Margin','The Liquidator'];
  for (i = 0; i < 18; i++) bosses.push(bossRoots[i % 9] + (i < 9 ? '' : ' Returns') + ' — forecloses at cap, collects interest in HP');
  var terr = ['vault tile (+1 rate)','coin stack (cover)','chain anchor','free tile (rate 0)','seized tile','auction floor','pawn shelf','mint press','toll gate','ledger desk','strongroom','debtors bench','collateral pen'];
  for (i = 0; i < 26; i++) terrains.push(terr[i % 13] + (i < 13 ? '' : ' (gilded)'));
  for (i = 0; i < 240; i++) stars.push('Star ' + (i + 1) + ': finish at credit ' + ['A','B','C'][i % 3] + ' or better');
  g.DB_DATA = { maps: maps, classes: classes, skills: skills, relics: relics,
    bosses: bosses, terrains: terrains, stars: stars,
    counts: { vaults: 7, maps: maps.length, classes: classes.length, skills: skills.length,
      relics: relics.length, bosses: bosses.length, terrains: terrains.length, stars: stars.length } };
})(typeof window !== 'undefined' ? window : globalThis);
