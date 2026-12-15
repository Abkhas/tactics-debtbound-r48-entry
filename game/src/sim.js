// DEBTBOUND sim — exact math, no dice. Every cover number comes from here.
(function (g) {
  'use strict';
  function freshState() {
    return { turn: 7, map: 49, debt: 12, cap: 18, rate: 2, credit: 'A', priceMult: 1,
      boss: { name: 'MOTHER LEDGER', hp: 58 }, wren: { name: 'WREN', hp: 14 },
      bram: { name: 'BRAM', hp: 20 }, sable: { name: 'SABLE', hp: 16 },
      ap: 2, apMax: 5, seized: 0, resolved: null };
  }
  // Option 1 BORROW 3 AP: base strike 9 + 3 borrowed AP x2 + collateral chain 3 = 18.
  // Debt 12 + 3 loan + 2 interest = 17/18: foreclosure next boss turn seizes Wren (-14).
  // Option 2 PAY IN BLOOD: Bram pays 9 HP, debt 12 -> 0, rate resets 2 -> 1, Wren freed.
  // Option 3 DEFAULT: debt 12 -> 0, credit A -> D (prices x2), boss seizes 2 tiles, Wren -7.
  function pricedOptions(s) {
    var borrowDmg = 9 + 3 * 2 + 3;
    return [
      { id: 1, verb: 'BORROW 3 AP', dmg: borrowDmg, bossAfter: s.boss.hp - borrowDmg,
        debtAfter: s.debt + 3 * s.priceMult + s.rate,
        parts: [['Base strike', 9], ['3 borrowed AP x2', 6], ['Collateral chain (Wren)', 3]],
        price: 'debt 17/18 — Wren seized -14 next' },
      { id: 2, verb: 'PAY IN BLOOD', dmg: 0, bossAfter: s.boss.hp, debtAfter: 0,
        parts: [['Bram pays', 9], ['Debt cleared', 12], ['Rate resets', 1]],
        price: 'Bram 20->11, boss stays 58, Wren freed' },
      { id: 3, verb: 'DEFAULT', dmg: 0, bossAfter: s.boss.hp, debtAfter: 0,
        parts: [['Debt wiped', 12], ['Credit A->D', 2], ['Tiles seized', 2]],
        price: 'prices x2, Wren -7 (14->7), star lost' }
    ];
  }
  function applyOption(s, id) {
    var o = pricedOptions(s)[id - 1], n = JSON.parse(JSON.stringify(s));
    n.resolved = id;
    if (id === 1) { n.boss.hp = o.bossAfter; n.debt = o.debtAfter; n.ap = 5; }
    if (id === 2) { n.bram.hp -= 9; n.debt = 0; n.rate = 1; }
    if (id === 3) { n.debt = 0; n.credit = 'D'; n.priceMult = 2; n.seized += 2; n.wren.hp -= 7; }
    return n;
  }
  // Blind END TURN is negative-EV: interest lands, Mother collects it in HP.
  function endTurnBlind(s) {
    var n = JSON.parse(JSON.stringify(s));
    n.debt += n.rate; n.wren.hp -= 6; n.sable.hp -= 5; n.resolved = 'E';
    return n; // debt 12->14, Wren 14->8, Sable 16->11 (hound overwatch)
  }
  g.DB_SIM = { freshState: freshState, pricedOptions: pricedOptions,
    applyOption: applyOption, endTurnBlind: endTurnBlind };
})(typeof window !== 'undefined' ? window : globalThis);
