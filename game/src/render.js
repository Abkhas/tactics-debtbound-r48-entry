// DEBTBOUND render — board-dominant sheet: board 656px wide, options in the rail.
(function (g) {
  'use strict';
  var C = { ink:'#1d2b26', deep:'#123c33', gold:'#e8a81c', red:'#c7331d', cream:'#f7ead0',
    paper:'#fdf6e3', teal:'#1f7a6d', pale:'#e9d9ae', grey:'#5a6b62', white:'#ffffff' };
  function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
  function txt(s,x,y,size,color,weight,align){g.fillStyle=color||C.ink;g.font=(weight||'700')+' '+size+'px Arial, sans-serif';g.textAlign=align||'left';g.textBaseline='alphabetic';g.fillText(s,x,y);}
  function pill(s,x,y,w,bg,fg,size){g.fillStyle=bg;rr(x,y,w,22,11);g.fill();txt(s,x+w/2,y+16,size||12,fg||C.white,'800','center');}
  function circle(x,y,r,fill){g.fillStyle=fill;g.beginPath();g.arc(x,y,r,0,7);g.fill();}
  function eye(x,y,r){circle(x,y,r,C.white);circle(x,y,r*0.45,C.ink);}

  function drawWren(x,y,s){ // chained collateral bird
    g.fillStyle='#3e7cb1';g.beginPath();g.ellipse(x,y,34*s,40*s,0,0,7);g.fill();
    g.fillStyle='#9fd0ee';g.beginPath();g.ellipse(x,y+14*s,20*s,24*s,0,0,7);g.fill();
    g.fillStyle='#2c5d86';g.beginPath();g.ellipse(x-34*s,y+6*s,13*s,26*s,0.5,0,7);g.fill();
    g.beginPath();g.ellipse(x+34*s,y+6*s,13*s,26*s,-0.5,0,7);g.fill();
    eye(x-12*s,y-16*s,7*s);eye(x+12*s,y-16*s,7*s);
    g.fillStyle=C.gold;g.beginPath();g.moveTo(x-8*s,y-4*s);g.lineTo(x+8*s,y-4*s);g.lineTo(x,y+8*s);g.closePath();g.fill();
    g.strokeStyle='#333';g.lineWidth=5*s;g.beginPath();g.arc(x,y+34*s,16*s,0.2,2.9);g.stroke();
  }
  function drawFox(x,y,s){ // Sable
    g.fillStyle='#e06a1f';g.beginPath();g.ellipse(x,y+16*s,32*s,36*s,0,0,7);g.fill();
    g.beginPath();g.moveTo(x-30*s,y-44*s);g.lineTo(x-8*s,y-14*s);g.lineTo(x-34*s,y-8*s);g.closePath();g.fill();
    g.beginPath();g.moveTo(x+30*s,y-44*s);g.lineTo(x+8*s,y-14*s);g.lineTo(x+34*s,y-8*s);g.closePath();g.fill();
    circle(x,y-12*s,27*s,'#e06a1f');g.fillStyle=C.cream;g.beginPath();g.ellipse(x,y+2*s,15*s,13*s,0,0,7);g.fill();
    eye(x-10*s,y-18*s,5.5*s);eye(x+10*s,y-18*s,5.5*s);circle(x,y-2*s,4.5*s,C.ink);
    g.strokeStyle=C.red;g.lineWidth=9*s;g.beginPath();g.moveTo(x-20*s,y+22*s);g.lineTo(x+22*s,y+30*s);g.stroke();
  }
  function drawBadger(x,y,s){ // Bram
    g.fillStyle='#4a4a52';g.beginPath();g.ellipse(x,y+18*s,38*s,34*s,0,0,7);g.fill();
    circle(x,y-14*s,28*s,'#e8e2d4');
    g.fillStyle='#2e2e35';g.beginPath();g.ellipse(x-13*s,y-16*s,8*s,18*s,0.25,0,7);g.fill();
    g.beginPath();g.ellipse(x+13*s,y-16*s,8*s,18*s,-0.25,0,7);g.fill();
    eye(x-12*s,y-20*s,4.5*s);eye(x+12*s,y-20*s,4.5*s);circle(x,y-4*s,5*s,C.ink);
    g.fillStyle=C.gold;rr(x-24*s,y+26*s,48*s,16*s,4);g.fill();txt('9 HP',x,y+39*s,12*s,C.ink,'900','center');
  }
  function drawBoss(x,y,s){ // Mother Ledger: owl, ledger-book wings, abacus crown
    g.fillStyle='#5b3a8e';g.beginPath();g.ellipse(x-72*s,y+6*s,34*s,58*s,0.55,0,7);g.fill();
    g.beginPath();g.ellipse(x+72*s,y+6*s,34*s,58*s,-0.55,0,7);g.fill();
    g.fillStyle=C.paper;rr(x-96*s,y-34*s,44*s,66*s,4);g.fill();rr(x+52*s,y-34*s,44*s,66*s,4);g.fill();
    g.strokeStyle='#b09a6a';g.lineWidth=2;for(var i=0;i<5;i++){g.beginPath();g.moveTo(x-90*s,(y-20+i*12)*1);g.lineTo(x-58*s,y-20*s+i*12*s);g.stroke();g.beginPath();g.moveTo(x+58*s,y-20*s+i*12*s);g.lineTo(x+90*s,y-20*s+i*12*s);g.stroke();}
    g.fillStyle='#6d47a8';g.beginPath();g.ellipse(x,y+14*s,52*s,60*s,0,0,7);g.fill();
    circle(x,y-38*s,38*s,'#7d55ba');
    circle(x-15*s,y-42*s,15*s,C.cream);circle(x+15*s,y-42*s,15*s,C.cream);
    circle(x-15*s,y-42*s,6*s,C.ink);circle(x+15*s,y-42*s,6*s,C.ink);
    g.fillStyle=C.gold;g.beginPath();g.moveTo(x-9*s,y-24*s);g.lineTo(x+9*s,y-24*s);g.lineTo(x,y-10*s);g.closePath();g.fill();
    g.strokeStyle=C.gold;g.lineWidth=4*s;g.beginPath();g.moveTo(x-34*s,y-82*s);g.lineTo(x+34*s,y-82*s);g.stroke();
    for(var b=0;b<5;b++)circle(x-26*s+b*13*s,y-82*s,6*s,b%2?C.red:C.gold);
    txt('58',x,y+34*s,30*s,C.white,'900','center');
  }
  function drawHound(x,y,s){
    g.fillStyle='#2e2e35';g.beginPath();g.ellipse(x,y+8*s,36*s,22*s,0,0,7);g.fill();
    circle(x+32*s,y-8*s,17*s,'#2e2e35');g.beginPath();g.ellipse(x+24*s,y-24*s,7*s,15*s,0.4,0,7);g.fill();
    circle(x+38*s,y-12*s,3.5*s,C.red);g.fillStyle=C.gold;rr(x+14*s,y+2*s,20*s,8*s,3);g.fill();
    g.fillRect(x-26*s,y+22*s,8*s,18*s);g.fillRect(x+16*s,y+22*s,8*s,18*s);
  }
  function drawGolem(x,y,s){
    g.fillStyle='#8a8f98';rr(x-26*s,y-30*s,52*s,62*s,8);g.fill();
    g.fillStyle='#6d727c';rr(x-26*s,y-30*s,52*s,16*s,8);g.fill();
    circle(x-10*s,y-6*s,4*s,C.gold);circle(x+10*s,y-6*s,4*s,C.gold);
    g.strokeStyle=C.ink;g.lineWidth=3*s;g.beginPath();g.moveTo(x-12*s,y+12*s);g.lineTo(x+12*s,y+12*s);g.stroke();
    txt('VAULT',x,y+48*s,11*s,C.white,'900','center');
  }

  function header(s){
    g.fillStyle=C.deep;g.fillRect(0,0,1024,66);
    txt('DEBTBOUND',14,34,31,C.gold,'900');txt('borrow a turn, pay in blood',15,55,13,C.cream,'700');
    txt('BORROW 3 AP: STRIKE 18 ON MOTHER LEDGER (58->40),',272,28,19,C.white,'900');
    txt('BUT DEBT 12->17/18 FORECLOSES WREN (14 HP) NEXT',272,52,19,'#ffd34d','900');
    pill('VAULT 49/84 · TURN 7',866,10,146,C.cream,C.ink,12);
    pill('CREDIT A · PRICES x1',866,38,146,'#2e7d5b',C.white,12);
  }
  function board(s,opts){
    var bx=8,by=72,bw=656,bh=492,cols=8,rows=6,cw=bw/cols,ch=bh/rows,i,j;
    g.fillStyle='#e7d3a1';rr(bx-2,by-2,bw+4,bh+4,10);g.fill();
    for(i=0;i<cols;i++)for(j=0;j<rows;j++){
      var seized=(s.seized>0&&(i===6&&j===4||i===7&&j===4));
      g.fillStyle=seized?'#9a4a3a':((i+j)%2?'#a8c686':'#bcd69a');
      if(j===0)g.fillStyle=(i+j)%2?'#cbb26a':'#dbc07c';
      g.fillRect(bx+i*cw,by+j*ch,cw-2,ch-2);
      if(j===0)txt('RATE +'+(i%3+1),bx+i*cw+cw/2,by+16,10,'#7a5c14','800','center');
    }
    // coin-stack cover + chain anchors
    [[1,3],[5,2],[2,5]].forEach(function(p){var x=bx+p[0]*cw+cw/2,y=by+p[1]*ch+ch/2;
      for(var k=0;k<3;k++){g.fillStyle=C.gold;g.beginPath();g.ellipse(x,y+12-k*9,20,7,0,0,7);g.fill();g.strokeStyle='#a8730a';g.stroke();}
      txt('COVER',x,y+30,10,C.ink,'900','center');});
    // debt meter across board top
    g.fillStyle=C.ink;rr(bx+8,by+24,300,26,8);g.fill();
    g.fillStyle=C.red;rr(bx+12,by+28,292*(s.debt/s.cap),18,6);g.fill();
    txt('DEBT '+s.debt+' / '+s.cap+'   RATE +'+s.rate+'/TURN',bx+170,by+43,14,C.white,'900','center');
    pill('AP '+s.ap+'/'+s.apMax+' · BORROW = +3',bx+318,by+26,150,C.deep,C.white,11);
    pill('OVERWATCH: HOUND -5',bx+476,by+26,168,C.red,C.white,11);
    // turn-order chips
    var chips=[['WREN NOW?','#fff3d6'],['LEDGER FORECLOSES','#3a3a44'],['SABLE SHOT 7','#fff3d6'],['HOUND -5','#3a3a44']];
    chips.forEach(function(c,k){pill(c[0],bx+8+k*162,by+bh-30,154,c[1],k%2?C.white:C.ink,11);});
    // chain Wren -> boss (collateral)
    g.strokeStyle='#333';g.lineWidth=4;g.setLineDash([8,6]);
    g.beginPath();g.moveTo(bx+2.5*cw,by+3.4*ch);g.quadraticCurveTo(bx+4.2*cw,by+1.6*ch,bx+5.5*cw,by+2.2*ch);g.stroke();g.setLineDash([]);
    pill('COLLATERAL CHAIN +3 DMG',bx+176,by+104,196,C.ink,C.gold,11);
    g.strokeStyle='#b34d12';g.lineWidth=3;g.setLineDash([7,6]);g.beginPath();g.arc(bx+1.5*cw,by+1.9*ch,118,0,7);g.stroke();g.setLineDash([]);
    pill('SABLE RANGE 4',bx+18,by+2.95*ch,118,'#b34d12',C.white,11);
    [[0,4],[6,5],[7,2]].forEach(function(p){var x=bx+p[0]*cw+cw/2,y=by+p[1]*ch+ch/2;circle(x,y,7,'#2e7d5b');circle(x,y,3,C.white);});
    txt('MOVE',bx+0.5*cw,by+4.78*ch,10,C.ink,'900','center');
    txt('AUCTION',bx+6.5*cw,by+5.62*ch,10,'#7a5c14','900','center');
    txt('PAWN',bx+7.5*cw,by+2.62*ch,10,'#7a5c14','900','center');
    // units (live mid-battle, ~40% progress)
    drawBoss(bx+5.5*cw,by+2.35*ch,1.05);
    pill('MOTHER LEDGER '+s.boss.hp+' HP',bx+5.5*cw-92,by+3.32*ch,184,C.red,C.white,13);
    drawWren(bx+2.5*cw,by+3.55*ch,1.0);
    pill('WREN '+s.wren.hp+' HP · COLLATERAL',bx+2.5*cw-110,by+4.32*ch,172,'#2c5d86',C.white,12);
    drawFox(bx+1.5*cw,by+1.9*ch,0.95);
    pill('SABLE '+s.sable.hp+' HP',bx+1.5*cw-56,by+2.72*ch,112,'#b34d12',C.white,12);
    drawBadger(bx+4.15*cw,by+4.55*ch,0.95);
    pill('BRAM '+s.bram.hp+' HP',bx+4.15*cw-56,by+5.28*ch,112,'#4a4a52',C.white,12);
    drawHound(bx+7.15*cw,by+3.05*ch,0.9);
    pill('HOUND 14',bx+7.15*cw-46,by+3.62*ch,92,C.ink,C.white,11);
    drawGolem(bx+6.6*cw,by+4.5*ch,0.95);
    if(s.resolved===1){txt('-18',bx+5.5*cw+70,by+1.7*ch,34,C.red,'900','center');
      pill('DEBT 17/18 — PAY 9 OR WREN DIES',bx+150,by+56,330,C.red,C.white,13);}
    if(s.resolved===2)pill('DEBT 0 · WREN FREED · BRAM 11 HP',bx+150,by+56,330,'#2e7d5b',C.white,13);
    if(s.resolved===3)pill('CREDIT D · PRICES x2 · 2 TILES SEIZED',bx+150,by+56,330,C.red,C.white,13);
    if(s.resolved==='E')pill('INTEREST COLLECTED: WREN 14->8',bx+150,by+56,330,C.red,C.white,13);
  }
  function rail(s,opts){
    var x=672,w=344,y=72;
    g.fillStyle=C.paper;rr(x,y,w,492,10);g.fill();g.strokeStyle='#c9a86a';g.lineWidth=2;rr(x,y,w,492,10);g.stroke();
    txt('FORECAST · [1] BORROW -> MOTHER LEDGER',x+14,y+24,13,C.red,'900');
    txt('18',x+14,y+72,50,C.red,'900');txt('STRIKE',x+14,y+90,13,C.ink,'900');
    txt('100% EXACT',x+w-14,y+52,20,C.ink,'900','right');
    txt('58 -> 40 BOSS HP',x+w-14,y+78,17,C.ink,'900','right');
    txt('NO DICE · NO HIT% · NO MISS',x+w-14,y+98,12,C.red,'900','right');
    var o=opts[0],ly=y+116;
    o.parts.forEach(function(p){txt(p[0],x+14,ly,14,C.ink,'700');txt('+'+p[1],x+w-14,ly,14,C.ink,'900','right');ly+=19;});
    txt('Debt after: 12 + 3 loan + 2 interest',x+14,ly,13,C.ink,'700');txt('= 17/18',x+w-14,ly,13,C.red,'900','right');ly+=22;
    g.fillStyle='#f3e5c3';rr(x+12,ly,w-24,48,8);g.fill();
    txt('PLAN CHAIN',x+22,ly+19,12,C.red,'900');
    txt('BORROW -> strike 18 -> Sable shot 7 -> boss 33',x+22,ly+38,13,C.ink,'800');
    txt('-> pay 9 before foreclosure, or Wren seized -14',x+22,ly+52-2,13,C.ink,'800');
    ly+=54;
    opts.forEach(function(op,k){
      var oy=ly+k*68;
      g.fillStyle=k===0?'#fff3d6':C.white;rr(x+12,oy,w-24,64,9);g.fill();
      g.strokeStyle=k===0?C.gold:'#c9b98a';g.lineWidth=k===0?3:2;rr(x+12,oy,w-24,64,9);g.stroke();
      circle(x+36,oy+33,17,k===0?C.red:C.deep);txt(String(op.id),x+36,oy+40,18,C.white,'900','center');
      txt(op.verb+(k===0?' — STRIKE 18':k===1?' — DEBT 12->0':' — DEBT 12->0'),x+62,oy+24,15,C.ink,'900');
      txt(k===0?'18 = 9 + 3 AP x2 + chain 3 · boss 58->40':k===1?'Bram pays 9 HP · rate +2->+1 · Wren freed':'credit A->D · prices x2 · 2 tiles seized',x+62,oy+43,12.5,C.ink,'700');
      txt('price: '+op.price,x+62,oy+60,11.5,C.red,'800');
    });
    var ay=ly+3*68+8;
    txt('INTENTS NEXT — PRINTED EXACT',x+14,ay,12,C.red,'900');ay+=18;
    txt('LEDGER forecloses at 18: Wren seized -14 (dies)',x+14,ay,12.5,C.ink,'800');ay+=17;
    txt('HOUND overwatch: Sable -5 · AUDIT: 0 rolls, undo free',x+14,ay,12.5,C.ink,'800');
  }
  function footer(){
    g.fillStyle=C.deep;g.fillRect(0,572,1024,68);
    txt('BORROW · PAY · DEFAULT · REFINANCE · FORECLOSE',512,596,17,C.gold,'900','center');
    txt('7 vaults · 84 maps · 26 classes · 132 skills · 66 relics · 18 bosses · 26 terrains · 240 stars',512,622,15,C.cream,'800','center');
  }
  function cover(s,opts){g.fillStyle=C.cream;g.fillRect(0,0,1024,640);header(s);board(s,opts);rail(s,opts);footer();}
  function codex(){
    g.fillStyle=C.cream;g.fillRect(0,0,1024,640);header(DB_SIM.freshState());
    txt('CODEX — THE FIVE LAWS OF DEBT',40,120,30,C.deep,'900');
    var laws=[['1 BORROW','Take AP now, debt rises by the loan. Borrowed AP strikes at x2.'],
      ['2 INTEREST','Debt grows by the vault rate every turn (+1 to +3). Rate tiles are printed.'],
      ['3 COLLATERAL','One hero is chained to the boss: +3 chain damage, seized at the cap.'],
      ['4 PAY / DEFAULT','Pay in HP to clear debt, or default: credit falls, prices double, tiles seized.'],
      ['5 FORECLOSURE','At debt = cap the boss collects the collateral hero. Intent printed exact.']];
    laws.forEach(function(l,k){var y=150+k*78;g.fillStyle=C.paper;rr(40,y,944,64,10);g.fill();
      txt(l[0],64,y+28,19,C.red,'900');txt(l[1],64,y+52,16,C.ink,'700');});
    footer();
  }
  function ledger(){
    g.fillStyle=C.cream;g.fillRect(0,0,1024,640);header(DB_SIM.freshState());
    txt('LEDGER — CAMPAIGN OF 84 VAULTS',40,120,30,C.deep,'900');
    for(var v=0;v<7;v++)for(var m=0;m<12;m++){var x=40+m*78,y=150+v*54;
      g.fillStyle=(v*12+m)<48?'#2e7d5b':((v*12+m)===48?C.gold:'#d8c9a3');rr(x,y,68,44,8);g.fill();
      txt(String(v*12+m+1),x+34,y+28,15,C.white,'900','center');}
    txt('Vault 49/84 · credit A held 6 vaults · 141/240 stars · 0 defaults',40,548,18,C.ink,'900');
    footer();
  }
  window.DB_RENDER={cover:cover,codex:codex,ledger:ledger};
})(new Proxy({}, { get: function (t, p) {
  var c = window.__ctx; var v = c[p];
  return typeof v === 'function' ? v.bind(c) : v;
}, set: function (t, p, v) { window.__ctx[p] = v; return true; } }));
