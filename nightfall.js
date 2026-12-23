/* The Nightfall Society - tutti gli script del forum, in un file solo.
   Si carica dal Codice HTML in fondo con una riga. Ogni blocco funziona da solo. */

/* ===== Calcolatore punti e PE ===== */
(function(){var n=document.querySelectorAll('.nf-calc');var i=document.querySelectorAll('.nf-pe');if(n.length+i.length===0)return;var e=[['Corpo','\u2665','forza, resistenza, lotta'],['Mente','\u2726','intelligenza, indagini, convincere'],['Riflessi','\u25c9','velocit\xe0, mira, schivare'],['Potere','\u263e','i poteri della fazione, la volont\xe0'],['Ritualistica','\u2606','rituali, incantesimi, patti']];var t=[['Vampiri','#D04A5C',[['Predatore elegante','Forte, rapido e difficile da piegare. Non tocca la magia.',[7,5,7,8,3]],['Manipolatore di corte','Vince con le parole e con i poteri, non con i pugni.',[4,8,5,8,5]]]],['Streghe','#B394DA',[['Studiosa e rituale','La sua forza \xe8 la conoscenza: libri, rituali, pazienza.',[4,8,4,5,9]],['Strega di strada','Gris-gris in tasca e gambe svelte: sa cavarsela anche senza cerchio.',[5,6,7,4,8]]]],['Lupi Mannari','#D2A36E',[['Istinto e muscoli','Il pi\xf9 forte nello scontro corpo a corpo.',[8,5,7,6,4]],['Il lupo che pensa','Forte, ma anche capace di guidare il branco.',[7,7,6,6,4]]]],['Cacciatori','#9CB894',[['Umano addestrato','Mira, sangue freddo e studio delle prede.',[7,6,8,5,4]],['Studioso dell\u2019occulto','Conosce i mostri meglio di loro stessi, e qualche rituale per fermarli.',[4,8,7,5,6]]]],['Celestiali','#A4D0E4',[['Luce e saggezza','Pi\xf9 potere che muscoli.',[4,8,5,7,6]],['Guardiano','Una spada pi\xf9 che una preghiera.',[7,8,6,6,3]]]],['Demoni','#E2703F',[['Equilibrato','Un po\u2019 di tutto, e un patto in tasca.',[6,6,6,8,4]],['Tentatore','Sa sempre cosa vuoi sentirti dire.',[4,7,5,8,6]]]]];var mq=[3,4,0,2,1,3];var mn=['Corpo','Mente','Riflessi','Potere','Ritualistica'];var a='.nfc{max-width:720px;margin:18px auto;padding:20px;border:1px solid rgba(201,163,94,.35);background:#0C0A0B;color:#D9CFC4;font:16px/1.45 \'Cormorant Garamond\',Georgia,serif;text-align:left}'+'.nfc *{box-sizing:border-box}'+'.nfc-t{font:500 13px Cinzel,Georgia,serif;letter-spacing:.2em;text-transform:uppercase;color:#D4AF6A;text-align:center;margin:0 0 4px}'+'.nfc-s{text-align:center;font-style:italic;color:#A89C90;margin:0 0 14px}'+'.nfc-row{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 12px}'+'.nfc-b{cursor:pointer;padding:5px 12px;border:1px solid var(--c,#6B625B);background:transparent;color:var(--c,#D9CFC4);font:500 11px Cinzel,Georgia,serif;letter-spacing:.12em;text-transform:uppercase}'+'.nfc-b.on{background:var(--c);color:#0A0809}'+'.nfc-d{min-height:24px;text-align:center;color:#CBB89A;margin:0 0 14px}'+'.nfc-st{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid rgba(201,163,94,.15)}'+'.nfc-ic{flex:0 0 22px;overflow:hidden;width:22px;text-align:center;color:#E5197E;font-size:18px}'+'.nfc-n{flex:1;min-width:0}'+'.nfc-n b{display:block;font:600 12px Cinzel,Georgia,serif;letter-spacing:.12em;text-transform:uppercase;color:#E8DCCB}'+'.nfc-n small{font-style:italic;color:#8F857B;font-size:14px}'+'.nfc-bar{flex:0 0 120px;display:flex;gap:2px;width:120px}'+'.nfc-bar i{flex:1;height:8px;background:#221A1E}'+'.nfc-bar i.p{background:var(--c,#E5197E)}'+'.nfc-pm{flex:0 0 28px;overflow:hidden;padding:0;cursor:pointer;width:28px;height:28px;border:1px solid rgba(201,163,94,.4);background:#120D10;color:#D4AF6A;font:16px/1 Georgia,serif}'+'.nfc-pm:disabled{opacity:.25;cursor:default}'+'.nfc-v{flex:0 0 34px;width:34px;text-align:center;font:600 22px Cinzel,Georgia,serif;color:#F2E6D6}'+'.nfc-r{margin:14px 0 0;padding:12px;border:1px solid rgba(229,25,126,.4);text-align:center}'+'.nfc-r .k{font:600 12px Cinzel,Georgia,serif;letter-spacing:.14em;text-transform:uppercase;color:#E5197E}'+'.nfc-r .ok{color:#C6E33A}'+'.nfc-out{margin:8px 0;font:600 15px Cinzel,Georgia,serif;letter-spacing:.06em;color:#F2E6D6}'+'.nfc-note{font-style:italic;color:#8F857B;font-size:14px}'+'.nfc-in{width:56px;padding:3px 4px;border:1px solid rgba(201,163,94,.4);background:#120D10;color:#F2E6D6;font:600 16px Cinzel,Georgia,serif;text-align:center}'+'.nfc-pe{display:flex;align-items:center;justify-content:center;gap:10px;margin:0 0 12px;font:500 12px Cinzel,Georgia,serif;letter-spacing:.12em;text-transform:uppercase;color:#D4AF6A}'+'.nfc-c{width:64px;text-align:right;font:600 13px Cinzel,Georgia,serif;color:#A89C90}'+'.nfc-nv{width:44px;text-align:center;font:600 13px Cinzel,Georgia,serif;color:#C6E33A}'+'.nfc-r .no{color:#FF5A7A}'+'.nfc-st.main{background:rgba(229,25,126,.08)}.nfc-st.main .nfc-n b{color:var(--c)}.nfc-st.main .nfc-n b:after{content:\' \\b7 principale\';font-size:10px;color:#C6E33A}'+'@media(max-width:560px){.nfc{padding:14px}.nfc-bar{display:none}.nfc-n small{display:none}}';var o=document.createElement('style');o.textContent=a;document.head.appendChild(o);function r(n,i,e){var t=document.createElement(n);if(i)t.className=i;if(e)t.textContent=e;return t}Array.from(n).forEach(function(n){var i=[1,1,1,1,1];var a='#E5197E';var o=[];var pk=-1;n.textContent='';var c=r('div','nfc');c.appendChild(r('div','nfc-t','Distribuisci i tuoi 30 punti'));c.appendChild(r('div','nfc-s','Scegli la fazione e un modello di partenza, poi aggiusta come vuoi.'));var p=r('div','nfc-row');var l=r('div','nfc-row');var d=r('div','nfc-d','Ogni caratteristica va da 1 a 10.');c.appendChild(p);c.appendChild(l);c.appendChild(d);e.forEach(function(n,e){var t=r('div','nfc-st');t.appendChild(r('div','nfc-ic',n[1]));var a=r('div','nfc-n');a.appendChild(r('b','',n[0]));a.appendChild(r('small','',n[2]));t.appendChild(a);var p=r('div','nfc-bar');var l=[];for(var d=0;d!==10;d++){var f=r('i');p.appendChild(f);l.push(f)}t.appendChild(p);var s=r('button','nfc-pm','\u2212');var u=r('div','nfc-v','0');var v=r('button','nfc-pm','+');s.type='button';v.type='button';s.onclick=function(){i[e]=Math.max(1,i[e]-1);C()};v.onclick=function(){if(h()!==0){i[e]=Math.min(10,i[e]+1)}C()};t.appendChild(s);t.appendChild(u);t.appendChild(v);c.appendChild(t);o.push({v:u,meno:s,piu:v,pezzi:l,row:t})});var f=r('div','nfc-r');var s=r('div','k');var u=r('div','nfc-out');var v=r('button','nfc-b','Copia i punti');v.type='button';f.appendChild(s);f.appendChild(u);f.appendChild(v);f.appendChild(r('div','nfc-note','Copia i numeri nella scheda. All\u2019approvazione ricevi anche 5 PE di benvenuto.'));c.appendChild(f);n.appendChild(c);function h(){return 30-i.reduce(function(n,i){return n+i},0)}function x(){return e.map(function(n,e){return n[0]+' '+i[e]}).join(' \xb7 ')}function C(){var n=h();c.style.setProperty('--c',a);o.forEach(function(e,t){e.row.classList.toggle('main',t===pk);e.v.textContent=i[t];e.meno.disabled=i[t]===1;e.piu.disabled=i[t]===10||n===0;e.pezzi.forEach(function(n,e){n.className=e===Math.min(e,i[t]-1)?'p':''})});s.className=n===0?'k ok':'k';s.textContent=n===0?'Tutti i punti distribuiti':n===1?'Ti resta 1 punto':'Ti restano '+n+' punti';u.textContent=x()}v.onclick=function(){var n=x();if(navigator.clipboard){navigator.clipboard.writeText(n).then(function(){v.textContent='Copiato';setTimeout(function(){v.textContent='Copia i punti'},1600)})}};t.forEach(function(n,nk){var e=r('button','nfc-b',n[0]);e.type='button';e.style.setProperty('--c',n[1]);e.onclick=function(){Array.from(p.children).forEach(function(n){n.classList.remove('on')});e.classList.add('on');a=n[1];pk=mq[nk];l.textContent='';n[2].forEach(function(e,t){var a=r('button','nfc-b',e[0]);a.type='button';a.style.setProperty('--c',n[1]);a.onclick=function(){Array.from(l.children).forEach(function(n){n.classList.remove('on')});a.classList.add('on');i=e[2].slice();d.textContent=e[1]+' Caratteristica principale: '+mn[pk]+'.';C()};l.appendChild(a);if(t===0)a.onclick()})};p.appendChild(e)});C()});var c=[0,0,10,30,60,100];var p=['','Nuovo arrivato','Conosciuto e accettato','Rispettato','Tra i pi\xf9 fidati','Il Consiglio'];function l(n){return 1+[10,30,50,70,90].reduce(function(i,e){return i+Math.max(0,Math.sign(n-e))},0)}function d(n,i){var e=0;for(var t=1;t!==i+1;t++)e+=l(n+t);return e}function f(n,i,e){var t=parseInt(n.value,10);if(isNaN(t))t=e;return Math.max(i,t)}Array.from(i).forEach(function(n){var i=[1,1,1,1,1];var t=[0,0,0,0,0];var a=[];n.textContent='';var o=r('div','nfc');o.style.setProperty('--c','#E5197E');o.appendChild(r('div','nfc-t','Spendi i tuoi PE'));o.appendChild(r('div','nfc-s','Scrivi i PE che hai e i punti attuali della scheda, poi scegli cosa alzare.'));var l=r('div','nfc-pe');l.appendChild(r('span','','PE disponibili'));var s=r('input','nfc-in');s.type='number';s.min='0';s.value='0';l.appendChild(s);o.appendChild(l);e.forEach(function(n,e){var c=r('div','nfc-st');c.appendChild(r('div','nfc-ic',n[1]));var p=r('div','nfc-n');p.appendChild(r('b','',n[0]));p.appendChild(r('small','','punti attuali'));c.appendChild(p);var l=r('input','nfc-in');l.type='number';l.min='1';l.value=String(i[e]);l.oninput=function(){i[e]=f(l,1,i[e]);A()};c.appendChild(l);var d=r('button','nfc-pm','\u2212');var s=r('div','nfc-v','+0');var u=r('button','nfc-pm','+');d.type='button';u.type='button';d.onclick=function(){t[e]=Math.max(0,t[e]-1);A()};u.onclick=function(){t[e]=Math.min(10,t[e]+1);A()};c.appendChild(d);c.appendChild(s);c.appendChild(u);var v=r('div','nfc-nv','');var h=r('div','nfc-c','');c.appendChild(v);c.appendChild(h);o.appendChild(c);a.push({v:s,meno:d,piu:u,nv:v,c:h})});var u=r('div','nfc-st');u.appendChild(r('div','nfc-ic','\u265b'));var v=r('div','nfc-n');v.appendChild(r('b','','Rango'));var h=r('small','','');v.appendChild(h);u.appendChild(v);var x=r('input','nfc-in');x.type='number';x.min='1';x.max='5';x.value='1';var C=1,g=0;x.oninput=function(){C=Math.min(5,f(x,1,1));A()};u.appendChild(x);var m=r('button','nfc-b','Sali di rango');m.type='button';m.onclick=function(){g=1-g;A()};u.appendChild(m);var b=r('div','nfc-c','');u.appendChild(b);o.appendChild(u);var E=r('div','nfc-r');var y=r('div','k');var z=r('div','nfc-out');var k=r('button','nfc-b','Copia la richiesta');k.type='button';E.appendChild(y);E.appendChild(z);E.appendChild(k);E.appendChild(r('div','nfc-note','Incolla la richiesta in un post sotto la tua scheda. Massimo 10 punti al mese per caratteristica, un rango alla volta e con una role che lo giustifichi.'));o.appendChild(E);n.appendChild(o);function A(){var n=0,o=[];a.forEach(function(a,r){var c=d(i[r],t[r]);n+=c;a.v.textContent='+'+t[r];a.meno.disabled=t[r]===0;a.piu.disabled=t[r]===10;a.nv.textContent=t[r]===0?'':'\u2192 '+(i[r]+t[r]);a.c.textContent=t[r]===0?'':c+' PE';if(t[r]!==0)o.push(e[r][0]+' '+i[r]+' \u2192 '+(i[r]+t[r])+' ('+c+' PE)')});if(C===5)g=0;m.disabled=C===5;m.classList.toggle('on',g===1);h.textContent=p[C]+(C===5?'':' \xb7 il prossimo costa '+c[C+1]+' PE');var r=g===1?c[C+1]:0;b.textContent=g===1?r+' PE':'';if(g===1)o.push('Rango '+C+' \u2192 '+(C+1)+' ('+r+' PE)');n+=r;var l=f(s,0,0);var u=l-n;if(o.length===0){y.className='k';y.textContent='Scegli cosa alzare';z.textContent='Hai '+l+' PE da spendere'}else{y.className=Math.sign(u)===-1?'k no':'k ok';y.textContent=Math.sign(u)===-1?'Ti mancano '+(0-u)+' PE':'Spendi '+n+' PE, te ne restano '+u;z.textContent=o.join(' \xb7 ')+' \xb7 Totale '+n+' PE'}}s.oninput=A;k.onclick=function(){if(navigator.clipboard){navigator.clipboard.writeText(z.textContent).then(function(){k.textContent='Copiato';setTimeout(function(){k.textContent='Copia la richiesta'},1600)})}};A()})})();

/* ===== Calcolatore scontri e abilita ===== */
(function(){var t=document.querySelectorAll('.nf-scontro');if(t.length===0)return;var a='.nfz{max-width:720px;margin:18px auto;padding:20px;border:1px solid rgba(201,163,94,.35);background:#0C0A0B;color:#D9CFC4;font:16px/1.45 \'Cormorant Garamond\',Georgia,serif;text-align:left}'+'.nfz *{box-sizing:border-box}'+'.nfz-t{font:500 13px Cinzel,Georgia,serif;letter-spacing:.2em;text-transform:uppercase;color:#D4AF6A;text-align:center;margin:0 0 4px}'+'.nfz-s{text-align:center;font-style:italic;color:#A89C90;margin:0 0 14px}'+'.nfz-row{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 14px}'+'.nfz-b{cursor:pointer;padding:5px 12px;border:1px solid #6B625B;background:transparent;color:#D9CFC4;font:500 11px Cinzel,Georgia,serif;letter-spacing:.12em;text-transform:uppercase}'+'.nfz-b.on{background:#E5197E;border-color:#E5197E;color:#0A0809}'+'.nfz-cols{display:flex;flex-wrap:wrap;gap:14px}'+'.nfz-col{flex:1 1 280px;min-width:0;border:1px solid rgba(201,163,94,.2);padding:12px 14px}'+'.nfz-h{font:500 12px Cinzel,Georgia,serif;letter-spacing:.18em;text-transform:uppercase;color:#E5197E;margin:0 0 8px}'+'.nfz-f{display:flex;align-items:center;gap:10px;padding:5px 0;border-top:1px solid rgba(201,163,94,.12)}'+'.nfz-l{flex:1 1 0;min-width:0}'+'.nfz-l small{display:block;font-size:12px;color:#8F857C;font-style:italic;line-height:1.2}'+'.nfz-i{flex:0 0 74px;width:74px;padding:4px 6px;background:#0A0809;border:1px solid #6B625B;color:#F2E9DD;font:16px Georgia,serif;text-align:center}'+'.nfz-sel{flex:0 0 120px;width:120px;padding:4px;background:#0A0809;border:1px solid #6B625B;color:#F2E9DD;font:14px Georgia,serif}'+'.nfz-tot{margin-top:8px;text-align:right;font:500 12px Cinzel,Georgia,serif;letter-spacing:.14em;text-transform:uppercase;color:#A89C90}'+'.nfz-tot b{font:600 22px Cinzel,Georgia,serif;color:#F2E9DD;margin-left:8px}'+'.nfz-cap{display:flex;align-items:center;justify-content:center;gap:10px;margin:14px 0 0;flex-wrap:wrap}'+'.nfz-r{margin-top:16px;padding:14px;border:1px solid rgba(229,25,126,.45);text-align:center}'+'.nfz-r b{display:block;font:500 15px Cinzel,Georgia,serif;letter-spacing:.12em;text-transform:uppercase;color:#C6E33A;margin-bottom:4px}'+'.nfz-c{margin-top:10px;width:100%;min-height:58px;padding:8px;background:#0A0809;border:1px solid #6B625B;color:#CBB89A;font:14px Georgia,serif;resize:vertical}'+'.nfz-cp{margin-top:6px}';var e=document.createElement('style');e.textContent=a;document.head.appendChild(e);function n(t,a,e){var n=document.createElement(t);if(a)n.className=a;if(e)n.textContent=e;return n}function i(t,a){var e=parseInt(t,10);return isNaN(e)?a:e}function o(t,a){var e=0;for(var n=0;n!==a.length;n++)e+=Math.min(1,Math.max(0,t-a[n]));return e}function r(t){return 5+5*o(t,[10,30,50,70,90])}var l={scontro:{a:'Chi attacca',d:'Chi si difende',titolo:'Calcolatore degli scontri'},abilita:{a:'Chi agisce',d:'Chi resiste, o la soglia',titolo:'Calcolatore di skill e talenti'}};for(var d=0;d!==t.length;d++)p(t[d]);function p(t){t.textContent='';t.removeAttribute('style');var a=n('div','nfz');var e=n('div','nfz-t',l.scontro.titolo);a.appendChild(e);a.appendChild(n('div','nfz-s','Metti il dado e i bonus: il resto lo fa lui.'));var d=n('div','nfz-row');var p='scontro';var c=n('button','nfz-b on','Scontro');var s=n('button','nfz-b','Skill e talenti');c.type='button';s.type='button';d.appendChild(c);d.appendChild(s);a.appendChild(d);var f=n('div','nfz-cols');var u=A('scontro','a');var g=A('scontro','d');f.appendChild(u.col);f.appendChild(g.col);a.appendChild(f);var x=n('div','nfz-cap');x.appendChild(n('span','nfz-l','Tetto ai bonus (PE totali del pi\xf9 giovane)'));var v=n('select','nfz-sel');var h=[['30','fino a 99 PE \xb7 +30'],['40','100\u2013299 PE \xb7 +40'],['50','300\u2013599 PE \xb7 +50'],['60','600+ PE \xb7 +60']];for(var m=0;m!==h.length;m++){var C=n('option','',h[m][1]);C.value=h[m][0];v.appendChild(C)}x.appendChild(v);a.appendChild(x);var b=n('div','nfz-r');var z=n('b','','');var y=n('div','','');b.appendChild(z);b.appendChild(y);var E=n('textarea','nfz-c');E.readOnly=true;b.appendChild(E);var w=n('button','nfz-b nfz-cp','Copia il risultato');w.type='button';b.appendChild(w);a.appendChild(b);t.appendChild(a);function A(t,a){var e=n('div','nfz-col');var i=n('div','nfz-h',l[t][a]);e.appendChild(i);var o={};var r=[['dado','Dado','il numero uscito, da 1 a 100. Contro una soglia scrivi qui la soglia'],['car','Caratteristica','il valore in scheda: la fascia la calcola lui. Contro una soglia metti 0'],['doni','Bonus dei talenti','talenti, Arcani, oggetti e gris-gris che usi'],['altro','Altri bonus e malus','sorpresa, terreno, alleati, patti, ferite\u2026 fuori dal tetto, anche negativi']];for(var d=0;d!==r.length;d++){var p=n('div','nfz-f');var c=n('div','nfz-l',r[d][1]);c.appendChild(n('small','',r[d][2]));var s=n('input','nfz-i');s.type='number';s.value=d===1?'10':'0';if(d===0)s.value='';p.appendChild(c);p.appendChild(s);e.appendChild(p);o[r[d][0]]=s}var f=n('div','nfz-tot','Totale');var u=n('b','','\u2014');f.appendChild(u);e.appendChild(f);return{col:e,h:i,f:o,tb:u}}function M(t,a){var e=i(t.f.dado.value,0);var n=e===0;e=Math.min(100,Math.max(1,e));var o=Math.max(0,i(t.f.car.value,0));var l=Math.min(1,o)*r(o);var d=Math.max(0,i(t.f.doni.value,0));var p=Math.min(d,a);var c=i(t.f.altro.value,0);var s=e+l+p+c;return{vuoto:n,dado:e,fa:l,doni:p,taglio:d-p,altro:c,tot:s,cento:e===100,sfiga:Math.max(0,Math.sign(6-e))===1}}function k(t){return t===Math.abs(t)?'+'+t:'\u2212'+Math.abs(t)}function B(t,a){var e=t+': dado '+a.dado+' '+k(a.fa)+' fascia';if(a.doni!==0)e+=' '+k(a.doni)+' talenti';if(a.altro!==0)e+=' '+k(a.altro)+' altro';return e+' = '+a.tot}function F(){var t=i(v.value,30);var a=M(u,t),e=M(g,t);u.tb.textContent=a.vuoto?'\u2014':String(a.tot);g.tb.textContent=e.vuoto?'\u2014':String(e.tot);if(a.vuoto||e.vuoto){z.textContent='In attesa dei dadi';y.textContent='Inserisci il dado di tutti e due.';E.value='';return}var n,r='',mi=0;if(a.cento&&e.cento){n=-1;r='Nocturnal Fate per tutti e due: vince la difesa. '}else if(a.cento){n=1;mi=1;r='Nocturnal Fate: 100 in attacco, almeno una ferita media o un effetto pieno. '}else if(e.cento){n=-1;r='Nocturnal Fate: 100 in difesa. '}else if(a.sfiga&&e.sfiga){n=1;r='Dado da 1 a 5 per tutti e due: vince l\u2019attacco, la gravit\xe0 segue la differenza. '}else if(a.sfiga){n=-1;r='Nocturnal Fate: dado da 1 a 5 in attacco. '}else if(e.sfiga){n=1;mi=1;r='Nocturnal Fate: dado da 1 a 5 in difesa, almeno una ferita media o un effetto pieno. '}else{n=a.tot>e.tot?1:-1;if(a.tot===e.tot)r='Pareggio: vince sempre la difesa. '}var d=Math.max(1,Math.abs(a.tot-e.tot));var c=Math.max(mi,o(d,[20,50]));var s,f;if(p==='scontro'){if(n===0){s='Pareggio';f='Nessuno ha la meglio: la role continua.'}else if(n===-1){s='Vince chi si difende';f='L\u2019attacco non va a segno.'}else{s='Vince chi attacca di '+d;f=['Ferita leggera: nessun malus. 6 leggere nella stessa role fanno 1 media.','Ferita media: malus \u22125. 4 medie fanno 1 grave. I malus non si sommano: vale quello della ferita pi\xf9 grave.','Ferita grave: malus \u221215 finch\xe9 non viene curata. 2 gravi fanno 1 mortale.'][c]}}else{if(n===0){s='Pareggio';f='Non succede niente: nessuno ha la meglio.'}else if(n===-1){s='Vince chi resiste';f='Non funziona: l\u2019altro resiste, o la soglia non \xe8 superata.'}else{s='Riesce di '+d;f=['Effetto parziale: l\u2019altro esita, dubita o chiede qualcosa in cambio.','Effetto pieno.','Effetto pieno e silenzioso: l\u2019altro non si accorge di niente.'][c]}}var x='';if(a.taglio+e.taglio!==0)x=' (bonus dei talenti ridotti dal tetto)';z.textContent=s;y.textContent=r+f+x;E.value=B(l[p].a,a)+' \xb7 '+B(l[p].d,e)+' \xb7 '+r+s+'. '+f}function G(t){p=t;c.className='nfz-b'+(t==='scontro'?' on':'');s.className='nfz-b'+(t==='abilita'?' on':'');e.textContent=l[t].titolo;u.h.textContent=l[t].a;g.h.textContent=l[t].d;F()}c.onclick=function(){G('scontro')};s.onclick=function(){G('abilita')};a.oninput=F;a.onchange=F;w.onclick=function(){E.select();try{navigator.clipboard.writeText(E.value)}catch(t){document.execCommand('copy')}w.textContent='Copiato';setTimeout(function(){w.textContent='Copia il risultato'},1500)};F()}})();

/* ===== Torna su ===== */
(function(){if(document.getElementById('nf-su'))return;var e=document.createElement('a');e.id='nf-su';e.href='#';e.title='Torna su';e.setAttribute('aria-label','Torna su');e.textContent='\u2191';e.style.cssText='position:fixed;right:22px;bottom:22px;z-index: 9;width:44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:50%;border:1px solid #E5197E;background:rgba(10,8,9,.88);color:#E5197E;font:400 22px/1 Cinzel,Georgia,serif;text-decoration:none;box-shadow:0 0 14px rgba(229,25,126,.45);cursor:pointer;opacity:0;pointer-events:none;transition:opacity .3s,color .2s,border-color .2s';e.addEventListener('mouseenter',function(){e.style.color='#C6E33A';e.style.borderColor='#C6E33A'});e.addEventListener('mouseleave',function(){e.style.color='#E5197E';e.style.borderColor='#E5197E'});e.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})});var t=['none','none','auto'];function o(){var o=Math.sign(window.scrollY-500);e.style.opacity=String(Math.max(0,o));e.style.pointerEvents=t[o+1]}window.addEventListener('scroll',o,{passive:true});function n(){document.body.appendChild(e);o()}if(document.body)n();else document.addEventListener('DOMContentLoaded',n)})();

/* ===== My Nightfall ===== */
(function () { 
 function dt(ms) { return Reflect.construct(Date, [ms]); } 
 function each(l, f) { if (!l) { return; } for (var i = 0; i !== l.length; i++) { f(l[i]); } } 
 function tx(e) { return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; } 
 function vuoto(s) { return !s || s.charAt(0) === '[' || /^[\u2014\u2013\-\s]+$/.test(s); } 
 function dopoB(el) { var b = el ? el.querySelector('b') : null; return tx(el).slice(tx(b).length).trim(); } 
 function sezione(sc, h) { var r = null; each(sc.querySelectorAll('.nfsc-sec'), function (s) { var t = s.querySelector('h3'); if (t) { if (tx(t) === h) { r = s; } } }); return r; } 
 function boxv(sc, h) { var r = ''; each(sc.querySelectorAll('.nfsc-box'), function (x) { var t = x.querySelector('h4'); if (t) { if (tx(t).indexOf(h) === 0) { r = dopoB(x.querySelector('p')); } } }); return r; } 
 function voce(sc, h, nome) { var r = '', s = sezione(sc, h); if (s) { each(s.querySelectorAll('li'), function (l) { if (tx(l.querySelector('b')) === nome) { r = dopoB(l); } }); } return r; } 
 function conta(sc, h) { var n = 0, s = sezione(sc, h); if (s) { each(s.querySelectorAll('li'), function (l) { if (!vuoto(tx(l.querySelector('b')))) { n++; } }); } return n; } 
 function nomi(sc, h) { var a = [], s = sezione(sc, h); if (s) { each(s.querySelectorAll('.nfsc-curse-in b'), function (b) { if (!vuoto(tx(b))) { a.push(tx(b)); } }); } return a; } 
 function pienaJD(k) { 
 var T = k / 1236.85, r = Math.PI / 180, s = Math.sin; 
 var J = 2451550.09766 + 29.530588861 * k + 0.00015437 * T * T; 
 var M = (2.5534 + 29.1053567 * k - 0.0000014 * T * T) * r, P = (201.5643 + 385.81693528 * k + 0.0107582 * T * T) * r; 
 var F = (160.7108 + 390.67050284 * k - 0.0016118 * T * T) * r, O = (124.7746 - 1.56375588 * k + 0.0020672 * T * T) * r, E = 1 - 0.002516 * T - 0.0000074 * T * T; 
 return J - 0.40614 * s(P) + 0.17302 * E * s(M) + 0.01614 * s(2 * P) + 0.01043 * s(2 * F) + 0.00734 * E * s(P - M) - 0.00515 * E * s(P + M) + 0.00209 * E * E * s(2 * M) - 0.00111 * s(P - 2 * F) - 0.00057 * s(P + 2 * F) + 0.00056 * E * s(2 * P + M) - 0.00042 * s(3 * P) + 0.00042 * E * s(M + 2 * F) + 0.00038 * E * s(M - 2 * F) - 0.00024 * E * s(2 * P - M) - 0.00017 * s(O); 
 } 
 function giorno(ms) { return dt(ms).toLocaleDateString('en-CA', { timeZone: 'Europe/Rome' }); } 
 function numGiorno(g) { var p = g.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]) / 864e5; } 
 function luna() { 
 var ora = Date.now(), oggi = giorno(ora), k = Math.round((ora / 864e5 + 2440587.5 - 2451550.09766) / 29.530588861 - 0.5) + 0.5, prossima = 0, prima = 0; 
 [k - 1, k, k + 1, k + 2].forEach(function (x) { 
 var ms = (pienaJD(x) - 2440587.5) * 864e5; 
 if (!prossima) { if (giorno(ms).localeCompare(oggi) !== -1) { prossima = ms; } else { prima = ms; } } 
 }); 
 var notti = numGiorno(giorno(prossima)) - numGiorno(oggi), passate = numGiorno(oggi) - numGiorno(giorno(prima)); 
 return { 
 notti: notti, passate: passate, 
 data: dt(prossima).toLocaleDateString('it-IT', { timeZone: 'Europe/Rome', day: '2-digit', month: '2-digit' }), 
 lunga: dt(prossima).toLocaleDateString('it-IT', { timeZone: 'Europe/Rome', weekday: 'long', day: 'numeric', month: 'long' }) 
 }; 
 } 
 function imp(c) { return String(c).split(';').map(function (x) { x = x.trim(); if (!x) { return ''; } return x.indexOf('!important') === -1 ? x + ' !important' : x; }).filter(function (x) { return x.length !== 0; }).join(';'); }
 function el(t, css, testo) { var b = t === 'button', e = document.createElement(b ? 'div' : t); if (b) { e.setAttribute('role', 'button'); e.tabIndex = 0; e.addEventListener('keydown', function (k) { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); e.click(); } }); } if (css) { e.style.cssText = imp((b ? 'display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;user-select:none;text-decoration:none;' : '') + css); } if (testo) { e.textContent = testo; } return e; } 
 function riga(box, sx, dx, colore) { 
 var r = el('div', 'display:flex;width:100%;margin:0;justify-content:space-between;align-items:baseline;gap:12px;border-bottom:1px solid #3a1f2c;padding:4px 0 5px;font-size:15px;text-align:left;'); 
 r.appendChild(el('span', '', sx)); r.appendChild(el('b', 'color:' + colore + ';white-space:nowrap;', dx)); box.appendChild(r); 
 } 
 function riepilogo(sc) { 
 if (sc.getAttribute('data-mynf')) { return; } 
 sc.setAttribute('data-mynf', '1'); 
 var nome = tx(sc.querySelector('.nfsc-name')); 
 var casa = voce(sc, 'Portafoglio', 'Abitazione'), denaro = voce(sc, 'Portafoglio', 'Denaro'); 
 var m = casa.match(/affitto\s+(\d+(?:[.,]\d+)?)\s*D/i), mm = casa.match(/manutenzione\s+(\d+(?:[.,]\d+)?)\s*D/i); 
 var nomeCasa = vuoto(casa) ? '' : casa.split(' \u00b7 ')[0]; 
 var peD = boxv(sc, 'PE disponibili'), peT = boxv(sc, 'PE totali'); 
 var patti = nomi(sc, 'Patti e giuramenti'), mal = nomi(sc, 'Maledizione'); 
 var np = conta(sc, 'Poteri'), nd = conta(sc, 'Debolezze'); 
 var L = luna(); 
 
 var box = el('div', 'display:block;width:100%;max-width:900px;margin:0 auto 14px;box-sizing:border-box;background:linear-gradient(180deg,#1f0e16,#140a0f);border:1px solid #6c2945;border-radius:0;box-shadow:inset 0 0 0 1px rgba(201,163,94,.12),0 6px 18px rgba(0,0,0,.45);font-family:Georgia,serif;color:#E8DCCB;overflow:hidden;text-align:left;'); 
 var testa = el('div', 'cursor:pointer;padding:10px 16px;display:flex;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid #3a1f2c;'); 
 testa.setAttribute('role', 'button'); testa.setAttribute('tabindex', '0'); 
 testa.appendChild(el('span', 'font:500 11px Cinzel,Georgia,serif;letter-spacing:3px;color:#C9A35E;', (vuoto(nome) ? 'MY NIGHTFALL' : nome.toUpperCase()) + ' \u00b7 ALLA LUNA PIENA')); 
 var frec = el('span', 'font-size:13px;color:#a08a96;', 'chiudi'); testa.appendChild(frec); 
 
 var corpo = el('div', 'display:flex;flex-wrap:wrap;gap:16px 24px;align-items:center;padding:16px 18px;'); 
 var sx = el('div', 'flex:0 0 150px;display:flex;flex-direction:column;align-items:center;gap:6px;margin:0 auto;'); 
 var D = 110, ombra; 
 if (L.notti === 0) { ombra = 'none'; } 
 else if (Math.sign(L.notti - L.passate) === 1) { ombra = 'inset ' + (-Math.round(D * Math.min(1, L.passate / 14.77))) + 'px 0 0 #2a2433'; } 
 else { ombra = 'inset ' + Math.round(D * Math.min(1, L.notti / 14.77)) + 'px 0 0 #2a2433'; } 
 var disco = el('div', 'width:' + D + 'px;height:' + D + 'px;border-radius:50%;background:#efe8d8;box-shadow:0 0 30px rgba(239,232,216,.45)' + (ombra === 'none' ? '' : ',' + ombra) + ';'); 
 disco.setAttribute('aria-hidden', 'true'); 
 sx.appendChild(disco); 
 sx.appendChild(el('div', 'font:700 26px Cinzel,Georgia,serif;color:#F2E6D6;text-align:center;', L.notti === 0 ? 'Stanotte' : L.notti + (L.notti === 1 ? ' notte' : ' notti'))); 
 sx.appendChild(el('div', 'font-size:12px;color:#a08a96;text-align:center;', 'alla luna piena \u00b7 ' + L.data)); 
 
 var dx = el('div', 'flex:1 1 280px;display:flex;flex-direction:column;align-items:stretch;gap:4px;min-width:0;margin:0;text-align:left;'); 
 dx.appendChild(el('div', 'font-size:13px;color:#a08a96;margin-bottom:2px;', 'La luna piena di ' + L.lunga + ': stipendi, affitti e aggiornamento PE')); 
 if (m) { riga(dx, 'Affitto' + (nomeCasa ? ' \u00b7 ' + nomeCasa : ''), '\u2212 ' + m[1] + ' D', '#E5197E'); } 
 else if (mm) { riga(dx, 'Manutenzione' + (nomeCasa ? ' \u00b7 ' + nomeCasa : ''), '\u2212 ' + mm[1] + ' D', '#E5197E'); } 
 else if (/in sede/i.test(casa)) { riga(dx, 'Casa', 'in sede', '#E8DCCB'); } 
 riga(dx, 'Saldo adesso', vuoto(denaro) ? '\u2014' : denaro, '#B6FF3B'); 
 riga(dx, 'PE da spendere', vuoto(peD) ? '\u2014' : peD + (vuoto(peT) ? '' : ' su ' + peT), '#B6FF3B'); 
 var info = [np + (np === 1 ? ' potere' : ' poteri'), nd + (nd === 1 ? ' debolezza' : ' debolezze')]; 
 if (patti.length) { info.unshift('Patti: ' + patti.join(', ')); } 
 if (mal.length) { info.push('Maledizione: ' + mal.join(', ')); } 
 dx.appendChild(el('div', 'font-size:13px;color:#a08a96;margin-top:4px;', info.join(' \u00b7 '))); 
 dx.appendChild(el('div', 'font-size:12px;font-style:italic;color:#6f6680;margin-top:2px;', 'Letto dalla scheda. Per cambiare qualcosa scrivi un post sotto la scheda: aggiorna lo staff.')); 
 
 corpo.appendChild(sx); corpo.appendChild(dx); 
 function apri() { var chiuso = corpo.style.display === 'none'; corpo.style.display = chiuso ? 'flex' : 'none'; frec.textContent = chiuso ? 'chiudi' : 'apri'; } 
 testa.onclick = apri; 
 testa.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); apri(); } }; 
 box.appendChild(testa); box.appendChild(corpo); 
 sc.parentNode.insertBefore(box, sc); 
 } 
 function via() { each(document.querySelectorAll('.nfsc'), riepilogo); } 
 if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', via); } else { via(); } 
})();

/* ===== Promemoria della luna piena ===== */
(function () { 
 function dt(ms) { return Reflect.construct(Date, [ms]); } 
 function pienaJD(k) { 
 var T = k / 1236.85, r = Math.PI / 180, s = Math.sin; 
 var J = 2451550.09766 + 29.530588861 * k + 0.00015437 * T * T; 
 var M = (2.5534 + 29.1053567 * k - 0.0000014 * T * T) * r, P = (201.5643 + 385.81693528 * k + 0.0107582 * T * T) * r; 
 var F = (160.7108 + 390.67050284 * k - 0.0016118 * T * T) * r, O = (124.7746 - 1.56375588 * k + 0.0020672 * T * T) * r, E = 1 - 0.002516 * T - 0.0000074 * T * T; 
 return J - 0.40614 * s(P) + 0.17302 * E * s(M) + 0.01614 * s(2 * P) + 0.01043 * s(2 * F) + 0.00734 * E * s(P - M) - 0.00515 * E * s(P + M) + 0.00209 * E * E * s(2 * M) - 0.00111 * s(P - 2 * F) - 0.00057 * s(P + 2 * F) + 0.00056 * E * s(2 * P + M) - 0.00042 * s(3 * P) + 0.00042 * E * s(M + 2 * F) + 0.00038 * E * s(M - 2 * F) - 0.00024 * E * s(2 * P - M) - 0.00017 * s(O); 
 } 
 function giorno(ms) { return dt(ms).toLocaleDateString('en-CA', { timeZone: 'Europe/Rome' }); } 
 function oggiLunaPiena() { 
 var oggi = giorno(Date.now()), k = Math.round((Date.now() / 864e5 + 2440587.5 - 2451550.09766) / 29.530588861 - 0.5) + 0.5, si = false; 
 [k - 1, k, k + 1].forEach(function (x) { if (giorno((pienaJD(x) - 2440587.5) * 864e5) === oggi) { si = true; } }); 
 return si; 
 } 
 var prova = location.hash === '#lunapiena'; 
 if (!prova) { if (!oggiLunaPiena()) { return; } } 
 var chiave = 'nf-luna-' + giorno(Date.now()); 
 if (!prova) { try { if (localStorage.getItem(chiave)) { return; } } catch (e) {} } 
 
 function imp(c) { return String(c).split(';').map(function (x) { x = x.trim(); if (!x) { return ''; } return x.indexOf('!important') === -1 ? x + ' !important' : x; }).filter(function (x) { return x.length !== 0; }).join(';'); }
 function el(t, css, testo) { var b = t === 'button', e = document.createElement(b ? 'div' : t); if (b) { e.setAttribute('role', 'button'); e.tabIndex = 0; e.addEventListener('keydown', function (k) { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); e.click(); } }); } if (css) { e.style.cssText = imp((b ? 'display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;user-select:none;text-decoration:none;' : '') + css); } if (testo) { e.textContent = testo; } return e; } 
 function mostra() { 
 var fondo = el('div', 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;background:rgba(10,8,9,.78);display:flex;align-items:center;justify-content:center;padding:16px;'); 
 var box = el('div', 'max-width:440px;width:100%;background:#0A0809;border:1px solid #E5197E;border-radius:10px;box-shadow:0 0 30px rgba(229,25,126,.45);padding:22px 22px 18px;font-family:Georgia,serif;color:#E8DCCB;text-align:center;'); 
 box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Notte di luna piena'); 
 box.appendChild(el('div', 'font-size:42px;line-height:1;color:#F2E6D6;text-shadow:0 0 18px rgba(242,230,214,.6);', '\u25cf')); 
 box.appendChild(el('div', 'margin-top:8px;font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#C9A35E;', 'The Nightfall Society')); 
 box.appendChild(el('div', 'margin:4px 0 12px;font-size:24px;color:#E5197E;', 'Stanotte c\u2019\u00e8 la luna piena')); 
 box.appendChild(el('div', 'font-size:15px;line-height:1.5;margin-bottom:12px;', 'E\u2019 la notte dei conti, a New Orleans. Nessuno ci scappa ( nemmeno i morti)')); 
 var lista = el('div', 'text-align:left;font-size:14px;line-height:1.5;background:#151017;border:1px solid #33283a;border-radius:8px;padding:10px 14px;'); 
 [['Affitti', 'si pagano stanotte, insieme agli stipendi.'], ['PE', 'se ne hai di disponibili, decidi come spenderli e scrivi la richiesta sotto la tua scheda.'], ['Lo staff', 'aggiorna denaro e PE nella sessione della luna piena.']].forEach(function (r) { 
 var p = el('div', 'margin:4px 0;'); p.appendChild(el('b', 'color:#B6FF3B;font-weight:normal;', r[0] + ' \u00b7 ')); p.appendChild(document.createTextNode(r[1])); lista.appendChild(p); 
 }); 
 box.appendChild(lista); 
 var riga = el('div', 'margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;'); 
 var reg = el('a', 'display:inline-block;padding:10px 16px;border:1px solid #C9A35E;color:#C9A35E;text-decoration:none;border-radius:6px;font-size:14px;', 'Vai ai Registri'); 
 reg.href = '?f=65121323'; 
 var ok = el('button', 'padding:10px 18px;border:1px solid #E5197E;background:#E5197E;color:#fff;border-radius:6px;font:14px Georgia,serif;cursor:pointer;', 'Ho capito'); 
 ok.type = 'button'; 
 function chiudi() { try { localStorage.setItem(chiave, '1'); } catch (e) {} if (fondo.parentNode) { fondo.parentNode.removeChild(fondo); } document.removeEventListener('keydown', tasto); } 
 function tasto(e) { if (e.key === 'Escape') { chiudi(); } } 
 ok.onclick = chiudi; 
 fondo.onclick = function (e) { if (e.target === fondo) { chiudi(); } }; 
 document.addEventListener('keydown', tasto); 
 riga.appendChild(reg); riga.appendChild(ok); box.appendChild(riga); 
 fondo.appendChild(box); document.body.appendChild(fondo); ok.focus(); 
 } 
 if (document.body) { mostra(); } else { document.addEventListener('DOMContentLoaded', mostra); } 
})();

/* ===== Calendario della citta ===== */
(function () { 
 /* ===== EVENTI: una riga per evento ['AAAA-MM-GG', 'TITOLO', 'riga sotto', 'tipo'] - tipi: festa, quest, player, fazione ===== */ 
 var EVENTI = [ 
 ['2026-12-24', 'I fal\u00f2 sull\'argine', 'la notte della vigilia, lungo il fiume', 'festa'], 
 ['2026-12-24', 'R\u00e9veillon', 'la cena dopo la messa di mezzanotte', 'festa'], 
 ['2026-12-31', 'Capodanno', 'l\'ultima notte dell\'anno', 'festa'], 
 ['2027-01-06', 'Twelfth Night', 'comincia il Carnevale, arriva la king cake', 'festa'], 
 ['2027-02-09', 'Mardi Gras', 'la notte pi\u00f9 lunga dell\'anno', 'festa'], 
 ['2027-03-19', 'St. Joseph\'s Night', 'gli altari di San Giuseppe e i Mardi Gras Indians', 'festa'] 
 ]; 
 var CARTELLONE = 'Whitewashed Graves \u00b7 Capitolo I, le tombe aperte'; 
 /* ===== fine della parte da modificare ===== */ 
 
 var MESI = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre']; 
 var COL = { festa: '#C9A35E', quest: '#E5197E', player: '#B6FF3B', fazione: '#B394DA', luna: '#F2E6D6' }; 
 function dt(ms) { return Reflect.construct(Date, [ms]); } 
 function fase(k, piena) { 
 var T = k / 1236.85, r = Math.PI / 180, s = Math.sin; 
 var J = 2451550.09766 + 29.530588861 * k + 0.00015437 * T * T; 
 var M = (2.5534 + 29.1053567 * k - 0.0000014 * T * T) * r, P = (201.5643 + 385.81693528 * k + 0.0107582 * T * T) * r; 
 var F = (160.7108 + 390.67050284 * k - 0.0016118 * T * T) * r, O = (124.7746 - 1.56375588 * k + 0.0020672 * T * T) * r, E = 1 - 0.002516 * T - 0.0000074 * T * T; 
 var c = piena ? [-0.40614, 0.17302, 0.01614, 0.01043, 0.00734, -0.00515, 0.00209] : [-0.40720, 0.17241, 0.01608, 0.01039, 0.00739, -0.00514, 0.00208]; 
 return J + c[0] * s(P) + c[1] * E * s(M) + c[2] * s(2 * P) + c[3] * s(2 * F) + c[4] * E * s(P - M) + c[5] * E * s(P + M) + c[6] * E * E * s(2 * M) - 0.00111 * s(P - 2 * F) - 0.00057 * s(P + 2 * F) + 0.00056 * E * s(2 * P + M) - 0.00042 * s(3 * P) + 0.00042 * E * s(M + 2 * F) + 0.00038 * E * s(M - 2 * F) - 0.00024 * E * s(2 * P - M) - 0.00017 * s(O); 
 } 
 function giorno(ms) { return dt(ms).toLocaleDateString('en-CA', { timeZone: 'Europe/Rome' }); } 
 function msJD(jd) { return (jd - 2440587.5) * 864e5; } 
 function due(n) { return ('0' + n).slice(-2); } 
 function etichetta(g) { var p = g.split('-'); return dt(Date.UTC(+p[0], +p[1] - 1, +p[2], 12)).toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', timeZone: 'UTC' }); } 
 function imp(c) { return String(c).split(';').map(function (x) { x = x.trim(); if (!x) { return ''; } return x.indexOf('!important') === -1 ? x + ' !important' : x; }).filter(function (x) { return x.length !== 0; }).join(';'); }
 function el(t, css, testo) { var b = t === 'button', e = document.createElement(b ? 'div' : t); if (b) { e.setAttribute('role', 'button'); e.tabIndex = 0; e.addEventListener('keydown', function (k) { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); e.click(); } }); } if (css) { e.style.cssText = imp((b ? 'display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;user-select:none;text-decoration:none;' : '') + css); } if (testo) { e.textContent = testo; } return e; } 
 
 function voci(a, m) { 
 var pref = a + '-' + due(m + 1), L = []; 
 var k0 = Math.floor((Date.UTC(a, m, 1) / 864e5 + 2440587.5 - 2451550.09766) / 29.530588861) - 1; 
 for (var i = 0; i !== 4; i++) { 
 var gn = giorno(msJD(fase(k0 + i, false))), gp = giorno(msJD(fase(k0 + i + 0.5, true))); 
 if (gn.indexOf(pref) === 0) { L.push([gn, 'La luna nuova', 'notte buia: le streghe con New Moon hanno \u221210 ai talenti', 'luna']); } 
 if (gp.indexOf(pref) === 0) { L.push([gp, 'La luna piena', 'si pagano i conti: stipendi, affitti e PE', 'luna']); } 
 } 
 EVENTI.forEach(function (e) { if (e[0].indexOf(pref) === 0) { L.push(e); } }); 
 L.sort(function (x, y) { return x[0].localeCompare(y[0]); }); 
 return L; 
 } 
 
 function locandina(box) { 
 if (box.getAttribute('data-nfcal')) { return; } 
 box.setAttribute('data-nfcal', '1'); 
 var ora = giorno(Date.now()).split('-'), anno = +ora[0], mese = +ora[1] - 1, oggi = giorno(Date.now()); 
 box.textContent = ''; box.removeAttribute('style'); 
 var p = el('div', 'max-width:520px;margin:18px auto;box-sizing:border-box;background:#0d0a0c;border:2px solid #E5197E;border-radius:4px;padding:20px 18px 22px;text-align:center;box-shadow:0 0 18px rgba(229,25,126,.35);font-family:Georgia,serif;color:#E8DCCB;'); 
 box.appendChild(p); 
 function bott(t, lab) { var b = el('button', 'width:40px;height:40px;border:1px solid #3a2a40;border-radius:20px;background:transparent;color:#ffd6ea;font:18px/1 Georgia,serif;cursor:pointer;', t); b.type = 'button'; b.setAttribute('aria-label', lab); return b; } 
 function disegna() { 
 p.textContent = ''; 
 var su = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:8px;'); 
 var prima = bott('\u2039', 'Mese prima'), dopo = bott('\u203a', 'Mese dopo'); 
 prima.onclick = function () { mese = mese - 1; if (mese === -1) { mese = 11; anno = anno - 1; } disegna(); }; 
 dopo.onclick = function () { mese = mese + 1; if (mese === 12) { mese = 0; anno = anno + 1; } disegna(); }; 
 su.appendChild(prima); 
 su.appendChild(el('div', 'font:500 10px Cinzel,Georgia,serif;letter-spacing:4px;color:#B6FF3B;', 'NEW ORLEANS PRESENTA')); 
 su.appendChild(dopo); 
 p.appendChild(su); 
 p.appendChild(el('div', 'font:400 58px/1.05 \'Pirata One\',Georgia,serif;color:#ffd6ea;text-shadow:0 0 8px #E5197E,0 0 18px #E5197E;margin:8px 0 2px;', MESI[mese])); 
 p.appendChild(el('div', 'font:500 11px Cinzel,Georgia,serif;letter-spacing:4px;color:#a08a96;', String(anno))); 
 p.appendChild(el('div', 'width:60%;margin:14px auto;border-top:1px solid #3a2a40;')); 
 var L = voci(anno, mese); 
 if (!L.length) { p.appendChild(el('div', 'font-size:13px;color:#a08a96;', 'Il cartellone di questo mese non \u00e8 ancora uscito')); } 
 L.forEach(function (e) { 
 var passato = e[0].localeCompare(oggi) === -1, stanotte = e[0] === oggi; 
 var v = el('div', 'margin:0 0 12px;' + (passato ? 'opacity:.45;' : '')); 
 var t = el('div', 'font:700 15px Cinzel,Georgia,serif;letter-spacing:2px;color:' + (COL[e[3]] || '#F2E6D6') + ';', e[1].toUpperCase()); 
 if (stanotte) { t.appendChild(el('span', 'margin-left:8px;padding:1px 7px;border-radius:9px;background:#E5197E;color:#fff;font:700 9px Inter,Georgia,sans-serif;letter-spacing:1px;vertical-align:middle;', 'STANOTTE')); } 
 v.appendChild(t); 
 v.appendChild(el('div', 'font-size:12px;color:#a59a8f;margin-top:2px;', etichetta(e[0]) + ' \u00b7 ' + e[2])); 
 p.appendChild(v); 
 }); 
 if (CARTELLONE) { 
 p.appendChild(el('div', 'width:60%;margin:6px auto 12px;border-top:1px solid #3a2a40;')); 
 p.appendChild(el('div', 'font:700 12px Cinzel,Georgia,serif;letter-spacing:2px;color:#C9A35E;', 'IN CARTELLONE')); 
 p.appendChild(el('div', 'font-size:13px;color:#E8DCCB;margin-top:3px;', CARTELLONE)); 
 } 
 } 
 disegna(); 
 } 
 function battito() { var b = document.getElementById('nfp-ev'); if (!b) { return; } var da = giorno(Date.now()), a = giorno(Date.now() + 30 * 864e5), n = 0; for (var i = 0; i !== EVENTI.length; i++) { if (EVENTI[i][0].localeCompare(da) !== -1) { if (EVENTI[i][0].localeCompare(a) !== 1) { n++; } } } b.textContent = String(n); }
 function via() { var l = document.querySelectorAll('.nf-calendario'); for (var i = 0; i !== l.length; i++) { locandina(l[i]); } battito(); } 
 if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', via); } else { via(); } 
})();

/* ===== Pannello Regole ===== */
(function () { 
 if (document.getElementById('nf-regole')) { return; } 
 var LINK = {generale:'?t=81242126',gioco:'?t=81242130',punti:'?t=81312809',scontri:'?t=81312828',denaro:'?t=81313960',lavori:'?t=81315886',giuramenti:'?t=81318334',abilita:'?t=81314023',patti:'?t=81318289',registro:'?t=81318284',crocevia:'?t=81319557',concluse:'?t=81258742',dubbi:'?t=81314809',case:'?t=81242111',dadi:'?t=81312823'}; 
 var TABS = ['Scontri e dadi','Abilit\xe0 e talenti','Gioco e role','Denaro e lavori','Case','Patti e giuramenti','Regole generali','Luna piena e locali']; 
 var D = [[0,'Come si tira','tiro dado d100 lanciare tirare attacco difesa pareggio','Chi agisce e chi si difende tirano 1d100 + la fascia della caratteristica + i bonus dei talenti. Vince il risultato pi\xf9 alto; col pareggio nessuno ha la meglio.','scontri'],[0,'Le fasce','fascia bonus caratteristica valore media allenato bravo eccellente leggendario','Caratteristica 1-10 +5 \xb7 11-30 +10 \xb7 31-50 +15 \xb7 51-70 +20 \xb7 71-90 +25 \xb7 91 e oltre +30. Si somma la fascia, non il numero intero.','scontri'],[0,'Nocturnal Fate','critico 100 fallimento automatico nocturnal fate','Un 100 sul dado vince sempre. Un tiro da 1 a 5 fallisce sempre, anche per il pi\xf9 forte.','scontri'],[0,'Il tetto ai bonus','tetto massimo bonus talenti oggetti gris-gris arcani limite pe totali','Talenti, Arcani, oggetti e gris-gris si sommano fino a +30 (fino a 99 PE), +40 (100-299), +50 (300-599), +60 (600 e oltre). Contano i PE totali del pi\xf9 giovane dei due. La fascia non conta.','scontri'],[0,'Dove si tira','lancio dadi link spoiler topic ripetere tiro valido','Nel topic Lancio dadi, con personaggio, role e azione. Il link al tiro va in uno spoiler in fondo al post. Senza link non vale, e un tiro non si ripete.','dadi'],[0,'Le ferite','ferita ferite leggera media grave mortale danno differenza malus guarire cura','Differenza 1-20 leggera (sparisce a fine role) \xb7 21-50 media (\u22125 per una settimana) \xb7 51 o pi\xf9 grave (\u221215 finch\xe9 non \xe8 curata). Si scrivono negli Appunti della scheda.','scontri'],[0,'Le ferite si sommano','sommano mortale fuori combattimento sei leggere quattro medie due gravi','Nella stessa role 6 leggere fanno 1 media, 4 medie fanno 1 grave, 2 gravi fanno 1 mortale. Con una mortale si \xe8 fuori combattimento.','scontri'],[0,'Si pu\xf2 morire?','morte morire uccidere free role quest masterata consenso','Nelle free role no: chi perde \xe8 ferito, derubato, catturato, mai morto, e pu\xf2 sempre arrendersi. Nelle quest e negli scontri ufficiali di fazione la morte \xe8 possibile, e viene annunciata nel primo post.','scontri'],[0,'Azioni per post','azioni azione turno terza azione difese gruppo','Due azioni per post, ognuna col suo tiro. Parlare e muoversi non contano. Ci si difende da tutte; se una terza azione \xe8 contro di te, ti difendi con \u221215. Un turno = tutti hanno postato una volta.','scontri'],[0,'Bonus e malus','sorpresa arma terreno alleato svantaggio suolo consacrato','Arma adatta +10 \xb7 sorpresa +15 (solo al primo tiro) \xb7 terreno favorevole +5 \xb7 ogni alleato +5 \xb7 svantaggio \u221210 \xb7 suolo consacrato \u221210 per chi lo teme.','scontri'],[0,'Le dieci skill','skill persuadere ingannare investigare intuito fascino intimidire volonta esibirsi furtivita tempra mentire sedurre','Persuadere, Ingannare, Investigare, Intuito (Mente) \xb7 Fascino, Volont\xe0, Esibirsi (Potere) \xb7 Intimidire (Potere o Corpo) \xb7 Furtivit\xe0 (Riflessi) \xb7 Tempra (Corpo). Si tira 1d100 + fascia, non si scrivono in scheda.','scontri'],[0,'Le soglie','soglia difficolta facile normale difficile impossibile situazione','Contro la situazione: facile 40 \xb7 normale 60 \xb7 difficile 80 \xb7 quasi impossibile 100. Contro un PG il tiro non lo obbliga mai: il suo giocatore racconta come reagisce.','scontri'],[1,'La caratteristica principale','caratteristica principale fazione vampiri streghe lupi cacciatori celestiali demoni','Vampiri Potere \xb7 Streghe Ritualistica \xb7 Lupi Corpo \xb7 Cacciatori Riflessi \xb7 Celestiali Mente \xb7 Demoni Potere. Sblocca abilit\xe0 e talenti, e si usa per tirare.','abilita'],[1,'Le abilit\xe0 comuni','abilita comuni sblocco soglie 11 31 51 71','Cinque per fazione, uguali per tutti: arrivano quando la caratteristica principale tocca 1, 11, 31, 51 e 71.','abilita'],[1,'I talenti','talenti talento minore maggiore via gratis creazione','Una sola Via. Alla creazione 1 minore gratis (2 con la terza debolezza). Gratis anche un minore a 31, un maggiore a 51 e uno a 71. Con i PE: minore 5 PE, maggiore 15 PE con la principale almeno a 51.','abilita'],[1,'Quante volte si usano','usi volte per role minore maggiore sempre attivo','Se non \xe8 scritto diversamente: un minore 2 volte a role, un maggiore 1. Quelli sempre attivi si raccontano e basta. Ogni uso conta come una delle due azioni del post.','abilita'],[1,'Gli Arcani','arcani arcano costo newpath path cambiare via','Poteri della fazione: 10, 20 o 40 PE, con la caratteristica indicata a 31, 51 o 71. New Path costa 60 PE (principale a 51) e cambia Via una volta sola.','abilita'],[1,'Le debolezze','debolezze debolezza narrativa media onerosa terza','Alla creazione 2, al massimo 1 narrativa; una terza facoltativa d\xe0 un minore in pi\xf9. Ogni 4 talenti, Arcani compresi, se ne aggiunge una. Sono sempre attive.','abilita'],[1,'Di quanto si vince','effetto parziale pieno silenzioso resistere accorge','Vince chi resiste: non funziona, e se ne accorge. 1-20 effetto parziale \xb7 21-50 effetto pieno \xb7 51+ pieno e silenzioso, l\'altro non si accorge di niente.','abilita'],[1,'Contro un altro PG','consenso permanente informazione ricordo possesso','Un effetto permanente richiede il consenso del suo giocatore; senza, dura fino a fine role. Le informazioni su un PG le d\xe0 il suo giocatore, in privato: pu\xf2 restare vago, non mentire.','abilita'],[1,'Le creature affini','creatura affine ghoul cauchemar rougarou dhampir nephilim cambion','Ghoul, Cauchemar, Rougarou, Dhampir, Nephilim, Cambion: Via obbligata, solo le prime tre abilit\xe0 comuni, una debolezza fissa, niente rango massimo. Al massimo 2 per player.','abilita'],[2,'Il post','post righe caratteri lunghezza dialoghi pensieri pe','Almeno 15 righe (circa 1.500 caratteri) per il PE. Persona e tempo verbale liberi; dialoghi colorati e leggibili, pensieri in corsivo.','gioco'],[2,'Quando una role \xe8 chiusa','role chiusa conclusa cinque post gruppo pe doubloons segnalare','Quando ognuno ha scritto almeno 5 post e tutti sono d\'accordo. Nelle role di gruppo (3 PG o pi\xf9) bastano 3 post. Si segnala nel topic delle role concluse.','concluse'],[2,'I PE','pe punti esperienza spendere guadagnare calcolatore aggiornamento','Si guadagnano con le role concluse e si spendono per caratteristiche, rango, talenti e Arcani. Il regolamento punti ha il calcolatore; la richiesta si scrive sotto la scheda, e lo staff aggiorna alla luna piena.','punti'],[2,'Tempi di risposta','tempi risposta scadenza ritardo due mesi proroga pressione','Role di gruppo e quest: circa 7 giorni, poi chi \xe8 in ritardo viene superato. Dopo 2 mesi senza risposta n\xe9 avviso si pu\xf2 chiudere. Tra due player non si mette pressione.','gioco'],[2,'Powerplaying e godmodding','powerplaying godmodding tentativo risultato decidere invincibile','Non si decidono mai azioni, parole o reazioni del PG altrui: si scrive il tentativo, non il risultato. Nessuno \xe8 invincibile, e si usano solo i poteri in scheda.','gioco'],[2,'Metagaming','metagaming sapere conoscenze segreti razza','Il personaggio sa solo quello che ha scoperto in gioco, non quello che avete letto altrove. Segreti, razza e passato si scoprono in role.','gioco'],[2,'Tipi di role','privata aperta quest flashback what if libera sottotitolo','Privata, aperta, quest, flashback (anno nel titolo), what if, libera nei locali. Il sottotitolo ha luogo e nomi: \xabCaf\xe9 Lune - Mary e Luke\xbb.','gioco'],[2,'Il velo e le zone neutrali','velo umani poteri pubblico zona neutrale french quarter consacrato tregua','Gli umani non sanno. Usare poteri davanti a testimoni ha conseguenze. Nelle zone neutrali, come il French Quarter e il suolo consacrato, non si versa sangue.','gioco'],[2,'Contenuti delicati','rating 16 sesso storyville avviso abusi fermarsi','Rating 16+. Il sesso esplicito solo a Storyville. Per i temi pesanti si chiede prima e si avvisa a inizio post. Chiunque pu\xf2 chiedere di fermarsi, sempre.','gioco'],[2,'Trasformare un PG','trasformare vampiro lupo morso consenso','Nessuno trasforma il PG di un altro senza il consenso del suo giocatore e dello staff.','gioco'],[3,'Doubloons e dollari','dollari doubloons spese colore caffe drink','1 D vale circa 100 dollari. Caff\xe8, cibo, drink e tram si pagano in dollari e non si segnano. In Doubloons tutto quello che conta nel gioco e le spese grosse.','denaro'],[3,'Come si segna un movimento','acquisto entrata post sotto scheda modulo richieste crocevia link saldo','Un post sotto la tua scheda col modulo delle Richieste al Crocevia, uno per ogni acquisto o entrata, con il link. Senza link non vale, e il saldo non va sotto zero.','crocevia'],[3,'Le entrate','benvenuto stipendio quest mardi gras guadagnare','Benvenuto 200 D \xb7 stipendio a ogni luna piena \xb7 role di lavoro +10 D \xb7 lavoro in proprio +15 D a role \xb7 quest 20-50 D \xb7 role del Mardi Gras +20 D.','denaro'],[3,'Gli stipendi','stipendio fascia studenti lavoro paga','Studenti 50 D \xb7 fascia 1 80 D \xb7 fascia 2 100 D \xb7 fascia 3 140 D \xb7 fascia 4 180 D. Arriva alla luna piena, che tu abbia giocato o no.','lavori'],[3,'Le role di lavoro','role lavoro extra segnalare due posti','Valgono +10 D. Vanno segnate due volte: nelle role concluse per i PE e sotto la scheda per i Doubloons. Le role libere danno solo PE.','lavori'],[3,'Gli incarichi','incarico mondo nascosto sentinella notaio requisito','Un incarico del mondo nascosto si aggiunge al lavoro: niente stipendio, +15 D a ogni role giocata per l\'incarico. Ognuno ha un requisito di rango o caratteristica.','lavori'],[3,'Regole sul lavoro','cambiare lavoro sei mesi proprietario un lavoro','Un lavoro alla volta, pi\xf9 un lavoro in proprio e un incarico. Si cambia dopo almeno 6 mesi. Proprietari dei locali del forum non si diventa.','lavori'],[3,'Scambi tra personaggi','passare soldi prestito doppi scambiare','I Doubloons passano solo in role, con un post sotto la scheda di tutti e due. Tra personaggi dello stesso player non si scambia nulla.','denaro'],[4,'Una casa per personaggio','casa abitazione residenza coinquilino dividere','Una sola residenza a testa. Si pu\xf2 vivere insieme: l\'affitto o la manutenzione si divide tra gli abitanti.','case'],[4,'Affitto','affitto pagare luna piena tenore di vita primo affitto','Si paga a ogni luna piena, al posto del tenore di vita. Il primo all\'apertura del topic della casa. Due mesi senza pagare e la casa si perde.','case'],[4,'Comprare casa','acquisto comprare manutenzione dieci volte','Costa dieci volte l\'affitto, una volta sola. Poi si paga solo la manutenzione: un quinto dell\'affitto al mese.','case'],[4,'Quanto costa','prezzi quartiere garden district french quarter bywater bayou motel','Da 0 D (case abbandonate del Lower Ninth Ward) a 100 D (ville storiche). La sede della propria fazione \xe8 gratis, ma con le sue regole.','case'],[4,'Come si chiede','richiesta casa modulo topic abitazioni','Nel topic delle abitazioni: nome della casa, quartiere e strada, chi ci abita, affitto o acquisto, prezzo, link alla scheda. Poi si apre il topic della casa.','case'],[4,'Entrare in casa d\'altri','entrare casa permesso vampiri invito','Senza permesso no, salvo di nascosto in role con i tiri. I vampiri non entrano in una casa privata se non sono invitati.','case'],[5,'I tre patti','patto patti demone favore dono anima livello','Favore (Potere 1, uno al mese, niente in scheda) \xb7 dono (Potere 31: +5 a una caratteristica e \u22125 a un\'altra, pi\xf9 un segno) \xb7 anima (Potere 71: +10 e \u221210, scadenza da 6 mesi, poi si muore).','patti'],[5,'Regole dei patti','un solo patto bonus sblocca abilita registro','Un solo dono o anima alla volta. I bonus valgono per i tiri ma non sbloccano abilit\xe0. Un patto non registrato non vale.','patti'],[5,'Registrare un patto','registro patti libro nero modulo richiesta patto','Nel registro dei patti, col modulo delle Richieste al Crocevia e \xabRichiesta: patto\xbb nella prima riga. Poi va in scheda, in Patti e giuramenti.','registro'],[5,'Patti con un PNG','png master barista prezzo','Si gioca con un master dello staff, che decide il prezzo. Si pu\xf2 rifiutare, non contrattare all\'infinito. Si chiede nei dubbi.','dubbi'],[5,'I giuramenti','giuramento promessa voto vincolo di sangue strega croce','Serve una strega. Promessa: sfortuna per un mese se rotta \xb7 voto: \u22125 a una caratteristica \xb7 vincolo di sangue: chi lo rompe muore. Un solo vincolo di sangue alla volta.','giuramenti'],[5,'Registrare un giuramento','giuramento registrare sciolto riparato rotto','Voti e vincoli si postano sotto la scheda con \xabRichiesta: giuramento\xbb. Se si scioglie, si ripara o si rompe, si riposta con [Sciolto], [Riparato] o [Rotto].','giuramenti'],[6,'Iscrizione','iscrizione eta 16 anni account prestavolto scheda giorni','Almeno 16 anni, un account per personaggio. 7 giorni per prenotare il prestavolto e 14 per pubblicare la scheda (un mese per i doppi).','generale'],[6,'Pi\xf9 personaggi','doppi secondo pg quarto anonimo lista player','Nessun limite. Dal quarto serve una role chiusa con l\'ultimo. Si dichiarano nel topic dei doppi, e non giocano n\xe9 si aiutano tra loro.','generale'],[6,'Plagio e AI','plagio copiare ai intelligenza artificiale immagini','Si scrive tutto da s\xe9. L\'AI si pu\xf2 usare per le immagini, non per scrivere i post.','generale'],[6,'Sanzioni','sanzioni richiamo ammonizione ban','Richiamo in privato, ammonizione ufficiale, ban. Le infrazioni gravi portano subito al ban.','generale'],[6,'Chiedere aiuto','aiuto dubbi domande staff eva sara','Per ogni domanda c\'\xe8 il topic dei dubbi; per le questioni personali un messaggio privato allo staff, The Nightfall Crew.','dubbi'],[7,'La luna piena','luna piena stipendio affitto pe aggiornamento','\xc8 la notte dei conti: arrivano gli stipendi, si pagano gli affitti e lo staff aggiorna denaro e PE. Chi ha PE da spendere scrive la richiesta sotto la scheda.','denaro'],[7,'I giochi dei locali','giochi locali minigiochi risultato giorno','Un solo risultato al giorno per profilo, da riportare in role cos\xec com\'\xe8. Non danno PE n\xe9 Doubloons, tranne il poker del Masque Rouge.','gioco'],[7,'Le specialit\xe0 col d100','specialita menu d100 caffe gumbo cocktail','Ordini, tiri un d100 nel Lancio dadi e riporti l\'esito. Una specialit\xe0 per role. Il premio arriva solo col Nocturnal Fate, confermato dallo staff.','dadi']]; 
 var CARTE = [['I', '\u2694', 'SCONTRI', '#E5197E'], ['II', '\u263e', 'ABILIT\u00c0', '#B6FF3B'], ['III', '\u2712', 'GIOCO', '#D4AF6A'], ['IV', '\u269c', 'DENARO', '#E5197E'], ['V', '\u2302', 'CASE', '#B6FF3B'], ['VI', 'XXX', 'PATTI', '#D4AF6A'], ['VII', '\u2696', 'REGOLE', '#E5197E'], ['VIII', '\u25cf', 'LUNA', '#F2E6D6']]; 
 var vista = -1, aperto = false; 
 var ORO = '#D4AF6A', BORDO = '#2c2338', FONDO = '#0d0a12', CARTA = '#1a1422', GRIGIO = '#8f84a0'; 
 var CIN = 'Cinzel,Georgia,serif'; 
 
 function imp(c) { return String(c).split(';').map(function (x) { x = x.trim(); if (!x) { return ''; } return x.indexOf('!important') === -1 ? x + ' !important' : x; }).filter(function (x) { return x.length !== 0; }).join(';'); }
 function el(t, css, testo) { var b = t === 'button', e = document.createElement(b ? 'div' : t); if (b) { e.setAttribute('role', 'button'); e.tabIndex = 0; e.addEventListener('keydown', function (k) { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); e.click(); } }); } if (css) { e.style.cssText = imp((b ? 'display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;user-select:none;text-decoration:none;' : '') + css); } if (testo) { e.textContent = testo; } return e; } 
 function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } 
 var IDX = D.map(function (e) { return norm(e[1] + ' ' + e[2] + ' ' + e[3]); }); 
 
 var bott = el('button', 'left:22px;position:fixed;bottom:22px;z-index:9990;height:34px;padding:0 18px;border-radius:999px;background:rgba(10,8,9,.88);font:700 11px ' + CIN + ';letter-spacing:3px;line-height:1;cursor:pointer;border:1px solid #E5197E;color:#ffd6ea;text-shadow:0 0 6px #E5197E;box-shadow:0 0 10px rgba(229,25,126,.75),inset 0 0 6px rgba(229,25,126,.45);', 'REGOLE'); 
 bott.type = 'button'; bott.id = 'nf-regole'; bott.title = 'Pesca una regola'; bott.setAttribute('aria-expanded', 'false'); 
 
 var pan = el('div', 'position:fixed;top:0;right:0;bottom:0;width:400px;max-width:100%;z-index:99998;display:none;flex-direction:column;background:' + FONDO + ';border-left:1px solid ' + BORDO + ';box-shadow:-10px 0 30px rgba(0,0,0,.6);font-family:Georgia,serif;color:#E8DCCB;'); 
 pan.setAttribute('role', 'dialog'); pan.setAttribute('aria-label', 'Pesca una regola'); 
 
 var testa = el('div', 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 16px 10px;'); 
 testa.appendChild(el('div', 'font:700 17px ' + CIN + ';letter-spacing:2px;color:' + ORO + ';', 'PESCA UNA REGOLA')); 
 var chiudi = el('button', 'width:38px;height:38px;border:1px solid ' + BORDO + ';border-radius:50%;background:' + CARTA + ';color:#E8DCCB;font:22px/1 Georgia,serif;cursor:pointer;', '\u00d7'); 
 chiudi.type = 'button'; chiudi.setAttribute('aria-label', 'Chiudi'); 
 testa.appendChild(chiudi); 
 
 var cerca = el('input', 'display:block;width:calc(100% - 32px);margin:0 16px 12px;box-sizing:border-box;padding:10px 16px;border:1px solid ' + BORDO + ';border-radius:22px;background:' + CARTA + ';color:#E8DCCB;font:16px Georgia,serif;'); 
 cerca.type = 'search'; cerca.placeholder = '\u2315 affitto, ferita, patto\u2026'; cerca.setAttribute('aria-label', 'Cerca nelle regole'); 
 
 var corpo = el('div', 'flex:1;overflow-y:auto;padding:4px 16px 12px;scrollbar-width:thin;scrollbar-color:#E5197E transparent;'); 
 var piede = el('div', 'padding:10px 16px 14px;border-top:1px solid ' + BORDO + ';font-size:13px;color:' + GRIGIO + ';text-align:center;'); 
 piede.appendChild(document.createTextNode('Non trovi la tua carta? ')); 
 var aiuto = el('a', 'color:' + ORO + ';', 'Chiedi nei dubbi'); aiuto.href = LINK.dubbi; piede.appendChild(aiuto); 
 pan.appendChild(testa); pan.appendChild(cerca); pan.appendChild(corpo); pan.appendChild(piede); 
 
 function carta(i) { 
 var c = CARTE[i]; 
 var b = el('button', 'aspect-ratio:2/3;width:100%;box-sizing:border-box;border:1px solid ' + BORDO + ';border-radius:6px;background:' + CARTA + ';color:#E8DCCB;padding:8px 4px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;cursor:pointer;font-family:Georgia,serif;'); 
 b.type = 'button'; b.setAttribute('aria-label', TABS[i]); 
 b.appendChild(el('div', 'font:500 10px ' + CIN + ';color:' + GRIGIO + ';', c[0])); 
 b.appendChild(el('div', 'font-size:' + (c[1].length === 1 ? '30px' : '15px') + ';letter-spacing:' + (c[1].length === 1 ? '0' : '2px') + ';color:' + c[3] + ';', c[1])); 
 b.appendChild(el('div', 'font:700 10px ' + CIN + ';letter-spacing:1px;', c[2])); 
 b.onmouseenter = function () { b.style.borderColor = ORO; }; 
 b.onmouseleave = function () { b.style.borderColor = BORDO; }; 
 b.onclick = function () { vista = i; disegna(); }; 
 return b; 
 } 
 
 function voce(e, conScheda) { 
 var c = el('div', 'background:' + CARTA + ';border:1px solid ' + BORDO + ';border-radius:6px;padding:10px 12px;margin-bottom:8px;'); 
 if (conScheda) { c.appendChild(el('div', 'font:500 10px ' + CIN + ';letter-spacing:1px;color:' + GRIGIO + ';margin-bottom:3px;', CARTE[e[0]][0] + ' \u00b7 ' + TABS[e[0]].toUpperCase())); } 
 c.appendChild(el('div', 'font-size:16px;color:#F2E6D6;margin-bottom:4px;', e[1])); 
 c.appendChild(el('div', 'font-size:14px;line-height:1.5;', e[3])); 
 var a = el('a', 'display:inline-block;margin-top:6px;font-size:13px;color:' + ORO + ';', 'Leggi il regolamento \u2192'); 
 a.href = LINK[e[4]] || LINK.generale; 
 c.appendChild(a); 
 return c; 
 } 
 
 function disegna() { 
 var q = norm(cerca.value).trim(), parole = q ? q.split(/\s+/) : []; 
 corpo.textContent = ''; 
 if (parole.length) { 
 var n = 0; 
 D.forEach(function (e, i) { if (parole.every(function (p) { return IDX[i].indexOf(p) !== -1; })) { corpo.appendChild(voce(e, true)); n++; } }); 
 if (!n) { corpo.appendChild(el('div', 'font-size:14px;color:' + GRIGIO + ';padding:8px 0;text-align:center;', 'Nessuna carta per questa parola. Prova con un\u2019altra')); } 
 } else if (vista === -1) { 
 var g = el('div', 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;'); 
 CARTE.forEach(function (c, i) { g.appendChild(carta(i)); }); 
 corpo.appendChild(g); 
 corpo.appendChild(el('div', 'font-size:12px;color:' + GRIGIO + ';text-align:center;margin-top:12px;', 'Scegli una carta, oppure cerca una parola')); 
 } else { 
 var c = CARTE[vista]; 
 var torna = el('button', 'min-height:36px;padding:0 12px;margin-bottom:10px;border:1px solid ' + BORDO + ';border-radius:18px;background:transparent;color:' + ORO + ';font:13px Georgia,serif;cursor:pointer;', '\u2190 tutte le carte'); 
 torna.type = 'button'; torna.onclick = function () { vista = -1; disegna(); }; 
 corpo.appendChild(torna); 
 var h = el('div', 'display:flex;align-items:center;gap:12px;margin-bottom:12px;padding:10px 12px;border:1px solid ' + ORO + ';border-radius:6px;background:' + CARTA + ';'); 
 h.appendChild(el('div', 'font-size:' + (c[1].length === 1 ? '30px' : '15px') + ';color:' + c[3] + ';min-width:40px;text-align:center;', c[1])); 
 var ht = el('div', '', ''); 
 ht.appendChild(el('div', 'font:500 10px ' + CIN + ';color:' + GRIGIO + ';', 'CARTA ' + c[0])); 
 ht.appendChild(el('div', 'font:700 15px ' + CIN + ';letter-spacing:1px;color:' + ORO + ';', TABS[vista].toUpperCase())); 
 h.appendChild(ht); corpo.appendChild(h); 
 D.forEach(function (e) { if (e[0] === vista) { corpo.appendChild(voce(e, false)); } }); 
 } 
 corpo.scrollTop = 0; 
 } 
 
 function apri() { aperto = true; vista = -1; pan.style.display = 'flex'; bott.setAttribute('aria-expanded', 'true'); disegna(); cerca.focus(); } 
 function chiudiPan() { aperto = false; pan.style.display = 'none'; bott.setAttribute('aria-expanded', 'false'); bott.focus(); } 
 bott.onclick = function () { if (aperto) { chiudiPan(); } else { apri(); } }; 
 chiudi.onclick = chiudiPan; 
 cerca.oninput = disegna; 
 document.addEventListener('keydown', function (e) { if (aperto) { if (e.key === 'Escape') { chiudiPan(); } } }); 
 
 function monta() { document.body.appendChild(bott); document.body.appendChild(pan); } 
 if (document.body) { monta(); } else { document.addEventListener('DOMContentLoaded', monta); } 
})();

/* ===== Locali aperti e chiusi ===== */
(function () {
 /* ===== da modificare: FUSO = che ora segue il cartellino ('Europe/Rome' ora italiana, 'America/Chicago' ora di New Orleans) ===== */
 var FUSO = 'Europe/Rome';
 /* ORARI speciali per topic: ['numero del topic', ora di apertura, ora di chiusura] oppure ['numero', 'caso'] (aperto quando la luce e' accesa). Gli altri locali leggono l'orario dalla loro copertina */
 var ORARI = [
  ['81255260', 'caso']
 ];
 /* ===== fine della parte da modificare ===== */
 var ALBA = 6;
 function dt(ms) { return Reflect.construct(Date, [ms]); }
 function imp(c) { return String(c).split(';').map(function (x) { x = x.trim(); if (!x) { return ''; } return x.indexOf('!important') === -1 ? x + ' !important' : x; }).filter(function (x) { return x.length !== 0; }).join(';'); }
 function el(t, css, testo) { var b = t === 'button', e = document.createElement(b ? 'div' : t); if (b) { e.setAttribute('role', 'button'); e.tabIndex = 0; e.addEventListener('keydown', function (k) { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); e.click(); } }); } if (css) { e.style.cssText = imp((b ? 'display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;user-select:none;text-decoration:none;' : '') + css); } if (testo) { e.textContent = testo; } return e; }
 function ora() { return parseInt(dt(Date.now()).toLocaleString('en-GB', { timeZone: FUSO, hour: '2-digit', hourCycle: 'h23' }), 10) % 24; }
 function giorno() { return dt(Date.now()).toLocaleDateString('en-CA', { timeZone: FUSO }); }
 function dentro(h, a, b) {
  if (a === b) { return true; }
  var x = Math.sign(h - a) !== -1, y = Math.sign(h - b) === -1;
  if (Math.sign(b - a) === 1) { return x ? y : false; }
  return x ? true : y;
 }
 function leggi(testo) {
  var t = testo.toLowerCase();
  if (t.indexOf('24 ore') !== -1) { return [0, 0]; }
  if (t.indexOf('giorno e notte') !== -1) { return [0, 0]; }
  var a = /dalle\s+(\d{1,2})/.exec(t);
  if (!a) { return null; }
  var b = /alle\s+(\d{1,2})/.exec(t.slice(a.index + 5));
  if (b) { return [parseInt(a[1], 10) % 24, parseInt(b[1], 10) % 24]; }
  if (t.indexOf('alba') !== -1) { return [parseInt(a[1], 10) % 24, ALBA]; }
  return null;
 }
 function speciale() {
  var m = /[?]t=(\d+)/.exec(location.search), id = m ? m[1] : '', r = null;
  for (var i = 0; i !== ORARI.length; i++) { if (ORARI[i][0] === id) { r = ORARI[i]; } }
  return r;
 }
 function caso() {
  var g = giorno(), n = 7;
  for (var i = 0; i !== g.length; i++) { n = (n * 31 + g.charCodeAt(i)) % 1000; }
  return n % 3 !== 0;
 }
 function stile() {
  if (document.getElementById('nf-aperto-css')) { return; }
  var s = el('style');
  s.id = 'nf-aperto-css';
  s.textContent = '@keyframes nfApertoDot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.7)}}';
  document.head.appendChild(s);
 }
 function pillola(cover, aperto, testo) {
  stile();
  var on = 'position:absolute;top:12px;right:12px;z-index:3;display:flex;align-items:center;gap:8px;padding:5px 13px;border-radius:99px;background:rgba(10,8,9,.82);font:600 10px Cinzel,Georgia,serif;letter-spacing:2px;text-transform:uppercase;';
  var p = el('div', on + (aperto ? 'border:1px solid #E5197E;color:#ffd6ea;text-shadow:0 0 6px #E5197E;box-shadow:0 0 10px rgba(229,25,126,.7),inset 0 0 6px rgba(229,25,126,.5);' : 'border:1px solid #3a2f36;color:#6a5a64;'));
  var d = el('span', 'width:7px;height:7px;border-radius:50%;' + (aperto ? 'background:#B6FF3B;box-shadow:0 0 6px #B6FF3B;animation:nfApertoDot 1.6s ease-in-out infinite;' : 'background:#3a2f36;'));
  p.appendChild(d);
  p.appendChild(document.createTextNode(testo));
  p.className = 'nf-aperto';
  if (getComputedStyle(cover).position === 'static') { cover.style.position = 'relative'; }
  cover.appendChild(p);
 }
 function quando(h) { return h === ALBA ? 'all\u2019alba' : 'alle ' + h; }
 function via() {
  var cover = document.querySelector('.nfl-cover');
  if (!cover) { return; }
  if (cover.querySelector('.nf-aperto')) { return; }
  var sp = speciale(), h = ora();
  if (sp) {
   if (sp[1] === 'caso') { var c = caso(); pillola(cover, c, c ? 'la luce \u00e8 accesa' : 'luce spenta'); return; }
   var r0 = [sp[1], sp[2]];
  }
  var r = sp ? r0 : null;
  if (!r) {
   var info = cover.querySelectorAll('.nfl-info span');
   for (var i = 0; i !== info.length; i++) { if (!r) { r = leggi(info[i].textContent || ''); } }
  }
  if (!r) { return; }
  if (r[0] === r[1]) { pillola(cover, true, 'aperto giorno e notte'); return; }
  if (dentro(h, r[0], r[1])) { pillola(cover, true, 'aperto ora \u00b7 chiude ' + quando(r[1])); }
  else { pillola(cover, false, 'chiuso \u00b7 apre ' + quando(r[0])); }
 }
 if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', via); } else { via(); }
})();

/* ===== Bacheca dei favori ===== */
(function () {
 if (!document.querySelector('.nf-fav, .nf-fav-prendo, .nf-fav-fatto, .nf-fav-libera')) { return; }
 function el(t, css, testo) { var e = document.createElement(t); if (css) { e.className = css; } if (testo) { e.textContent = testo; } return e; }
 function tx(e) { return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
 function num(b) { var m = /F-?\s*(\d+)/i.exec(tx(b.querySelector('.nf-fav-n'))); return m ? 'F-' + ('0' + parseInt(m[1], 10)).slice(-2) : ''; }
 var css = '.nf-fav{position:relative;max-width:520px;margin:22px auto;padding:22px 22px 16px;background:#efe6d2;color:#2a1f18;border-radius:2px;box-shadow:0 8px 22px rgba(0,0,0,.6);transform:rotate(-.6deg);font:16px/1.5 Spectral,Georgia,serif;text-align:left}'
  + '.nf-fav:before{content:\x27\x27;position:absolute;top:-8px;left:50%;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:#E5197E;box-shadow:0 2px 4px rgba(0,0,0,.6),inset -3px -3px 0 rgba(0,0,0,.25)}'
  + '.nf-fav-n{font:700 11px Cinzel,Georgia,serif;letter-spacing:3px;color:#8a6a4a}'
  + '.nf-fav-chi{font:600 10px Cinzel,Georgia,serif;letter-spacing:2px;text-transform:uppercase;color:#7a1a3a;margin-top:2px}'
  + '.nf-fav-tit{font:italic 600 26px/1.15 \x27Cormorant Garamond\x27,Georgia,serif;color:#1a120d;margin:6px 0 6px}'
  + '.nf-fav-txt{font-size:15px}'
  + '.nf-fav-info{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:12px;padding-top:8px;border-top:1px dashed #b49d7a;font:600 10px Cinzel,Georgia,serif;letter-spacing:1px;text-transform:uppercase;color:#5a4636}'
  + '.nf-fav-premio{color:#7a1a3a}'
  + '.nf-fav-firma{text-align:right;font:34px/1 \x27Mrs Saint Delafield\x27,cursive;color:#2a1f18;margin-top:4px}'
  + '.nf-fav-st{position:absolute;top:-13px;right:18px;padding:4px 12px;border-radius:99px;background:#0A0809;font:600 10px Cinzel,Georgia,serif;letter-spacing:2px;text-transform:uppercase;transform:rotate(2deg)}'
  + '.nf-fav-st.libero{border:1px solid #B6FF3B;color:#B6FF3B;box-shadow:0 0 8px rgba(182,255,59,.5)}'
  + '.nf-fav-st.preso{border:1px solid #E5197E;color:#ffd6ea;text-shadow:0 0 6px #E5197E;box-shadow:0 0 10px rgba(229,25,126,.6)}'
  + '.nf-fav-st.fatto{border:1px solid #C9A35E;color:#C9A35E}'
  + '.nf-fav-st.fatto a{color:#C9A35E}'
  + '.nf-fav-st.scaduto{border:1px solid #6a5a64;color:#8f84a0}'
  + '.nf-fav.chiuso{opacity:.55;filter:grayscale(.6)}'
  + '.nf-fav-prendo,.nf-fav-fatto,.nf-fav-libera{display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:8px 0;padding:8px 14px;border:1px solid #E5197E;border-radius:4px;background:#0d0a0c;color:#E8DCCB;font:15px Georgia,serif}'
  + '.nf-fav-fatto{border-color:#C9A35E}.nf-fav-libera{border-color:#B6FF3B}'
  + '.nf-fav-prendo .nf-fav-n,.nf-fav-fatto .nf-fav-n,.nf-fav-libera .nf-fav-n{font:700 12px Cinzel,Georgia,serif;letter-spacing:2px;color:#C9A35E}'
  + '.nf-fav-prendo:before{content:\x27LO PRENDO\x27;font:600 10px Cinzel,Georgia,serif;letter-spacing:2px;color:#E5197E}'
  + '.nf-fav-fatto:before{content:\x27FATTO\x27;font:600 10px Cinzel,Georgia,serif;letter-spacing:2px;color:#C9A35E}'
  + '.nf-fav-libera:before{content:\x27DI NUOVO IN BACHECA\x27;font:600 10px Cinzel,Georgia,serif;letter-spacing:2px;color:#B6FF3B}'
  + '.nf-fav-esito{font:600 10px Cinzel,Georgia,serif;letter-spacing:1px;text-transform:uppercase}'
  + '.nf-fav-esito.ok{color:#B6FF3B}.nf-fav-esito.no{color:#8f84a0}';
 var st = el('style'); st.textContent = css; document.head.appendChild(st);

 var m = /[?]t=(\d+)/.exec(location.search), id = m ? m[1] : '';
 var ms = /st=(\d+)/.exec(location.search), qui = ms ? parseInt(ms[1], 10) : 0;
 function pagine() {
  var v = [0], a = document.querySelectorAll('a[href*=\x27st=\x27]');
  for (var i = 0; i !== a.length; i++) {
   var h = a[i].getAttribute('href') || '';
   if (h.indexOf('t=' + id) !== -1) { var x = /st=(\d+)/.exec(h); if (x) { var n = parseInt(x[1], 10); if (v.indexOf(n) === -1) { v.push(n); } } }
  }
  if (v.indexOf(qui) === -1) { v.push(qui); }
  return v.sort(function (a, b) { return a - b; });
 }
 function scarica(n) {
  if (n === qui) { return Promise.resolve(document); }
  if (!id) { return Promise.resolve(null); }
  var u = '/?t=' + id + String.fromCharCode(38) + 'st=' + n;
  return fetch(u, { credentials: 'same-origin' }).then(function (r) {
   var c = (r.headers.get('content-type') || '').toLowerCase(), cs = c.indexOf('charset=') !== -1 ? c.split('charset=')[1].split(';')[0] : 'utf-8';
   return r.arrayBuffer().then(function (b) {
    var t; try { t = Reflect.construct(TextDecoder, [cs]).decode(b); } catch (e) { t = Reflect.construct(TextDecoder, ['utf-8']).decode(b); }
    return Reflect.construct(DOMParser, []).parseFromString(t, 'text/html');
   });
  }).catch(function () { return null; });
 }
 function oggi() { return Reflect.construct(Date, [Date.now()]).toLocaleDateString('en-CA', { timeZone: 'Europe/Rome' }); }
 function iso(s) { var p = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s); return p ? p[3] + '-' + ('0' + p[2]).slice(-2) + '-' + ('0' + p[1]).slice(-2) : ''; }

 Promise.all(pagine().map(scarica)).then(function (docs) {
  var S = {}, mie = [];
  docs.forEach(function (d) {
   if (!d) { return; }
   var l = d.querySelectorAll('.nf-fav-prendo, .nf-fav-fatto, .nf-fav-libera');
   for (var i = 0; i !== l.length; i++) {
    var b = l[i], n = num(b), pg = tx(b.querySelector('.nf-fav-pg')), k = b.className, s = S[n] || { stato: 'libero' }, esito = '';
    if (!n) { continue; }
    if (k.indexOf('nf-fav-prendo') !== -1) {
     if (s.stato === 'libero') { s = { stato: 'preso', pg: pg }; esito = 'ok'; } else { esito = 'no'; }
    } else if (k.indexOf('nf-fav-fatto') !== -1) {
     var a = b.querySelector('a'); s = { stato: 'fatto', pg: pg || s.pg, link: a ? a.getAttribute('href') : '' }; esito = 'fatto';
    } else { s = { stato: 'libero' }; }
    S[n] = s;
    if (d === document) { mie.push([b, esito, s]); }
   }
  });
  mie.forEach(function (x) {
   if (x[1] === 'ok') { x[0].appendChild(el('span', 'nf-fav-esito ok', 'preso, tocca a te')); }
   if (x[1] === 'no') { x[0].appendChild(el('span', 'nf-fav-esito no', 'troppo tardi, era gi\u00e0 preso')); }
  });
  var c = document.querySelectorAll('.nf-fav'), g = oggi();
  for (var i = 0; i !== c.length; i++) {
   var f = c[i], n = num(f);
   if (!n) { continue; }
   if (f.querySelector('.nf-fav-st')) { continue; }
   var s = S[n] || { stato: 'libero' }, t = el('div', 'nf-fav-st ' + s.stato);
   if (s.stato === 'libero') {
    var sc = iso(tx(f.querySelector('.nf-fav-scade')));
    if (sc) { if (sc.localeCompare(g) === -1) { s = { stato: 'scaduto' }; t.className = 'nf-fav-st scaduto'; } }
   }
   if (s.stato === 'libero') { t.textContent = 'in bacheca'; }
   if (s.stato === 'preso') { t.textContent = 'preso da ' + (s.pg || 'qualcuno'); }
   if (s.stato === 'scaduto') { t.textContent = 'scaduto'; f.className = f.className + ' chiuso'; }
   if (s.stato === 'fatto') {
    t.textContent = 'fatto \u00b7 ' + (s.pg || '') + ' ';
    if (s.link) { var a = el('a', '', '\u2192 role'); a.href = s.link; t.appendChild(a); }
    f.className = f.className + ' chiuso';
   }
   f.appendChild(t);
  }
 });
})();

/* ===== Passaporto della citta ===== */
(function () {
 /* ===== da modificare: i luoghi che si possono timbrare ['Nome', 'simbolo'] e le parole delle edizioni speciali ===== */
 var LUOGHI = [
  ['Caf\u00e9 Lune', '\u263e'], ['Commander\u2019s Table', '\u269c'], ['Blue Bayou', '\u266a'], ['Rusty Anchor', '\u2693\ufe0e'], ['Hotel Belladonna', '\u2766'],
  ['Masque Rouge', '\u25c6'], ['Velvet Saint', '\u2727'], ['Ink \u0026 Bones', '\u2712'], ['Thibodeaux Pawn', '\u2696'], ['Teatro Sainte-C\u00e9cile', '\u265b'],
  ['Libreria Pirate\u2019s Alley', '\u2767'], ['Jackson Square', '\u2726'], ['Ottavo Distretto', '\u2605'], ['Cattedrale di St. Louis', '\u2720'], ['Tulane', '\u270e'],
  ['Cimitero di Lafayette', '\u271d'], ['Botanica Marie', '\u2609'], ['Congo Square', '\u25ce'], ['St. Louis n. 1', '\u271f'], ['Ochsner', '\u271a'],
  ['Lower Ninth Ward', '\u2302'], ['Pit', '\u2694'], ['Bayou', '\u2248'], ['Maison Sans-Soleil', '\u265c'], ['Crossroads Motel', '\u2715']
 ];
 var SPECIALI = ['r\u00e9veillon', 'mardi gras', 'twelfth night', 'st. joseph', 'luna piena', 'capodanno', 'halloween', 'all saints'];
 /* ===== fine della parte da modificare ===== */
 var TINTE = ['#7a1030', '#2f6b3a', '#2a4a7a', '#6b2a8a', '#7a4a1a', '#1f5a8a', '#4a4a4a', '#8a6a1a'];
 var GIRA = [-1.2, 0.8, -0.4, 1.4, -1, 0.6, -0.8, 1.2, -0.2];
 function imp(c) { return String(c).split(';').map(function (x) { x = x.trim(); if (!x) { return ''; } return x.indexOf('!important') === -1 ? x + ' !important' : x; }).filter(function (x) { return x.length !== 0; }).join(';'); }
 function el(t, css, testo) { var b = t === 'button', e = document.createElement(b ? 'div' : t); if (b) { e.setAttribute('role', 'button'); e.tabIndex = 0; e.addEventListener('keydown', function (k) { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); e.click(); } }); } if (css) { e.style.cssText = imp((b ? 'display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;user-select:none;text-decoration:none;' : '') + css); } if (testo) { e.textContent = testo; } return e; }
 function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2019']/g, '').replace(/^the\s+/, '').replace(/\s+/g, ' ').trim(); }
 function trova(nome) {
 var n = norm(nome), i;
 if (n.length === 0) { return -1; }
 for (i = 0; i !== LUOGHI.length; i++) { if (norm(LUOGHI[i][0]) === n) { return i; } }
 for (i = 0; i !== LUOGHI.length; i++) { if (n.indexOf(norm(LUOGHI[i][0])) !== -1) { return i; } }
 for (i = 0; i !== LUOGHI.length; i++) { if (norm(LUOGHI[i][0]).indexOf(n) !== -1) { return i; } }
 return -1;
 }
 function speciale(nome) { var n = norm(nome); for (var i = 0; i !== SPECIALI.length; i++) { if (n.indexOf(norm(SPECIALI[i])) !== -1) { return true; } } return false; }
 function due(n) { return ('00' + n).slice(-3); }
 function biglietto(nome, i) {
  var sp = speciale(nome), j = sp ? -1 : trova(nome);
  var bg = sp ? '#C9A35E' : (j === -1 ? '#4a4a4a' : TINTE[j % TINTE.length]), col = sp ? '#1a120d' : '#f4ecd8';
  var b = el('div', 'display:flex;align-items:center;gap:10px;background:' + bg + ';color:' + col + ';padding:9px 28px 9px 20px;margin:0;transform:rotate(' + GIRA[i % GIRA.length] + 'deg);clip-path:polygon(0 0,100% 0,97% 50%,100% 100%,0 100%,3% 50%);font:700 12px Cinzel,Georgia,serif;letter-spacing:1px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);');
  b.appendChild(el('span', 'font-size:18px;line-height:1;width:22px;text-align:center;', sp ? '\u2736' : (j === -1 ? '\u2726' : LUOGHI[j][1])));
  b.appendChild(el('span', 'flex:1;min-width:0;text-transform:uppercase;', nome));
  b.appendChild(el('span', 'font:600 10px Inter,Georgia,sans-serif;letter-spacing:1px;opacity:.8;white-space:nowrap;border-left:1px dashed ' + (sp ? 'rgba(26,18,13,.4)' : 'rgba(244,236,216,.4)') + ';padding-left:10px;', sp ? 'ADMIT ONE' : 'N\u00b0 ' + due(i + 1)));
  return b;
 }
 function passaporto(riga) {
  if (riga.getAttribute('data-nfpass')) { return; }
  riga.setAttribute('data-nfpass', '1');
  var nomi = (riga.textContent || '').split(/\s*[\u00b7,;\n]\s*/).map(function (x) { return x.trim(); }).filter(function (x) { return x.length !== 0; });
  riga.style.display = 'none';
  var visti = 0;
  nomi.forEach(function (n) { if (!speciale(n)) { if (trova(n) !== -1) { visti++; } } });
  var box = el('div', 'display:block;width:100%;max-width:900px;margin:0 auto 14px;box-sizing:border-box;background:linear-gradient(180deg,#1f0e16,#140a0f);border:1px solid #6c2945;border-radius:0;box-shadow:inset 0 0 0 1px rgba(201,163,94,.12),0 6px 18px rgba(0,0,0,.45);font-family:Georgia,serif;color:#E8DCCB;overflow:hidden;text-align:left;');
  var testa = el('div', 'cursor:pointer;padding:10px 16px;display:flex;justify-content:space-between;align-items:center;gap:10px;');
  testa.setAttribute('role', 'button'); testa.setAttribute('tabindex', '0');
  testa.appendChild(el('span', 'font:500 11px Cinzel,Georgia,serif;letter-spacing:3px;color:#C9A35E;', 'PASSAPORTO \u00b7 ' + (nomi.length === 1 ? '1 BIGLIETTO CONSERVATO' : nomi.length + ' BIGLIETTI CONSERVATI')));
  var frec = el('span', 'font-size:13px;color:#a08a96;', 'apri'); testa.appendChild(frec);
  var corpo = el('div', 'display:none;padding:14px 18px 16px;border-top:1px solid #3a1f2c;');
  if (nomi.length === 0) { corpo.appendChild(el('div', 'font-style:italic;color:#a08a96;', 'Nessun biglietto, per ora. La citt\u00e0 aspetta')); }
  var pila = el('div', 'display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px 14px;');
  nomi.forEach(function (n, i) { pila.appendChild(biglietto(n, i)); });
  corpo.appendChild(pila);
  var manca = LUOGHI.length - visti;
  corpo.appendChild(el('div', 'font:italic 13px Georgia,serif;color:#a08a96;margin-top:12px;', manca === 0 ? 'Tutti i luoghi della citt\u00e0. Nessuno ci era mai riuscito' : (manca === 1 ? 'Manca ancora un luogo' : 'Mancano ancora ' + manca + ' luoghi')));
  function apri() { var chiuso = corpo.style.display === 'none'; corpo.style.display = chiuso ? 'block' : 'none'; frec.textContent = chiuso ? 'chiudi' : 'apri'; testa.style.borderBottom = chiuso ? '0' : ''; }
  testa.onclick = apri;
  testa.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); apri(); } };
  box.appendChild(testa); box.appendChild(corpo);
  var sc = riga.closest ? riga.closest('.nfsc') : null;
  if (sc) { sc.parentNode.insertBefore(box, sc); } else { riga.parentNode.insertBefore(box, riga); }
 }
 function via() { var l = document.querySelectorAll('.nf-pass'); for (var i = 0; i !== l.length; i++) { passaporto(l[i]); } }
 if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', via); } else { via(); }
})();

/* ===== Incontri casuali ===== */
(function () {
 var box = document.querySelector('.nf-incontri');
 var reply = document.querySelector('.nf-disp, .nf-disp-via');
 if (!box) { if (!reply) { return; } }
 /* ===== da modificare: luoghi e spunti ===== */
 var LUOGHI = [
  'Caf\u00e9 Lune',
  'Commander\u2019s Table',
  'Blue Bayou',
  'Rusty Anchor',
  'Hotel Belladonna',
  'Masque Rouge',
  'Velvet Saint',
  'Ink \u0026 Bones',
  'Thibodeaux Pawn',
  'Teatro Sainte-C\u00e9cile',
  'Libreria Pirate\u2019s Alley',
  'Jackson Square',
  'Cattedrale di St. Louis',
  'Tulane',
  'Cimitero di Lafayette',
  'Botanica Marie',
  'Congo Square',
  'St. Louis n. 1',
  'Ochsner',
  'Lower Ninth Ward',
  'Pit',
  'Bayou',
  'Ottavo Distretto'
 ];
 var SPUNTI = [
  'Si siedono allo stesso tavolo perch\u00e9 \u00e8 l\u2019unico libero, e nessuno dei due ha voglia di alzarsi per primo',
  'Uno dei due ha perso qualcosa, l\u2019altro l\u2019ha trovato ( e l\u2019ha gi\u00e0 aperto)',
  'Salta la luce in tutto l\u2019isolato e restano chiusi dentro insieme, finch\u00e9 non torna',
  'Qualcuno li scambia per vecchi amici e offre da bere a tutti e due. Nessuno dei due lo corregge',
  'Hanno appena visto la stessa cosa, e nessuno dei due \u00e8 sicuro che l\u2019altro l\u2019abbia vista davvero',
  'Il telefono di uno squilla, e sul display c\u2019\u00e8 il nome dell\u2019altro, che non gli ha mai dato il numero',
  'Si contendono l\u2019ultimo posto, l\u2019ultimo tavolo, l\u2019ultima copia. Chi cede?',
  'Uno dei due \u00e8 ferito, poco ma abbastanza, e l\u2019altro \u00e8 l\u2019unico nei paraggi',
  'Una vecchia del quartiere li ferma tutti e due e giura che si conoscevano gi\u00e0, in un\u2019altra vita. Ha ragione?',
  'Piove a dirotto e c\u2019\u00e8 un solo riparo, troppo piccolo per due sconosciuti',
  'Qualcuno ha lasciato un biglietto con i loro due nomi, scritti con la stessa calligrafia',
  'Uno sta scappando da qualcosa, l\u2019altro si trova esattamente in mezzo alla strada',
  'Devono consegnare la stessa cosa alla stessa persona, e la persona non si presenta',
  'Uno dei due ha un debito con qualcuno che l\u2019altro conosce fin troppo bene',
  'Un cane randagio li segue tutti e due e non vuole saperne di scegliere',
  'Sono testimoni della stessa lite, e la polizia vuole due versioni che coincidano',
  'Uno dei due canta, suona o recita, e l\u2019altro \u00e8 l\u2019unico che applaude',
  'L\u2019ultimo tram \u00e8 passato, il prossimo \u00e8 all\u2019alba, e c\u2019\u00e8 una panchina sola',
  'Uno dei due riconosce un tatuaggio, un anello, una cicatrice dell\u2019altro. Dove l\u2019ha gi\u00e0 visto?',
  'Ordinano la stessa cosa, strana, nello stesso momento ( e il barista li guarda male)',
  'Si scambiano le giacche per sbaglio, e in tasca c\u2019\u00e8 qualcosa che non dovrebbe esserci',
  'Qualcuno ha fotografato tutti e due nello stesso posto, la notte prima, ma nessuno dei due c\u2019era',
  'Sono gli ultimi rimasti dopo la chiusura, e il proprietario si \u00e8 dimenticato di loro',
  'Uno dei due ha bisogno di un favore piccolo, e l\u2019altro \u00e8 l\u2019unico che pu\u00f2 farglielo stanotte'
 ];
 /* ===== fine della parte da modificare ===== */
 function imp(c) { return String(c).split(';').map(function (x) { x = x.trim(); if (!x) { return ''; } return x.indexOf('!important') === -1 ? x + ' !important' : x; }).filter(function (x) { return x.length !== 0; }).join(';'); }
 function el(t, css, testo) { var b = t === 'button', e = document.createElement(b ? 'div' : t); if (b) { e.setAttribute('role', 'button'); e.tabIndex = 0; e.addEventListener('keydown', function (k) { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); e.click(); } }); } if (css) { e.style.cssText = imp((b ? 'display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;user-select:none;text-decoration:none;' : '') + css); } if (testo) { e.textContent = testo; } return e; }
 function tx(e) { return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
 function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }
 var css = '.nf-disp,.nf-disp-via{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin:8px 0;padding:8px 14px;border:1px solid #E5197E;border-radius:4px;background:#0d0a0c;color:#E8DCCB;font:15px Georgia,serif}'
  + '.nf-disp-via{border-color:#6a5a64}'
  + '.nf-disp:before{content:\x27DISPONIBILE\x27;font:600 10px Cinzel,Georgia,serif;letter-spacing:2px;color:#B6FF3B}'
  + '.nf-disp-via:before{content:\x27NON PI\\00D9  DISPONIBILE\x27;font:600 10px Cinzel,Georgia,serif;letter-spacing:2px;color:#8f84a0}'
  + '.nf-disp-pg{font:700 13px Cinzel,Georgia,serif;letter-spacing:1px;color:#F2E6D6}'
  + '.nf-disp-player{font:italic 13px Georgia,serif;color:#8f84a0}.nf-disp-player:before{content:\x27player \x27}'
  + '.nf-disp-note{font:italic 14px Georgia,serif;color:#C9A35E}';
 var st = el('style'); st.textContent = css; document.head.appendChild(st);
 if (!box) { return; }

 var m = /[?]t=(\d+)/.exec(location.search), id = m ? m[1] : '';
 var ms = /st=(\d+)/.exec(location.search), qui = ms ? parseInt(ms[1], 10) : 0;
 function pagine() {
  var v = [0], a = document.querySelectorAll('a[href*=\x27st=\x27]');
  for (var i = 0; i !== a.length; i++) {
   var h = a[i].getAttribute('href') || '';
   if (h.indexOf('t=' + id) !== -1) { var x = /st=(\d+)/.exec(h); if (x) { var n = parseInt(x[1], 10); if (v.indexOf(n) === -1) { v.push(n); } } }
  }
  if (v.indexOf(qui) === -1) { v.push(qui); }
  return v.sort(function (a, b) { return a - b; });
 }
 function scarica(n) {
  if (n === qui) { return Promise.resolve(document); }
  if (!id) { return Promise.resolve(null); }
  return fetch('/?t=' + id + String.fromCharCode(38) + 'st=' + n, { credentials: 'same-origin' }).then(function (r) {
   var c = (r.headers.get('content-type') || '').toLowerCase(), cs = c.indexOf('charset=') !== -1 ? c.split('charset=')[1].split(';')[0] : 'utf-8';
   return r.arrayBuffer().then(function (b) {
    var t; try { t = Reflect.construct(TextDecoder, [cs]).decode(b); } catch (e) { t = Reflect.construct(TextDecoder, ['utf-8']).decode(b); }
    return Reflect.construct(DOMParser, []).parseFromString(t, 'text/html');
   });
  }).catch(function () { return null; });
 }
 function pesca(a) { return a[Math.floor(Math.random() * a.length)]; }

 var ORO = '#D4AF6A', BORDO = '#2c2338';
 box.textContent = '';
 var card = el('div', 'max-width:620px;margin:18px auto;box-sizing:border-box;background:#0b0a12;border:1px solid ' + BORDO + ';border-radius:12px;padding:20px 20px 18px;font-family:Georgia,serif;color:#E8DCCB;text-align:center;box-shadow:0 0 22px rgba(229,25,126,.15);');
 box.appendChild(card);
 card.appendChild(el('div', 'font:500 11px Cinzel,Georgia,serif;letter-spacing:4px;color:#B6FF3B;', 'NEW ORLEANS \u00b7 STANOTTE'));
 card.appendChild(el('div', 'font:400 34px/1.1 \x27Pirata One\x27,Georgia,serif;color:#ffd6ea;text-shadow:0 0 8px #E5197E;margin:6px 0 4px;', 'Incontri casuali'));
 var stato = el('div', 'font-size:13px;color:#a08a96;margin-bottom:14px;', 'leggo chi si \u00e8 iscritto\u2026');
 card.appendChild(stato);
 var riga = el('div', 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin-bottom:14px;');
 riga.appendChild(el('span', 'font:500 11px Cinzel,Georgia,serif;letter-spacing:2px;color:' + ORO + ';', 'PESCA PER'));
 var scelta = el('select', 'max-width:240px;padding:7px 10px;border:1px solid ' + BORDO + ';border-radius:18px;background:#1a1422;color:#E8DCCB;font:14px Georgia,serif;');
 scelta.setAttribute('aria-label', 'Il tuo personaggio');
 riga.appendChild(scelta);
 var bott = el('button', 'height:40px;padding:0 20px;border-radius:20px;border:1px solid #E5197E;background:#E5197E;color:#fff;font:700 12px Cinzel,Georgia,serif;letter-spacing:2px;cursor:pointer;', 'PESCA UN INCONTRO');
 bott.type = 'button'; bott.disabled = true;
 riga.appendChild(bott);
 card.appendChild(riga);
 var esito = el('div', 'display:none;text-align:left;background:#1a1422;border:1px solid ' + BORDO + ';border-radius:8px;padding:14px 16px;');
 card.appendChild(esito);

 var D = [];
 function mostra() {
  if (D.length === Math.min(D.length, 1)) { return; }
  var mio = scelta.value, a, b, i = 0;
  var pool = D.slice();
  if (mio) { a = null; pool.forEach(function (x) { if (x.pg === mio) { a = x; } }); } else { a = pesca(pool); }
  var altri = pool.filter(function (x) { if (x.pg === a.pg) { return false; } if (a.player) { if (norm(x.player) === norm(a.player)) { return false; } } return true; });
  if (altri.length === 0) { esito.style.display = 'block'; esito.textContent = 'Non c\u2019\u00e8 ancora nessun altro PG da incontrare. Torna pi\u00f9 tardi'; return; }
  b = pesca(altri);
  var luogo = pesca(LUOGHI), spunto = pesca(SPUNTI);
  esito.textContent = ''; esito.style.display = 'block';
  var nomi = el('div', 'font:700 18px Cinzel,Georgia,serif;letter-spacing:1px;color:#F2E6D6;text-align:center;');
  nomi.appendChild(document.createTextNode(a.pg));
  nomi.appendChild(el('span', 'color:#E5197E;margin:0 10px;', '\u00d7'));
  nomi.appendChild(document.createTextNode(b.pg));
  esito.appendChild(nomi);
  esito.appendChild(el('div', 'text-align:center;font:500 11px Cinzel,Georgia,serif;letter-spacing:3px;color:#B6FF3B;margin:6px 0 10px;', luogo.toUpperCase()));
  esito.appendChild(el('div', 'font:italic 17px/1.5 \x27Cormorant Garamond\x27,Georgia,serif;color:#E8DCCB;text-align:center;', spunto));
  [a, b].forEach(function (x) { if (x.note) { esito.appendChild(el('div', 'font-size:12px;color:#a08a96;margin-top:8px;', x.pg + ': ' + x.note)); } });
  var testo = 'Incontro casuale \u00b7 ' + a.pg + ' e ' + b.pg + ' \u00b7 ' + luogo + ' \u00b7 ' + spunto;
  var az = el('div', 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:14px;');
  var cp = el('button', 'height:36px;padding:0 16px;border-radius:18px;border:1px solid ' + ORO + ';background:transparent;color:' + ORO + ';font:13px Georgia,serif;cursor:pointer;', 'Copia la proposta');
  cp.type = 'button';
  cp.onclick = function () { if (navigator.clipboard) { navigator.clipboard.writeText(testo).then(function () { cp.textContent = 'Copiata'; setTimeout(function () { cp.textContent = 'Copia la proposta'; }, 1600); }); } };
  var ri = el('button', 'height:36px;padding:0 16px;border-radius:18px;border:1px solid ' + BORDO + ';background:transparent;color:#E8DCCB;font:13px Georgia,serif;cursor:pointer;', 'Ripesca');
  ri.type = 'button'; ri.onclick = mostra;
  az.appendChild(cp); az.appendChild(ri);
  esito.appendChild(az);
  esito.appendChild(el('div', 'font-size:12px;font-style:italic;color:#a08a96;margin-top:10px;text-align:center;', 'Mandala all\u2019altro player in privato. Pu\u00f2 dire di no, senza spiegare'));
 }
 bott.onclick = mostra;

 Promise.all(pagine().map(scarica)).then(function (docs) {
  var M = {}, ordine = [];
  docs.forEach(function (d) {
   if (!d) { return; }
   var l = d.querySelectorAll('.nf-disp, .nf-disp-via');
   for (var i = 0; i !== l.length; i++) {
    var x = l[i], pg = tx(x.querySelector('.nf-disp-pg')), k = norm(pg);
    if (!k) { continue; }
    if (x.className.indexOf('nf-disp-via') !== -1) { delete M[k]; continue; }
    if (!M[k]) { ordine.push(k); }
    M[k] = { pg: pg, player: tx(x.querySelector('.nf-disp-player')), note: tx(x.querySelector('.nf-disp-note')) };
   }
  });
  ordine.forEach(function (k) { if (M[k]) { if (D.indexOf(M[k]) === -1) { D.push(M[k]); } } });
  D.sort(function (x, y) { return x.pg.localeCompare(y.pg); });
  var o = el('option', '', 'chiunque'); o.value = ''; scelta.appendChild(o);
  D.forEach(function (x) { var p = el('option', '', x.pg); p.value = x.pg; scelta.appendChild(p); });
  stato.textContent = D.length === 1 ? '1 personaggio disponibile' : D.length + ' personaggi disponibili';
  bott.disabled = D.length === Math.min(D.length, 1);
 });
})();

/* ===== Scheda rapida ===== */
(function () {
 if (document.getElementById('nf-schede')) { return; }
 /* ===== da modificare: le sezioni dove stanno le schede (numero dopo ?f=) e le parole dei topic da saltare ===== */
 var SEZIONI = ['65121286'];
 var SALTA = ['regolamento', 'modello', 'leggere', 'prestavolt', 'elenco', 'importante', 'annuncio', 'info', 'dark mode', 'forumfree', 'app ', 'guida', 'tutorial'];
 /* ===== fine della parte da modificare ===== */
 var ORO = '#D4AF6A', BORDO = '#2c2338', FONDO = '#0d0a12', CARTA = '#1a1422', GRIGIO = '#8f84a0', CIN = 'Cinzel,Georgia,serif';
 function imp(c) { return String(c).split(';').map(function (x) { x = x.trim(); if (!x) { return ''; } return x.indexOf('!important') === -1 ? x + ' !important' : x; }).filter(function (x) { return x.length !== 0; }).join(';'); }
 function el(t, css, testo) { var b = t === 'button', e = document.createElement(b ? 'div' : t); if (b) { e.setAttribute('role', 'button'); e.tabIndex = 0; e.addEventListener('keydown', function (k) { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); e.click(); } }); } if (css) { e.style.cssText = imp((b ? 'display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;user-select:none;text-decoration:none;' : '') + css); } if (testo) { e.textContent = testo; } return e; }
 function tx(e) { return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
 function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }
 function leggi(u) {
  return fetch(u, { credentials: 'same-origin' }).then(function (r) {
   var c = (r.headers.get('content-type') || '').toLowerCase(), cs = c.indexOf('charset=') !== -1 ? c.split('charset=')[1].split(';')[0] : 'utf-8';
   return r.arrayBuffer().then(function (b) {
    var t; try { t = Reflect.construct(TextDecoder, [cs]).decode(b); } catch (e) { t = Reflect.construct(TextDecoder, ['utf-8']).decode(b); }
    return Reflect.construct(DOMParser, []).parseFromString(t, 'text/html');
   });
  }).catch(function () { return null; });
 }
 function fascia(v) { var f = 5; [10, 30, 50, 70, 90].forEach(function (s) { if (Math.sign(v - s) === 1) { f = f + 5; } }); return f; }

 var bott = el('button', 'left:150px;position:fixed;bottom:22px;z-index:9990;height:34px;padding:0 18px;border-radius:999px;background:rgba(10,8,9,.88);font:700 11px ' + CIN + ';letter-spacing:3px;line-height:1;cursor:pointer;border:1px solid #B6FF3B;color:#efffd6;text-shadow:0 0 6px #B6FF3B;box-shadow:0 0 10px rgba(182,255,59,.6),inset 0 0 6px rgba(182,255,59,.35);', 'SCHEDE');
 bott.type = 'button'; bott.id = 'nf-schede'; bott.title = 'Scheda rapida'; bott.setAttribute('aria-expanded', 'false');
 var pan = el('div', 'position:fixed;top:0;right:0;bottom:0;width:400px;max-width:100%;z-index:99998;display:none;flex-direction:column;background:' + FONDO + ';border-left:1px solid ' + BORDO + ';box-shadow:-10px 0 30px rgba(0,0,0,.6);font-family:Georgia,serif;color:#E8DCCB;');
 pan.setAttribute('role', 'dialog'); pan.setAttribute('aria-label', 'Scheda rapida');
 var testa = el('div', 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 16px 10px;');
 testa.appendChild(el('div', 'font:700 17px ' + CIN + ';letter-spacing:2px;color:' + ORO + ';', 'SCHEDA RAPIDA'));
 var chiudi = el('button', 'width:38px;height:38px;border:1px solid ' + BORDO + ';border-radius:50%;background:' + CARTA + ';color:#E8DCCB;font:22px/1 Georgia,serif;cursor:pointer;', '\u00d7');
 chiudi.type = 'button'; chiudi.setAttribute('aria-label', 'Chiudi');
 testa.appendChild(chiudi);
 var cerca = el('input', 'display:block;width:calc(100% - 32px);margin:0 16px 12px;box-sizing:border-box;padding:10px 16px;border:1px solid ' + BORDO + ';border-radius:22px;background:' + CARTA + ';color:#E8DCCB;font:16px Georgia,serif;');
 cerca.type = 'search'; cerca.placeholder = '\u2315 il nome del personaggio\u2026'; cerca.setAttribute('aria-label', 'Cerca un personaggio');
 var corpo = el('div', 'flex:1;overflow-y:auto;padding:4px 12px 16px;scrollbar-width:thin;scrollbar-color:#B6FF3B transparent;');
 pan.appendChild(testa); pan.appendChild(cerca); pan.appendChild(corpo);

 var ELENCO = null, aperto = false, CACHE = {};
 function carica() {
  if (ELENCO) { return Promise.resolve(ELENCO); }
  return Promise.all(SEZIONI.map(function (f) { return leggi('/?f=' + f); })).then(function (docs) {
   var visti = {}, L = [];
   docs.forEach(function (d) {
    if (!d) { return; }
    var a = d.querySelectorAll('a[href*=\x27t=\x27]');
    for (var i = 0; i !== a.length; i++) {
     var h = a[i].getAttribute('href') || '', m = /[?]t=(\d+)/.exec(h), t = tx(a[i]);
     if (!m) { continue; }
     if (h.indexOf('st=') !== -1) { continue; }
     if (h.indexOf('view=') !== -1) { continue; }
     if (t.length === Math.min(t.length, 2)) { continue; }
     if (visti[m[1]]) { continue; }
     var n = norm(t), salta = false;
     SALTA.forEach(function (s) { if (n.indexOf(s) !== -1) { salta = true; } });
     if (salta) { continue; }
     visti[m[1]] = true; L.push({ id: m[1], nome: t });
    }
   });
   L.sort(function (x, y) { return x.nome.localeCompare(y.nome); });
   ELENCO = L; return L;
  });
 }
 function elenco() {
  corpo.textContent = '';
 if (!ELENCO) { corpo.appendChild(el('div', 'color:' + GRIGIO + ';text-align:center;padding:10px 0;font-style:italic;', 'Cerco le schede\u2026')); return; }
  var q = norm(cerca.value), n = 0, lettera = '';
  ELENCO.forEach(function (x) {
   if (q) { if (norm(x.nome).indexOf(q) === -1) { return; } }
   var l = norm(x.nome).charAt(0).toUpperCase();
   if (l !== lettera) { lettera = l; corpo.appendChild(el('div', 'display:block;margin:' + (n === 0 ? '2px' : '14px') + ' 4px 4px;font:700 11px ' + CIN + ';letter-spacing:3px;color:' + ORO + ';border-bottom:1px solid ' + BORDO + ';padding-bottom:3px;text-align:left;', l)); }
   var b = el('button', 'display:flex;justify-content:flex-start;gap:12px;width:100%;margin:0;padding:8px 6px;border:0;border-radius:8px;background:transparent;color:#F2E6D6;font:15px Georgia,serif;text-align:left;cursor:pointer;transition:background .2s;');
   var parti = x.nome.split(' ');
   var av = el('span', 'flex:0 0 30px;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:1px solid #B6FF3B;color:#B6FF3B;font:700 12px ' + CIN + ';box-shadow:0 0 6px rgba(182,255,59,.35);', (parti[0].charAt(0) + (parti.length === 1 ? '' : parti[parti.length - 1].charAt(0))).toUpperCase());
   var nm = el('span', 'flex:1;min-width:0;display:block;', '');
   nm.appendChild(el('span', 'display:block;font:16px Georgia,serif;color:#F2E6D6;', parti[0]));
   if (parti.length !== 1) { nm.appendChild(el('span', 'display:block;font:11px ' + CIN + ';letter-spacing:2px;color:' + GRIGIO + ';', parti.slice(1).join(' ').toUpperCase())); }
   b.appendChild(av); b.appendChild(nm); b.appendChild(el('span', 'color:' + GRIGIO + ';font-size:18px;', '\u203a'));
   b.onmouseenter = function () { b.style.background = 'rgba(182,255,59,.08)'; };
   b.onmouseleave = function () { b.style.background = 'transparent'; };
   b.onclick = function () { scheda(x); };
   corpo.appendChild(b); n++;
  });
  if (n === 0) { corpo.appendChild(el('div', 'color:' + GRIGIO + ';text-align:center;padding:10px 0;font-style:italic;', 'Nessuna scheda con questo nome')); }
 }

 function box(sc, h) { var r = null, l = sc.querySelectorAll('.nfsc-box'); for (var i = 0; i !== l.length; i++) { if (tx(l[i].querySelector('h4')).indexOf(h) === 0) { r = l[i]; } } return r; }
 function sez(sc, h) { var r = null, l = sc.querySelectorAll('.nfsc-sec'); for (var i = 0; i !== l.length; i++) { if (tx(l[i].querySelector('h3')) === h) { r = l[i]; } } return r; }
 function dopo(p) { var b = p ? p.querySelector('b') : null; return tx(p).slice(tx(b).length).trim(); }
 function vuoto(s) { return !s || s.charAt(0) === '['; }
 function titolo(t) { return el('div', 'font:700 11px ' + CIN + ';letter-spacing:3px;color:' + ORO + ';margin:16px 0 8px;', t); }
 function voci(sc, h, wrap) {
  var s = sez(sc, h), n = 0;
  wrap.appendChild(titolo(h.toUpperCase()));
  if (s) {
   var l = s.querySelectorAll('li');
   for (var i = 0; i !== l.length; i++) {
    var nb = tx(l[i].querySelector('b'));
    if (vuoto(nb)) { continue; }
    var c = el('div', 'background:' + CARTA + ';border:1px solid ' + BORDO + ';border-radius:6px;padding:8px 12px;margin-bottom:6px;');
    c.appendChild(el('div', 'font-size:15px;color:#F2E6D6;', nb));
    var r = dopo(l[i]); if (r) { c.appendChild(el('div', 'font-size:13px;line-height:1.45;color:#cfc4b8;margin-top:2px;', r)); }
    wrap.appendChild(c); n++;
   }
  }
  if (n === 0) { wrap.appendChild(el('div', 'font-size:13px;color:' + GRIGIO + ';', 'nessuno')); }
 }
 function disegna(x, sc) {
  corpo.textContent = '';
  var torna = el('button', 'min-height:36px;padding:0 12px;margin-bottom:12px;border:1px solid ' + BORDO + ';border-radius:18px;background:transparent;color:' + ORO + ';font:13px Georgia,serif;cursor:pointer;', '\u2190 tutte le schede');
  torna.type = 'button'; torna.onclick = elenco; corpo.appendChild(torna);
  if (!sc) { corpo.appendChild(el('div', 'color:' + GRIGIO + ';', 'In questo topic non trovo una scheda.')); return; }
  var nome = tx(sc.querySelector('.nfsc-name'));
  corpo.appendChild(el('div', 'font:700 20px ' + CIN + ';letter-spacing:1px;color:#F2E6D6;', vuoto(nome) ? x.nome : nome));
  var info = [], fz = box(sc, 'Fazione');
  if (fz) { var ps = fz.querySelectorAll('p'); if (ps.length === 1) { info.push(tx(ps[0].querySelector('span')) || dopo(ps[0])); } }
  ['Via', 'Rango'].forEach(function (h) { var b = box(sc, h); if (b) { var v = dopo(b.querySelector('p')); if (!vuoto(v)) { info.push(v); } } });
  if (info.length) { corpo.appendChild(el('div', 'font-size:13px;color:' + GRIGIO + ';margin-top:2px;', info.join(' \u00b7 '))); }
  corpo.appendChild(titolo('CARATTERISTICHE'));
  var st = sc.querySelectorAll('.nfsc-stats div');
  for (var i = 0; i !== st.length; i++) {
   var v = parseInt(tx(st[i].querySelector('b')), 10) || 0;
   var r = el('div', 'display:flex;align-items:center;gap:10px;padding:6px 2px;border-bottom:1px solid ' + BORDO + ';');
   r.appendChild(el('span', 'width:20px;text-align:center;color:#E5197E;', tx(st[i].querySelector('i'))));
   r.appendChild(el('span', 'flex:1;font:600 12px ' + CIN + ';letter-spacing:1px;', tx(st[i].querySelector('span')).toUpperCase()));
   r.appendChild(el('span', 'font:700 16px ' + CIN + ';color:#F2E6D6;width:34px;text-align:right;', String(v)));
   r.appendChild(el('span', 'font:600 13px ' + CIN + ';color:#B6FF3B;width:42px;text-align:right;', '+' + fascia(v)));
   corpo.appendChild(r);
  }
  corpo.appendChild(el('div', 'font-size:12px;font-style:italic;color:' + GRIGIO + ';margin-top:6px;', 'In verde la fascia da sommare al d100'));
  voci(sc, 'Poteri', corpo);
  voci(sc, 'Debolezze', corpo);
  var a = el('a', 'display:inline-block;margin-top:14px;font-size:13px;color:' + ORO + ';', 'Apri la scheda intera \u2192');
  a.href = '/?t=' + x.id; a.target = '_blank'; a.rel = 'noopener';
  corpo.appendChild(a);
  corpo.scrollTop = 0;
 }
 function scheda(x) {
  if (CACHE[x.id]) { disegna(x, CACHE[x.id]); return; }
  corpo.textContent = ''; corpo.appendChild(el('div', 'color:' + GRIGIO + ';text-align:center;padding:10px 0;', 'Apro la scheda di ' + x.nome + '\u2026'));
  leggi('/?t=' + x.id).then(function (d) { var sc = d ? d.querySelector('.nfsc') : null; if (sc) { CACHE[x.id] = sc; } disegna(x, sc); });
 }
 function apri() { aperto = true; pan.style.display = 'flex'; bott.setAttribute('aria-expanded', 'true'); cerca.value = ''; elenco(); cerca.focus(); carica().then(function () { if (aperto) { elenco(); } }); }
 function chiudiPan() { aperto = false; pan.style.display = 'none'; bott.setAttribute('aria-expanded', 'false'); bott.focus(); }
 bott.onclick = function () { if (aperto) { chiudiPan(); } else { apri(); } };
 chiudi.onclick = chiudiPan;
 cerca.oninput = elenco;
 document.addEventListener('keydown', function (e) { if (aperto) { if (e.key === 'Escape') { chiudiPan(); } } });
 function monta() {
  document.body.appendChild(bott); document.body.appendChild(pan);
  function posto() { var r = document.getElementById('nf-regole'); if (r) { if (r.offsetWidth) { bott.style.left = (r.offsetLeft + r.offsetWidth + 10) + 'px'; } } }
  setTimeout(posto, 50); window.addEventListener('load', posto);
 }
 if (document.body) { monta(); } else { document.addEventListener('DOMContentLoaded', monta); }
})();

/* ===== Personaggi in vetrina ===== */
(function () {
 var box = document.querySelector('.nf-vetrina');
 if (!box) { return; }
 /* ===== da modificare: dove stanno le schede, parole dei topic da saltare, quanti volti (0 = tutti), secondi tra un cambio e l'altro ===== */
 var SEZIONI = ['65121286'];
 var SALTA = ['regolamento', 'modello', 'leggere', 'prestavolt', 'elenco', 'importante', 'annuncio', 'info', 'dark mode', 'forumfree', 'app ', 'guida', 'tutorial'];
 var QUANTI = 0, SECONDI = 7;
 /* le coppie da mostrare vicine: basta un nome a testa, come compare nella scheda */
 var COPPIE = [['Nazir', 'Kovu'], ['Perseus', 'Noah'], ['Ezekiel', 'Leander'], ['Jaanus', 'Helena'], ['Lucien', 'Caspian'], ['Hyde', 'Victor'], ['Kieran', 'Caleb'], ['Odile', 'James'], ['Hansel', 'Matthew'], ['Cosmo', 'Ravi']];
 /* ===== fine della parte da modificare ===== */
 function imp(c) { return String(c).split(';').map(function (x) { x = x.trim(); if (!x) { return ''; } return x.indexOf('!important') === -1 ? x + ' !important' : x; }).filter(function (x) { return x.length !== 0; }).join(';'); }
 function el(t, css, testo) { var e = document.createElement(t); if (css) { e.style.cssText = imp(css); } if (testo) { e.textContent = testo; } return e; }
 function tx(e) { return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
 function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }
 function vuoto(s) { return !s || s.charAt(0) === '['; }
 function giorno() { return Reflect.construct(Date, [Date.now()]).toLocaleDateString('en-CA', { timeZone: 'Europe/Rome' }); }
 function leggi(u) {
  return fetch(u, { credentials: 'same-origin' }).then(function (r) {
   var c = (r.headers.get('content-type') || '').toLowerCase(), cs = c.indexOf('charset=') !== -1 ? c.split('charset=')[1].split(';')[0] : 'utf-8';
   return r.arrayBuffer().then(function (b) {
    var t; try { t = Reflect.construct(TextDecoder, [cs]).decode(b); } catch (e) { t = Reflect.construct(TextDecoder, ['utf-8']).decode(b); }
    return Reflect.construct(DOMParser, []).parseFromString(t, 'text/html');
   });
  }).catch(function () { return null; });
 }

 function parole(n) { return norm(n).split(/[^a-z0-9]+/).filter(function (x) { return x.length !== 0; }); }
 function ordina(T) {
  var r = seme(giorno()), usati = {}, unita = [], soli = [];
  function trova(nome) { var k = norm(nome), f = -1; T.forEach(function (p, i) { if (f === -1) { if (!usati[i]) { if (parole(p.nome).indexOf(k) !== -1) { f = i; } } } }); return f; }
  COPPIE.forEach(function (c) { var a = trova(c[0]); if (a === -1) { return; } usati[a] = 1; var b = trova(c[1]); if (b === -1) { delete usati[a]; return; } usati[b] = 1; unita.push([T[a], T[b]]); });
  T.forEach(function (p, i) { if (!usati[i]) { soli.push(p); } });
  for (var i = soli.length - 1; i !== 0 && i !== -1; i--) { var j = Math.floor(r() * (i + 1)), x = soli[i]; soli[i] = soli[j]; soli[j] = x; }
  for (var k = 0; Math.sign(soli.length - k) === 1; k = k + 2) { unita.push(soli.slice(k, k + 2)); }
  for (var q = unita.length - 1; q !== 0 && q !== -1; q--) { var w = Math.floor(r() * (q + 1)), y = unita[q]; unita[q] = unita[w]; unita[w] = y; }
  var dispari = unita.filter(function (u) { return u.length === 1; }), pari = unita.filter(function (u) { return u.length !== 1; });
  var L = []; pari.concat(dispari).forEach(function (u) { u.forEach(function (p) { L.push(p); }); }); return L;
 }
 function seme(s) { var n = 7; for (var i = 0; i !== s.length; i++) { n = (n * 31 + s.charCodeAt(i)) % 2147483647; } return function () { n = (n * 16807) % 2147483647; return n / 2147483647; }; }

 box.textContent = '';
 box.style.cssText = imp('display:block;width:100%;margin:0;box-sizing:border-box;padding:12px 12px 10px;text-align:center;');
 box.appendChild(el('div', 'font:500 10px Cinzel,Georgia,serif;letter-spacing:.45em;color:#E5197E;text-shadow:0 0 8px rgba(229,25,126,.5);margin:0 0 10px;', 'THE FACES OF NEW ORLEANS'));
 var scena = el('div', 'display:grid;grid-template-columns:repeat(2,minmax(0,140px));justify-content:center;gap:12px;margin:0;transition:opacity .6s ease;');
 box.appendChild(scena);
 var punti = el('div', 'display:flex;justify-content:center;gap:8px;margin:12px 0 0;');
 box.appendChild(punti);
 scena.appendChild(el('div', 'grid-column:1 / -1;font:italic 15px Georgia,serif;color:#a08a96;padding:30px 0;', 'Le luci si accendono\u2026'));

 function stretto() { return window.innerWidth === Math.min(window.innerWidth, 560); }
 function carta(p) {
  var a = el('a', 'display:flex;flex-direction:column;align-items:center;gap:3px;margin:0;text-decoration:none;color:#E8DCCB;');
  a.href = '/?t=' + p.id;
  var f = el('div', 'width:100%;aspect-ratio:3 / 4;margin:0;border:1px solid rgba(201,163,94,.45);background:#000 center top / cover no-repeat;box-shadow:0 8px 20px rgba(0,0,0,.55);filter:saturate(1.05);transition:filter .4s ease,border-color .4s ease;');
  f.style.setProperty('background-image', 'url(' + JSON.stringify(p.gif) + ')', 'important');
  a.appendChild(f);
  a.appendChild(el('div', 'font:italic 600 16px/1.15 \x27Cormorant Garamond\x27,Georgia,serif;color:#D4AF6A;margin:4px 0 0;', p.nome));
  if (p.lavoro) { a.appendChild(el('div', 'font:12px/1.3 Georgia,serif;color:#cfc4b8;margin:0;', p.lavoro)); }
  if (p.fazione) { a.appendChild(el('div', 'font:500 9px Cinzel,Georgia,serif;letter-spacing:.25em;text-transform:uppercase;color:' + (p.col || '#a08a96') + ';margin:0;', p.fazione)); }
  a.onmouseenter = function () { f.style.setProperty('border-color', '#E5197E', 'important'); };
  a.onmouseleave = function () { f.style.setProperty('border-color', 'rgba(201,163,94,.45)', 'important'); };
  return a;
 }
 function avvia(L) {
  if (L.length === 0) { scena.textContent = ''; scena.appendChild(el('div', 'grid-column:1 / -1;font:italic 15px Georgia,serif;color:#a08a96;padding:30px 0;', 'Stanotte la citt\u00e0 \u00e8 vuota')); return; }
  var pos = 0, fermo = false;
  function passo() { return stretto() ? 2 : 6; }
  function mostra() {
   var n = passo(); scena.style.setProperty('grid-template-columns', 'repeat(' + n + ',minmax(0,140px))', 'important');
   scena.textContent = '';
   for (var i = 0; i !== Math.min(n, L.length - pos); i++) { scena.appendChild(carta(L[pos + i])); }
   punti.textContent = '';
   var tot = Math.ceil(L.length / n);
   for (var j = 0; j !== tot; j++) {
    var d = el('span', 'width:7px;height:7px;border-radius:50%;margin:0;cursor:pointer;background:' + (Math.floor(pos / n) === j ? '#E5197E;box-shadow:0 0 6px #E5197E' : '#3a1f2c') + ';');
    (function (k) { d.onclick = function () { pos = k * passo(); cambia(); }; })(j);
    punti.appendChild(d);
   }
  }
  function cambia() { scena.style.setProperty('opacity', '0', 'important'); setTimeout(function () { mostra(); scena.style.setProperty('opacity', '1', 'important'); }, 600); }
  mostra();
  if (L.length === Math.min(L.length, passo())) { return; }
  box.onmouseenter = function () { fermo = true; };
  box.onmouseleave = function () { fermo = false; };
  setInterval(function () { if (fermo) { return; } if (document.hidden) { return; } pos = (pos + passo()) % L.length; if (pos % passo() !== 0) { pos = 0; } cambia(); }, SECONDI * 1000);
 }

 var chiave = 'nf-vetrina4-' + giorno(), salvati = null;
 try { salvati = JSON.parse(sessionStorage.getItem(chiave) || 'null'); } catch (e) { salvati = null; }
 if (salvati) { avvia(salvati); return; }
 Promise.all(SEZIONI.map(function (f) { return leggi('/?f=' + f); })).then(function (docs) {
  var visti = {}, C = [];
  docs.forEach(function (d) {
   if (!d) { return; }
   var a = d.querySelectorAll('a[href*=\x27t=\x27]');
   for (var i = 0; i !== a.length; i++) {
    var h = a[i].getAttribute('href') || '', m = /[?]t=(\d+)/.exec(h), t = tx(a[i]);
    if (!m) { continue; } if (h.indexOf('st=') !== -1) { continue; } if (h.indexOf('view=') !== -1) { continue; }
    if (t.length === Math.min(t.length, 2)) { continue; } if (visti[m[1]]) { continue; }
    var n = norm(t), salta = false; SALTA.forEach(function (s) { if (n.indexOf(s) !== -1) { salta = true; } });
    if (salta) { continue; }
    visti[m[1]] = true; C.push({ id: m[1], nome: t });
   }
  });
  var prova = QUANTI === 0 ? C : C.slice(0, QUANTI + 4);
  return Promise.all(prova.map(function (p) { return leggi('/?t=' + p.id).then(function (d) {
   var sc = d ? d.querySelector('.nfsc') : null; if (!sc) { return null; }
   var img = sc.querySelector('.nfsc-polaroid img'); if (!img) { return null; }
   var nome = tx(sc.querySelector('.nfsc-name')), lav = '', faz = '', col = '';
   var pp = sc.querySelectorAll('.nfsc-paper');
   for (var k = 0; k !== pp.length; k++) { if (tx(pp[k].querySelector('h5')) === 'Professione') { lav = tx(pp[k].querySelector('p')).split('\u00b7')[0].trim(); } }
   var bx = sc.querySelectorAll('.nfsc-box');
   for (var q = 0; q !== bx.length; q++) { if (tx(bx[q].querySelector('h4')).indexOf('Fazione') === 0) { var ps = bx[q].querySelectorAll('p'); if (ps.length === 1) { var sp = ps[0].querySelector('span'); faz = tx(sp); col = sp ? (sp.getAttribute('style') || '').replace(/.*color:\s*([#a-z0-9]+).*/i, '$1') : ''; } } }
   return { id: p.id, nome: vuoto(nome) ? p.nome : nome, gif: img.getAttribute('src'), lavoro: vuoto(lav) ? '' : lav, fazione: vuoto(faz) ? '' : faz, col: /^#[0-9a-f]{3,8}$/i.test(col) ? col : '' };
  }); })).then(function (R) {
   var L = ordina(R.filter(function (x) { return x; })); if (QUANTI !== 0) { L = L.slice(0, QUANTI); }
   try { sessionStorage.setItem(chiave, JSON.stringify(L)); } catch (e) {}
   avvia(L);
  });
 });
})();

/* ===== Mappa della citta ===== */
(function () {
 var box = document.querySelector('.nf-mappa');
 if (!box) { return; }
 /* ===== da modificare: i luoghi della mappa ['nome', 'tipo', 'quartiere', 'link', 'riga', x, y, 'colore della fazione']
    tipi: locale, luogo, cimitero, fazione - x e y vanno da 0 a 1000 e da 0 a 640 ===== */
 var LUOGHI = [
  ['Caf\u00e9 Lune', 'locale', 'French Quarter \u00b7 Decatur Street', '/?t=81240068', 'Aperto giorno e notte, beignets, caf\u00e9 au lait e Mama Babette che sa tutto di tutti', 640, 395],
  ['Hotel Belladonna', 'locale', 'French Quarter \u00b7 Royal Street', '/?t=81240108', 'Reception aperta giorno e notte, il Bar S\u00e9raphine dalle 18', 560, 360],
  ['Le Masque Rouge', 'locale', 'French Quarter \u00b7 un vicolo dietro Bourbon Street', '/?t=81240001', 'Dalle 23 alle 5, solo con la maschera ( e la parola d\u2019ordine giusta)', 505, 330],
  ['The Velvet Saint', 'locale', 'French Quarter \u00b7 Bourbon Street', '/?t=81239953', 'Dalle 18 all\u2019alba, musica dal vivo e Delphine che canta', 545, 300],
  ['Ink \u0026 Bones', 'locale', 'French Quarter \u00b7 Lower Decatur Street', '/?t=81240483', 'Lo studio di Rosalie, che il 2 novembre non tatua mai', 685, 360],
  ['Libreria Pirate\u2019s Alley', 'locale', 'French Quarter \u00b7 Pirate\u2019s Alley', '/?t=81242082', 'Lucien e la stanza chiusa, da cui i libri tornano sempre', 590, 330],
  ['Teatro Sainte-C\u00e9cile', 'locale', 'French Quarter', '/?t=81240028', 'Il palco numero 5 \u00e8 ancora prenotato, dal 1891', 460, 370],
  ['Commander\u2019s Table', 'locale', 'Garden District \u00b7 Washington Avenue', '/?t=81242103', 'Cena dalle 19 alle 23, giacca richiesta, e il tavolo 13 sempre prenotato', 300, 455],
  ['The Blue Bayou', 'locale', 'Marigny \u00b7 Frenchmen Street', '/?t=81244400', 'Jazz dal vivo ogni sera, dalle 20 all\u2019alba', 715, 300],
  ['The Rusty Anchor', 'locale', 'Lower Ninth Ward \u00b7 lungo il canale', '/?t=81255260', 'Big Lou, solo contanti, aperto quando la luce \u00e8 accesa', 860, 350],
  ['Thibodeaux Pawn \u0026 Loan', 'locale', 'Mid-City', '/?t=81240096', 'Il banco dei pegni di Earl, dove finisce tutto quello che nessuno ritira', 360, 250],
  ['Botanica Marie', 'locale', 'Trem\u00e9', '/?t=81244553', 'Gris-gris, candele e polvere di cimitero, dai Toussaint', 470, 250],
  ['Pit', 'locale', 'Lower Ninth Ward', '/?t=81255356', 'La fossa dei combattimenti, Tooth e le scommesse', 920, 300],
  ['Jackson Square', 'luogo', 'French Quarter', '/?t=81240484', 'Tarocchi, musicisti di strada e la donna d\u2019argento', 615, 365],
  ['Cattedrale di St. Louis', 'luogo', 'French Quarter \u00b7 Jackson Square', '/?t=81258727', 'P\u00e8re Gilbert, Aurore all\u2019organo e il registro dei rifugi', 605, 335],
  ['Ottavo Distretto', 'luogo', 'French Quarter \u00b7 Royal Street', '/?t=81257351', 'La polizia del Quarter, il sergente Pruitt e la detective Vall\u00e9e', 530, 390],
  ['Congo Square', 'luogo', 'Trem\u00e9', '/?t=81244417', 'I tamburi della domenica, e quelli che suonano da soli', 440, 300],
  ['Tulane', 'luogo', 'Uptown', '/?t=81257355', 'L\u2019universit\u00e0, gli archivi e il professor Delmas', 170, 430],
  ['Ochsner', 'luogo', 'Jefferson Highway', '/?t=81257342', 'L\u2019ospedale, i turni di notte e la banca del sangue', 95, 475],
  ['Lower Ninth Ward', 'luogo', 'Lower Ninth Ward', '/?t=81255369', 'Case vuote dall\u2019uragano, e diciassette gradini nel campo d\u2019erba', 900, 380],
  ['Bayou', 'luogo', 'verso Honey Island', '/?t=81257333', 'Il molo di Odette, il feu follet e il mostro di Honey Island', 955, 140],
  ['Cimitero di Lafayette n. 1', 'cimitero', 'Garden District', '/?t=81242093', 'Le tombe imbiancate da Cl\u00e9ment, e quelle che si aprono da sole', 345, 420],
  ['Cimitero di St. Louis n. 1', 'cimitero', 'Trem\u00e9 \u00b7 Basin Street', '/?t=81244891', 'La tomba di Marie Laveau, e nemmeno una tomba aperta', 480, 330],
  ['Maison Sans-Soleil', 'fazione', 'Esplanade Avenue', '/?t=81257357', 'Vampiri \u00b7 la corte del Principe, con le imposte sempre chiuse', 545, 215, '#D04A5C'],
  ['Les Sept Chandelles', 'fazione', 'Algiers Point', '/?t=81257514', 'Streghe \u00b7 sull\u2019altra sponda del fiume, tra le casette vittoriane e i portici con le sedie a dondolo', 660, 520, '#B394DA'],
  ['Le Vieux Camp', 'fazione', 'palude di Manchac', '/?t=81257986', 'Lupi Mannari \u00b7 tra cipressi morti e acqua nera, ci si arriva solo in barca o a piedi', 50, 135, '#D2A36E'],
  ['Garage Delacroix', 'fazione', 'Bywater', '/?t=81258005', 'Cacciatori \u00b7 il garage dei Delacroix', 790, 395, '#9CB894'],
  ['Crossroads Motel', 'fazione', 'Airline Highway', '/?t=81258030', 'Demoni \u00b7 l\u2019insegna che non si spegne mai, e la stanza 6', 120, 255, '#E2703F'],
  ['Le Ch\u00eane qui Chante', 'fazione', 'City Park', '/?t=81257524', 'Celestiali \u00b7 tra le querce secolari di City Park', 430, 150, '#A4D0E4']
 ];
 /* ===== fine della parte da modificare ===== */
 var TIPI = { locale: ['Locali', '\u266b', '#D4AF6A'], luogo: ['Luoghi', '\u25c6', '#B6FF3B'], cimitero: ['Cimiteri', '\u271d', '#cfc4b8'], fazione: ['Fazioni', '\u2726', '#E5197E'] };
 function imp(c) { return String(c).split(';').map(function (x) { x = x.trim(); if (!x) { return ''; } return x.indexOf('!important') === -1 ? x + ' !important' : x; }).filter(function (x) { return x.length !== 0; }).join(';'); }
 function el(t, css, testo) { var b = t === 'button', e = document.createElement(b ? 'div' : t); if (b) { e.setAttribute('role', 'button'); e.tabIndex = 0; e.addEventListener('keydown', function (k) { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); e.click(); } }); } if (css) { e.style.cssText = imp((b ? 'display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;user-select:none;cursor:pointer;' : '') + css); } if (testo) { e.textContent = testo; } return e; }
 function col(p) { return p[7] || TIPI[p[1]][2]; }

 var filtro = 'tutti', scelto = -1;
 box.textContent = '';
 box.style.cssText = imp('display:block;max-width:900px;margin:18px auto;box-sizing:border-box;padding:20px 18px 18px;background:linear-gradient(180deg,#1f0e16,#140a0f);border:1px solid #6c2945;box-shadow:inset 0 0 0 1px rgba(201,163,94,.12),0 8px 22px rgba(0,0,0,.5);font-family:Georgia,serif;color:#E8DCCB;text-align:center;');
 box.appendChild(el('div', 'font:500 11px Cinzel,Georgia,serif;letter-spacing:.35em;color:#D4AF6A;', '\u2726 THE NIGHTFALL SOCIETY \u2726'));
 box.appendChild(el('div', 'font:400 46px/1.05 \x27Pirata One\x27,Georgia,serif;color:#ffd6ea;text-shadow:0 0 8px #E5197E,0 0 18px rgba(229,25,126,.55);margin:4px 0 0;', 'New Orleans'));
 box.appendChild(el('div', 'font:italic 18px \x27Cormorant Garamond\x27,Georgia,serif;color:#cfc4b8;margin:0 0 14px;', 'every street has a secret'));
 var filtri = el('div', 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 14px;');
 box.appendChild(filtri);
 var tela = el('div', 'position:relative;width:100%;margin:0;border:1px solid rgba(201,163,94,.45);border-radius:6px;overflow:hidden;background:#0d0a0c;');
 box.appendChild(tela);
 var leg = el('div', 'display:flex;flex-wrap:wrap;gap:6px 16px;justify-content:center;margin:12px 0 0;font:13px Georgia,serif;color:#cfc4b8;');
 box.appendChild(leg);
 var elenco = el('div', 'display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:12px 0 0;');
 box.appendChild(elenco);
 var scheda = el('div', 'display:none;margin:14px 0 0;padding:14px 16px;border:1px solid rgba(201,163,94,.5);border-radius:6px;background:rgba(0,0,0,.3);text-align:left;');
 box.appendChild(scheda);

 var NS = 'http://www.w3.org/2000/svg';
 function sv(t, a) { var e = document.createElementNS(NS, t); for (var k in a) { e.setAttribute(k, a[k]); } return e; }
 var svg = sv('svg', { viewBox: '0 0 1000 640', preserveAspectRatio: 'xMidYMid meet' });
 svg.style.cssText = imp('display:block;width:100%;height:auto;');
 var defs = sv('defs', {});
 var pat = sv('pattern', { id: 'nfm-trama', width: '26', height: '26', patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' });
 pat.appendChild(sv('rect', { width: '26', height: '26', fill: '#120c0f' }));
 pat.appendChild(sv('rect', { width: '13', height: '13', fill: '#17101a' }));
 pat.appendChild(sv('path', { d: 'M0 0 H26 M0 0 V26', stroke: '#2a1c22', 'stroke-width': '1' }));
 defs.appendChild(pat);
 svg.appendChild(defs);
 svg.appendChild(sv('rect', { width: '1000', height: '640', fill: 'url(#nfm-trama)' }));
 [['M0,250 L1000,180', 1], ['M0,330 L1000,300', 1], ['M120,90 L300,600', 1], ['M380,90 L430,560', 1], ['M560,90 L470,470', 1], ['M700,140 L840,560', 1], ['M260,480 L620,330', 1]].forEach(function (s) { svg.appendChild(sv('path', { d: s[0], stroke: '#5a4630', 'stroke-width': '1.2', opacity: '.55', fill: 'none' })); });
 svg.appendChild(sv('path', { d: 'M0,0 H1000 V70 C820,110 640,70 470,95 C300,120 150,85 0,105 Z', fill: '#10232c', stroke: '#8a6a3a', 'stroke-width': '1.5' }));
 svg.appendChild(sv('path', { d: 'M0,520 C140,600 300,610 410,520 C500,445 560,425 640,455 C720,485 700,590 800,575 C890,560 930,455 1000,430', fill: 'none', stroke: '#8a6a3a', 'stroke-width': '46', 'stroke-linecap': 'round' }));
 svg.appendChild(sv('path', { d: 'M0,520 C140,600 300,610 410,520 C500,445 560,425 640,455 C720,485 700,590 800,575 C890,560 930,455 1000,430', fill: 'none', stroke: '#10232c', 'stroke-width': '42', 'stroke-linecap': 'round' }));
 svg.appendChild(sv('path', { d: 'M830,250 L845,470', stroke: '#10232c', 'stroke-width': '9', fill: 'none' }));
 [['LAKE PONTCHARTRAIN', 500, 42], ['MISSISSIPPI', 210, 600], ['FRENCH QUARTER', 575, 420], ['MARIGNY', 715, 330], ['TREM\u00c9', 455, 275], ['GARDEN DISTRICT', 320, 485], ['UPTOWN', 170, 400], ['MID-CITY', 340, 225], ['CITY PARK', 430, 180], ['ESPLANADE AVE', 590, 240], ['BYWATER', 790, 425], ['LOWER NINTH', 905, 410], ['ALGIERS POINT', 660, 555], ['AIRLINE HWY', 120, 225], ['\u2190 MANCHAC', 70, 165], ['HONEY ISLAND \u2192', 935, 170]].forEach(function (l) {
  var t = sv('text', { x: l[1], y: l[2], 'text-anchor': 'middle', fill: '#c9a35e', opacity: '.75' }); t.style.cssText = imp('font:600 11px Cinzel,Georgia,serif;letter-spacing:2px;'); t.textContent = l[0]; svg.appendChild(t);
 });
 var g = sv('g', { transform: 'translate(950,560)', fill: 'none', stroke: '#c9a35e', opacity: '.8' });
 g.appendChild(sv('path', { d: 'M0,-28 L5,0 L0,28 L-5,0 Z', fill: '#c9a35e' }));
 g.appendChild(sv('circle', { r: '16' }));
 var n = sv('text', { y: '-34', 'text-anchor': 'middle', fill: '#c9a35e', stroke: 'none' }); n.style.cssText = imp('font:600 11px Cinzel,Georgia,serif;'); n.textContent = 'N'; g.appendChild(n);
 svg.appendChild(g);
 tela.appendChild(svg);

 var PIN = [], CHIP = [];
 LUOGHI.forEach(function (p, i) {
  var c = col(p);
  var b = el('button', 'position:absolute;left:' + (p[5] / 10) + '%;top:' + (p[6] / 6.4) + '%;width:30px;height:30px;margin:-15px 0 0 -15px;padding:0;border-radius:50%;border:2px solid ' + c + ';background:rgba(13,10,12,.92);color:' + c + ';font:15px/1 Georgia,serif;box-shadow:0 0 8px rgba(0,0,0,.8);transition:transform .2s,box-shadow .2s;z-index:2;', TIPI[p[1]][1]);
  b.title = p[0]; b.setAttribute('aria-label', p[0]);
  b.onclick = function () { scegli(i); };
  tela.appendChild(b); PIN.push(b);
  var ch = el('button', 'padding:3px 10px;border-radius:99px;border:1px solid rgba(201,163,94,.35);background:transparent;color:#cfc4b8;font:12px Georgia,serif;', p[0]);
  ch.onclick = function () { scegli(i); };
  elenco.appendChild(ch); CHIP.push(ch);
 });
 function scegli(i) {
  scelto = i; var p = LUOGHI[i], c = col(p);
  PIN.forEach(function (b, k) { var on = k === i; b.style.setProperty('transform', on ? 'scale(1.35)' : 'scale(1)', 'important'); b.style.setProperty('box-shadow', on ? '0 0 14px ' + col(LUOGHI[k]) + ',0 0 0 4px rgba(13,10,12,.8)' : '0 0 8px rgba(0,0,0,.8)', 'important'); b.style.setProperty('z-index', on ? '3' : '2', 'important'); });
  CHIP.forEach(function (b, k) { b.style.setProperty('border-color', k === i ? c : 'rgba(201,163,94,.35)', 'important'); b.style.setProperty('color', k === i ? '#F2E6D6' : '#cfc4b8', 'important'); });
  scheda.textContent = ''; scheda.style.setProperty('display', 'block', 'important'); scheda.style.setProperty('border-color', c, 'important');
  scheda.appendChild(el('div', 'font:500 10px Cinzel,Georgia,serif;letter-spacing:.2em;text-transform:uppercase;color:#a08a96;', p[2] + ' \u00b7 ' + ({ locale: 'Locale', luogo: 'Luogo della citt\u00e0', cimitero: 'Cimitero', fazione: 'Sede di fazione' })[p[1]]));
  scheda.appendChild(el('div', 'font:600 26px/1.15 \x27Cormorant Garamond\x27,Georgia,serif;color:' + (p[1] === 'fazione' ? c : '#D4AF6A') + ';margin:4px 0;', p[0]));
  scheda.appendChild(el('div', 'font:16px/1.5 Georgia,serif;color:#E8DCCB;', p[4]));
  if (p[1] === 'fazione') { scheda.appendChild(el('div', 'font:italic 13px Georgia,serif;color:#a08a96;margin:6px 0 0;', 'Territorio di fazione: gli altri entrano solo su invito, in role')); }
  var a = el('a', 'display:inline-block;margin:10px 0 0;font:600 11px Cinzel,Georgia,serif;letter-spacing:.15em;color:#B6FF3B;text-decoration:none;', 'VAI AL TOPIC \u2192'); a.href = p[3];
  scheda.appendChild(a);
 }
 function filtra(f) {
  filtro = f;
  Array.prototype.forEach.call(filtri.children, function (b) { var on = b.getAttribute('data-f') === f; b.style.setProperty('background', on ? '#E5197E' : 'transparent', 'important'); b.style.setProperty('color', on ? '#0A0809' : '#ffd6ea', 'important'); b.style.setProperty('box-shadow', on ? '0 0 10px rgba(229,25,126,.7)' : 'none', 'important'); });
  LUOGHI.forEach(function (p, i) { var v = f === 'tutti' || p[1] === f; PIN[i].style.setProperty('display', v ? 'inline-flex' : 'none', 'important'); CHIP[i].style.setProperty('display', v ? 'inline-flex' : 'none', 'important'); });
  if (scelto !== -1) { if (f !== 'tutti') { if (LUOGHI[scelto][1] !== f) { scelto = -1; scheda.style.setProperty('display', 'none', 'important'); } } }
 }
 [['tutti', 'Tutti']].concat(Object.keys(TIPI).map(function (k) { return [k, TIPI[k][0]]; })).forEach(function (f) {
  var b = el('button', 'padding:5px 16px;border-radius:99px;border:1px solid #E5197E;background:transparent;color:#ffd6ea;font:600 11px Cinzel,Georgia,serif;letter-spacing:.15em;text-transform:uppercase;', f[1]);
  b.setAttribute('data-f', f[0]); b.onclick = function () { filtra(f[0]); }; filtri.appendChild(b);
 });
 Object.keys(TIPI).forEach(function (k) { var s = el('span', 'display:inline-flex;align-items:center;gap:6px;'); s.appendChild(el('span', 'color:' + TIPI[k][2] + ';', TIPI[k][1])); s.appendChild(document.createTextNode(TIPI[k][0])); leg.appendChild(s); });
 function misura() { var w = tela.offsetWidth || 900, z = w === Math.min(w, 520) ? 18 : 30; PIN.forEach(function (p) { p.style.setProperty('width', z + 'px', 'important'); p.style.setProperty('height', z + 'px', 'important'); p.style.setProperty('margin', (-z / 2) + 'px 0 0 ' + (-z / 2) + 'px', 'important'); p.style.setProperty('font-size', (z === 18 ? 10 : 15) + 'px', 'important'); p.style.setProperty('border-width', (z === 18 ? 1 : 2) + 'px', 'important'); }); }
 filtra('tutti'); misura(); window.addEventListener('resize', misura);
})();

/* ===== Medaglie e badge ===== */
(function () {
 var righe = document.querySelectorAll('.nf-medaglie, .nf-badge');
 if (righe.length === 0) { return; }
 /* ===== da modificare: medaglie ['Nome', 'icona', 'come si ottiene'] (l'ultima colonna 's' = medaglia di stagione) e badge ['Nome', 'icona', 'frase', 'colore'] ===== */
 var MEDAGLIE = [
  ['First Home', 'chiave', 'Ha una casa tutta sua, in affitto o di propriet\u00e0'],
  ['First Full Moon', 'luna', 'Ha giocato una role nella notte di luna piena'],
  ['First Pact', 'pergamena', 'Ha registrato il suo primo patto o giuramento'],
  ['Till Death', 'cuore', 'Un legame d\u2019amore giocato e confermato da tutti e due i player'],
  ['First Blood', 'spade', 'Ha vinto il suo primo scontro con i dadi'],
  ['One Year', 'torta', 'Un anno intero a New Orleans'],
  ['Grave Survivor', 'teschio', '\u00c8 sopravvissuto a una ferita mortale'],
  ['Hell \u0026 Back', 'fiamma', '\u00c8 uscito da una maledizione o da un patto d\u2019anima'],
  ['Urban Legend', 'corona', '\u00c8 finito tre volte alla radio, nella Gazette'],
  ['Whitewashed Graves', 'stella', 'Season I \u00b7 ha giocato la stagione delle tombe aperte', 's']
 ];
 var BADGE = [
  ['Moon Child', 'luna', 'Born under a bad moon', '#C9B8E8'],
  ['Bad Decisions Club', 'cuorerotto', 'No regrets. Probably.', '#F07AAE'],
  ['Caffeine \u0026 Chaos', 'tazza', 'New Orleans survivor', '#D4AF6A'],
  ['Death\u2019s Favorite', 'teschio', 'Not dead. Yet.', '#D4AF6A'],
  ['Hell\u2019s Favorite', 'fiamma', 'Made of bad intentions', '#FF8A6B'],
  ['Blessed Mess', 'scintilla', 'Divinely dysfunctional', '#E8D58A'],
  ['After Dark', 'calice', 'The night belongs to us', '#F07AAE'],
  ['Haunted', 'fantasma', 'It\u2019s complicated', '#A7D49B'],
  ['Academic Victim', 'libro', 'Tulane University', '#A7D49B'],
  ['Emotionally Doomed', 'cuore', 'In love. Unfortunately.', '#F07AAE']
 ];
 /* ===== fine della parte da modificare ===== */
 var ICONE = {
  chiave: 'M8 13a4 4 0 1 0 0.01 0 M11 12l9-9 M17 6l2 2 M14 9l2 2',
  luna: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',
  pergamena: 'M8 4h10a2 2 0 0 1 0 4h-2 M8 4a2 2 0 0 0-2 2v11a3 3 0 0 0 3 3h8a2 2 0 0 0 2-2V8 M6 17H4a2 2 0 0 0 2 3 M10 11h5 M10 14h5',
  cuore: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.3A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
  cuorerotto: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.3A4 4 0 0 1 19 10c0 5.6-7 10-7 10z M12 7.7l-1.5 4 3 1.5-1.5 3',
  spade: 'M4 4l9 9 M4 4h3l9 9 M13 16l3 3 M16 13l3 3 M20 4l-9 9 M20 4h-3l-4 4 M11 16l-3 3 M8 13l-3 3',
  torta: 'M4 20h16 M5 20v-7h14v7 M5 15.5c2.3 1.2 4.7 1.2 7 0s4.7-1.2 7 0 M9 13V9 M15 13V9 M12 13V8 M12 5v.5 M9 6v.5 M15 6v.5',
  teschio: 'M12 3a7 7 0 0 0-7 7c0 2.6 1.4 4.2 3 5v3h8v-3c1.6-.8 3-2.4 3-5a7 7 0 0 0-7-7z M9.5 10.5h.01 M14.5 10.5h.01 M11 18v2 M13 18v2',
  fiamma: 'M12 21c-3.9 0-6-2.8-6-6 0-4 3.5-5.5 4-10 3 2 8 5.2 8 10 0 3.2-2.1 6-6 6z M12 21c-1.7 0-2.6-1.2-2.6-2.7 0-1.8 1.6-2.6 2.6-4.3 1 1.7 2.6 2.5 2.6 4.3 0 1.5-.9 2.7-2.6 2.7z',
  corona: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z M5 19h14',
  stella: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z',
  tazza: 'M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z M16 10h1.5a2.5 2.5 0 0 1 0 5H16 M8 3c-.5 1 .5 2 0 3 M11.5 3c-.5 1 .5 2 0 3',
  scintilla: 'M12 3v4 M12 17v4 M3 12h4 M17 12h4 M12 7c.6 2.8 2.2 4.4 5 5-2.8.6-4.4 2.2-5 5-.6-2.8-2.2-4.4-5-5 2.8-.6 4.4-2.2 5-5z M19 4v2 M18 5h2',
  calice: 'M8 3h8l-1 6a3 3 0 0 1-6 0z M12 12v8 M9 20h6 M8.5 6h7',
  fantasma: 'M6 20V10a6 6 0 0 1 12 0v10l-2-1.5L14 20l-2-1.5L10 20l-2-1.5z M10 10h.01 M14 10h.01',
  libro: 'M4 5.5A2 2 0 0 1 6 4h5v16H6a2 2 0 0 0-2 1.5z M20 5.5A2 2 0 0 0 18 4h-5v16h5a2 2 0 0 1 2 1.5z'
 };
 function imp(c) { return String(c).split(';').map(function (x) { x = x.trim(); if (!x) { return ''; } return x.indexOf('!important') === -1 ? x + ' !important' : x; }).filter(function (x) { return x.length !== 0; }).join(';'); }
 function el(t, css, testo) { var e = document.createElement(t); if (css) { e.style.cssText = imp(css); } if (testo) { e.textContent = testo; } return e; }
 function norm(s) { return String(s || '').toLowerCase().replace(/&amp;/g, '&').replace(/&/g, ' and ').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2019']/g, '').replace(/\s+/g, ' ').trim(); }
 function icona(nome, colore, lato) {
  var NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', lato); s.setAttribute('height', lato);
  var p = document.createElementNS(NS, 'path'); p.setAttribute('d', ICONE[nome] || ICONE.stella);
  p.setAttribute('fill', 'none'); p.setAttribute('stroke', colore); p.setAttribute('stroke-width', '1.6'); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round');
  s.appendChild(p); s.style.cssText = imp('display:block;'); return s;
 }
 function elenco(sc, cls) { var r = sc.querySelector('.' + cls); if (!r) { return []; } return (r.textContent || '').split(/\s*[\u00b7;\n]\s*/).map(function (x) { return norm(x); }).filter(function (x) { return x.length !== 0; }); }
 function disegna(sc) {
  if (sc.getAttribute('data-nfmed')) { return; }
  sc.setAttribute('data-nfmed', '1');
  var M = elenco(sc, 'nf-medaglie'), B = elenco(sc, 'nf-badge');
  var mieM = MEDAGLIE.filter(function (m) { return M.indexOf(norm(m[0])) !== -1; }).length;
  var mieB = BADGE.filter(function (b) { return B.indexOf(norm(b[0])) !== -1; });
  var box = el('div', 'display:block;width:100%;max-width:900px;margin:0 auto 14px;box-sizing:border-box;background:linear-gradient(180deg,#1f0e16,#140a0f);border:1px solid #6c2945;border-radius:0;box-shadow:inset 0 0 0 1px rgba(201,163,94,.12),0 6px 18px rgba(0,0,0,.45);font-family:Georgia,serif;color:#E8DCCB;overflow:hidden;text-align:left;');
  var testa = el('div', 'cursor:pointer;padding:10px 16px;display:flex;justify-content:space-between;align-items:center;gap:10px;');
  testa.setAttribute('role', 'button'); testa.setAttribute('tabindex', '0');
  testa.appendChild(el('span', 'font:500 11px Cinzel,Georgia,serif;letter-spacing:3px;color:#C9A35E;', 'MEDAGLIE \u00b7 ' + mieM + ' DI ' + MEDAGLIE.length + (mieB.length ? ' \u00b7 ' + mieB.length + (mieB.length === 1 ? ' BADGE' : ' BADGE') : '')));
  var frec = el('span', 'font-size:13px;color:#a08a96;', 'apri'); testa.appendChild(frec);
  var corpo = el('div', 'display:none;padding:16px 18px 18px;border-top:1px solid #3a1f2c;');
  var g = el('div', 'display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:14px 10px;margin:0;');
  MEDAGLIE.forEach(function (m) {
   var on = M.indexOf(norm(m[0])) !== -1, s = m[3] === 's', c = s ? '#E5197E' : '#D4AF6A';
   var w = el('div', 'display:flex;flex-direction:column;align-items:center;gap:6px;margin:0;text-align:center;' + (on ? '' : 'opacity:.32;filter:grayscale(1);'));
   w.title = m[2];
   var cerchio = el('div', 'width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0;background:#1d1219;border:1px solid ' + c + ';' + (on ? 'box-shadow:0 0 12px ' + (s ? 'rgba(229,25,126,.55)' : 'rgba(212,175,106,.4)') + ',inset 0 0 8px rgba(0,0,0,.6);' : ''));
   cerchio.appendChild(icona(m[1], c, 28));
   w.appendChild(cerchio);
   w.appendChild(el('div', 'font:700 11px/1.25 Georgia,serif;color:' + (on ? '#F2E6D6' : '#a08a96') + ';', m[0]));
   if (s) { w.appendChild(el('div', 'font:500 8px Cinzel,Georgia,serif;letter-spacing:2px;color:#E5197E;', 'STAGIONE')); }
   g.appendChild(w);
  });
  corpo.appendChild(g);
  corpo.appendChild(el('div', 'font:italic 12px Georgia,serif;color:#a08a96;margin:10px 0 0;', 'Quelle spente sono ancora da guadagnare: passaci sopra per sapere come'));
  if (mieB.length) {
   corpo.appendChild(el('div', 'font:500 11px Cinzel,Georgia,serif;letter-spacing:3px;color:#C9A35E;margin:18px 0 8px;', 'SIGNATURE COLLECTION'));
   var gb = el('div', 'display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;margin:0;');
   mieB.forEach(function (b) {
    var t = el('div', 'display:flex;align-items:center;gap:12px;margin:0;padding:10px 12px;border-radius:8px;background:rgba(0,0,0,.35);border:1px solid #3a1f2c;');
    t.appendChild(icona(b[1], b[3], 22));
    var tx = el('div', 'display:block;margin:0;min-width:0;');
    tx.appendChild(el('div', 'font:700 12px Georgia,serif;letter-spacing:.5px;text-transform:uppercase;color:' + b[3] + ';', b[0]));
    tx.appendChild(el('div', 'font:13px Georgia,serif;color:#cfc4b8;', b[2]));
    t.appendChild(tx); gb.appendChild(t);
   });
   corpo.appendChild(gb);
  }
  function apri() { var chiuso = corpo.style.display === 'none'; corpo.style.setProperty('display', chiuso ? 'block' : 'none', 'important'); frec.textContent = chiuso ? 'chiudi' : 'apri'; }
  testa.onclick = apri;
  testa.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); apri(); } };
  box.appendChild(testa); box.appendChild(corpo);
  sc.parentNode.insertBefore(box, sc);
 }
 function via() {
  var fatte = [];
  for (var i = 0; i !== righe.length; i++) { var sc = righe[i].closest ? righe[i].closest('.nfsc') : null; if (sc) { if (fatte.indexOf(sc) === -1) { fatte.push(sc); } } }
  fatte.forEach(function (sc) { setTimeout(function () { disegna(sc); }, 0); });
 }
 if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', via); } else { via(); }
})();

/* ===== Frequenze di New Orleans e Bollettino del Velo ===== */
(function () {
 var R = document.querySelector('.nf-radio'), V = document.querySelector('.nf-velo');
 if (!R) { if (!V) { return; } }
 function imp(c) { return String(c).split(';').map(function (x) { x = x.trim(); if (!x) { return ''; } return x.indexOf('!important') === -1 ? x + ' !important' : x; }).filter(function (x) { return x.length !== 0; }).join(';'); }
 function el(t, css, testo) { var b = t === 'button', e = document.createElement(b ? 'div' : t); if (b) { e.setAttribute('role', 'button'); e.tabIndex = 0; e.addEventListener('keydown', function (k) { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); e.click(); } }); } if (css) { e.style.cssText = imp((b ? 'display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;user-select:none;cursor:pointer;' : '') + css); } if (testo) { e.textContent = testo; } return e; }
 if (!document.getElementById('nf-radio-css')) { var st = document.createElement('style'); st.id = 'nf-radio-css'; st.textContent = '@keyframes nfOnda{0%{stroke-dashoffset:0}100%{stroke-dashoffset:-60}}@keyframes nfOnAir{0%,100%{opacity:1}50%{opacity:.35}}@keyframes nfVelo{0%,100%{box-shadow:0 0 0 rgba(229,25,126,0)}50%{box-shadow:0 0 14px rgba(229,25,126,.55)}}'; document.head.appendChild(st); }
 var NS = 'http://www.w3.org/2000/svg';

 if (R) {
  var voci = [];
  Array.prototype.forEach.call(R.querySelectorAll('a'), function (a) { voci.push({ t: (a.textContent || '').trim(), h: a.getAttribute('href') || '' }); });
  R.textContent = '';
  R.style.cssText = imp('display:flex;align-items:center;gap:14px;flex-wrap:wrap;width:100%;margin:0 0 14px;box-sizing:border-box;padding:10px 16px;border:1px solid rgba(201,163,94,.35);background:linear-gradient(90deg,#140a0f,#1f0e16 60%,#140a0f);box-shadow:inset 0 0 30px rgba(0,0,0,.5);font-family:Georgia,serif;color:#E8DCCB;text-align:left;');
  var sx = el('div', 'display:flex;align-items:center;gap:10px;flex:none;margin:0;');
  sx.appendChild(el('span', 'background:#d0102a;color:#fff;padding:2px 8px;font:700 10px Cinzel,Georgia,serif;letter-spacing:.15em;animation:nfOnAir 1.8s ease-in-out infinite;', '\u25cf ON AIR'));
  sx.appendChild(el('span', 'font:600 12px Cinzel,Georgia,serif;letter-spacing:.2em;color:#D4AF6A;', 'WNFS 99.1'));
  var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 60 20'); s.setAttribute('width', '60'); s.setAttribute('height', '20');
  var p = document.createElementNS(NS, 'path'); p.setAttribute('d', 'M0 10 Q5 2 10 10 T20 10 T30 10 T40 10 T50 10 T60 10 T70 10 T80 10 T90 10 T100 10 T110 10 T120 10');
  p.setAttribute('fill', 'none'); p.setAttribute('stroke', '#E5197E'); p.setAttribute('stroke-width', '1.6'); p.setAttribute('stroke-dasharray', '120');
  p.style.cssText = imp('animation:nfOnda 1.4s linear infinite;filter:drop-shadow(0 0 3px #E5197E);');
  s.appendChild(p); s.style.cssText = imp('display:block;overflow:hidden;'); sx.appendChild(s);
  R.appendChild(sx);
  var testo = el('a', 'flex:1 1 220px;min-width:0;margin:0;font:italic 17px/1.35 \x27Cormorant Garamond\x27,Georgia,serif;color:#F2E6D6;text-decoration:none;transition:opacity .4s ease;', '');
  R.appendChild(testo);
  var dx = el('div', 'display:flex;align-items:center;gap:6px;flex:none;margin:0;');
  var conta = el('span', 'font:600 10px Cinzel,Georgia,serif;letter-spacing:.15em;color:#a08a96;min-width:34px;text-align:center;', '');
  function freccia(t, lab) { var b = el('button', 'width:28px;height:28px;border-radius:50%;border:1px solid rgba(229,25,126,.6);background:transparent;color:#ffd6ea;font:16px/1 Georgia,serif;', t); b.setAttribute('aria-label', lab); return b; }
  var pr = freccia('\u2039', 'Notizia precedente'), nx = freccia('\u203a', 'Notizia successiva');
  dx.appendChild(pr); dx.appendChild(conta); dx.appendChild(nx); R.appendChild(dx);
  var i = 0, fermo = false;
  function mostra(k) {
   if (voci.length === 0) { testo.textContent = 'Solo fruscio, stanotte'; conta.textContent = ''; return; }
   i = (k + voci.length) % voci.length;
   testo.style.setProperty('opacity', '0', 'important');
   setTimeout(function () { testo.textContent = voci[i].t; testo.href = voci[i].h || '#'; testo.style.setProperty('opacity', '1', 'important'); conta.textContent = (i + 1) + '/' + voci.length; }, 250);
  }
  pr.onclick = function () { mostra(i - 1); }; nx.onclick = function () { mostra(i + 1); };
  R.onmouseenter = function () { fermo = true; }; R.onmouseleave = function () { fermo = false; };
  testo.onclick = function (e) { if (voci[i]) { if (voci[i].h === '#calendario') { var c = document.getElementById('nfx-calbtn'); if (c) { e.preventDefault(); c.click(); } } } };
  mostra(0);
  if (voci.length !== 1) { setInterval(function () { if (fermo) { return; } if (document.hidden) { return; } mostra(i + 1); }, 6000); }
 }

 if (V) {
  var STATI = [['saldo', 'Saldo', '#B6FF3B'], ['fragile', 'Fragile', '#D4AF6A'], ['incrinato', 'Incrinato', '#E5197E'], ['squarciato', 'Squarciato', '#ff3b3b']];
  var liv = 1;
  STATI.forEach(function (x, k) { if (V.className.indexOf(x[0]) !== -1) { liv = k; } });
  var a0 = V.querySelector('a'), ev = a0 ? (a0.textContent || '').trim() : '', link = a0 ? a0.getAttribute('href') : '';
  var S = STATI[liv];
  V.textContent = '';
  V.style.cssText = imp('display:flex;align-items:center;gap:10px 16px;flex-wrap:wrap;width:100%;margin:0 0 14px;box-sizing:border-box;padding:10px 16px;border:1px solid ' + S[2] + ';background:#0f0a0d;font-family:Georgia,serif;color:#E8DCCB;text-align:left;' + (liv === Math.max(liv, 2) ? 'animation:nfVelo 2.4s ease-in-out infinite;' : ''));
  V.appendChild(el('span', 'font:600 12px Cinzel,Georgia,serif;letter-spacing:.3em;color:#F2E6D6;flex:none;', 'IL VELO'));
  var stab = el('span', 'font:13px Georgia,serif;color:#a08a96;flex:none;', 'Stabilit\u00e0 ');
  stab.appendChild(el('b', 'margin-left:6px;font:700 12px Cinzel,Georgia,serif;letter-spacing:.2em;color:' + S[2] + ';text-shadow:0 0 8px ' + S[2] + ';', S[1].toUpperCase()));
  V.appendChild(stab);
  var bar = el('span', 'display:flex;gap:3px;flex:none;margin:0;');
  for (var k = 0; k !== 4; k++) { bar.appendChild(el('span', 'width:22px;height:6px;border-radius:2px;margin:0;background:' + (k === Math.min(k, liv) ? S[2] : '#2c2228') + ';' + (k === Math.min(k, liv) ? 'box-shadow:0 0 6px ' + S[2] + ';' : ''))); }
  V.appendChild(bar);
  if (ev) {
   var u = el('span', 'flex:1 1 220px;min-width:0;font:13px Georgia,serif;color:#a08a96;margin:0;', 'Ultimo evento \u00b7 ');
   var a = el('a', 'font:italic 16px \x27Cormorant Garamond\x27,Georgia,serif;color:#F2E6D6;text-decoration:none;border-bottom:1px solid ' + S[2] + ';', ev); if (link) { a.href = link; }
   u.appendChild(a); V.appendChild(u);
  }
 }
})();

/* ===== Tocca a te ===== */
(function () {
 var sc = document.querySelector('.nfsc');
 if (!sc) { return; }
 /* ===== da modificare: le sezioni delle role e quanti giorni guardare indietro ===== */
 var SEZIONI = ['65121289', '65121305', '65121290', '65121291', '65121293', '65121296', '65121297', '65121298', '65121299'];
 var GIORNI = 60, FERMA = 7;
 /* ===== fine della parte da modificare ===== */
 function imp(c) { return String(c).split(';').map(function (x) { x = x.trim(); if (!x) { return ''; } return x.indexOf('!important') === -1 ? x + ' !important' : x; }).filter(function (x) { return x.length !== 0; }).join(';'); }
 function el(t, css, testo) { var e = document.createElement(t); if (css) { e.style.cssText = imp(css); } if (testo) { e.textContent = testo; } return e; }
 function tx(e) { return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
 function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim(); }
 function leggi(u) {
  return fetch(u, { credentials: 'same-origin' }).then(function (r) {
   var c = (r.headers.get('content-type') || '').toLowerCase(), cs = c.indexOf('charset=') !== -1 ? c.split('charset=')[1].split(';')[0] : 'utf-8';
   return r.arrayBuffer().then(function (b) { var t; try { t = new TextDecoder(cs).decode(b); } catch (e) { t = new TextDecoder('utf-8').decode(b); } return new DOMParser().parseFromString(t, 'text/html'); });
  }).catch(function () { return null; });
 }
 function riga(e) { var t = e; while (t.parentNode) { t = t.parentNode; if (t.tagName === 'LI' || t.tagName === 'TR') { return t; } } return e.parentNode; }
 function quando(s) {
  var t = s.toLowerCase(), d = null, m = /(\d{1,2})\/(\d{1,2})\/(\d{2,4})/.exec(s), o = /(\d{1,2}):(\d{2})/.exec(s);
  if (m) { var a = parseInt(m[3], 10); if (a < 100) { a = a + 2000; } d = new Date(a, parseInt(m[2], 10) - 1, parseInt(m[1], 10)); }
  else if (t.indexOf('oggi') !== -1 || t.indexOf('today') !== -1) { d = new Date(); d.setHours(0, 0, 0, 0); }
  else if (t.indexOf('ieri') !== -1 || t.indexOf('yesterday') !== -1) { d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - 1); }
  if (!d) { return 0; } if (o) { d.setHours(parseInt(o[1], 10), parseInt(o[2], 10)); } return d.getTime();
 }
 function fa(ms) { var a = new Date(); a.setHours(0, 0, 0, 0); var b = new Date(ms); b.setHours(0, 0, 0, 0); var g = Math.round((a - b) / 864e5); return g <= 0 ? 'oggi' : (g === 1 ? 'ieri' : g + ' giorni fa'); }
 function giorni(ms) { var a = new Date(); a.setHours(0, 0, 0, 0); var b = new Date(ms); b.setHours(0, 0, 0, 0); return Math.round((a - b) / 864e5); }

 var nome = tx(sc.querySelector('.nfsc-name'));
 if (!nome || nome.charAt(0) === '[') { return; }
 var primo = norm(nome).split(' ')[0];
 var parola = new RegExp('(^|[^a-z0-9])' + primo.replace(/[^a-z0-9]/g, '') + '([^a-z0-9]|$)');

 var box = el('div', 'display:block;width:100%;max-width:900px;margin:0 auto 14px;box-sizing:border-box;background:linear-gradient(180deg,#1f0e16,#140a0f);border:1px solid #6c2945;border-radius:0;box-shadow:inset 0 0 0 1px rgba(201,163,94,.12),0 6px 18px rgba(0,0,0,.45);font-family:Georgia,serif;color:#E8DCCB;overflow:hidden;text-align:left;');
 var testa = el('div', 'cursor:pointer;padding:10px 16px;display:flex;justify-content:space-between;align-items:center;gap:10px;');
 testa.setAttribute('role', 'button'); testa.setAttribute('tabindex', '0');
 var titolo = el('span', 'font:500 11px Cinzel,Georgia,serif;letter-spacing:3px;color:#C9A35E;', 'LE ROLE DI ' + nome.split(' ')[0].toUpperCase() + ' \u00b7 CERCO\u2026');
 testa.appendChild(titolo);
 var frec = el('span', 'font-size:13px;color:#a08a96;', 'apri'); testa.appendChild(frec);
 var corpo = el('div', 'display:none;padding:4px 16px 12px;border-top:1px solid #3a1f2c;');
 corpo.appendChild(el('div', 'font:italic 14px Georgia,serif;color:#a08a96;padding:10px 0;', 'Cerco le role nelle sezioni\u2026'));
 function apri() { var chiuso = corpo.style.display === 'none'; corpo.style.setProperty('display', chiuso ? 'block' : 'none', 'important'); frec.textContent = chiuso ? 'chiudi' : 'apri'; }
 testa.onclick = apri;
 testa.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); apri(); } };
 box.appendChild(testa); box.appendChild(corpo);

 function metti() {
  var dopo = null, p = sc.previousSibling;
  while (p) { if (p.nodeType === 1) { if ((p.textContent || '').indexOf('ALLA LUNA PIENA') !== -1) { dopo = p; break; } } p = p.previousSibling; }
  if (dopo) { dopo.parentNode.insertBefore(box, dopo.nextSibling); } else { sc.parentNode.insertBefore(box, sc); }
 }
 function via() {
  setTimeout(metti, 30);
  Promise.all(SEZIONI.map(function (f) { return leggi('/?f=' + f); })).then(function (docs) {
   var visti = {}, L = [], limite = Date.now() - GIORNI * 864e5;
   docs.forEach(function (d) {
    if (!d) { return; }
    var a = d.querySelectorAll('a[href*="t="]');
    for (var i = 0; i !== a.length; i++) {
     var h = a[i].getAttribute('href') || '', m = /[?&]t=(\d+)/.exec(h);
     if (!m) { continue; } if (h.indexOf('st=') !== -1 || h.indexOf('view=') !== -1) { continue; }
     var t = tx(a[i]); if (t.length < 2 || visti[m[1]]) { continue; }
     var r = riga(a[i]), testo = norm(r.textContent || '');
     if (!parola.test(testo)) { continue; }
     var ms = quando(r.textContent || ''); if (ms && ms < limite) { continue; }
     visti[m[1]] = 1;
     var desc = r.querySelector('.desc, .description, .topic-desc, span.desc'); 
     var prof = r.querySelectorAll('a[href*="MID="]'), ultimo = prof.length ? tx(prof[prof.length - 1]) : '';
     L.push({ id: m[1], titolo: t, sotto: desc ? tx(desc) : '', ultimo: ultimo, ms: ms, tocca: ultimo ? norm(ultimo).indexOf(primo) === -1 : false });
    }
   });
   L.sort(function (x, y) { if (x.tocca !== y.tocca) { return x.tocca ? -1 : 1; } return (x.ms || 0) - (y.ms || 0); });
   var n = L.filter(function (x) { return x.tocca; }).length;
   titolo.textContent = 'LE ROLE DI ' + nome.split(' ')[0].toUpperCase() + ' \u00b7 ' + (L.length === 0 ? 'NESSUNA APERTA' : (n === 0 ? 'NESSUNA TOCCA A TE' : (n === 1 ? '1 TOCCA A TE' : n + ' TOCCA A TE')));
   corpo.textContent = '';
   if (L.length === 0) { corpo.appendChild(el('div', 'font:italic 14px Georgia,serif;color:#a08a96;padding:10px 0;', 'Nessuna role aperta negli ultimi ' + GIORNI + ' giorni. La citt\u00e0 aspetta')); return; }
   L.forEach(function (x) {
    var g = x.ms ? giorni(x.ms) : 0, rosso = x.tocca && g > FERMA, col = x.tocca ? '#E5197E' : '#a08a96';
    var r = el('a', 'display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid #3a1f2c;color:#E8DCCB;text-decoration:none;');
    r.href = '/?t=' + x.id;
    r.appendChild(el('span', 'flex:none;font:700 9px Cinzel,Georgia,serif;letter-spacing:.15em;padding:4px 10px;border-radius:99px;border:1px solid ' + col + ';color:' + col + ';white-space:nowrap;' + (x.tocca ? 'box-shadow:0 0 8px ' + col + ';text-shadow:0 0 6px ' + col + ';' : ''), x.tocca ? 'TOCCA A TE' : 'ASPETTI'));
    var c = el('span', 'flex:1;min-width:0;display:block;');
    c.appendChild(el('span', 'display:block;font:15px Georgia,serif;color:#F2E6D6;', x.titolo));
    if (x.sotto) { c.appendChild(el('span', 'display:block;font:italic 13px Georgia,serif;color:#a08a96;', x.sotto)); }
    r.appendChild(c);
    r.appendChild(el('span', 'flex:none;font:12px Georgia,serif;text-align:right;white-space:nowrap;color:' + (rosso ? '#ff6b8a' : '#a08a96') + ';', (x.ms ? fa(x.ms) : '') + (x.ultimo ? ' \u00b7 ' + x.ultimo : '')));
    corpo.appendChild(r);
   });
   corpo.appendChild(el('div', 'font:italic 12px Georgia,serif;color:#a08a96;margin-top:8px;', 'In rosso le role in cui tocca a te da pi\u00f9 di ' + FERMA + ' giorni'));
  });
 }
 if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', via); } else { via(); }
})();

/* ===== La notte dei conti ===== */
(function () {
 var box = document.querySelector('.nf-conti');
 if (!box) { return; }
 /* ===== da modificare: dove stanno le schede, parole dei topic da saltare, stipendi per fascia ===== */
 var SEZIONI = ['65121286'];
 var SALTA = ['regolamento', 'modello', 'leggere', 'prestavolt', 'elenco', 'importante', 'annuncio', 'info', 'dark mode', 'forumfree', 'app ', 'guida', 'tutorial'];
 var STIPENDI = { studente: 50, 1: 80, 2: 100, 3: 140, 4: 180 };
 var LAVORI = '81319565'; /* il topic Chi lavora dove: lo stipendio si legge da qui */
 /* ===== fine della parte da modificare ===== */
 function imp(c) { return String(c).split(';').map(function (x) { x = x.trim(); if (!x) { return ''; } return x.indexOf('!important') === -1 ? x + ' !important' : x; }).filter(function (x) { return x.length !== 0; }).join(';'); }
 function el(t, css, testo) { var e = document.createElement(t); if (css) { e.style.cssText = imp(css); } if (testo !== undefined) { e.textContent = testo; } return e; }
 function tx(e) { return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
 function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }
 function leggi(u) {
  return fetch(u, { credentials: 'same-origin' }).then(function (r) {
   var c = (r.headers.get('content-type') || '').toLowerCase(), cs = c.indexOf('charset=') !== -1 ? c.split('charset=')[1].split(';')[0] : 'utf-8';
   return r.arrayBuffer().then(function (b) { var t; try { t = new TextDecoder(cs).decode(b); } catch (e) { t = new TextDecoder('utf-8').decode(b); } return new DOMParser().parseFromString(t, 'text/html'); });
  }).catch(function () { return null; });
 }
 function voce(sc, nome) { var r = ''; sc.querySelectorAll('li').forEach(function (l) { if (tx(l.querySelector('b')) === nome) { r = tx(l).slice(tx(l.querySelector('b')).length).trim(); } }); return r; }
 function foglio(sc, nome) { var r = ''; sc.querySelectorAll('.nfsc-paper').forEach(function (p) { if (tx(p.querySelector('h5')) === nome) { r = tx(p.querySelector('p')); } }); return r; }
 function pe(sc) { var r = ''; sc.querySelectorAll('.nfsc-box').forEach(function (b) { if (tx(b.querySelector('h4')).indexOf('PE disponibili') === 0) { var p = b.querySelector('p'); r = tx(p).slice(tx(p.querySelector('b')).length).trim(); } }); return r; }
 function numero(s) { var m = /(-?\d+(?:[.,]\d+)?)/.exec(String(s || '').replace(/\u2212/g, '-')); return m ? parseFloat(m[1].replace(',', '.')) : null; }

 box.textContent = '';
 box.style.cssText = imp('display:block;max-width:900px;margin:18px auto;box-sizing:border-box;padding:18px 18px 16px;background:linear-gradient(180deg,#1f0e16,#140a0f);border:1px solid #6c2945;box-shadow:inset 0 0 0 1px rgba(201,163,94,.12),0 8px 22px rgba(0,0,0,.5);font-family:Georgia,serif;color:#E8DCCB;text-align:left;');
 box.appendChild(el('div', 'text-align:center;font:400 34px/1.1 \'Pirata One\',Georgia,serif;color:#ffd6ea;text-shadow:0 0 8px #E5197E;', 'La notte dei conti'));
 var sotto = el('div', 'text-align:center;font:500 10px Cinzel,Georgia,serif;letter-spacing:3px;color:#C9A35E;margin:4px 0 14px;', 'LEGGO LE SCHEDE\u2026');
 box.appendChild(sotto);
 var tab = el('div', 'display:grid;grid-template-columns:minmax(0,1.6fr) repeat(4,minmax(0,.9fr)) minmax(0,.6fr);font:14px Georgia,serif;margin:0;');
 box.appendChild(tab);
 var piede = el('div', 'display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-top:14px;');
 box.appendChild(piede);

 var PAGA = { id: {}, nome: {}, cognome: {}, tutti: [] };
 function chiave(n) { var p = norm(n).replace(/[\u00ab\u00bb"]/g, ' ').replace(/[^a-z0-9 ]/g, ' ').trim().split(/\s+/).filter(function (w) { return w.length > 1; }); return p.length ? [p[0], p[p.length - 1]] : ['', '']; }
 function breve(t) { t = norm(t); var m = /fascia\s*(\d)/.exec(t); if (m) { return 'f' + m[1]; } if (t.indexOf('student') !== -1) { return 'stud.'; } if (t.indexOf('tirocin') !== -1) { return 'tiroc.'; } return ''; }
 function aggiungi(dove, k, v) { if (!k) { return; } if (!dove[k]) { dove[k] = []; } if (dove[k].indexOf(v) === -1) { dove[k].push(v); } }
 function trova(id, nome) {
  if (PAGA.id[id]) { return PAGA.id[id]; }
  var k = chiave(nome), a = PAGA.nome[k[0] + '|' + k[1]];
  if (a) { return a; }
  var f = PAGA.tutti.filter(function (x) { return x.k[1] === k[1] && (k[0].indexOf(x.k[0]) === 0 || x.k[0].indexOf(k[0]) === 0); });
  return f.length === 1 ? f[0] : null;
 }
 leggi('/?t=' + LAVORI).then(function (d) {
  if (!d) { return; }
  d.querySelectorAll('.nfl-item').forEach(function (it) {
   var b = it.querySelector('b'); if (!b) { return; }
   var fz = b.querySelector('.nf-fz'), nome = tx(b).slice(0, tx(b).length - tx(fz).length).trim();
   var i = tx(it.querySelector('i')), m = /(?:^|[^+\u00b1\d])(\d+)\s*D\b/.exec(i), soldi = m ? parseInt(m[1], 10) : 0;
   var a = b.querySelector('a[href*="t="]'), id = a ? (/[?&]t=(\d+)/.exec(a.getAttribute('href') || '') || [])[1] : '';
   var k = chiave(nome), gia = PAGA.nome[k[0] + '|' + k[1]];
   var x = gia || { k: k, soldi: 0, et: '', lavori: [] };
   x.soldi += soldi; if (!x.et) { x.et = breve(i); } x.lavori.push(tx(it.querySelector('span:not(.nf-fz)')));
   if (!gia) { PAGA.nome[k[0] + '|' + k[1]] = x; aggiungi(PAGA.cognome, k[1], x); PAGA.tutti.push(x); }
   if (id) { PAGA.id[id] = x; }
  });
 }).then(function () { return Promise.all(SEZIONI.map(function (f) { return leggi('/?f=' + f); })); }).then(function (docs) {
  var visti = {}, C = [];
  docs.forEach(function (d) {
   if (!d) { return; }
   d.querySelectorAll('a[href*="t="]').forEach(function (a) {
    var h = a.getAttribute('href') || '', m = /[?&]t=(\d+)/.exec(h), t = tx(a);
    if (!m || h.indexOf('st=') !== -1 || h.indexOf('view=') !== -1 || t.length < 3 || visti[m[1]]) { return; }
    var n = norm(t); if (SALTA.some(function (s) { return n.indexOf(s) !== -1; })) { return; }
    visti[m[1]] = 1; C.push({ id: m[1], nome: t });
   });
  });
  return Promise.all(C.map(function (p) { return leggi('/?t=' + p.id).then(function (d) {
   var sc = d ? d.querySelector('.nfsc') : null; if (!sc) { return null; }
   var nome = tx(sc.querySelector('.nfsc-name')); if (!nome || nome.charAt(0) === '[') { nome = p.nome; }
   var den = voce(sc, 'Denaro'), casa = voce(sc, 'Abitazione');
   var prof = (foglio(sc, 'Professione') + ' ' + voce(sc, 'Stipendio') + ' ' + voce(sc, 'Professione')).toLowerCase();
   var f = /fascia\s*(\d)/.exec(prof), stip = f ? (STIPENDI[f[1]] || 0) : (prof.indexOf('student') !== -1 ? STIPENDI.studente : 0), et = f ? 'f' + f[1] : (stip ? 'stud.' : ''), lista = false;
   var pg = trova(p.id, nome); if (pg) { stip = pg.soldi; et = pg.et; lista = true; }
   var aff = /affitto\s+(\d+(?:[.,]\d+)?)\s*d/i.exec(casa), man = /manutenzione\s+(\d+(?:[.,]\d+)?)\s*d/i.exec(casa);
   var costo = aff ? parseFloat(aff[1]) : (man ? parseFloat(man[1]) : 0), sede = /in sede/i.test(casa);
   var saldo = numero(den);
   return { id: p.id, nome: nome, saldo: saldo, stip: stip, costo: costo, tipo: aff ? 'affitto' : (man ? 'manutenzione' : (sede ? 'sede' : '')), pe: pe(sc), et: et, lista: lista };
  }); }));
 }).then(function (R) {
  var L = (R || []).filter(function (x) { return x; }).sort(function (a, b) { return a.nome.localeCompare(b.nome); });
  sotto.textContent = 'LUNA PIENA \u00b7 ' + L.length + ' SCHEDE LETTE \u00b7 SOLO STAFF';
  ['PERSONAGGIO', 'SALDO', 'STIPENDIO', 'AFFITTO', 'DOPO', 'PE'].forEach(function (h) { tab.appendChild(el('div', 'padding:6px;border-bottom:1px solid #6c2945;font:600 9px Cinzel,Georgia,serif;letter-spacing:.12em;color:#C9A35E;', h)); });
  var sotto0 = 0, righe = [];
  L.forEach(function (x) {
   var dopo = x.saldo === null ? null : x.saldo + x.stip - x.costo; if (dopo !== null && dopo < 0) { sotto0++; }
   var cell = function (v, col) { tab.appendChild(el('div', 'padding:7px 6px;border-bottom:1px solid #3a1f2c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:' + (col || '#E8DCCB') + ';', v)); };
   var a = el('a', 'padding:7px 6px;border-bottom:1px solid #3a1f2c;color:#F2E6D6;text-decoration:none;', x.nome); a.href = '/?t=' + x.id; tab.appendChild(a);
   cell(x.saldo === null ? '?' : x.saldo + ' D');
   cell(x.stip ? '+' + x.stip + (x.et ? ' \u00b7 ' + x.et : '') : (x.lista ? 'a role' : '?'), x.stip ? '#B6FF3B' : '#a08a96');
   cell(x.tipo === 'sede' ? 'in sede' : (x.costo ? '\u2212' + x.costo + (x.tipo === 'manutenzione' ? ' man.' : '') : '?'), x.costo ? '#E5197E' : '#a08a96');
   cell(dopo === null ? '?' : dopo + ' D', dopo !== null && dopo < 0 ? '#ff6b8a' : '#F2E6D6');
   var np = numero(x.pe); cell(np === null ? '\u2014' : String(np), '#a08a96');
   righe.push(x.nome + ': ' + (x.saldo === null ? '?' : x.saldo) + ' + ' + x.stip + ' \u2212 ' + x.costo + ' = ' + (dopo === null ? '?' : dopo) + ' D' + (x.pe ? ' \u00b7 PE disponibili ' + x.pe : ''));
  });
  piede.appendChild(el('span', 'font:12px Georgia,serif;color:' + (sotto0 ? '#ff6b8a' : '#a08a96') + ';', sotto0 ? '\u26a0 ' + sotto0 + (sotto0 === 1 ? ' personaggio va' : ' personaggi vanno') + ' sotto zero' : 'Nessuno va sotto zero. Il punto di domanda vuol dire che la scheda, o Chi lavora dove, non lo dice. \u00abA role\u00bb: in lista ma senza stipendio fisso'));
  var cp = el('a', 'cursor:pointer;font:600 10px Cinzel,Georgia,serif;letter-spacing:.15em;padding:7px 14px;border-radius:99px;border:1px solid #D4AF6A;color:#D4AF6A;text-decoration:none;', 'COPIA L\u2019ELENCO');
  cp.onclick = function (e) { e.preventDefault(); if (navigator.clipboard) { navigator.clipboard.writeText(righe.join('\n')).then(function () { cp.textContent = 'COPIATO'; setTimeout(function () { cp.textContent = 'COPIA L\u2019ELENCO'; }, 1600); }); } };
  piede.appendChild(cp);
 });
})();

/* ===== Feste ===== */
(function () {
 if (document.getElementById('nf-atmo')) { return; }
 /* ===== da modificare: le feste ['inizio MM-GG', 'fine MM-GG', 'tema'] - temi: oro, carnevale. Il giorno del Mardi Gras cambia ogni anno ===== */
 var FESTE = [
  ['12-24', '12-26', 'oro'], ['12-31', '01-01', 'oro'],
  ['01-06', 'MARDI', 'carnevale']
 ];
 var MARDI = { 2027: '02-09', 2028: '02-29', 2029: '02-13', 2030: '03-05' };
 /* ===== fine della parte da modificare ===== */
 function giorno(ms) { return new Date(ms).toLocaleDateString('en-CA', { timeZone: 'Europe/Rome' }); }
 var oggi = giorno(Date.now()), anno = +oggi.slice(0, 4), md = oggi.slice(5);
 var festa = '', mardi = MARDI[anno] || '';
 FESTE.forEach(function (f) {
  var a = f[0], b = f[1] === 'MARDI' ? mardi : f[1]; if (!b) { return; }
  var dentro = a <= b ? (md >= a && md <= b) : (md >= a || md <= b);
  if (dentro) { festa = f[2]; }
 });
 var oggiMardi = mardi && md === mardi;
 var prova = (location.hash.match(/#tema-([a-z]+)/) || [])[1];
 if (prova === 'mardigras') { festa = 'carnevale'; oggiMardi = true; } else if (prova === 'oro') { festa = 'oro'; }
 if (!festa) { return; }
 var piano = matchMedia('(prefers-reduced-motion: reduce)').matches;
 var css = '#nf-atmo,#nf-atmo *{pointer-events:none!important}#nf-atmo{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9980;overflow:hidden}'
  + '@keyframes nfCade{0%{transform:translateY(-20px) rotate(0)}100%{transform:translateY(110vh) rotate(540deg)}}'
  + '@keyframes nfLuccica{0%,100%{opacity:.15;transform:scale(.6)}50%{opacity:1;transform:scale(1)}}';
 var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
 var A = document.createElement('div'); A.id = 'nf-atmo'; A.setAttribute('aria-hidden', 'true');
 function d(cssText) { var e = document.createElement('div'); e.style.cssText = cssText; A.appendChild(e); return e; }
 var STRISCIA = { oro: 'linear-gradient(90deg,#8a6a2a,#f0d48a,#8a6a2a)', carnevale: 'linear-gradient(90deg,#6b2a8a 0 33.3%,#2f8a4a 33.3% 66.6%,#D4AF6A 66.6%)' };
 if (festa) { d('position:absolute;left:0;right:0;top:0;height:4px;background:' + (STRISCIA[festa] || STRISCIA.oro)); }
 if (festa === 'oro') {
  for (var s = 0; s < 22; s++) { d('position:absolute;left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 100) + '%;width:3px;height:3px;border-radius:50%;background:#f0d48a;box-shadow:0 0 6px #f0d48a;' + (piano ? 'opacity:.6' : 'animation:nfLuccica ' + (2.5 + Math.random() * 3) + 's ease-in-out ' + (Math.random() * 3) + 's infinite')); }
 }
 if (festa === 'carnevale' && oggiMardi && !piano) {
  var col = ['#9b5ad0', '#3fb36b', '#D4AF6A'];
  for (var c = 0; c < 36; c++) { d('position:absolute;top:-20px;left:' + (Math.random() * 100) + '%;width:7px;height:11px;background:' + col[c % 3] + ';opacity:.85;animation:nfCade ' + (4 + Math.random() * 3) + 's linear ' + (Math.random() * 2.5) + 's 1 forwards'); }
 }
 function monta() { document.body.appendChild(A); }
 if (document.body) { monta(); } else { document.addEventListener('DOMContentLoaded', monta); }
})();

/* ===== Richieste: modulo guidato e da evadere ===== */
(function () {
 /* ===== da modificare: account dello staff, topic delle richieste e moduli ===== */
 var STAFF = ['The Nightfall Crew;', 'crossroads;', 'Child of Cain'];
 var SCHEDE = '65121286';
 var TOPIC = {
  '81319557': { nome: 'Richieste al Crocevia', chiave: 'richiesta', breve: 'in breve', pg: 'personaggio', grassetto: true, modulo: [
   ['Richiesta', 'scelta', 'acquisto o entrata|PE|giuramento|patto|lavoro|casa|altro'],
   ['Personaggio', 'pg', 'nome e cognome'],
   ['In breve', 'testo', 'che cosa chiedi, in una riga'],
   ['Dettagli', 'area', 'le righe della voce scelta'],
   ['Cambia in scheda', 'testo', 'che cosa aggiungere o togliere, oppure niente', 'niente']
  ] },
  '81318681': { nome: 'Intervento master', chiave: 'cosa serve', breve: 'cosa chiedete al master', pg: 'personaggi presenti', grassetto: true, modulo: [
   ['Role', 'testo', 'link alla role'],
   ['Personaggi presenti', 'pg', 'nomi, con il link alla scheda'],
   ['Cosa serve', 'scelta', 'PNG importante|creatura|patto|rituale|conseguenza|conflitto bloccato'],
   ['Cosa \u00e8 successo finora', 'area', 'due o tre righe, non tutta la role'],
   ['Cosa chiedete al master', 'area', 'chi deve interpretare, o cosa deve decidere'],
   ['Richieste di questo mese', 'scelta', '1|2'],
   ['Tutti d\u2019accordo', 'si', '']
  ] },
  '81258742': { nome: 'Role concluse', chiave: 'titolo della role', breve: 'titolo della role', pg: 'personaggio', grassetto: false, modulo: [
   ['Personaggio', 'pg', 'nome e cognome'],
   ['Titolo della role', 'testo', 'titolo'],
   ['Link', 'testo', 'link al primo post'],
   ['Con', 'testo', 'nomi degli altri personaggi'],
   ['Tipo', 'scelta', 'libera|lunga|lavoro|lavoro in proprio|quest|evento'],
   ['Bonus', 'scelta', 'nessuno|Bacheca|Mardi Gras|Sede'],
   ['Post a testa', 'numero', 'numero'],
   ['Chiusa il', 'data', ''],
   ['Ricompensa', 'testo', 'es. 2 PE, oppure 2 PE \u00b7 10 DB per una role di lavoro']
  ] },
  '81314848': { nome: 'Proposte dell\u2019utenza', chiave: 'che cosa propongo', breve: 'che cosa propongo', pg: '', grassetto: false, modulo: [
   ['Che cosa propongo', 'testo', 'l\u2019idea in una frase'],
   ['Di che tipo \u00e8', 'scelta', 'nuovo luogo|regola|evento o quest|grafica|altro'],
   ['Perch\u00e9', 'area', 'che cosa aggiunge al gioco o che problema risolve'],
   ['Come la vedo', 'area', 'i dettagli, se li hai gi\u00e0 in mente']
  ] },
  '81321869': { nome: 'Segnalazioni Cold Cases', chiave: 'fascicolo', breve: 'luogo', pg: 'pg e tiro', grassetto: 'bb', modulo: [
   ['Fascicolo', 'scelta', 'The Unburied|Room 13|The Missing Fragment'],
   ['Luogo', 'testo', 'per esempio la tomba Sarrazin, il bancone del bar, la sala di lettura'],
   ['Role', 'testo', 'link della role'],
   ['PG e tiro', 'area', 'Nome \u00b7 risultato \u00b7 link del tiro, un PG per riga'],
   ['Vantaggio', 'testo', 's\u00ec / no, perch\u00e9']
  ] },
  '81318284': { nome: 'Registro patti', chiave: 'personaggio', breve: 'titolo della role', pg: 'personaggio', grassetto: false, modulo: [] }
 };
 /* ===== fine della parte da modificare ===== */
 var box = document.querySelector('.nf-evadere');
 var mt = /[?&]t=(\d+)/.exec(location.search), qui = mt ? mt[1] : '';
 if (!box) { if (!TOPIC[qui]) { return; } }
 var AND = String.fromCharCode(38);
 function imp(c) { return String(c).split(';').map(function (x) { x = x.trim(); if (!x) { return ''; } return x.indexOf('!important') === -1 ? x + ' !important' : x; }).filter(function (x) { return x.length !== 0; }).join(';'); }
 function el(t, css, testo) { var b = t === 'button', e = document.createElement(b ? 'div' : t); if (b) { e.setAttribute('role', 'button'); e.tabIndex = 0; e.addEventListener('keydown', function (k) { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); e.click(); } }); } if (css) { e.style.cssText = imp((b ? 'display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;user-select:none;cursor:pointer;' : '') + css); } if (testo) { e.textContent = testo; } return e; }
 function tx(e) { return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
 function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2019']/g, ' ').replace(/\s+/g, ' ').trim(); }
 function pulito(s) { return ' ' + norm(s).replace(/[^a-z0-9]+/g, ' ').trim() + ' '; }
 var STAFFN = STAFF.map(norm);
 function staff(n) { return STAFFN.indexOf(norm(n)) !== -1; }
 function leggi(u) {
  return fetch(u, { credentials: 'same-origin' }).then(function (r) {
   var c = (r.headers.get('content-type') || '').toLowerCase(), cs = c.indexOf('charset=') !== -1 ? c.split('charset=')[1].split(';')[0] : 'utf-8';
   return r.arrayBuffer().then(function (b) { var t; try { t = new TextDecoder(cs).decode(b); } catch (e) { t = new TextDecoder('utf-8').decode(b); } return new DOMParser().parseFromString(t, 'text/html'); });
  }).catch(function () { return null; });
 }
 function quando(s) {
  var t = String(s).toLowerCase(), d = null, m = /(\d{1,2})\/(\d{1,2})\/(\d{2,4})/.exec(s), o = /(\d{1,2}):(\d{2})/.exec(s);
  if (m) { var a = parseInt(m[3], 10); if (a < 100) { a = a + 2000; } d = new Date(a, parseInt(m[2], 10) - 1, parseInt(m[1], 10)); }
  else if (t.indexOf('oggi') !== -1 || t.indexOf('today') !== -1) { d = new Date(); d.setHours(0, 0, 0, 0); }
  else if (t.indexOf('ieri') !== -1 || t.indexOf('yesterday') !== -1) { d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - 1); }
  if (!d) { return 0; } if (o) { d.setHours(parseInt(o[1], 10), parseInt(o[2], 10)); } return d.getTime();
 }
 function giorni(ms) { var a = new Date(); a.setHours(0, 0, 0, 0); var b = new Date(ms); b.setHours(0, 0, 0, 0); return Math.round((a - b) / 864e5); }
 function fa(ms) { if (!ms) { return ''; } var g = giorni(ms); return g <= 0 ? 'oggi' : (g === 1 ? 'ieri' : g + ' giorni fa'); }

 /* ----- i post di un topic ----- */
 function post(d) {
  var c = d.querySelectorAll('li.post, div.post, [id^="ee"]'), L = [];
  for (var i = 0; i !== c.length; i++) {
   var p = c[i];
   if (p.id && p.id.indexOf('ee') === 0 && !/^ee\d+$/.test(p.id)) { continue; }
   if (!p.querySelector('a[href*="MID="]')) { continue; }
   var dentro = false; for (var k = 0; k !== L.length; k++) { if (L[k].contains(p)) { dentro = true; break; } }
   if (dentro) { continue; }
   for (var j = L.length - 1; j >= 0; j--) { if (p.contains(L[j])) { L.splice(j, 1); } }
   L.push(p);
  }
  return L;
 }
 function corpo(p) { return p.querySelector('.color') || p.querySelector('.post-text, .postbody, .post_body') || p; }
 function campo(testo, etich, nomi) {
  var n = norm(testo), e = norm(etich) + ' :', i = n.indexOf(e);
  if (i === -1) { e = norm(etich) + ':'; i = n.indexOf(e); }
  if (i === -1) { return ''; }
  var da = i + e.length, a = n.length;
  nomi.forEach(function (x) { [norm(x) + ':', norm(x) + ' :'].forEach(function (y) { var j = n.indexOf(y, da); if (j !== -1 && j < a) { a = j; } }); });
  var v = n.slice(da, Math.min(a, da + 140)).trim();
  var o = testo.replace(/\s+/g, ' '), io = norm(o).indexOf(v);
  return io !== -1 ? o.substr(io, v.length).trim() : v;
 }
 function leggiTopic(id, primo) {
  return (primo ? Promise.resolve(primo) : leggi('/?t=' + id)).then(function (d0) {
   if (!d0) { return []; }
   var v = [0], a = d0.querySelectorAll('a[href*="st="]');
   for (var i = 0; i !== a.length; i++) { var h = a[i].getAttribute('href') || ''; if (h.indexOf('t=' + id) === -1) { continue; } var x = /st=(\d+)/.exec(h); if (x) { var n = parseInt(x[1], 10); if (v.indexOf(n) === -1) { v.push(n); } } }
   var ms = /st=(\d+)/.exec(location.search), ora = (primo && ms) ? parseInt(ms[1], 10) : 0;
   if (v.indexOf(ora) === -1) { v.push(ora); }
   v.sort(function (x, y) { return x - y; });
   return Promise.all(v.map(function (n) { return n === ora ? Promise.resolve(d0) : leggi('/?t=' + id + AND + 'st=' + n); })).then(function (docs) {
    var P = [];
    docs.forEach(function (d, k) { if (!d) { return; } post(d).forEach(function (p) { P.push({ el: d === document ? p : null, p: p, st: v[k] }); }); });
    return P;
   });
  });
 }
 function stato(id, P) {
  var T = TOPIC[id], nomi = T.modulo.map(function (m) { return m[0]; }).concat(['Personaggio', 'Titolo della role', 'Link', 'Con', 'Tipo', 'Bonus', 'Post a testa', 'Chiusa il', 'Ricompensa', 'Personaggi presenti']);
  var R = [], X = P.map(function (q) {
   var nick = tx(q.p.querySelector('a[href*="MID="]')), c = corpo(q.p), t = tx(c);
   var qid = /^ee(\d+)$/.exec(q.p.id || '');
   return { q: q, nick: nick, staff: staff(nick), testo: t, n: pulito(t), ms: quando(tx(q.p.querySelector('.when, time, .post-date, .title2, .lt')) || tx(q.p).replace(t, '')), entry: qid ? qid[1] : '' };
  });
  X.forEach(function (x, i) {
   if (x.staff) { return; }
   if (T.chiave) { if (norm(x.testo).indexOf(norm(T.chiave) + ':') === -1 && norm(x.testo).indexOf(norm(T.chiave) + ' :') === -1) { return; } }
   else if (x.testo.length < 40) { return; }
   if (i === 0) { return; }
   var pg = T.pg ? campo(x.testo, T.pg, nomi) : '', breve = T.breve ? campo(x.testo, T.breve, nomi) : x.testo.slice(0, 110);
   var cerca = [pulito(x.nick).trim()];
   var p1 = norm(pg).replace(/https?:\S+/g, '').replace(/[^a-z ]/g, ' ').trim().split(' ')[0];
   if (p1 && p1.length > 2) { cerca.push(p1); }
   var ok = false;
   for (var j = i + 1; j !== X.length; j++) {
    var y = X[j]; if (!y.staff) { continue; }
    if (y.n.indexOf(' tutto evaso ') !== -1 || y.n.indexOf(' tutte evase ') !== -1 || y.n.indexOf(' evase tutte ') !== -1) { ok = true; break; }
    for (var k = 0; k !== cerca.length; k++) { if (cerca[k] && y.n.indexOf(' ' + cerca[k] + ' ') !== -1) { ok = true; break; } }
    if (ok) { break; }
   }
   R.push({ id: id, nick: x.nick, pg: pg, breve: breve, ms: x.ms, ok: ok, el: x.q.el, st: x.q.st, entry: x.entry });
  });
  return R;
 }
 function pill(ok) {
  var c = ok ? '#B6FF3B' : '#E5197E';
  return el('span', 'display:inline-block;font:700 9px Cinzel,Georgia,serif;letter-spacing:.15em;padding:4px 10px;border-radius:99px;border:1px solid ' + c + ';color:' + c + ';white-space:nowrap;box-shadow:0 0 8px ' + c + ';text-shadow:0 0 6px ' + c + ';background:#0d0a0c;', ok ? 'EVASA' : 'IN ATTESA DELLO STAFF');
 }
 function riquadro(tit) {
  var b = el('div', 'display:block;width:100%;max-width:900px;margin:14px auto;box-sizing:border-box;background:linear-gradient(180deg,#1f0e16,#140a0f);border:1px solid #6c2945;border-radius:0;box-shadow:inset 0 0 0 1px rgba(201,163,94,.12),0 6px 18px rgba(0,0,0,.45);font-family:Georgia,serif;color:#E8DCCB;overflow:hidden;text-align:left;');
  var h = el('div', 'cursor:pointer;padding:10px 16px;display:flex;justify-content:space-between;align-items:center;gap:10px;');
  h.setAttribute('role', 'button'); h.tabIndex = 0;
  var t = el('span', 'font:500 11px Cinzel,Georgia,serif;letter-spacing:3px;color:#C9A35E;', tit); h.appendChild(t);
  var f = el('span', 'font-size:13px;color:#a08a96;', 'apri'); h.appendChild(f);
  var c = el('div', 'display:none;padding:4px 16px 14px;border-top:1px solid #3a1f2c;');
  function apri() { var ch = c.style.display === 'none'; c.style.setProperty('display', ch ? 'block' : 'none', 'important'); f.textContent = ch ? 'chiudi' : 'apri'; }
  h.onclick = apri; h.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); apri(); } };
  b.appendChild(h); b.appendChild(c);
  return { box: b, titolo: t, corpo: c, apri: apri };
 }

 /* ----- da evadere, nel topic dello staff ----- */
 if (box) {
  var R0 = riquadro('DA EVADERE \u00b7 CERCO\u2026');
  box.textContent = ''; box.appendChild(R0.box); R0.apri();
  R0.corpo.appendChild(el('div', 'font:italic 14px Georgia,serif;color:#a08a96;padding:10px 0;', 'Leggo i topic delle richieste\u2026'));
  var ids = ['81319557', '81318681', '81258742', '81318284', '81321869', '81314848'].filter(function (x) { return TOPIC[x]; });
  Promise.all(ids.map(function (id) { return leggiTopic(id, null).then(function (P) { return stato(id, P); }); })).then(function (G) {
   var tot = 0; R0.corpo.textContent = '';
   G.forEach(function (L, k) {
    var id = ids[k], aperte = L.filter(function (x) { return !x.ok; });
    tot += aperte.length;
    var h = el('a', 'display:flex;justify-content:space-between;align-items:center;padding:12px 0 6px;font:600 10px Cinzel,Georgia,serif;letter-spacing:.2em;text-transform:uppercase;color:' + (aperte.length ? '#E5197E' : '#a08a96') + ';text-decoration:none;border-bottom:1px solid #3a1f2c;');
    h.href = '/?t=' + id;
    h.appendChild(el('span', '', TOPIC[id].nome)); h.appendChild(el('span', '', aperte.length === 0 ? 'tutto evaso' : aperte.length + ' da evadere'));
    R0.corpo.appendChild(h);
    aperte.sort(function (a, b) { return (a.ms || 0) - (b.ms || 0); }).forEach(function (x) {
     var r = el('a', 'display:flex;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid #3a1f2c;color:#E8DCCB;text-decoration:none;');
     r.href = '/?t=' + id + (x.st ? AND + 'st=' + x.st : '') + (x.entry ? '#entry' + x.entry : '');
     var c = el('span', 'flex:1;min-width:0;display:block;');
     c.appendChild(el('span', 'display:block;font:15px Georgia,serif;color:#F2E6D6;', x.breve || '(senza riassunto)'));
     c.appendChild(el('span', 'display:block;font:italic 13px Georgia,serif;color:#a08a96;', (x.pg ? x.pg.replace(/,?\s*https?:\S+/g, '') + ' \u00b7 ' : '') + x.nick));
     r.appendChild(c);
     var g = x.ms ? giorni(x.ms) : 0;
     r.appendChild(el('span', 'flex:none;font:12px Georgia,serif;white-space:nowrap;color:' + (g > 3 ? '#ff6b8a' : '#a08a96') + ';', fa(x.ms)));
     R0.corpo.appendChild(r);
    });
   });
   R0.titolo.textContent = 'DA EVADERE \u00b7 ' + (tot === 0 ? 'TUTTO FATTO' : tot);
   R0.corpo.appendChild(el('div', 'font:italic 12px Georgia,serif;color:#a08a96;margin-top:10px;line-height:1.5;', 'Una richiesta \u00e8 evasa quando un account dello staff risponde dopo di lei nominando il personaggio o il player, oppure scrive \u00abtutto evaso\u00bb. In rosso quelle che aspettano da pi\u00f9 di 3 giorni'));
  });
  return;
 }

 /* ----- dentro i topic delle richieste ----- */
 var T = TOPIC[qui];
 function via() {
  leggiTopic(qui, document).then(function (P) {
   stato(qui, P).forEach(function (x) {
    if (!x.el) { return; }
    var c = corpo(x.el); if (c.querySelector('.nf-stato-ric')) { return; }
    var w = el('div', 'margin:0 0 8px;'); w.className = 'nf-stato-ric'; w.appendChild(pill(x.ok));
    c.insertBefore(w, c.firstChild);
   });
  });
  if (T.modulo.length === 0) { return; }
  var area = document.querySelector('textarea[name="Post"]') || document.querySelector('form textarea');
  if (!area) { return; }
  var R = riquadro('COMPILA IL MODULO \u00b7 ' + T.nome.toUpperCase());
  var dove = area.form || area.parentNode;
  dove.parentNode.insertBefore(R.box, dove);
  var lista = el('datalist'); lista.id = 'nf-pg-lista'; R.corpo.appendChild(lista);
  var schede = {};
  leggi('/?f=' + SCHEDE).then(function (d) {
   if (!d) { return; }
   var SALTA = ['regolamento', 'modello', 'leggere', 'prestavolt', 'elenco', 'importante', 'annuncio', 'info', 'dark mode', 'forumfree', 'app ', 'guida', 'tutorial'];
   var a = d.querySelectorAll('a[href*="t="]');
   for (var i = 0; i !== a.length; i++) {
    var h = a[i].getAttribute('href') || '', m = /[?&]t=(\d+)/.exec(h), t = tx(a[i]);
    if (!m || h.indexOf('st=') !== -1 || h.indexOf('view=') !== -1 || t.length < 3 || schede[norm(t)]) { continue; }
    var s = false; SALTA.forEach(function (z) { if (norm(t).indexOf(z) !== -1) { s = true; } }); if (s) { continue; }
    schede[norm(t)] = { nome: t, link: location.origin + '/?t=' + m[1] };
    var o = el('option'); o.value = t; lista.appendChild(o);
   }
  });
  var C = [], lab = 'display:block;font:600 10px Cinzel,Georgia,serif;letter-spacing:.18em;text-transform:uppercase;color:#C9A35E;margin:12px 0 5px;';
  var inp = 'display:block;width:100%;box-sizing:border-box;padding:8px 10px;background:#0d0709;border:1px solid #3a1f2c;border-radius:0;color:#F2E6D6;font:15px Georgia,serif;';
  T.modulo.forEach(function (m) {
   var w = el('div', ''); w.appendChild(el('label', lab, m[0]));
   var f;
   if (m[1] === 'scelta') {
    f = el('div', 'display:flex;flex-wrap:wrap;gap:6px;'); f.valore = '';
    m[2].split('|').forEach(function (v) {
     var b = el('button', 'padding:5px 12px;border-radius:99px;border:1px solid #6c2945;color:#E8DCCB;font:600 10px Cinzel,Georgia,serif;letter-spacing:.1em;text-transform:uppercase;background:transparent;', v);
     b.onclick = function () { f.valore = v; var bb = f.children; for (var i = 0; i !== bb.length; i++) { var on = bb[i] === b; bb[i].style.setProperty('background', on ? '#E5197E' : 'transparent', 'important'); bb[i].style.setProperty('border-color', on ? '#E5197E' : '#6c2945', 'important'); bb[i].style.setProperty('color', on ? '#0A0809' : '#E8DCCB', 'important'); } };
     f.appendChild(b);
    });
   } else if (m[1] === 'si') {
    f = el('label', 'display:flex;align-items:center;gap:8px;font:15px Georgia,serif;color:#E8DCCB;cursor:pointer;');
    var cb = el('input'); cb.type = 'checkbox'; f.appendChild(cb); f.appendChild(document.createTextNode('s\u00ec, ne abbiamo parlato tutti')); f.box = cb;
   } else if (m[1] === 'area') {
    f = el('textarea', inp + 'min-height:70px;resize:vertical;'); f.placeholder = m[2];
   } else {
    f = el('input', inp); f.type = m[1] === 'numero' ? 'number' : 'text'; f.placeholder = m[2];
    if (m[3]) { f.value = m[3]; }
    if (m[1] === 'data') { f.value = new Date().toLocaleDateString('it-IT', { timeZone: 'Europe/Rome', day: '2-digit', month: '2-digit', year: 'numeric' }); }
    if (m[1] === 'pg') { f.setAttribute('list', 'nf-pg-lista'); f.placeholder = m[2] + ' ( scrivi e scegli dall\u2019elenco)'; }
   }
   w.appendChild(f); R.corpo.appendChild(w); C.push({ m: m, f: f, w: w });
  });
  function valore(c) {
   if (c.m[1] === 'scelta') { return c.f.valore; }
   if (c.m[1] === 'si') { return c.f.box.checked ? 's\u00ec' : ''; }
   var v = c.f.value.trim();
   if (c.m[1] === 'pg' && v) {
    v = v.split(',').map(function (n) { n = n.trim(); var s = schede[norm(n)]; return s ? s.nome + ', ' + s.link : n; }).join(' \u00b7 ');
   }
   return v;
  }
  var avviso = el('div', 'font:italic 13px Georgia,serif;color:#ff6b8a;margin-top:10px;min-height:1px;');
  var bott = el('div', 'display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;');
  var metti = el('button', 'padding:7px 16px;border-radius:99px;border:1px solid #E5197E;color:#ffd6ea;font:700 10px Cinzel,Georgia,serif;letter-spacing:.15em;background:#0d0a0c;box-shadow:0 0 10px rgba(229,25,126,.6);text-shadow:0 0 6px #E5197E;', 'METTI NELLA RISPOSTA');
  var copia = el('button', 'padding:7px 16px;border-radius:99px;border:1px solid #B6FF3B;color:#B6FF3B;font:700 10px Cinzel,Georgia,serif;letter-spacing:.15em;background:#0d0a0c;box-shadow:0 0 8px rgba(182,255,59,.45);', 'COPIA');
  bott.appendChild(metti); bott.appendChild(copia); R.corpo.appendChild(bott); R.corpo.appendChild(avviso);
  function testo() {
   var manca = [];
   var righe = C.map(function (c) {
    var v = valore(c);
    if (!v && c.m[0] !== 'Cambia in scheda') { manca.push(c.m[0]); }
    if (!v && c.m[0] === 'Cambia in scheda') { v = 'niente'; }
    if (T.grassetto === 'bb') { return '[b]' + c.m[0] + ':[/b] ' + v; }
    return T.grassetto ? '<b>' + c.m[0] + ':</b> ' + v : c.m[0] + ': ' + v;
   });
   if (manca.length) { avviso.textContent = 'Manca: ' + manca.join(', '); return ''; }
   avviso.textContent = '';
   return righe.join('\n');
  }
  metti.onclick = function () {
   var t = testo(); if (!t) { return; }
   area.value = area.value.trim() ? area.value.replace(/\s+$/, '') + '\n\n' + t : t;
   area.dispatchEvent(new Event('input', { bubbles: true }));
   area.focus(); area.scrollIntoView({ block: 'center' });
   metti.textContent = 'MESSO \u2713'; setTimeout(function () { metti.textContent = 'METTI NELLA RISPOSTA'; }, 1800);
  };
  copia.onclick = function () {
   var t = testo(); if (!t) { return; }
   var ok = function () { copia.textContent = 'COPIATO \u2713'; setTimeout(function () { copia.textContent = 'COPIA'; }, 1800); };
   try { navigator.clipboard.writeText(t).then(ok, function () { area.value = t; ok(); }); } catch (e) { ok(); }
  };
 }
 if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', via); } else { via(); }
})();

/* ===== Stili della scheda ===== */
(function () {
 var CSS = ".nfsc.nfx{max-width:900px !important;margin:20px auto !important;padding:0 0 30px !important;position:relative !important;overflow:hidden !important;box-sizing:border-box !important;background:var(--bg) !important;color:var(--ink) !important;font-family:var(--bf) !important;font-size:15px !important;line-height:1.6 !important;border:0 !important;border-radius:0 !important;box-shadow:0 20px 60px rgba(0,0,0,.6) !important;text-align:left !important}.nfsc.nfx *{box-sizing:border-box !important}.nfsc.nfx .nfsc-top{display:none !important}.nfsc.nfx .nfsc-r1{display:block !important;position:relative !important;margin:0 !important;padding:0 !important;background:none !important;border:0 !important;grid-template-columns:none !important;gap:0 !important}.nfsc.nfx .nfsc-polaroid{position:relative !important;display:block !important;margin:0 !important;padding:0 !important;border:0 !important;background:#000 !important;box-shadow:none !important;transform:none !important;width:100% !important;height:auto !important;float:none !important}.nfsc.nfx .nfsc-ph{position:relative !important;display:block !important;width:100% !important;height:100% !important;margin:0 !important;padding:0 !important;border:0 !important;background:#111 !important;overflow:hidden !important;transform:none !important;box-shadow:none !important}.nfsc.nfx .nfsc-ph img{display:block !important;width:100% !important;height:100% !important;max-width:none !important;object-fit:cover !important;object-position:center 25% !important;margin:0 !important;border:0 !important}.nfsc.nfx .nfsc-seal{display:none !important}.nfsc.nfx .nfsc-id{position:relative !important;display:block !important;margin:0 !important;padding:0 34px !important;background:none !important;border:0 !important;text-align:center !important;width:auto !important;float:none !important}.nfsc.nfx .nfsc-lbl{display:none !important}.nfsc.nfx .nfsc-name{display:block !important;margin:0 !important;padding:0 !important;background:none !important;border:0 !important;font-family:var(--hf) !important;font-size:58px !important;line-height:1 !important;color:var(--ink) !important;text-transform:none !important;letter-spacing:0 !important;text-shadow:none !important}.nfsc.nfx .nfx-n2{display:block !important;font-family:var(--lf) !important;font-size:15px !important;letter-spacing:7px !important;text-transform:uppercase !important;margin-top:10px !important;color:var(--ink) !important}.nfsc.nfx .nfsc-val{display:block !important;margin:12px 0 0 !important;padding:0 !important;font-family:var(--lf) !important;font-size:10px !important;letter-spacing:4px !important;text-transform:uppercase !important;color:var(--muted) !important;background:none !important;border:0 !important}.nfsc.nfx .nfsc-two{display:flex !important;flex-wrap:wrap !important;justify-content:center !important;gap:4px 22px !important;margin:14px 0 0 !important;padding:0 !important;background:none !important;border:0 !important;grid-template-columns:none !important}.nfsc.nfx .nfsc-id .nfsc-two{display:inline-flex !important;margin:14px 10px 0 !important}.nfsc.nfx .nfsc-box{display:block !important;margin:0 !important;padding:0 !important;background:none !important;border:0 !important;box-shadow:none !important;text-align:center !important;min-width:0 !important;width:auto !important}.nfsc.nfx .nfsc-box h4{margin:0 !important;padding:0 !important;font-family:var(--lf) !important;font-size:8px !important;font-weight:600 !important;letter-spacing:3px !important;text-transform:uppercase !important;color:var(--muted) !important;background:none !important;border:0 !important}.nfsc.nfx .nfsc-box p{margin:2px 0 0 !important;padding:0 !important;font-family:var(--bf) !important;font-size:15px !important;color:var(--ink) !important;background:none !important;border:0 !important}.nfsc.nfx .nfsc-box p b{display:none !important}.nfsc.nfx .nfsc-quote{display:block !important;margin:22px auto 0 !important;padding:0 !important;max-width:560px !important;font-family:var(--qf) !important;font-style:italic !important;font-size:20px !important;line-height:1.4 !important;color:var(--quote) !important;background:none !important;border:0 !important;text-align:center !important;quotes:none !important}.nfsc.nfx .nfsc-quote::before,.nfsc.nfx .nfsc-quote::after{content:none !important;display:none !important}.nfsc.nfx .nfsc-sec{position:relative !important;display:block !important;margin:30px 34px 0 !important;padding:0 !important;background:none !important;border:0 !important;box-shadow:none !important;border-radius:0 !important;min-width:0 !important;width:auto !important}.nfsc.nfx .nfsc-sec h3{display:block !important;margin:0 0 12px !important;padding:0 0 8px !important;font-family:var(--lf) !important;font-size:12px !important;font-weight:700 !important;letter-spacing:5px !important;text-transform:uppercase !important;color:var(--acc) !important;background:none !important;border:0 !important;border-bottom:1px solid var(--line) !important;text-align:left !important}.nfsc.nfx .nfsc-text{display:block !important;margin:0 !important;padding:0 !important;max-height:none !important;overflow:visible !important;font-family:var(--bf) !important;font-size:15.5px !important;line-height:1.7 !important;color:var(--ink) !important;background:none !important;border:0 !important;white-space:pre-line !important;text-align:justify !important}.nfsc.nfx .nfsc-story .nfsc-text{max-height:420px !important;overflow:auto !important;padding-right:8px !important}.nfsc.nfx .nfsc-text ul{margin:14px 0 0 !important;padding:0 !important;list-style:none !important;display:flex !important;flex-wrap:wrap !important;gap:6px !important;white-space:normal !important}.nfsc.nfx .nfsc-text li{margin:0 !important;padding:4px 12px !important;border:1px solid var(--line) !important;border-radius:99px !important;font-size:12px !important;color:var(--ink) !important;background:none !important;list-style:none !important}.nfsc.nfx .nfsc-r2,.nfsc.nfx .nfsc-r3{display:grid !important;grid-template-columns:1fr 1fr !important;gap:0 26px !important;margin:0 34px !important;padding:0 !important;background:none !important;border:0 !important}.nfsc.nfx .nfsc-r2>.nfsc-sec,.nfsc.nfx .nfsc-r3>.nfsc-sec{margin:30px 0 0 !important}.nfsc.nfx .nfsc-r2>.nfsc-sec:first-child{grid-column:1/-1 !important}.nfsc.nfx .nfsc-stats{display:flex !important;justify-content:space-between !important;gap:10px !important;margin:0 !important;padding:0 !important;background:none !important;border:0 !important}.nfsc.nfx .nfsc-stats>div{flex:1 !important;display:flex !important;flex-direction:column !important;align-items:center !important;justify-content:center !important;gap:0 !important;margin:0 !important;padding:10px 0 !important;background:none !important;border:0 !important;text-align:center !important;min-width:0 !important}.nfsc.nfx .nfsc-stats span{order:2 !important;display:block !important;font-family:var(--lf) !important;font-size:8px !important;font-weight:600 !important;letter-spacing:2px !important;text-transform:uppercase !important;color:var(--muted) !important}.nfsc.nfx .nfsc-stats i{display:none !important}.nfsc.nfx .nfsc-stats b{order:1 !important;display:block !important;font-family:var(--hf) !important;font-size:30px !important;line-height:1 !important;font-weight:700 !important;color:var(--acc) !important}.nfsc.nfx .nfsc-r2 .nfsc-two{justify-content:flex-start !important;margin-top:14px !important;gap:6px 30px !important}.nfsc.nfx .nfsc-r2 .nfsc-box{text-align:left !important}.nfsc.nfx .nfsc-curse-in{display:block !important;margin:0 !important;padding:0 !important;background:none !important;border:0 !important}.nfsc.nfx .nfsc-curse-in b{display:block !important;font-family:var(--hf) !important;font-size:19px !important;color:var(--ink) !important}.nfsc.nfx .nfsc-curse-in p{margin:4px 0 0 !important;font-size:14px !important;color:var(--muted) !important}.nfsc.nfx .nfsc-scroll{max-height:300px !important;overflow:auto !important;padding-right:6px !important}.nfsc.nfx .nfsc-list{display:block !important;margin:0 !important;padding:0 !important;list-style:none !important;background:none !important;border:0 !important}.nfsc.nfx .nfsc-list li{display:block !important;margin:0 !important;padding:9px 0 !important;border:0 !important;border-bottom:1px solid var(--line) !important;font-size:14px !important;line-height:1.5 !important;color:var(--muted) !important;background:none !important;list-style:none !important}.nfsc.nfx .nfsc-list li b{display:block !important;font-family:var(--hf) !important;font-size:17px !important;font-weight:700 !important;color:var(--ink) !important;margin:0 0 2px !important}.nfsc.nfx .nfsc-legami,.nfsc.nfx .nfsc-items{display:flex !important;flex-wrap:wrap !important;gap:16px !important;margin:0 !important;padding:0 !important;background:none !important;border:0 !important}.nfsc.nfx .nfsc-leg,.nfsc.nfx .nfsc-item{display:block !important;width:118px !important;margin:0 !important;padding:0 !important;background:none !important;border:0 !important;box-shadow:none !important;transform:none !important;text-align:center !important}.nfsc.nfx .nfsc-pol{position:relative !important;display:block !important;margin:0 !important;padding:0 !important;background:none !important;border:0 !important;box-shadow:none !important;transform:none !important}.nfsc.nfx .nfsc-leg .nfsc-ph,.nfsc.nfx .nfsc-item .nfsc-ph{height:150px !important;border:1px solid var(--line) !important}.nfsc.nfx .nfsc-pol em{display:block !important;margin:6px 0 0 !important;font-family:var(--lf) !important;font-style:normal !important;font-size:8px !important;letter-spacing:2px !important;text-transform:uppercase !important;color:var(--acc) !important}.nfsc.nfx .nfsc-leg>b,.nfsc.nfx .nfsc-item>b{display:block !important;margin:2px 0 0 !important;font-family:var(--hf) !important;font-size:15px !important;line-height:1.2 !important;color:var(--ink) !important}.nfsc.nfx .nfsc-item small{display:block !important;font-size:12px !important;line-height:1.35 !important;color:var(--muted) !important}.nfsc.nfx .nfsc-papers{display:block !important;margin:0 !important;padding:0 !important;background:none !important;border:0 !important}.nfsc.nfx .nfsc-paper{display:block !important;margin:0 0 12px !important;padding:0 !important;background:none !important;border:0 !important;box-shadow:none !important;transform:none !important}.nfsc.nfx .nfsc-paper h5{margin:0 !important;font-family:var(--lf) !important;font-size:9px !important;letter-spacing:3px !important;text-transform:uppercase !important;color:var(--acc) !important}.nfsc.nfx .nfsc-paper p{margin:3px 0 0 !important;font-size:14px !important;color:var(--ink) !important}.nfsc.nfx .nfsc-notes{display:block !important;margin:0 !important;padding:0 !important;font-size:14px !important;line-height:1.7 !important;color:var(--ink) !important;background:none !important;border:0 !important;white-space:pre-line !important}.nfsc.nfx a{color:var(--acc) !important;text-decoration:none !important}.nfsc.nfx .nfsc-scroll::-webkit-scrollbar,.nfsc.nfx .nfsc-text::-webkit-scrollbar{width:4px !important}.nfsc.nfx .nfsc-scroll::-webkit-scrollbar-thumb,.nfsc.nfx .nfsc-text::-webkit-scrollbar-thumb{background:var(--line) !important}.nfsc.nfx .nfx-deco{position:absolute !important;pointer-events:none !important;display:block !important}.nfsc.nfx .nfx-crediti{display:block !important;margin:24px 34px 0 !important;font-family:var(--lf) !important;font-size:9px !important;line-height:1.9 !important;letter-spacing:3px !important;text-transform:uppercase !important;color:var(--muted) !important;text-align:center !important}.nfsc.nfx .nfsc-playlist{display:flex !important;align-items:center !important;gap:14px !important;max-width:420px !important;margin:24px auto 0 !important;padding:10px 14px !important;border:1px solid var(--line) !important;border-radius:10px !important;background:rgba(255,255,255,.03) !important;text-align:left !important}.nfsc.nfx .nfsc-playlist .nfsc-ph{flex:none !important;width:54px !important;height:54px !important;border-radius:6px !important}.nfsc.nfx .nfsc-playlist b{display:block !important;font-family:var(--hf) !important;font-size:16px !important;color:var(--ink) !important}.nfsc.nfx .nfsc-playlist small{display:block !important;font-size:12px !important;color:var(--muted) !important}.nfsc.nfx .nfsc-playlist>div:not(.nfsc-ph){flex:1 !important;min-width:0 !important}.nfsc.nfx .nfsc-playlist a{flex:none !important;width:42px !important;height:42px !important;border-radius:50% !important;background:var(--acc) !important;color:var(--bg) !important;display:flex !important;align-items:center !important;justify-content:center !important;font-size:16px !important}.nfsc.nfx-titoli{--bg:#050304 !important;--ink:#eadfcd !important;--muted:#8f8070 !important;--acc:#d4af6a !important;--quote:#cdbfae !important;--line:#2a1d18 !important;--hf:'Cormorant Garamond',Georgia,serif !important;--bf:'Cormorant Garamond',Georgia,serif !important;--lf:Cinzel,Georgia,serif !important;--qf:'Cormorant Garamond',Georgia,serif !important;font-size:17px !important}.nfsc.nfx-titoli .nfsc-polaroid{height:560px !important;border-top:60px solid #000 !important}.nfsc.nfx-titoli .nfsc-ph img{filter:saturate(.85) contrast(1.08) sepia(.15) !important}.nfsc.nfx-titoli .nfsc-polaroid::after{content:'' !important;position:absolute !important;left:0 !important;right:0 !important;bottom:0 !important;height:60% !important;background:linear-gradient(180deg,rgba(5,3,4,0),#050304 92%) !important;z-index:1 !important}.nfsc.nfx-titoli .nfx-presenta{top:22px !important;left:0 !important;right:0 !important;text-align:center !important;font:500 10px Cinzel,serif !important;letter-spacing:8px !important;color:#8f8070 !important;z-index:3 !important}.nfsc.nfx-titoli .nfsc-id{margin-top:-150px !important;z-index:2 !important}.nfsc.nfx-titoli .nfsc-name{font-size:86px !important;font-weight:700 !important;line-height:.9 !important}.nfsc.nfx-titoli .nfx-n1{background:linear-gradient(180deg,#f6e3b0 0%,#d4af6a 45%,#8a6a32 100%) !important;-webkit-background-clip:text !important;background-clip:text !important;color:transparent !important}.nfsc.nfx-titoli .nfx-n2{font-size:17px !important;letter-spacing:9px !important;color:#e9dcc6 !important}.nfsc.nfx-titoli .nfsc-val{color:#D04A5C !important}.nfsc.nfx-titoli .nfsc-id .nfsc-box p{font-family:Cinzel,serif !important;font-size:11px !important;letter-spacing:2px !important;text-transform:uppercase !important}.nfsc.nfx-titoli .nfsc-sec h3{text-align:center !important;border:0 !important;letter-spacing:8px !important}.nfsc.nfx-titoli .nfsc-sec h3::after{content:'' !important;display:block !important;width:60px !important;height:1px !important;background:#8a6a32 !important;margin:10px auto 0 !important}.nfsc.nfx-vetrata{--bg:radial-gradient(ellipse at 50% 0%,#24101d 0%,#0a0509 55%) !important;--ink:#eadfcd !important;--muted:#a08a96 !important;--acc:#d4af6a !important;--quote:#cdbfae !important;--line:#3a2030 !important;--hf:'Cormorant Garamond',Georgia,serif !important;--bf:'Cormorant Garamond',Georgia,serif !important;--lf:Cinzel,Georgia,serif !important;--qf:'Cormorant Garamond',Georgia,serif !important;background:radial-gradient(ellipse at 50% 0%,#24101d 0%,#0a0509 55%) !important;font-size:17px !important;border:1px solid #5b4a30 !important;outline:1px solid #2a1d10 !important;outline-offset:-10px !important}.nfsc.nfx-vetrata .nfsc-r1{padding-top:70px !important}.nfsc.nfx-vetrata .nfsc-polaroid{width:340px !important;height:460px !important;margin:0 auto !important;background:#1a0a14 !important;border-radius:170px 170px 0 0 !important;box-shadow:0 0 0 6px #0d0609,0 0 0 9px #c9a35e,0 0 0 16px #0d0609,0 0 0 17px rgba(201,163,94,.55),0 0 80px rgba(201,163,94,.25) !important}.nfsc.nfx-vetrata .nfsc-ph{border-radius:170px 170px 0 0 !important}.nfsc.nfx-vetrata .nfsc-polaroid::after{content:'' !important;position:absolute !important;inset:0 !important;border-radius:170px 170px 0 0 !important;background:linear-gradient(180deg,rgba(122,44,78,.25),rgba(0,0,0,0) 40%,rgba(13,6,9,.55)) !important;z-index:1 !important}.nfsc.nfx-vetrata .nfx-rosone{top:14px !important;left:50% !important;width:120px !important;height:52px !important;margin-left:-60px !important;z-index:3 !important}.nfsc.nfx-vetrata .nfx-davanzale{display:block !important;width:400px !important;height:12px !important;margin:0 auto !important;background:linear-gradient(180deg,#f3dfa6,#8a6a32) !important}.nfsc.nfx-vetrata .nfsc-id{padding-top:22px !important}.nfsc.nfx-vetrata .nfsc-name{display:inline-block !important;padding:14px 64px 12px !important;background:#3a0f1c !important;clip-path:polygon(0 0,100% 0,94% 50%,100% 100%,0 100%,6% 50%) !important;font-family:'Cinzel Decorative',Cinzel,serif !important;font-size:40px !important}.nfsc.nfx-vetrata .nfx-n1{background:linear-gradient(180deg,#f6e3b0,#d4af6a 50%,#8a6a32) !important;-webkit-background-clip:text !important;background-clip:text !important;color:transparent !important}.nfsc.nfx-vetrata .nfx-n2{font-size:11px !important;letter-spacing:6px !important;margin-top:6px !important;color:#e9dcc6 !important}.nfsc.nfx-vetrata .nfsc-val{color:#D04A5C !important;font-family:'Cormorant Garamond',serif !important;font-style:italic !important;font-size:15px !important;letter-spacing:1px !important;text-transform:none !important}.nfsc.nfx-vetrata .nfsc-stats{justify-content:center !important;gap:14px !important}.nfsc.nfx-vetrata .nfsc-stats>div{flex:none !important;width:76px !important;height:76px !important;border-radius:50% !important;border:1px solid #c9a35e !important;box-shadow:0 0 16px rgba(201,163,94,.3),inset 0 0 14px rgba(201,163,94,.2) !important;padding:0 !important}.nfsc.nfx-vetrata .nfsc-stats b{font-size:28px !important;color:#f3dfa6 !important}.nfsc.nfx-vetrata .nfsc-stats span{font-size:7px !important;letter-spacing:1px !important}.nfsc.nfx-vetrata .nfsc-sec h3{text-align:center !important;border-bottom:0 !important;background:linear-gradient(90deg,transparent,#3a2030,transparent) bottom/100% 1px no-repeat !important}.nfsc.nfx-vetrata .nfsc-sec h3::before{content:'\\2720  ' !important}.nfsc.nfx-balcone{--bg:#07050a !important;--ink:#ecdfcb !important;--muted:#a08a96 !important;--acc:#ffd79a !important;--quote:#cdbfae !important;--line:#2c2030 !important;--hf:'Cormorant Garamond',Georgia,serif !important;--bf:'Cormorant Garamond',Georgia,serif !important;--lf:Cinzel,Georgia,serif !important;--qf:'Cormorant Garamond',Georgia,serif !important;font-size:17px !important}.nfsc.nfx-balcone .nfsc-polaroid{height:540px !important;margin:16px !important;width:auto !important;border:1px solid #c9a35e !important}.nfsc.nfx-balcone .nfsc-ph img{filter:sepia(.25) saturate(.9) !important}.nfsc.nfx-balcone .nfsc-polaroid::before{content:'' !important;position:absolute !important;inset:0 !important;z-index:1 !important;background:radial-gradient(ellipse at 22% 14%,rgba(255,196,120,.55),rgba(255,160,90,.12) 30%,rgba(0,0,0,0) 55%),linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(7,5,10,.9)) !important}.nfsc.nfx-balcone .nfx-ringhiera{left:0 !important;right:0 !important;bottom:0 !important;height:120px !important;z-index:2 !important}.nfsc.nfx-balcone .nfx-ricciolo{top:4px !important;width:130px !important;height:64px !important;z-index:3 !important}.nfsc.nfx-balcone .nfx-ricciolo.l{left:4px !important}.nfsc.nfx-balcone .nfx-ricciolo.r{right:4px !important;transform:scaleX(-1) !important}.nfsc.nfx-balcone .nfsc-id{display:grid !important;grid-template-columns:1fr auto !important;align-items:end !important;text-align:left !important;padding:10px 34px 0 !important}.nfsc.nfx-balcone .nfsc-name{grid-column:1 !important;font-size:70px !important;font-weight:700 !important}.nfsc.nfx-balcone .nfx-n1{background:linear-gradient(180deg,#f6e3b0,#d4af6a 50%,#8a6a32) !important;-webkit-background-clip:text !important;background-clip:text !important;color:transparent !important}.nfsc.nfx-balcone .nfx-n2{font-size:14px !important}.nfsc.nfx-balcone .nfsc-val{grid-column:1 !important}.nfsc.nfx-balcone .nfsc-id .nfsc-two{grid-column:2 !important;display:flex !important;flex-direction:column !important;align-items:flex-end !important;gap:2px !important;margin:0 !important}.nfsc.nfx-balcone .nfsc-id .nfsc-two:nth-of-type(1){grid-row:1 !important}.nfsc.nfx-balcone .nfsc-id .nfsc-box{text-align:right !important}.nfsc.nfx-balcone .nfsc-id .nfsc-box h4{display:none !important}.nfsc.nfx-balcone .nfsc-id .nfsc-box p{font-family:Cinzel,serif !important;font-size:10px !important;letter-spacing:2px !important;text-transform:uppercase !important;color:#a08a96 !important}.nfsc.nfx-balcone .nfsc-quote{grid-column:1/-1 !important;text-align:left !important;margin-left:0 !important;border-top:1px solid !important;border-image:linear-gradient(90deg,#c9a35e,transparent) 1 !important;padding-top:16px !important}.nfsc.nfx-balcone .nfsc-sec h3{border-image:linear-gradient(90deg,#c9a35e,transparent) 1 !important}.nfsc.nfx-nouveau{--bg:#120a0d !important;--ink:#ecdfcb !important;--muted:#a08a96 !important;--acc:#d4af6a !important;--quote:#cdbfae !important;--line:#3a2a20 !important;--hf:'Cormorant Garamond',Georgia,serif !important;--bf:'Cormorant Garamond',Georgia,serif !important;--lf:Cinzel,Georgia,serif !important;--qf:'Cormorant Garamond',Georgia,serif !important;font-size:17px !important;padding:22px 22px 40px !important;border:2px solid #c9a35e !important;outline:1px solid rgba(201,163,94,.55) !important;outline-offset:-12px !important}.nfsc.nfx-nouveau .nfx-angolo{width:120px !important;height:120px !important;z-index:0 !important}.nfsc.nfx-nouveau .nfx-angolo.tl{top:18px !important;left:18px !important}.nfsc.nfx-nouveau .nfx-angolo.tr{top:18px !important;right:18px !important;transform:scaleX(-1) !important}.nfsc.nfx-nouveau .nfx-angolo.bl{bottom:18px !important;left:18px !important;transform:scaleY(-1) !important}.nfsc.nfx-nouveau .nfx-angolo.br{bottom:18px !important;right:18px !important;transform:scale(-1,-1) !important}.nfsc.nfx-nouveau .nfsc-r1{padding-top:60px !important;z-index:1 !important}.nfsc.nfx-nouveau .nfsc-polaroid{width:300px !important;height:300px !important;margin:0 auto !important;border-radius:50% !important;background:#2a0f18 !important;box-shadow:0 0 0 6px #120a0d,0 0 0 9px #c9a35e,0 0 0 24px #120a0d,0 0 0 25px rgba(201,163,94,.6),0 0 0 36px #120a0d,0 0 0 37px rgba(201,163,94,.3),0 0 90px rgba(232,201,138,.25) !important}.nfsc.nfx-nouveau .nfsc-ph{border-radius:50% !important}.nfsc.nfx-nouveau .nfsc-polaroid::after{content:'' !important;position:absolute !important;inset:0 !important;border-radius:50% !important;background:radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(138,58,74,.45)) !important;z-index:1 !important}.nfsc.nfx-nouveau .nfsc-id{padding-top:56px !important}.nfsc.nfx-nouveau .nfsc-name{font-family:'Cinzel Decorative',Cinzel,serif !important;font-size:52px !important;letter-spacing:3px !important;text-transform:uppercase !important}.nfsc.nfx-nouveau .nfx-n1{background:linear-gradient(180deg,#f6e3b0,#d4af6a 50%,#8a6a32) !important;-webkit-background-clip:text !important;background-clip:text !important;color:transparent !important}.nfsc.nfx-nouveau .nfx-n2{font-family:'Cormorant Garamond',serif !important;font-style:italic !important;font-size:22px !important;letter-spacing:1px !important;text-transform:none !important;color:#e9dcc6 !important;margin-top:6px !important}.nfsc.nfx-nouveau .nfsc-val{color:#D04A5C !important}.nfsc.nfx-nouveau .nfsc-stats{gap:8px !important}.nfsc.nfx-nouveau .nfsc-stats>div{border:1px solid #8a6a32 !important;border-radius:40px 40px 4px 4px !important;padding:16px 0 8px !important}.nfsc.nfx-nouveau .nfsc-stats b{background:linear-gradient(180deg,#f6e3b0,#d4af6a 50%,#8a6a32) !important;-webkit-background-clip:text !important;background-clip:text !important;color:transparent !important}.nfsc.nfx-nouveau .nfsc-sec,.nfsc.nfx-nouveau .nfsc-r2,.nfsc.nfx-nouveau .nfsc-r3{margin-left:20px !important;margin-right:20px !important;z-index:1 !important}.nfsc.nfx-nouveau .nfsc-r2>.nfsc-sec,.nfsc.nfx-nouveau .nfsc-r3>.nfsc-sec{margin-left:0 !important;margin-right:0 !important}.nfsc.nfx-nouveau .nfsc-sec h3{text-align:center !important;border-bottom:0 !important;font-family:'Cinzel Decorative',Cinzel,serif !important;letter-spacing:3px !important}.nfsc.nfx-nouveau .nfsc-sec h3::after{content:'' !important;display:block !important;height:7px !important;margin-top:8px !important;border-top:1px solid #8a6a32 !important;border-bottom:1px solid #8a6a32 !important}.nfsc.nfx-trailer{--bg:#030303 !important;--ink:#f2ece0 !important;--muted:#8f8a80 !important;--acc:#D04A5C !important;--quote:#ffe066 !important;--line:#262222 !important;--hf:Cinzel,Georgia,serif !important;--bf:Inter,Arial,sans-serif !important;--lf:Inter,Arial,sans-serif !important;--qf:Inter,Arial,sans-serif !important;font-size:14.5px !important}.nfsc.nfx-trailer .nfsc-r1{padding-top:56px !important}.nfsc.nfx-trailer .nfsc-polaroid{aspect-ratio:2.39/1 !important;height:auto !important}.nfsc.nfx-trailer .nfsc-ph img{filter:contrast(1.12) saturate(.75) !important}.nfsc.nfx-trailer .nfsc-polaroid::after{content:'' !important;position:absolute !important;inset:0 !important;z-index:1 !important;background:linear-gradient(180deg,rgba(20,60,80,.28),rgba(5,10,14,.15) 60%,rgba(0,0,0,.55)) !important;mix-blend-mode:multiply !important}.nfsc.nfx-trailer .nfx-rec{top:12px !important;left:14px !important;z-index:3 !important;font:600 10px Inter,sans-serif !important;letter-spacing:1px !important;color:#f2f2f2 !important;opacity:.8 !important}.nfsc.nfx-trailer .nfx-rec::first-letter{color:#e0303a !important}.nfsc.nfx-trailer .nfx-sub{left:20px !important;right:20px !important;bottom:16px !important;z-index:3 !important;text-align:center !important;font:600 16px/1.35 Inter,sans-serif !important;color:#ffe066 !important;text-shadow:0 1px 3px #000,0 0 2px #000 !important}.nfsc.nfx-trailer .nfx-tag{display:block !important;margin:34px 0 0 !important;text-align:center !important;font:600 10px Cinzel,serif !important;letter-spacing:7px !important;color:#8f8a80 !important}.nfsc.nfx-trailer .nfsc-id{padding-top:10px !important}.nfsc.nfx-trailer .nfsc-name{font-family:Cinzel,serif !important;font-weight:900 !important;font-size:66px !important;letter-spacing:4px !important;text-transform:uppercase !important}.nfsc.nfx-trailer .nfx-n2{font-family:Cinzel,serif !important;font-weight:700 !important;font-size:14px !important;letter-spacing:8px !important;color:#D04A5C !important}.nfsc.nfx-trailer .nfsc-id .nfsc-two{gap:0 !important}.nfsc.nfx-trailer .nfsc-id .nfsc-box{padding:0 14px !important;border-left:1px solid #444 !important}.nfsc.nfx-trailer .nfsc-id .nfsc-two .nfsc-box:first-child{border-left:0 !important}.nfsc.nfx-trailer .nfsc-id .nfsc-box h4{display:none !important}.nfsc.nfx-trailer .nfsc-id .nfsc-box p{font:600 10px Inter,sans-serif !important;letter-spacing:3px !important;text-transform:uppercase !important;color:#cfc8bb !important}.nfsc.nfx-trailer .nfsc-quote{display:none !important}.nfsc.nfx-trailer .nfsc-stats{flex-direction:column !important;gap:10px !important}.nfsc.nfx-trailer .nfsc-stats>div{display:grid !important;grid-template-columns:120px 1fr 34px !important;align-items:center !important;gap:12px !important;padding:0 !important;text-align:left !important}.nfsc.nfx-trailer .nfsc-stats span{order:0 !important;font:600 10px Inter,sans-serif !important;letter-spacing:2px !important;color:#cfc8bb !important}.nfsc.nfx-trailer .nfsc-stats i{display:block !important;height:10px !important;font-size:0 !important;color:transparent !important;background:linear-gradient(90deg,#D04A5C calc(var(--p,10)*1%),#2a2626 0) !important;-webkit-mask:repeating-linear-gradient(90deg,#000 0 calc(10% - 3px),transparent calc(10% - 3px) 10%) !important;mask:repeating-linear-gradient(90deg,#000 0 calc(10% - 3px),transparent calc(10% - 3px) 10%) !important}.nfsc.nfx-trailer .nfsc-stats b{order:0 !important;font:700 16px Inter,sans-serif !important;color:#f2ece0 !important;text-align:right !important}.nfsc.nfx-trailer .nfsc-stats>div.nfx-top i{background:linear-gradient(90deg,#ffe066 calc(var(--p,10)*1%),#2a2626 0) !important}.nfsc.nfx-trailer .nfsc-sec h3{font:700 11px Inter,sans-serif !important;letter-spacing:5px !important;color:#f2ece0 !important;border-bottom:1px solid #262222 !important}.nfsc.nfx-trailer .nfsc-list li b,.nfsc.nfx-trailer .nfsc-curse-in b,.nfsc.nfx-trailer .nfsc-leg>b,.nfsc.nfx-trailer .nfsc-item>b{font:600 15px Inter,sans-serif !important}.nfsc.nfx-trailer .nfsc-text{text-align:left !important;font-size:14.5px !important}.nfsc.nfx-specchio{--bg:radial-gradient(ellipse at 50% 0%,#2e161a 0%,#0a0507 60%) !important;--ink:#ecdfcb !important;--muted:#a08a96 !important;--acc:#e8c98a !important;--quote:#cdbfae !important;--line:#3a2220 !important;--hf:'Cormorant Garamond',Georgia,serif !important;--bf:'Cormorant Garamond',Georgia,serif !important;--lf:Cinzel,Georgia,serif !important;--qf:'Cormorant Garamond',Georgia,serif !important;background:radial-gradient(ellipse at 50% 0%,#2e161a 0%,#0a0507 60%) !important;font-size:17px !important}.nfsc.nfx-specchio .nfsc-r1{padding-top:80px !important}.nfsc.nfx-specchio .nfsc-polaroid{width:280px !important;height:380px !important;margin:0 auto !important;background:none !important;overflow:visible !important}.nfsc.nfx-specchio .nfx-cornice{left:-58px !important;top:-56px !important;width:396px !important;height:500px !important;z-index:0 !important}.nfsc.nfx-specchio .nfsc-ph{position:relative !important;z-index:1 !important;border-radius:50% !important;background:#1d2328 !important;box-shadow:0 0 0 5px #c9a35e,0 0 0 8px #5e4520,inset 0 0 40px rgba(0,0,0,.6) !important}.nfsc.nfx-specchio .nfsc-ph::after{content:'' !important;position:absolute !important;inset:0 !important;border-radius:50% !important;z-index:2 !important;background:linear-gradient(135deg,rgba(255,255,255,.14),rgba(255,255,255,0) 35%,rgba(0,0,0,0) 65%,rgba(0,0,0,.35)) !important}.nfsc.nfx-specchio .nfx-crepa{inset:0 !important;z-index:3 !important;border-radius:50% !important}.nfsc.nfx-specchio.vuoto .nfsc-ph img{opacity:.1 !important;filter:blur(3px) grayscale(1) !important}.nfsc.nfx-specchio .nfx-riflesso{left:0 !important;right:0 !important;top:46% !important;z-index:4 !important;text-align:center !important;font:600 9px Cinzel,serif !important;letter-spacing:5px !important;color:rgba(223,231,236,.5) !important}.nfsc.nfx-specchio .nfsc-id{padding-top:90px !important}.nfsc.nfx-specchio .nfsc-name{font-size:68px !important;font-weight:700 !important}.nfsc.nfx-specchio .nfx-n1{background:linear-gradient(180deg,#fbe9b8,#c9a35e 50%,#5e4520) !important;-webkit-background-clip:text !important;background-clip:text !important;color:transparent !important}.nfsc.nfx-specchio .nfsc-val{color:#D04A5C !important;font-family:'Cormorant Garamond',serif !important;font-style:italic !important;font-size:16px !important;letter-spacing:1px !important;text-transform:none !important}.nfsc.nfx-specchio .nfsc-sec h3{text-align:center !important;border-bottom:0 !important}.nfsc.nfx-specchio .nfsc-sec h3::after{content:'\\2766' !important;display:block !important;font-size:14px !important;margin-top:4px !important;color:#8a6a32 !important;letter-spacing:0 !important}.nfsc.nfx-rivista{--bg:#0b0709 !important;--ink:#f3ece6 !important;--muted:#b9aeb6 !important;--acc:#ff2d8f !important;--acc2:#c6ff3d !important;--quote:#0b0709 !important;--line:#3a3036 !important;--hf:Anton,Oswald,Impact,sans-serif !important;--bf:Inter,Arial,sans-serif !important;--lf:Oswald,Arial,sans-serif !important;--qf:Anton,Impact,sans-serif !important;font-size:14.5px !important;background:#0b0709 !important}.nfsc.nfx-rivista .nfsc-top{display:block !important;position:absolute !important;top:22px !important;left:24px !important;z-index:5 !important;margin:0 !important;padding:0 !important;background:none !important;border:0 !important}.nfsc.nfx-rivista .nfsc-logo{margin:0 !important;padding:0 !important;background:none !important;border:0 !important}.nfsc.nfx-rivista .nfsc-logo span{display:block !important;font:400 26px/0.95 Anton,Impact,sans-serif !important;color:#c6ff3d !important;text-transform:uppercase !important;width:150px !important}.nfsc.nfx-rivista .nfsc-logo small{display:block !important;font:inherit !important;color:inherit !important}.nfsc.nfx-rivista .nfsc-logo span::after{content:'forum urban fantasy italiano' !important;display:block !important;margin-top:12px !important;padding-top:8px !important;border-top:3px solid #ff2d8f !important;width:70px !important;font:500 8px/1.6 Inter,sans-serif !important;letter-spacing:3px !important;color:#e9dfe6 !important;text-transform:uppercase !important;white-space:normal !important}.nfsc.nfx-rivista .nfsc-polaroid{height:640px !important}.nfsc.nfx-rivista .nfsc-ph img{object-position:30% 20% !important}.nfsc.nfx-rivista .nfsc-polaroid::after{content:'' !important;position:absolute !important;inset:0 !important;z-index:1 !important;background:linear-gradient(90deg,rgba(255,45,143,.28),rgba(11,7,9,0) 45%,rgba(11,7,9,.75)),linear-gradient(180deg,rgba(11,7,9,0) 62%,#0b0709) !important}.nfsc.nfx-rivista .nfsc-id{position:absolute !important;top:150px !important;right:30px !important;left:44% !important;z-index:4 !important;padding:0 !important;text-align:right !important}.nfsc.nfx-rivista .nfsc-name{font-family:Anton,Impact,sans-serif !important;font-size:100px !important;line-height:.95 !important;text-transform:uppercase !important;color:#f6efe6 !important}.nfsc.nfx-rivista .nfx-n2{font-family:Anton,Impact,sans-serif !important;font-size:100px !important;line-height:.95 !important;letter-spacing:0 !important;margin:0 !important;color:#ff2d8f !important;text-shadow:0 0 18px rgba(255,45,143,.45) !important}.nfsc.nfx-rivista .nfx-n2::after{content:'' !important;display:block !important;height:8px !important;margin:10px 0 0 30% !important;background:#c6ff3d !important;transform:skewX(-20deg) rotate(-1.5deg) !important;border-radius:4px !important}.nfsc.nfx-rivista .nfx-ruolo{display:block !important;margin-top:18px !important;font:500 15px Oswald,sans-serif !important;letter-spacing:8px !important;text-transform:uppercase !important;color:#f3ece6 !important}.nfsc.nfx-rivista .nfsc-val,.nfsc.nfx-rivista .nfsc-id .nfsc-two{display:none !important}.nfsc.nfx-rivista .nfsc-quote{position:absolute !important;right:-6px !important;top:290px !important;max-width:290px !important;margin:0 !important;padding:10px 18px !important;background:#ff2d8f !important;transform:rotate(-5deg) !important;font:400 22px/1.05 Anton,Impact,sans-serif !important;font-style:normal !important;text-transform:uppercase !important;color:#0b0709 !important;text-align:left !important;box-shadow:4px 4px 0 #0b0709 !important}.nfsc.nfx-rivista .nfx-tabs{position:relative !important;z-index:4 !important;display:flex !important;gap:10px !important;margin:-40px 30px 0 !important;padding:0 !important}.nfsc.nfx-rivista .nfx-tab{flex:1 !important;padding:12px 6px !important;border:1px solid #f3ece6 !important;background:#0b0709 !important;color:#f3ece6 !important;font:500 15px Oswald,sans-serif !important;letter-spacing:5px !important;text-transform:uppercase !important;text-align:center !important;cursor:pointer !important;transform:skewX(-14deg) !important;user-select:none !important}.nfsc.nfx-rivista .nfx-tab.on{background:#c6ff3d !important;border-color:#c6ff3d !important;color:#0b0709 !important;font-weight:600 !important}.nfsc.nfx-rivista .nfx-nascosta{display:none !important}.nfsc.nfx-rivista .nfx-vert{left:-6px !important;top:820px !important;z-index:0 !important;writing-mode:vertical-rl !important;transform:rotate(180deg) !important;font:400 110px/1 Anton,Impact,sans-serif !important;color:#c6ff3d !important;opacity:.9 !important;text-transform:uppercase !important;letter-spacing:2px !important}.nfsc.nfx-rivista .nfsc-sec,.nfsc.nfx-rivista .nfsc-r2,.nfsc.nfx-rivista .nfsc-r3{margin-left:130px !important;margin-right:30px !important}.nfsc.nfx-rivista .nfsc-r2>.nfsc-sec,.nfsc.nfx-rivista .nfsc-r3>.nfsc-sec{margin-left:0 !important;margin-right:0 !important}.nfsc.nfx-rivista .nfsc-sec{padding:34px 18px 18px !important;border:1px solid #3a3036 !important;background:rgba(11,7,9,.88) !important}.nfsc.nfx-rivista .nfsc-sec h3{position:absolute !important;top:-1px !important;left:16px !important;margin:0 !important;padding:5px 14px !important;border:0 !important;background:#ff2d8f !important;color:#0b0709 !important;font:600 14px Oswald,sans-serif !important;letter-spacing:2px !important;transform:translateY(-50%) skewX(-10deg) !important}.nfsc.nfx-rivista .nfsc-r3>.nfsc-sec:nth-child(2) h3,.nfsc.nfx-rivista .nfsc-r2>.nfsc-sec:nth-child(2) h3{background:#c6ff3d !important}.nfsc.nfx-rivista .nfx-radici h3{position:static !important;transform:none !important;background:none !important;color:#f6efe6 !important;padding:0 !important;margin:0 0 16px !important;font:400 64px/0.95 Anton,Impact,sans-serif !important;letter-spacing:0 !important;text-transform:uppercase !important}.nfsc.nfx-rivista .nfx-radici{border:0 !important;background:none !important;padding:10px 0 0 !important}.nfsc.nfx-rivista .nfx-radici .nfsc-text{border-left:4px solid #c6ff3d !important;padding-left:18px !important;text-align:left !important}.nfsc.nfx-rivista .nfsc-text{text-align:left !important}.nfsc.nfx-rivista .nfsc-stats{flex-direction:column !important;gap:10px !important}.nfsc.nfx-rivista .nfsc-stats>div{display:grid !important;grid-template-columns:110px 1fr 30px !important;align-items:center !important;gap:12px !important;padding:0 !important;text-align:left !important}.nfsc.nfx-rivista .nfsc-stats span{order:0 !important;font:500 13px Oswald,sans-serif !important;letter-spacing:2px !important;color:#f3ece6 !important}.nfsc.nfx-rivista .nfsc-stats i{display:block !important;height:12px !important;font-size:0 !important;color:transparent !important;border:1px solid #5a5056 !important;background:linear-gradient(90deg,#c6ff3d calc(var(--p,10)*1%),transparent 0) !important}.nfsc.nfx-rivista .nfsc-stats b{order:0 !important;font:400 20px Anton,Impact,sans-serif !important;color:#c6ff3d !important;text-align:right !important}.nfsc.nfx-rivista .nfsc-leg .nfsc-ph,.nfsc.nfx-rivista .nfsc-item .nfsc-ph{border:0 !important;height:160px !important}.nfsc.nfx-rivista .nfsc-pol em{text-align:left !important;padding-left:8px !important;border-left:4px solid #c6ff3d !important;color:#f3ece6 !important;font:500 11px Oswald,sans-serif !important;letter-spacing:2px !important}.nfsc.nfx-rivista .nfsc-leg:nth-child(2n) .nfsc-pol em{border-left-color:#ff2d8f !important}.nfsc.nfx-rivista .nfsc-list li b,.nfsc.nfx-rivista .nfsc-curse-in b,.nfsc.nfx-rivista .nfsc-leg>b,.nfsc.nfx-rivista .nfsc-item>b{font:500 16px Oswald,sans-serif !important;letter-spacing:1px !important;text-transform:uppercase !important}.nfsc.nfx-rivista .nfsc-playlist{max-width:none !important;margin:30px 30px 0 130px !important;padding:16px 20px !important;border:1px solid #5a5056 !important;border-radius:14px !important;background:#141014 !important}.nfsc.nfx-rivista .nfsc-playlist .nfsc-ph{width:120px !important;height:90px !important;border-radius:8px !important}.nfsc.nfx-rivista .nfsc-playlist b{font:500 18px Oswald,sans-serif !important;letter-spacing:2px !important;text-transform:uppercase !important}.nfsc.nfx-rivista .nfsc-playlist small::after{content:'' !important;display:block !important;height:4px !important;margin-top:12px !important;border-radius:2px !important;background:linear-gradient(90deg,#c6ff3d 40%,#4a4046 0) !important}.nfsc.nfx-rivista .nfsc-playlist a{width:52px !important;height:52px !important;background:#c6ff3d !important;color:#0b0709 !important;font-size:20px !important}.nfsc.nfx-rivista .nfx-evidenza{display:block !important;margin:30px 30px 0 130px !important;padding:34px 18px 14px !important;border:1px solid #3a3036 !important;position:relative !important}.nfsc.nfx-rivista .nfx-evidenza::before{content:'In evidenza' !important;position:absolute !important;top:-1px !important;left:16px !important;padding:5px 14px !important;background:#ff2d8f !important;color:#0b0709 !important;font:600 14px Oswald,sans-serif !important;letter-spacing:2px !important;transform:translateY(-50%) skewX(-10deg) !important}.nfsc.nfx-rivista .nfx-evidenza div{display:flex !important;gap:12px !important;padding:8px 0 !important;border-bottom:1px solid #2a2226 !important;font:500 15px Oswald,sans-serif !important;letter-spacing:2px !important;text-transform:uppercase !important;color:#f3ece6 !important}.nfsc.nfx-rivista .nfx-evidenza div:last-child{border-bottom:0 !important}.nfsc.nfx-rivista .nfx-evidenza i{font-style:normal !important;color:#ff2d8f !important;width:18px !important}.nfsc.nfx-rivista .nfx-evidenza span{color:#b9aeb6 !important;margin-left:auto !important;font-size:12px !important}@media (max-width:700px){.nfsc.nfx .nfsc-r2,.nfsc.nfx .nfsc-r3{grid-template-columns:1fr !important;margin-left:18px !important;margin-right:18px !important}.nfsc.nfx .nfsc-sec{margin-left:18px !important;margin-right:18px !important}.nfsc.nfx .nfsc-id{padding-left:18px !important;padding-right:18px !important}.nfsc.nfx .nfsc-name{font-size:44px !important}.nfsc.nfx-titoli .nfsc-polaroid,.nfsc.nfx-balcone .nfsc-polaroid{height:380px !important}.nfsc.nfx-titoli .nfsc-name{font-size:56px !important}.nfsc.nfx-vetrata .nfsc-polaroid{width:240px !important;height:330px !important}.nfsc.nfx-vetrata .nfsc-name{font-size:28px !important;padding:12px 40px !important}.nfsc.nfx-vetrata .nfsc-stats>div{width:56px !important;height:56px !important}.nfsc.nfx-vetrata .nfx-davanzale{width:280px !important}.nfsc.nfx-nouveau .nfsc-polaroid{width:220px !important;height:220px !important}.nfsc.nfx-nouveau .nfsc-name{font-size:34px !important}.nfsc.nfx-balcone .nfsc-id{display:block !important;text-align:center !important}.nfsc.nfx-balcone .nfsc-id .nfsc-two{flex-direction:row !important;justify-content:center !important;align-items:center !important}.nfsc.nfx-specchio .nfsc-polaroid{transform:scale(.8) !important;transform-origin:top center !important}.nfsc.nfx-specchio .nfsc-id{padding-top:40px !important}.nfsc.nfx-trailer .nfsc-name{font-size:44px !important}.nfsc.nfx-trailer .nfsc-stats>div,.nfsc.nfx-rivista .nfsc-stats>div{grid-template-columns:90px 1fr 28px !important}.nfsc.nfx-rivista .nfsc-polaroid{height:460px !important}.nfsc.nfx-rivista .nfsc-id{position:relative !important;top:auto !important;left:auto !important;right:auto !important;margin-top:-170px !important;padding:0 18px !important}.nfsc.nfx-rivista .nfsc-name,.nfsc.nfx-rivista .nfx-n2{font-size:58px !important}.nfsc.nfx-rivista .nfsc-quote{position:relative !important;top:auto !important;right:auto !important;margin:18px 0 0 auto !important;font-size:17px !important}.nfsc.nfx-rivista .nfx-tabs{margin:24px 18px 0 !important}.nfsc.nfx-rivista .nfx-tab{font-size:11px !important;letter-spacing:2px !important;padding:10px 2px !important}.nfsc.nfx-rivista .nfx-vert{display:none !important}.nfsc.nfx-rivista .nfsc-sec,.nfsc.nfx-rivista .nfsc-r2,.nfsc.nfx-rivista .nfsc-r3,.nfsc.nfx-rivista .nfsc-playlist,.nfsc.nfx-rivista .nfx-evidenza{margin-left:18px !important;margin-right:18px !important}}.nfsc.nfx-tarocco{--bg:#0d0912 !important;--ink:#efe4d0 !important;--muted:#a597a8 !important;--acc:#d4af6a !important;--quote:#d9cbb4 !important;--line:#33263a !important;--hf:'Cinzel Decorative',Cinzel,Georgia,serif !important;--bf:'Cormorant Garamond',Georgia,serif !important;--lf:Cinzel,Georgia,serif !important;--qf:'Cormorant Garamond',Georgia,serif !important;background:radial-gradient(ellipse at 50% 12%,#2a1733 0%,#0d0912 58%) !important;font-size:17px !important}.nfsc.nfx-tarocco .nfsc-r1{padding-top:64px !important}.nfsc.nfx-tarocco .nfx-stelle{top:0 !important;left:0 !important;right:0 !important;height:420px !important;z-index:0 !important;opacity:.55 !important}.nfsc.nfx-tarocco .nfsc-polaroid{width:310px !important;height:520px !important;margin:0 auto !important;padding:14px 14px 64px !important;background:linear-gradient(160deg,#efe3c6,#d9c69c) !important;border-radius:14px !important;box-shadow:0 0 0 1px #8a6a32,0 24px 60px rgba(0,0,0,.7),0 0 70px rgba(212,175,106,.18) !important;z-index:1 !important}.nfsc.nfx-tarocco .nfsc-polaroid::before{content:'' !important;position:absolute !important;inset:7px !important;border:1.5px solid #8a6a32 !important;border-radius:9px !important;z-index:2 !important;pointer-events:none !important}.nfsc.nfx-tarocco .nfsc-ph{border-radius:4px !important;box-shadow:0 0 0 2px #8a6a32 !important}.nfsc.nfx-tarocco .nfsc-ph img{filter:sepia(.2) saturate(.9) contrast(1.05) !important}.nfsc.nfx-tarocco .nfx-numero{top:22px !important;left:0 !important;right:0 !important;z-index:3 !important;text-align:center !important;font:700 15px Cinzel,serif !important;letter-spacing:4px !important;color:#f6e9c8 !important;text-shadow:0 1px 4px rgba(0,0,0,.85) !important}.nfsc.nfx-tarocco .nfx-arcano{left:0 !important;right:0 !important;bottom:20px !important;z-index:3 !important;text-align:center !important;font:700 15px Cinzel,serif !important;letter-spacing:6px !important;color:#3b2a14 !important}.nfsc.nfx-tarocco .nfsc-id{padding-top:40px !important}.nfsc.nfx-tarocco .nfsc-name{font-size:50px !important;font-weight:700 !important;letter-spacing:2px !important}.nfsc.nfx-tarocco .nfx-n1{background:linear-gradient(180deg,#fbe9b8,#d4af6a 50%,#8a6a32) !important;-webkit-background-clip:text !important;background-clip:text !important;color:transparent !important}.nfsc.nfx-tarocco .nfx-n2{font-family:Cinzel,serif !important;font-size:14px !important;letter-spacing:9px !important;color:#e9dcc6 !important}.nfsc.nfx-tarocco .nfsc-val{color:#b98fc4 !important;font-family:'Cormorant Garamond',serif !important;font-style:italic !important;font-size:16px !important;letter-spacing:1px !important;text-transform:none !important}.nfsc.nfx-tarocco .nfsc-stats{justify-content:center !important;gap:12px !important}.nfsc.nfx-tarocco .nfsc-stats>div{flex:none !important;width:84px !important;height:118px !important;border:1px solid #8a6a32 !important;border-radius:8px !important;background:linear-gradient(180deg,rgba(212,175,106,.1),rgba(212,175,106,0)) !important;padding:0 !important}.nfsc.nfx-tarocco .nfsc-stats i{display:block !important;order:0 !important;font-style:normal !important;font-size:16px !important;color:#b98fc4 !important;margin-bottom:6px !important}.nfsc.nfx-tarocco .nfsc-stats b{color:#f3dfa6 !important;font-family:Cinzel,serif !important}.nfsc.nfx-tarocco .nfsc-stats span{margin-top:6px !important;font-size:7px !important;letter-spacing:1px !important}.nfsc.nfx-tarocco .nfsc-stats>div.nfx-top{border-color:#d4af6a !important;box-shadow:0 0 18px rgba(212,175,106,.35) !important}.nfsc.nfx-tarocco .nfsc-sec h3{text-align:center !important;border-bottom:0 !important;font-family:Cinzel,serif !important;letter-spacing:7px !important;color:#d4af6a !important}.nfsc.nfx-tarocco .nfsc-sec h3::before,.nfsc.nfx-tarocco .nfsc-sec h3::after{content:'\\2726' !important;margin:0 12px !important;color:#b98fc4 !important;letter-spacing:0 !important;font-size:10px !important;vertical-align:2px !important}.nfsc.nfx-tarocco .nfsc-leg .nfsc-ph,.nfsc.nfx-tarocco .nfsc-item .nfsc-ph{border-radius:6px !important;border:1px solid #8a6a32 !important}.nfsc.nfx-locandina{--bg:#0c1a22 !important;--ink:#f1e6cf !important;--muted:#9fb0b2 !important;--acc:#d9b26a !important;--quote:#f1e6cf !important;--line:#24414a !important;--hf:Anton,Oswald,Impact,sans-serif !important;--bf:'Cormorant Garamond',Georgia,serif !important;--lf:'Poiret One',Oswald,sans-serif !important;--qf:'Cormorant Garamond',Georgia,serif !important;background:linear-gradient(180deg,#0c1a22,#09141a) !important;font-size:17px !important;outline:2px solid #d9b26a !important;outline-offset:-14px !important;box-shadow:inset 0 0 0 20px #0c1a22,inset 0 0 0 21px rgba(217,178,106,.5),0 20px 60px rgba(0,0,0,.6) !important}.nfsc.nfx-locandina .nfsc-r1{padding-top:58px !important}.nfsc.nfx-locandina .nfx-stanotte{display:block !important;margin:0 0 18px !important;text-align:center !important;font:400 16px 'Poiret One',sans-serif !important;letter-spacing:8px !important;text-transform:uppercase !important;color:#d9b26a !important}.nfsc.nfx-locandina .nfx-raggi{left:50% !important;top:70px !important;width:760px !important;height:560px !important;margin-left:-380px !important;z-index:0 !important}.nfsc.nfx-locandina .nfsc-polaroid{width:330px !important;height:440px !important;margin:0 auto !important;border-radius:165px 165px 0 0 !important;background:#0c1a22 !important;box-shadow:0 0 0 6px #0c1a22,0 0 0 8px #d9b26a,0 0 0 14px #0c1a22,0 0 0 15px rgba(217,178,106,.6) !important;z-index:1 !important}.nfsc.nfx-locandina .nfsc-ph{border-radius:165px 165px 0 0 !important}.nfsc.nfx-locandina .nfsc-ph img{filter:sepia(.3) saturate(.85) contrast(1.05) !important}.nfsc.nfx-locandina .nfx-gradino{display:block !important;width:420px !important;height:16px !important;margin:0 auto !important;background:repeating-linear-gradient(90deg,#d9b26a 0 18px,#0c1a22 18px 24px) !important;border-top:3px solid #d9b26a !important}.nfsc.nfx-locandina .nfsc-id{padding-top:26px !important}.nfsc.nfx-locandina .nfsc-name{font-size:84px !important;line-height:.95 !important;letter-spacing:3px !important;text-transform:uppercase !important;color:#f1e6cf !important}.nfsc.nfx-locandina .nfx-n2{font-family:'Poiret One',sans-serif !important;font-size:22px !important;letter-spacing:10px !important;color:#d9b26a !important;margin-top:8px !important}.nfsc.nfx-locandina .nfsc-val{font-family:'Poiret One',sans-serif !important;font-size:13px !important;letter-spacing:4px !important;color:#9fb0b2 !important}.nfsc.nfx-locandina .nfsc-id .nfsc-box p{font-family:'Poiret One',sans-serif !important;font-size:14px !important;letter-spacing:3px !important;text-transform:uppercase !important}.nfsc.nfx-locandina .nfsc-id .nfsc-box h4{font-family:Oswald,sans-serif !important;color:#E5197E !important}.nfsc.nfx-locandina .nfsc-quote{font-size:22px !important;color:#f1e6cf !important}.nfsc.nfx-locandina .nfsc-stats{align-items:flex-end !important;gap:14px !important;height:160px !important}.nfsc.nfx-locandina .nfsc-stats>div{justify-content:flex-end !important;height:100% !important;padding:0 !important}.nfsc.nfx-locandina .nfsc-stats i{display:block !important;order:1 !important;width:34px !important;height:calc(var(--p,10)*1%) !important;min-height:8px !important;font-size:0 !important;color:transparent !important;background:repeating-linear-gradient(180deg,#d9b26a 0 6px,transparent 6px 9px) !important}.nfsc.nfx-locandina .nfsc-stats>div.nfx-top i{background:repeating-linear-gradient(180deg,#E5197E 0 6px,transparent 6px 9px) !important}.nfsc.nfx-locandina .nfsc-stats b{order:0 !important;font-family:Anton,sans-serif !important;font-weight:400 !important;font-size:24px !important;color:#f1e6cf !important;margin-bottom:6px !important}.nfsc.nfx-locandina .nfsc-stats span{order:2 !important;margin-top:8px !important;font-family:Oswald,sans-serif !important;font-size:9px !important}.nfsc.nfx-locandina .nfsc-sec h3{display:flex !important;align-items:center !important;gap:14px !important;border-bottom:0 !important;font-family:Oswald,sans-serif !important;font-weight:600 !important;font-size:13px !important;letter-spacing:6px !important;color:#d9b26a !important}.nfsc.nfx-locandina .nfsc-sec h3::before{content:'' !important;width:22px !important;height:9px !important;border-top:2px solid #d9b26a !important;border-bottom:2px solid #d9b26a !important}.nfsc.nfx-locandina .nfsc-sec h3::after{content:'' !important;flex:1 !important;height:9px !important;border-top:1px solid rgba(217,178,106,.6) !important;border-bottom:1px solid rgba(217,178,106,.25) !important}.nfsc.nfx-locandina .nfsc-list li b,.nfsc.nfx-locandina .nfsc-curse-in b,.nfsc.nfx-locandina .nfsc-leg>b,.nfsc.nfx-locandina .nfsc-item>b{font-family:Oswald,sans-serif !important;font-weight:500 !important;letter-spacing:1px !important}.nfsc.nfx-insegna{--bg:#0f0a0e !important;--ink:#f4ecf0 !important;--muted:#a99aa4 !important;--acc:#ff3b9a !important;--acc2:#B6FF3B !important;--quote:#d6ff8a !important;--line:#2e2129 !important;--hf:Neonderthaw,cursive !important;--bf:Inter,Arial,sans-serif !important;--lf:Oswald,Arial,sans-serif !important;--qf:Inter,Arial,sans-serif !important;font-size:14.5px !important;background:#0f0a0e !important;background-image:linear-gradient(rgba(15,10,14,.86),rgba(15,10,14,.94)),repeating-linear-gradient(0deg,transparent 0 26px,#24161f 26px 28px),repeating-linear-gradient(90deg,transparent 0 58px,#24161f 58px 60px) !important}.nfsc.nfx-insegna .nfsc-r1{padding-top:50px !important}.nfsc.nfx-insegna .nfx-aperto{display:block !important;margin:0 auto 26px !important;width:max-content !important;padding:6px 16px !important;border:2px solid #B6FF3B !important;border-radius:6px !important;font:600 12px Oswald,sans-serif !important;letter-spacing:6px !important;color:#eaffc4 !important;text-shadow:0 0 4px #B6FF3B,0 0 12px #B6FF3B !important;box-shadow:0 0 8px #B6FF3B,inset 0 0 8px rgba(182,255,59,.5) !important}.nfsc.nfx-insegna .nfsc-polaroid{width:560px !important;max-width:calc(100% - 40px) !important;height:400px !important;margin:0 auto !important;border-radius:18px !important;background:#000 !important;box-shadow:0 0 0 3px #ff3b9a,0 0 10px #ff3b9a,0 0 34px rgba(255,59,154,.55),inset 0 0 0 3px #ff3b9a !important}.nfsc.nfx-insegna .nfsc-ph{border-radius:16px !important}.nfsc.nfx-insegna .nfsc-ph img{filter:saturate(.8) contrast(1.1) !important}.nfsc.nfx-insegna .nfsc-polaroid::after{content:'' !important;position:absolute !important;inset:0 !important;border-radius:16px !important;z-index:1 !important;background:linear-gradient(180deg,rgba(255,59,154,.12),rgba(0,0,0,0) 40%,rgba(15,10,14,.6)) !important}.nfsc.nfx-insegna .nfsc-id{padding-top:26px !important}.nfsc.nfx-insegna .nfsc-name{font-size:110px !important;line-height:1 !important;color:#ffe3f1 !important;text-shadow:0 0 4px #fff,0 0 10px #ff3b9a,0 0 22px #ff3b9a,0 0 44px #ff3b9a !important}.nfsc.nfx-insegna .nfx-n1{animation:nfxluce 6s infinite !important}.nfsc.nfx-insegna .nfx-n2{font-family:Oswald,sans-serif !important;font-weight:600 !important;font-size:20px !important;letter-spacing:12px !important;color:transparent !important;-webkit-text-stroke:1px #B6FF3B !important;text-shadow:0 0 10px rgba(182,255,59,.7) !important;margin-top:2px !important}.nfsc.nfx-insegna .nfsc-val{color:#c5b5bf !important}.nfsc.nfx-insegna .nfsc-id .nfsc-box h4{font-family:Oswald,sans-serif !important;color:#B6FF3B !important}.nfsc.nfx-insegna .nfsc-quote{font-style:normal !important;font-size:17px !important;color:#d6ff8a !important}.nfsc.nfx-insegna .nfsc-stats{flex-direction:column !important;gap:12px !important}.nfsc.nfx-insegna .nfsc-stats>div{display:grid !important;grid-template-columns:110px 1fr 34px !important;align-items:center !important;gap:12px !important;padding:0 !important;text-align:left !important}.nfsc.nfx-insegna .nfsc-stats span{order:0 !important;font:600 11px Oswald,sans-serif !important;letter-spacing:3px !important;color:#f4ecf0 !important}.nfsc.nfx-insegna .nfsc-stats i{display:block !important;height:6px !important;font-size:0 !important;color:transparent !important;border-radius:6px !important;background:linear-gradient(90deg,#ff3b9a calc(var(--p,10)*1%),#2a1d25 0) !important;box-shadow:0 0 8px rgba(255,59,154,.6) !important}.nfsc.nfx-insegna .nfsc-stats>div.nfx-top i{background:linear-gradient(90deg,#B6FF3B calc(var(--p,10)*1%),#2a1d25 0) !important;box-shadow:0 0 8px rgba(182,255,59,.7) !important}.nfsc.nfx-insegna .nfsc-stats b{order:0 !important;font:600 18px Oswald,sans-serif !important;color:#ffe3f1 !important;text-align:right !important;text-shadow:0 0 8px #ff3b9a !important}.nfsc.nfx-insegna .nfsc-sec h3{font:600 13px Oswald,sans-serif !important;letter-spacing:6px !important;color:#eaffc4 !important;text-shadow:0 0 6px #B6FF3B !important;border-bottom:1px solid rgba(182,255,59,.35) !important}.nfsc.nfx-insegna .nfsc-list li b,.nfsc.nfx-insegna .nfsc-curse-in b,.nfsc.nfx-insegna .nfsc-leg>b,.nfsc.nfx-insegna .nfsc-item>b{font:600 15px Oswald,sans-serif !important;letter-spacing:1px !important}.nfsc.nfx-insegna .nfsc-leg .nfsc-ph,.nfsc.nfx-insegna .nfsc-item .nfsc-ph{border:2px solid #ff3b9a !important;border-radius:10px !important;box-shadow:0 0 10px rgba(255,59,154,.5) !important}.nfsc.nfx-insegna .nfsc-text{text-align:left !important;font-size:14.5px !important}@keyframes nfxluce{0%,90%,100%{opacity:1}92%{opacity:.45}93%{opacity:1}95%{opacity:.6}96%{opacity:1}}@media (prefers-reduced-motion:reduce){.nfsc.nfx-insegna .nfx-n1{animation:none !important}}.nfsc.nfx-fascicolo{--bg:#d8c59c !important;--ink:#2a2017 !important;--muted:#6b5a43 !important;--acc:#a3262c !important;--quote:#2a2017 !important;--line:#b59f73 !important;--hf:'Special Elite','Courier Prime',monospace !important;--bf:'Courier Prime','Courier New',monospace !important;--lf:'Special Elite','Courier Prime',monospace !important;--qf:'Special Elite',monospace !important;font-size:14.5px !important;background:linear-gradient(180deg,#ddcba3,#d2bd90) !important;box-shadow:0 20px 60px rgba(0,0,0,.6),inset 0 0 80px rgba(120,90,40,.25) !important}.nfsc.nfx-fascicolo .nfx-linguetta{top:0 !important;left:34px !important;padding:10px 22px 8px !important;background:#c9b282 !important;border-radius:0 0 10px 10px !important;font:400 11px 'Special Elite',monospace !important;letter-spacing:3px !important;color:#4a3c2a !important;z-index:3 !important}.nfsc.nfx-fascicolo .nfx-timbro{top:66px !important;right:40px !important;padding:8px 14px !important;border:3px solid #a3262c !important;border-radius:4px !important;font:400 22px 'Special Elite',monospace !important;letter-spacing:4px !important;color:#a3262c !important;transform:rotate(-12deg) !important;opacity:.85 !important;z-index:4 !important;mix-blend-mode:multiply !important}.nfsc.nfx-fascicolo .nfsc-r1{display:grid !important;grid-template-columns:250px 1fr !important;gap:30px !important;align-items:start !important;padding:80px 34px 0 !important}.nfsc.nfx-fascicolo .nfsc-polaroid{width:250px !important;height:320px !important;padding:10px 10px 40px !important;background:#f4efe4 !important;transform:rotate(-2.5deg) !important;box-shadow:0 8px 22px rgba(60,40,10,.4) !important}.nfsc.nfx-fascicolo .nfsc-ph img{filter:grayscale(1) contrast(1.15) sepia(.25) !important}.nfsc.nfx-fascicolo .nfx-graffetta{top:-18px !important;left:30px !important;width:34px !important;height:84px !important;z-index:3 !important}.nfsc.nfx-fascicolo .nfx-scritta{left:0 !important;right:0 !important;bottom:10px !important;text-align:center !important;font:400 13px 'Special Elite',monospace !important;letter-spacing:2px !important;color:#3b2f22 !important}.nfsc.nfx-fascicolo .nfsc-id{padding:0 !important;text-align:left !important}.nfsc.nfx-fascicolo .nfsc-name{font-size:40px !important;line-height:1.1 !important;letter-spacing:2px !important;text-transform:uppercase !important;color:#1f1710 !important}.nfsc.nfx-fascicolo .nfx-n2{font-family:'Special Elite',monospace !important;font-size:15px !important;letter-spacing:6px !important;color:#4a3c2a !important}.nfsc.nfx-fascicolo .nfsc-val{font-family:'Courier Prime',monospace !important;font-size:12px !important;letter-spacing:1px !important;text-transform:none !important;color:#4a3c2a !important;border-bottom:1px dashed #9c8660 !important;padding-bottom:10px !important}.nfsc.nfx-fascicolo .nfsc-id .nfsc-two{display:grid !important;grid-template-columns:1fr 1fr !important;gap:10px 18px !important;margin:12px 0 0 !important;width:100% !important}.nfsc.nfx-fascicolo .nfsc-id .nfsc-box{text-align:left !important;border-bottom:1px solid #b59f73 !important;padding-bottom:4px !important}.nfsc.nfx-fascicolo .nfsc-id .nfsc-box h4{font-family:'Courier Prime',monospace !important;font-size:9px !important;letter-spacing:2px !important;color:#7a6548 !important}.nfsc.nfx-fascicolo .nfsc-id .nfsc-box p{font-family:'Special Elite',monospace !important;font-size:15px !important}.nfsc.nfx-fascicolo .nfsc-quote{text-align:left !important;margin:18px 0 0 !important;font-style:normal !important;font-size:15px !important;padding-left:12px !important;border-left:3px solid #a3262c !important}.nfsc.nfx-fascicolo .nfsc-sec h3{font:400 13px 'Special Elite',monospace !important;letter-spacing:4px !important;color:#1f1710 !important;border-bottom:2px solid #2a2017 !important}.nfsc.nfx-fascicolo .nfsc-sec h3::before{content:'\\25A0  ' !important;color:#a3262c !important}.nfsc.nfx-fascicolo .nfsc-stats{flex-direction:column !important;gap:8px !important}.nfsc.nfx-fascicolo .nfsc-stats>div{display:grid !important;grid-template-columns:120px 1fr 30px !important;align-items:center !important;gap:10px !important;padding:0 !important;text-align:left !important}.nfsc.nfx-fascicolo .nfsc-stats span{order:0 !important;font:400 12px 'Special Elite',monospace !important;letter-spacing:2px !important;color:#2a2017 !important}.nfsc.nfx-fascicolo .nfsc-stats i{display:block !important;height:12px !important;font-size:0 !important;color:transparent !important;background:linear-gradient(90deg,#2a2017 calc(var(--p,10)*1%),transparent 0) !important;border:1px solid #2a2017 !important}.nfsc.nfx-fascicolo .nfsc-stats>div.nfx-top i{background:linear-gradient(90deg,#a3262c calc(var(--p,10)*1%),transparent 0) !important;border-color:#a3262c !important}.nfsc.nfx-fascicolo .nfsc-stats b{order:0 !important;font:400 16px 'Special Elite',monospace !important;color:#1f1710 !important;text-align:right !important}.nfsc.nfx-fascicolo .nfsc-text{text-align:left !important;font-size:14.5px !important}.nfsc.nfx-fascicolo .nfsc-list li b,.nfsc.nfx-fascicolo .nfsc-curse-in b,.nfsc.nfx-fascicolo .nfsc-leg>b,.nfsc.nfx-fascicolo .nfsc-item>b{font:400 15px 'Special Elite',monospace !important}.nfsc.nfx-fascicolo .nfsc-leg .nfsc-ph,.nfsc.nfx-fascicolo .nfsc-item .nfsc-ph{border:6px solid #f4efe4 !important;box-shadow:0 4px 10px rgba(60,40,10,.35) !important}.nfsc.nfx-fascicolo .nfsc-leg .nfsc-ph img,.nfsc.nfx-fascicolo .nfsc-item .nfsc-ph img{filter:grayscale(1) sepia(.25) !important}.nfsc.nfx-fascicolo .nfsc-text li{border-color:#9c8660 !important}.nfsc.nfx-grimorio{--bg:#e6d8b8 !important;--ink:#2b1d12 !important;--muted:#6e5638 !important;--acc:#8e1b1b !important;--quote:#5a2a18 !important;--line:#c3a978 !important;--hf:'IM Fell English',Georgia,serif !important;--bf:'IM Fell English',Georgia,serif !important;--lf:Cinzel,Georgia,serif !important;--qf:'IM Fell English',Georgia,serif !important;font-size:17px !important;background:radial-gradient(ellipse at 50% 40%,#efe3c4 0%,#e2d1aa 55%,#c6ad7c 100%) !important;box-shadow:0 20px 60px rgba(0,0,0,.6),inset 0 0 120px rgba(110,70,20,.35) !important}.nfsc.nfx-grimorio .nfx-fregio{left:50% !important;width:460px !important;height:40px !important;margin-left:-230px !important;z-index:2 !important}.nfsc.nfx-grimorio .nfx-fregio.su{top:24px !important}.nfsc.nfx-grimorio .nfx-fregio.giu{bottom:16px !important;transform:scaleY(-1) !important}.nfsc.nfx-grimorio .nfsc-r1{padding-top:86px !important}.nfsc.nfx-grimorio .nfsc-polaroid{width:260px !important;height:330px !important;margin:0 auto !important;border-radius:50% !important;background:#2b1d12 !important;box-shadow:0 0 0 4px #e6d8b8,0 0 0 6px #2b1d12,0 0 0 12px #e6d8b8,0 0 0 13px #8e1b1b,0 14px 34px rgba(60,30,10,.45) !important}.nfsc.nfx-grimorio .nfsc-ph{border-radius:50% !important}.nfsc.nfx-grimorio .nfsc-ph img{filter:sepia(.55) contrast(1.05) saturate(.8) !important}.nfsc.nfx-grimorio .nfsc-id{padding-top:34px !important}.nfsc.nfx-grimorio .nfsc-name{font-size:60px !important;color:#2b1d12 !important}.nfsc.nfx-grimorio .nfx-n1::first-letter{font-family:'Cinzel Decorative',serif !important;color:#8e1b1b !important;font-size:1.25em !important}.nfsc.nfx-grimorio .nfx-n2{font-family:Cinzel,serif !important;font-size:14px !important;letter-spacing:8px !important;color:#8e1b1b !important}.nfsc.nfx-grimorio .nfsc-val{font-family:'IM Fell English',serif !important;font-style:italic !important;font-size:16px !important;letter-spacing:0 !important;text-transform:none !important;color:#6e5638 !important}.nfsc.nfx-grimorio .nfsc-id .nfsc-box h4{color:#8e1b1b !important}.nfsc.nfx-grimorio .nfsc-quote{color:#5a2a18 !important}.nfsc.nfx-grimorio .nfsc-stats{justify-content:center !important;gap:16px !important}.nfsc.nfx-grimorio .nfsc-stats>div{flex:none !important;width:86px !important;height:86px !important;border-radius:50% !important;border:1.5px solid #2b1d12 !important;box-shadow:0 0 0 4px #e6d8b8,0 0 0 5px #8e1b1b !important;padding:0 !important}.nfsc.nfx-grimorio .nfsc-stats b{font-family:'IM Fell English',serif !important;font-size:30px !important;color:#2b1d12 !important}.nfsc.nfx-grimorio .nfsc-stats span{font-size:7px !important;letter-spacing:1px !important;color:#8e1b1b !important}.nfsc.nfx-grimorio .nfsc-stats>div.nfx-top{background:#8e1b1b !important}.nfsc.nfx-grimorio .nfsc-stats>div.nfx-top b,.nfsc.nfx-grimorio .nfsc-stats>div.nfx-top span{color:#f3e6c6 !important}.nfsc.nfx-grimorio .nfsc-sec h3{text-align:center !important;border-bottom:0 !important;font-family:Cinzel,serif !important;letter-spacing:6px !important;color:#8e1b1b !important}.nfsc.nfx-grimorio .nfsc-sec h3::after{content:'\\2767' !important;display:block !important;margin-top:2px !important;font-size:16px !important;letter-spacing:0 !important;color:#2b1d12 !important}.nfsc.nfx-grimorio .nfx-radici .nfsc-text::first-letter{float:left !important;font-family:'Cinzel Decorative',serif !important;font-size:62px !important;line-height:.8 !important;margin:6px 10px 0 0 !important;color:#8e1b1b !important}.nfsc.nfx-grimorio .nfsc-list li b,.nfsc.nfx-grimorio .nfsc-curse-in b,.nfsc.nfx-grimorio .nfsc-leg>b,.nfsc.nfx-grimorio .nfsc-item>b{color:#2b1d12 !important}.nfsc.nfx-grimorio .nfsc-pol em,.nfsc.nfx-grimorio .nfsc-paper h5{color:#8e1b1b !important}.nfsc.nfx-grimorio .nfsc-leg .nfsc-ph,.nfsc.nfx-grimorio .nfsc-item .nfsc-ph{border:1px solid #2b1d12 !important;box-shadow:0 0 0 3px #e6d8b8,0 0 0 4px #8e1b1b !important}.nfsc.nfx-grimorio .nfsc-leg .nfsc-ph img,.nfsc.nfx-grimorio .nfsc-item .nfsc-ph img{filter:sepia(.5) !important}.nfsc.nfx-grimorio .nfsc-text li{border-color:#8e1b1b !important;color:#2b1d12 !important}.nfsc.nfx-mardigras{--bg:#1b0c27 !important;--ink:#f3eadb !important;--muted:#b9a6c6 !important;--acc:#f2c14e !important;--quote:#f3eadb !important;--line:#3c2350 !important;--hf:'Cinzel Decorative',Cinzel,Georgia,serif !important;--bf:'Cormorant Garamond',Georgia,serif !important;--lf:Cinzel,Georgia,serif !important;--qf:'Cormorant Garamond',Georgia,serif !important;font-size:17px !important;background:radial-gradient(ellipse at 50% 0%,#3d1a5a 0%,#1b0c27 55%,#120819 100%) !important}.nfsc.nfx-mardigras .nfx-perline{top:0 !important;left:0 !important;right:0 !important;height:120px !important;z-index:4 !important}.nfsc.nfx-mardigras .nfsc-r1{padding-top:150px !important}.nfsc.nfx-mardigras .nfsc-polaroid{width:380px !important;height:470px !important;margin:0 auto !important;border-radius:6px !important;background:#1b0c27 !important;box-shadow:0 0 0 5px #1b0c27,0 0 0 8px #f2c14e,0 0 0 14px #1b0c27,0 0 0 16px #2f9e5b,0 0 0 22px #1b0c27,0 0 0 24px #8a3fc2,0 24px 60px rgba(0,0,0,.6) !important;overflow:visible !important}.nfsc.nfx-mardigras .nfsc-ph{border-radius:4px !important}.nfsc.nfx-mardigras .nfsc-ph img{filter:saturate(.9) contrast(1.05) !important}.nfsc.nfx-mardigras .nfsc-id{padding-top:52px !important}.nfsc.nfx-mardigras .nfsc-name{font-size:54px !important;font-weight:700 !important;letter-spacing:2px !important}.nfsc.nfx-mardigras .nfx-n1{background:linear-gradient(180deg,#fff0b5,#f2c14e 50%,#a26a12) !important;-webkit-background-clip:text !important;background-clip:text !important;color:transparent !important}.nfsc.nfx-mardigras .nfx-n2{font-family:Cinzel,serif !important;font-size:15px !important;letter-spacing:9px !important;color:#5fd18c !important}.nfsc.nfx-mardigras .nfsc-val{color:#c99bea !important;font-family:'Cormorant Garamond',serif !important;font-style:italic !important;font-size:16px !important;letter-spacing:1px !important;text-transform:none !important}.nfsc.nfx-mardigras .nfsc-id .nfsc-box h4{color:#5fd18c !important}.nfsc.nfx-mardigras .nfsc-stats{justify-content:center !important;gap:14px !important}.nfsc.nfx-mardigras .nfsc-stats>div{flex:none !important;width:82px !important;height:82px !important;border-radius:50% !important;padding:0 !important;background:radial-gradient(circle at 35% 30%,#fff0b5,#f2c14e 45%,#a26a12) !important;box-shadow:inset 0 0 0 4px rgba(162,106,18,.8),inset 0 0 0 6px #fff0b5,0 6px 14px rgba(0,0,0,.45) !important}.nfsc.nfx-mardigras .nfsc-stats b{font-family:Cinzel,serif !important;font-size:26px !important;color:#4a2a05 !important}.nfsc.nfx-mardigras .nfsc-stats span{font-size:6.5px !important;letter-spacing:1px !important;color:#4a2a05 !important}.nfsc.nfx-mardigras .nfsc-stats>div:nth-child(3n+2){background:radial-gradient(circle at 35% 30%,#e5c7ff,#8a3fc2 45%,#4a1a72) !important;box-shadow:inset 0 0 0 4px rgba(74,26,114,.8),inset 0 0 0 6px #e5c7ff,0 6px 14px rgba(0,0,0,.45) !important}.nfsc.nfx-mardigras .nfsc-stats>div:nth-child(3n){background:radial-gradient(circle at 35% 30%,#c4f5d6,#2f9e5b 45%,#145232) !important;box-shadow:inset 0 0 0 4px rgba(20,82,50,.8),inset 0 0 0 6px #c4f5d6,0 6px 14px rgba(0,0,0,.45) !important}.nfsc.nfx-mardigras .nfsc-stats>div:nth-child(3n+2) b,.nfsc.nfx-mardigras .nfsc-stats>div:nth-child(3n+2) span,.nfsc.nfx-mardigras .nfsc-stats>div:nth-child(3n) b,.nfsc.nfx-mardigras .nfsc-stats>div:nth-child(3n) span{color:#fff !important}.nfsc.nfx-mardigras .nfsc-sec h3{text-align:center !important;border-bottom:0 !important;letter-spacing:7px !important;color:#f2c14e !important}.nfsc.nfx-mardigras .nfsc-sec h3::after{content:'' !important;display:block !important;width:120px !important;height:4px !important;margin:10px auto 0 !important;background:linear-gradient(90deg,#8a3fc2 0 33%,#2f9e5b 33% 66%,#f2c14e 66%) !important;border-radius:4px !important}.nfsc.nfx-mardigras .nfsc-leg .nfsc-ph,.nfsc.nfx-mardigras .nfsc-item .nfsc-ph{border:2px solid #f2c14e !important}.nfsc.nfx-mardigras .nfsc-pol em{color:#5fd18c !important}.nfsc.nfx-gatsby{--bg:#080706 !important;--ink:#f3ead6 !important;--muted:#a79a82 !important;--acc:#d9b25c !important;--quote:#efe2c2 !important;--line:#3a3020 !important;--hf:Limelight,'Poiret One',Georgia,serif !important;--bf:'Cormorant Garamond',Georgia,serif !important;--lf:'Poiret One',Cinzel,sans-serif !important;--qf:'Cormorant Garamond',Georgia,serif !important;font-size:17px !important;background:#080706 !important;background-image:radial-gradient(ellipse at 50% 22%,rgba(217,178,92,.16),rgba(8,7,6,0) 55%),repeating-linear-gradient(90deg,rgba(217,178,92,.045) 0 1px,transparent 1px 46px) !important;box-shadow:inset 0 0 0 12px #080706,inset 0 0 0 13px #d9b25c,inset 0 0 0 18px #080706,inset 0 0 0 19px rgba(217,178,92,.45),0 20px 60px rgba(0,0,0,.6) !important}.nfsc.nfx-gatsby .nfx-spigolo{width:96px !important;height:96px !important;z-index:2 !important}.nfsc.nfx-gatsby .nfx-spigolo.tl{top:19px !important;left:19px !important}.nfsc.nfx-gatsby .nfx-spigolo.tr{top:19px !important;right:19px !important;transform:scaleX(-1) !important}.nfsc.nfx-gatsby .nfx-spigolo.bl{bottom:19px !important;left:19px !important;transform:scaleY(-1) !important}.nfsc.nfx-gatsby .nfx-spigolo.br{bottom:19px !important;right:19px !important;transform:scale(-1,-1) !important}.nfsc.nfx-gatsby .nfsc-r1{padding-top:176px !important}.nfsc.nfx-gatsby .nfx-ventaglio{top:34px !important;left:50% !important;width:320px !important;height:120px !important;margin-left:-160px !important;z-index:1 !important}.nfsc.nfx-gatsby .nfsc-polaroid{width:320px !important;height:430px !important;margin:0 auto !important;background:none !important;overflow:visible !important;z-index:1 !important}.nfsc.nfx-gatsby .nfsc-ph{clip-path:polygon(28px 0,calc(100% - 28px) 0,100% 28px,100% calc(100% - 28px),calc(100% - 28px) 100%,28px 100%,0 calc(100% - 28px),0 28px) !important;background:#14110c !important}.nfsc.nfx-gatsby .nfsc-ph img{filter:sepia(.35) saturate(.75) contrast(1.08) !important}.nfsc.nfx-gatsby .nfx-telaio{inset:-16px !important;z-index:2 !important}.nfsc.nfx-gatsby .nfsc-id{padding-top:46px !important}.nfsc.nfx-gatsby .nfx-champagne{display:block !important;margin:0 0 10px !important;font:400 13px 'Poiret One',sans-serif !important;letter-spacing:9px !important;text-transform:uppercase !important;color:#a79a82 !important}.nfsc.nfx-gatsby .nfsc-name{font-size:72px !important;line-height:1 !important;letter-spacing:4px !important}.nfsc.nfx-gatsby .nfx-n1{background:linear-gradient(180deg,#fff3c4 0%,#e8c46e 40%,#a07a2c 70%,#e8c46e 100%) !important;-webkit-background-clip:text !important;background-clip:text !important;color:transparent !important}.nfsc.nfx-gatsby .nfx-n2{font-family:'Poiret One',sans-serif !important;font-size:20px !important;letter-spacing:12px !important;color:#f3ead6 !important;margin-top:10px !important}.nfsc.nfx-gatsby .nfsc-val{font-family:'Poiret One',sans-serif !important;font-size:13px !important;letter-spacing:4px !important;color:#d9b25c !important}.nfsc.nfx-gatsby .nfsc-id .nfsc-box h4{font-family:'Poiret One',sans-serif !important;font-size:10px !important;color:#d9b25c !important}.nfsc.nfx-gatsby .nfsc-id .nfsc-box p{font-family:'Poiret One',sans-serif !important;font-size:15px !important;letter-spacing:2px !important}.nfsc.nfx-gatsby .nfsc-quote{position:relative !important;padding:18px 0 0 !important;font-size:21px !important}.nfsc.nfx-gatsby .nfsc-quote::before{content:'' !important;display:block !important;width:180px !important;height:10px !important;margin:0 auto 14px !important;background:linear-gradient(90deg,transparent,#d9b25c 30%,#d9b25c 70%,transparent) top/100% 1px no-repeat,linear-gradient(90deg,transparent,#d9b25c 30%,#d9b25c 70%,transparent) bottom/100% 1px no-repeat !important}.nfsc.nfx-gatsby .nfsc-stats{justify-content:center !important;gap:14px !important}.nfsc.nfx-gatsby .nfsc-stats>div{position:relative !important;flex:none !important;width:84px !important;height:96px !important;padding:0 !important;background:#d9b25c !important;clip-path:polygon(50% 0,100% 18%,100% 82%,50% 100%,0 82%,0 18%) !important}.nfsc.nfx-gatsby .nfsc-stats>div::before{content:'' !important;position:absolute !important;inset:2px !important;z-index:0 !important;background:linear-gradient(180deg,#1a150d,#0c0a07) !important;clip-path:polygon(50% 0,100% 18%,100% 82%,50% 100%,0 82%,0 18%) !important}.nfsc.nfx-gatsby .nfsc-stats b,.nfsc.nfx-gatsby .nfsc-stats span{position:relative !important;z-index:1 !important}.nfsc.nfx-gatsby .nfsc-stats b{font-family:Limelight,serif !important;font-weight:400 !important;font-size:28px !important;color:#e8c46e !important}.nfsc.nfx-gatsby .nfsc-stats span{font-family:'Poiret One',sans-serif !important;font-size:8px !important;letter-spacing:1px !important;color:#a79a82 !important}.nfsc.nfx-gatsby .nfsc-stats>div.nfx-top::before{background:linear-gradient(180deg,#f3d98e,#a07a2c) !important}.nfsc.nfx-gatsby .nfsc-stats>div.nfx-top b,.nfsc.nfx-gatsby .nfsc-stats>div.nfx-top span{color:#080706 !important}.nfsc.nfx-gatsby .nfsc-sec h3{display:flex !important;align-items:center !important;justify-content:center !important;gap:14px !important;border-bottom:0 !important;font-family:'Poiret One',sans-serif !important;font-weight:400 !important;font-size:15px !important;letter-spacing:8px !important;color:#e8c46e !important}.nfsc.nfx-gatsby .nfsc-sec h3::before,.nfsc.nfx-gatsby .nfsc-sec h3::after{content:'' !important;flex:1 !important;max-width:160px !important;height:7px !important;background:linear-gradient(#d9b25c,#d9b25c) top/100% 1px no-repeat,linear-gradient(#d9b25c,#d9b25c) bottom/60% 1px no-repeat !important}.nfsc.nfx-gatsby .nfsc-sec h3::after{transform:scaleX(-1) !important}.nfsc.nfx-gatsby .nfsc-list li b,.nfsc.nfx-gatsby .nfsc-curse-in b,.nfsc.nfx-gatsby .nfsc-leg>b,.nfsc.nfx-gatsby .nfsc-item>b{font-family:'Poiret One',sans-serif !important;font-weight:400 !important;font-size:16px !important;letter-spacing:1px !important;color:#f3ead6 !important}.nfsc.nfx-gatsby .nfsc-leg .nfsc-ph,.nfsc.nfx-gatsby .nfsc-item .nfsc-ph{border:1px solid #d9b25c !important;clip-path:none !important}.nfsc.nfx-gatsby .nfsc-pol em,.nfsc.nfx-gatsby .nfsc-paper h5{color:#d9b25c !important}@media (max-width:700px){.nfsc.nfx-tarocco .nfsc-polaroid{width:250px !important;height:420px !important;padding-bottom:56px !important}.nfsc.nfx-tarocco .nfsc-name{font-size:34px !important}.nfsc.nfx-tarocco .nfsc-stats{flex-wrap:wrap !important}.nfsc.nfx-tarocco .nfsc-stats>div{width:62px !important;height:94px !important}.nfsc.nfx-locandina .nfx-raggi{width:520px !important;margin-left:-260px !important}.nfsc.nfx-locandina .nfsc-polaroid{width:250px !important;height:330px !important}.nfsc.nfx-locandina .nfx-gradino{width:300px !important}.nfsc.nfx-locandina .nfsc-name{font-size:56px !important}.nfsc.nfx-locandina .nfx-n2{font-size:16px !important;letter-spacing:6px !important}.nfsc.nfx-insegna .nfsc-polaroid{height:300px !important}.nfsc.nfx-insegna .nfsc-name{font-size:72px !important}.nfsc.nfx-insegna .nfx-n2{font-size:15px !important;letter-spacing:7px !important}.nfsc.nfx-insegna .nfsc-stats>div,.nfsc.nfx-fascicolo .nfsc-stats>div{grid-template-columns:90px 1fr 28px !important}.nfsc.nfx-fascicolo .nfsc-r1{grid-template-columns:1fr !important;padding:80px 18px 0 !important}.nfsc.nfx-fascicolo .nfsc-polaroid{margin:0 auto !important}.nfsc.nfx-fascicolo .nfsc-name{font-size:30px !important}.nfsc.nfx-fascicolo .nfx-timbro{top:54px !important;right:16px !important;font-size:16px !important}.nfsc.nfx-fascicolo .nfx-linguetta{left:18px !important}.nfsc.nfx-grimorio .nfx-fregio{width:300px !important;margin-left:-150px !important}.nfsc.nfx-grimorio .nfsc-polaroid{width:220px !important;height:280px !important}.nfsc.nfx-grimorio .nfsc-name{font-size:42px !important}.nfsc.nfx-grimorio .nfsc-stats{flex-wrap:wrap !important}.nfsc.nfx-grimorio .nfsc-stats>div{width:66px !important;height:66px !important}.nfsc.nfx-mardigras .nfsc-polaroid{width:260px !important;height:330px !important}.nfsc.nfx-mardigras .nfsc-name{font-size:36px !important}.nfsc.nfx-mardigras .nfsc-stats{flex-wrap:wrap !important}.nfsc.nfx-mardigras .nfsc-stats>div{width:64px !important;height:64px !important}.nfsc.nfx-gatsby .nfsc-polaroid{width:240px !important;height:320px !important}.nfsc.nfx-gatsby .nfsc-r1{padding-top:146px !important}.nfsc.nfx-gatsby .nfx-ventaglio{width:240px !important;height:90px !important;margin-left:-120px !important;top:34px !important}.nfsc.nfx-gatsby .nfx-spigolo{width:60px !important;height:60px !important}.nfsc.nfx-gatsby .nfsc-name{font-size:44px !important}.nfsc.nfx-gatsby .nfx-n2{font-size:15px !important;letter-spacing:7px !important}.nfsc.nfx-gatsby .nfsc-stats{flex-wrap:wrap !important}.nfsc.nfx-gatsby .nfsc-stats>div{width:62px !important;height:72px !important}}.nfsc.nfx-vinile{--bg:#121011 !important;--ink:#f3ece2 !important;--muted:#a59c95 !important;--acc:#ff7a2f !important;--quote:#f3ece2 !important;--line:#2d2826 !important;--hf:'Bebas Neue',Anton,Oswald,sans-serif !important;--bf:Inter,Arial,sans-serif !important;--lf:Oswald,Arial,sans-serif !important;--qf:'Cormorant Garamond',Georgia,serif !important;font-size:14.5px !important;background:radial-gradient(ellipse at 70% 10%,#2a1d17,#121011 55%) !important}.nfsc.nfx-vinile .nfsc-r1{padding:60px 34px 0 !important}.nfsc.nfx-vinile .nfx-lato{display:block !important;margin:0 0 14px !important;font:600 11px Oswald,sans-serif !important;letter-spacing:6px !important;color:#ff7a2f !important}.nfsc.nfx-vinile .nfx-giradischi{position:relative !important;width:740px !important;max-width:100% !important;height:420px !important;margin:0 auto !important}.nfsc.nfx-vinile .nfsc-polaroid{position:relative !important;width:420px !important;height:420px !important;z-index:2 !important;box-shadow:0 18px 40px rgba(0,0,0,.65),0 0 0 1px #2d2826 !important}.nfsc.nfx-vinile .nfsc-ph img{filter:saturate(.85) contrast(1.08) !important}.nfsc.nfx-vinile .nfsc-polaroid::after{content:'' !important;position:absolute !important;inset:0 !important;z-index:1 !important;background:linear-gradient(120deg,rgba(255,255,255,.08),rgba(255,255,255,0) 30%),linear-gradient(0deg,rgba(18,16,17,.55),rgba(18,16,17,0) 35%) !important}.nfsc.nfx-vinile .nfx-disco{top:10px !important;left:320px !important;width:400px !important;height:400px !important;z-index:1 !important;animation:nfxgira 18s linear infinite !important}.nfsc.nfx-vinile .nfx-etichetta{top:150px !important;left:460px !important;width:120px !important;height:120px !important;z-index:1 !important;border-radius:50% !important;display:flex !important;align-items:center !important;justify-content:center !important;text-align:center !important;font:400 22px/1 'Bebas Neue',sans-serif !important;letter-spacing:2px !important;color:#121011 !important;animation:nfxgira 18s linear infinite !important}.nfsc.nfx-vinile .nfsc-id{padding:34px 0 0 !important;text-align:left !important}.nfsc.nfx-vinile .nfsc-name{font-size:110px !important;line-height:.85 !important;letter-spacing:2px !important;color:#f3ece2 !important}.nfsc.nfx-vinile .nfx-n2{font-family:'Bebas Neue',sans-serif !important;font-size:34px !important;letter-spacing:6px !important;color:#ff7a2f !important;margin-top:4px !important}.nfsc.nfx-vinile .nfsc-val{font-family:Oswald,sans-serif !important;font-size:11px !important}.nfsc.nfx-vinile .nfsc-two,.nfsc.nfx-vinile .nfsc-id .nfsc-two{justify-content:flex-start !important;margin:14px 26px 0 0 !important}.nfsc.nfx-vinile .nfsc-id .nfsc-box{text-align:left !important}.nfsc.nfx-vinile .nfsc-id .nfsc-box h4{font-family:Oswald,sans-serif !important;color:#ff7a2f !important}.nfsc.nfx-vinile .nfsc-quote{text-align:left !important;margin:22px 0 0 !important;font-size:22px !important}.nfsc.nfx-vinile .nfsc-stats{flex-direction:column !important;gap:0 !important}.nfsc.nfx-vinile .nfsc-stats>div{display:grid !important;grid-template-columns:34px auto 1fr 40px !important;align-items:baseline !important;gap:10px !important;padding:9px 0 !important;border-bottom:1px solid #2d2826 !important;text-align:left !important;counter-increment:nfxtrack !important}.nfsc.nfx-vinile .nfsc-stats>div::before{content:counter(nfxtrack,decimal-leading-zero) !important;font:600 12px Oswald,sans-serif !important;color:#ff7a2f !important}.nfsc.nfx-vinile .nfsc-stats{counter-reset:nfxtrack !important}.nfsc.nfx-vinile .nfsc-stats span{order:0 !important;font:500 15px Inter,sans-serif !important;letter-spacing:0 !important;text-transform:none !important;color:#f3ece2 !important}.nfsc.nfx-vinile .nfsc-stats i{display:block !important;height:1px !important;font-size:0 !important;color:transparent !important;border-bottom:2px dotted #4a423e !important;align-self:center !important}.nfsc.nfx-vinile .nfsc-stats b{order:0 !important;font:400 24px 'Bebas Neue',sans-serif !important;color:#f3ece2 !important;text-align:right !important}.nfsc.nfx-vinile .nfsc-stats>div.nfx-top b{color:#ff7a2f !important}.nfsc.nfx-vinile .nfsc-sec h3{font:400 22px 'Bebas Neue',sans-serif !important;letter-spacing:4px !important;color:#f3ece2 !important;border-bottom:2px solid #ff7a2f !important;display:inline-block !important;padding-right:10px !important}.nfsc.nfx-vinile .nfsc-sec h3::before{content:'\\25B6  ' !important;color:#ff7a2f !important;font-size:14px !important;vertical-align:3px !important}.nfsc.nfx-vinile .nfsc-list li b,.nfsc.nfx-vinile .nfsc-curse-in b,.nfsc.nfx-vinile .nfsc-leg>b,.nfsc.nfx-vinile .nfsc-item>b{font:400 19px 'Bebas Neue',sans-serif !important;letter-spacing:1px !important}.nfsc.nfx-vinile .nfsc-leg .nfsc-ph,.nfsc.nfx-vinile .nfsc-item .nfsc-ph{height:118px !important;box-shadow:0 8px 16px rgba(0,0,0,.5) !important}.nfsc.nfx-vinile .nfsc-text{text-align:left !important;font-size:14.5px !important}@keyframes nfxgira{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.nfsc.nfx-vinile .nfx-disco,.nfsc.nfx-vinile .nfx-etichetta{animation:none !important}}.nfsc.nfx-lapide{--bg:#d9d5cc !important;--ink:#3b3832 !important;--muted:#6f6a61 !important;--acc:#4a463f !important;--quote:#4a463f !important;--line:#bdb7ab !important;--hf:Cinzel,Georgia,serif !important;--bf:'Cormorant Garamond',Georgia,serif !important;--lf:Cinzel,Georgia,serif !important;--qf:'Cormorant Garamond',Georgia,serif !important;font-size:17px !important;background:linear-gradient(180deg,rgba(255,255,255,.25),rgba(0,0,0,.08)),repeating-linear-gradient(115deg,rgba(90,85,75,.06) 0 2px,transparent 2px 60px),repeating-linear-gradient(35deg,rgba(255,255,255,.12) 0 1px,transparent 1px 90px),#d9d5cc !important;box-shadow:0 20px 60px rgba(0,0,0,.6),inset 0 0 90px rgba(70,64,54,.35) !important;border-radius:220px 220px 0 0 !important}.nfsc.nfx-lapide .nfx-croce{top:34px !important;left:50% !important;width:40px !important;height:56px !important;margin-left:-20px !important;z-index:2 !important}.nfsc.nfx-lapide .nfsc-r1{padding-top:112px !important}.nfsc.nfx-lapide .nfsc-polaroid{width:230px !important;height:300px !important;margin:0 auto !important;border-radius:50% !important;background:#2b2925 !important;box-shadow:0 0 0 6px #8a6a3e,0 0 0 8px #5a4220,0 0 0 9px #c9a46a,0 10px 22px rgba(40,35,28,.5) !important}.nfsc.nfx-lapide .nfsc-ph{border-radius:50% !important}.nfsc.nfx-lapide .nfsc-ph img{filter:sepia(.55) contrast(1.05) brightness(.95) !important}.nfsc.nfx-lapide .nfsc-ph::after{content:'' !important;position:absolute !important;inset:0 !important;border-radius:50% !important;background:radial-gradient(ellipse at 35% 25%,rgba(255,255,255,.35),rgba(255,255,255,0) 40%) !important}.nfsc.nfx-lapide .nfsc-id{padding-top:36px !important}.nfsc.nfx-lapide .nfsc-name,.nfsc.nfx-lapide .nfsc-sec h3,.nfsc.nfx-lapide .nfsc-stats b{color:#5d5951 !important;text-shadow:1px 1px 0 rgba(255,255,255,.75),-1px -1px 0 rgba(0,0,0,.28) !important}.nfsc.nfx-lapide .nfsc-name{font-size:56px !important;font-weight:600 !important;letter-spacing:8px !important;text-transform:uppercase !important}.nfsc.nfx-lapide .nfx-n2{font-family:Cinzel,serif !important;font-size:15px !important;letter-spacing:8px !important;color:#6f6a61 !important;text-shadow:1px 1px 0 rgba(255,255,255,.7) !important}.nfsc.nfx-lapide .nfx-anni{display:block !important;margin:12px 0 0 !important;font:600 18px Cinzel,serif !important;letter-spacing:6px !important;color:#5d5951 !important;text-shadow:1px 1px 0 rgba(255,255,255,.75),-1px -1px 0 rgba(0,0,0,.25) !important}.nfsc.nfx-lapide .nfsc-val{color:#6f6a61 !important;font-family:'Cormorant Garamond',serif !important;font-style:italic !important;font-size:15px !important;letter-spacing:1px !important;text-transform:none !important}.nfsc.nfx-lapide .nfsc-quote{font-size:21px !important;color:#4a463f !important}.nfsc.nfx-lapide .nfx-croci{right:56px !important;bottom:46px !important;font:700 34px Caveat,cursive !important;letter-spacing:4px !important;color:#b3352e !important;transform:rotate(-8deg) !important;opacity:.85 !important;z-index:2 !important}.nfsc.nfx-lapide .nfx-croci.due{right:auto !important;left:70px !important;bottom:auto !important;top:46% !important;font-size:26px !important;transform:rotate(6deg) !important;opacity:.7 !important}.nfsc.nfx-lapide .nfsc-stats{justify-content:center !important;gap:12px !important}.nfsc.nfx-lapide .nfsc-stats>div{flex:none !important;width:86px !important;padding:14px 0 10px !important;border:1px solid rgba(255,255,255,.6) !important;box-shadow:inset 1px 1px 0 rgba(0,0,0,.18),1px 1px 0 rgba(0,0,0,.12) !important}.nfsc.nfx-lapide .nfsc-stats b{font-family:Cinzel,serif !important;font-size:30px !important}.nfsc.nfx-lapide .nfsc-stats span{color:#6f6a61 !important}.nfsc.nfx-lapide .nfsc-stats>div.nfx-top{border-color:#b3352e !important}.nfsc.nfx-lapide .nfsc-sec h3{text-align:center !important;border-bottom:0 !important;letter-spacing:7px !important}.nfsc.nfx-lapide .nfsc-sec h3::after{content:'' !important;display:block !important;width:70px !important;height:1px !important;margin:10px auto 0 !important;background:#8f897d !important;box-shadow:0 1px 0 rgba(255,255,255,.7) !important}.nfsc.nfx-lapide .nfsc-list li b,.nfsc.nfx-lapide .nfsc-curse-in b,.nfsc.nfx-lapide .nfsc-leg>b,.nfsc.nfx-lapide .nfsc-item>b{color:#3b3832 !important}.nfsc.nfx-lapide .nfsc-pol em,.nfsc.nfx-lapide .nfsc-paper h5{color:#8a6a3e !important}.nfsc.nfx-lapide .nfsc-leg .nfsc-ph,.nfsc.nfx-lapide .nfsc-item .nfsc-ph{border-radius:50% !important;width:110px !important;height:140px !important;box-shadow:0 0 0 3px #8a6a3e !important}.nfsc.nfx-lapide .nfsc-leg .nfsc-ph img,.nfsc.nfx-lapide .nfsc-item .nfsc-ph img{filter:sepia(.5) !important}.nfsc.nfx-gazzetta{--bg:#ebe4d2 !important;--ink:#1c1a17 !important;--muted:#5d574c !important;--acc:#1c1a17 !important;--quote:#1c1a17 !important;--line:#b7ad97 !important;--hf:'Old Standard TT',Georgia,serif !important;--bf:'Old Standard TT',Georgia,serif !important;--lf:'Old Standard TT',Georgia,serif !important;--qf:'Old Standard TT',Georgia,serif !important;font-size:15px !important;background:radial-gradient(ellipse at 50% 30%,#f0ead9,#e2d9c3 80%) !important;box-shadow:0 20px 60px rgba(0,0,0,.6),inset 0 0 70px rgba(120,100,60,.22) !important}.nfsc.nfx-gazzetta .nfx-testata{position:relative !important;display:block !important;margin:0 34px !important;padding:30px 0 10px !important;text-align:center !important;border-bottom:3px double #1c1a17 !important}.nfsc.nfx-gazzetta .nfx-testata b{display:block !important;font:400 64px/1 UnifrakturMaguntia,serif !important;color:#1c1a17 !important}.nfsc.nfx-gazzetta .nfx-testata span{display:flex !important;justify-content:space-between !important;margin-top:10px !important;padding-top:6px !important;border-top:1px solid #1c1a17 !important;font:400 11px 'Old Standard TT',serif !important;letter-spacing:2px !important;text-transform:uppercase !important}.nfsc.nfx-gazzetta .nfsc-r1{padding:22px 34px 0 !important}.nfsc.nfx-gazzetta .nfx-occhiello{display:block !important;margin:0 0 10px !important;text-align:center !important;font:italic 400 16px 'Old Standard TT',serif !important;color:#5d574c !important}.nfsc.nfx-gazzetta .nfsc-id{padding:0 !important;margin:0 0 20px !important}.nfsc.nfx-gazzetta .nfsc-name{font-size:74px !important;font-weight:700 !important;line-height:.95 !important;text-transform:uppercase !important;letter-spacing:-1px !important}.nfsc.nfx-gazzetta .nfx-n2{font-family:'Old Standard TT',serif !important;font-weight:700 !important;font-size:20px !important;letter-spacing:6px !important;margin-top:6px !important}.nfsc.nfx-gazzetta .nfsc-val{font-family:'Old Standard TT',serif !important;font-size:11px !important;letter-spacing:2px !important;color:#5d574c !important}.nfsc.nfx-gazzetta .nfsc-id .nfsc-box h4{font-family:'Old Standard TT',serif !important;font-size:9px !important;color:#5d574c !important}.nfsc.nfx-gazzetta .nfsc-quote{font-size:20px !important;border-top:1px solid #1c1a17 !important;border-bottom:1px solid #1c1a17 !important;padding:10px 0 !important;max-width:620px !important}.nfsc.nfx-gazzetta .nfsc-polaroid{height:420px !important;border:1px solid #1c1a17 !important}.nfsc.nfx-gazzetta .nfsc-ph img{filter:grayscale(1) contrast(1.2) brightness(1.05) !important}.nfsc.nfx-gazzetta .nfsc-polaroid::after{content:'' !important;position:absolute !important;inset:0 !important;z-index:1 !important;background:radial-gradient(circle,rgba(0,0,0,.18) 1px,transparent 1.4px) 0 0/4px 4px !important;mix-blend-mode:multiply !important}.nfsc.nfx-gazzetta .nfx-didascalia{display:block !important;margin:6px 0 0 !important;font:italic 400 13px 'Old Standard TT',serif !important;color:#5d574c !important;text-align:left !important}.nfsc.nfx-gazzetta .nfsc-sec h3{font:700 14px 'Old Standard TT',serif !important;letter-spacing:4px !important;color:#1c1a17 !important;border-top:3px solid #1c1a17 !important;border-bottom:1px solid #1c1a17 !important;padding:6px 0 !important;text-align:center !important}.nfsc.nfx-gazzetta .nfx-radici .nfsc-text::first-letter{float:left !important;font:700 64px/.8 'Old Standard TT',serif !important;margin:6px 8px 0 0 !important}.nfsc.nfx-gazzetta .nfsc-text{hyphens:auto !important}.nfsc.nfx-gazzetta .nfsc-stats{flex-direction:column !important;gap:0 !important;border:1px solid #1c1a17 !important;padding:6px 14px !important}.nfsc.nfx-gazzetta .nfsc-stats>div{display:grid !important;grid-template-columns:auto 1fr 40px !important;align-items:baseline !important;gap:8px !important;padding:6px 0 !important;border-bottom:1px dotted #8f866f !important;text-align:left !important}.nfsc.nfx-gazzetta .nfsc-stats>div:last-child{border-bottom:0 !important}.nfsc.nfx-gazzetta .nfsc-stats span{order:0 !important;font:400 13px 'Old Standard TT',serif !important;letter-spacing:2px !important;color:#1c1a17 !important}.nfsc.nfx-gazzetta .nfsc-stats i{display:block !important;height:1px !important;font-size:0 !important;color:transparent !important;border-bottom:1px dotted #8f866f !important;align-self:center !important}.nfsc.nfx-gazzetta .nfsc-stats b{order:0 !important;font:700 18px 'Old Standard TT',serif !important;color:#1c1a17 !important;text-align:right !important}.nfsc.nfx-gazzetta .nfsc-stats>div.nfx-top b::before{content:'\\25B2 ' !important;font-size:10px !important}.nfsc.nfx-gazzetta .nfsc-list li b,.nfsc.nfx-gazzetta .nfsc-curse-in b,.nfsc.nfx-gazzetta .nfsc-leg>b,.nfsc.nfx-gazzetta .nfsc-item>b{font-weight:700 !important}.nfsc.nfx-gazzetta .nfsc-leg .nfsc-ph,.nfsc.nfx-gazzetta .nfsc-item .nfsc-ph{border:1px solid #1c1a17 !important}.nfsc.nfx-gazzetta .nfsc-leg .nfsc-ph img,.nfsc.nfx-gazzetta .nfsc-item .nfsc-ph img{filter:grayscale(1) contrast(1.15) !important}.nfsc.nfx-gazzetta .nfsc-text li{border-radius:0 !important;border-color:#1c1a17 !important}.nfsc.nfx-gesso{--bg:#1d201f !important;--ink:#ecebe6 !important;--muted:#a6aaa6 !important;--acc:#ecebe6 !important;--quote:#ecebe6 !important;--line:rgba(236,235,230,.25) !important;--hf:'Cinzel Decorative',Cinzel,Georgia,serif !important;--bf:'Cormorant Garamond',Georgia,serif !important;--lf:Caveat,cursive !important;--qf:Caveat,cursive !important;font-size:17px !important;background:radial-gradient(ellipse at 30% 20%,rgba(255,255,255,.07),transparent 50%),radial-gradient(ellipse at 75% 70%,rgba(255,255,255,.05),transparent 45%),#1d201f !important}.nfsc.nfx-gesso .nfsc-r1{padding-top:56px !important}.nfsc.nfx-gesso .nfx-sigillo{top:16px !important;left:50% !important;width:520px !important;height:520px !important;margin-left:-260px !important;z-index:0 !important;opacity:.85 !important}.nfsc.nfx-gesso .nfsc-polaroid{width:300px !important;height:300px !important;margin:54px auto 0 !important;border-radius:50% !important;background:#111 !important;z-index:1 !important;box-shadow:0 0 0 3px rgba(236,235,230,.7),0 0 0 4px rgba(236,235,230,.2) !important}.nfsc.nfx-gesso .nfsc-ph{border-radius:50% !important}.nfsc.nfx-gesso .nfsc-ph img{filter:grayscale(.6) contrast(1.05) !important}.nfsc.nfx-gesso .nfsc-id{padding-top:110px !important}.nfsc.nfx-gesso .nfsc-name{font-size:58px !important;color:#f2f1ec !important;text-shadow:0 0 1px rgba(255,255,255,.8),1px 1px 0 rgba(255,255,255,.15),-1px 0 2px rgba(255,255,255,.2) !important}.nfsc.nfx-gesso .nfx-n2{font-family:Caveat,cursive !important;font-size:30px !important;letter-spacing:2px !important;text-transform:none !important;color:#e26a5d !important}.nfsc.nfx-gesso .nfsc-val{font-family:Caveat,cursive !important;font-size:20px !important;letter-spacing:1px !important;text-transform:none !important;color:#c9ccc7 !important}.nfsc.nfx-gesso .nfsc-id .nfsc-box h4{font-family:Caveat,cursive !important;font-size:15px !important;letter-spacing:1px !important;text-transform:none !important;color:#e26a5d !important}.nfsc.nfx-gesso .nfsc-id .nfsc-box p{font-family:Caveat,cursive !important;font-size:21px !important}.nfsc.nfx-gesso .nfsc-quote{font-style:normal !important;font-size:28px !important}.nfsc.nfx-gesso .nfsc-stats{justify-content:center !important;gap:16px !important}.nfsc.nfx-gesso .nfsc-stats>div{flex:none !important;width:84px !important;height:84px !important;padding:0 !important;border:2px solid rgba(236,235,230,.75) !important;border-radius:52% 48% 50% 46%/48% 52% 46% 54% !important}.nfsc.nfx-gesso .nfsc-stats>div:nth-child(2n){border-radius:46% 54% 48% 52%/52% 46% 54% 48% !important;transform:rotate(-4deg) !important}.nfsc.nfx-gesso .nfsc-stats b{font-family:Caveat,cursive !important;font-size:38px !important;font-weight:700 !important;color:#f2f1ec !important}.nfsc.nfx-gesso .nfsc-stats span{font-family:Caveat,cursive !important;font-size:14px !important;letter-spacing:0 !important;text-transform:none !important;color:#c9ccc7 !important}.nfsc.nfx-gesso .nfsc-stats>div.nfx-top{border-color:#e26a5d !important}.nfsc.nfx-gesso .nfsc-stats>div.nfx-top b{color:#e26a5d !important}.nfsc.nfx-gesso .nfsc-sec h3{font:700 30px Caveat,cursive !important;letter-spacing:1px !important;text-transform:none !important;color:#f2f1ec !important;border-bottom:0 !important;text-decoration:underline wavy rgba(226,106,93,.8) !important;text-underline-offset:8px !important;text-decoration-thickness:2px !important}.nfsc.nfx-gesso .nfsc-list li b,.nfsc.nfx-gesso .nfsc-curse-in b,.nfsc.nfx-gesso .nfsc-leg>b,.nfsc.nfx-gesso .nfsc-item>b{font:700 22px Caveat,cursive !important}.nfsc.nfx-gesso .nfsc-pol em,.nfsc.nfx-gesso .nfsc-paper h5{font-family:Caveat,cursive !important;font-size:15px !important;letter-spacing:0 !important;text-transform:none !important;color:#e26a5d !important}.nfsc.nfx-gesso .nfsc-box h4{font-family:Caveat,cursive !important;font-size:15px !important;letter-spacing:0 !important;text-transform:none !important}.nfsc.nfx-gesso .nfsc-leg .nfsc-ph,.nfsc.nfx-gesso .nfsc-item .nfsc-ph{border:2px solid rgba(236,235,230,.7) !important;border-radius:4px !important}.nfsc.nfx-gesso .nfsc-text li{border-color:rgba(236,235,230,.5) !important}@media (max-width:700px){.nfsc.nfx-vinile .nfsc-r1{padding:50px 18px 0 !important}.nfsc.nfx-vinile .nfx-giradischi{height:300px !important}.nfsc.nfx-vinile .nfsc-polaroid{width:250px !important;height:250px !important}.nfsc.nfx-vinile .nfx-giradischi{width:100% !important;overflow:hidden !important}.nfsc.nfx-vinile .nfx-disco{left:150px !important;top:10px !important;width:260px !important;height:260px !important}.nfsc.nfx-vinile .nfx-etichetta{left:240px !important;top:100px !important;width:80px !important;height:80px !important;font-size:15px !important}.nfsc.nfx-vinile .nfsc-name{font-size:72px !important}.nfsc.nfx-vinile .nfx-n2{font-size:24px !important}.nfsc.nfx-lapide{border-radius:150px 150px 0 0 !important}.nfsc.nfx-lapide .nfsc-polaroid{width:180px !important;height:236px !important}.nfsc.nfx-lapide .nfsc-name{font-size:36px !important;letter-spacing:4px !important}.nfsc.nfx-lapide .nfsc-stats{flex-wrap:wrap !important}.nfsc.nfx-lapide .nfsc-stats>div{width:64px !important}.nfsc.nfx-lapide .nfx-croci{right:24px !important;bottom:24px !important;font-size:26px !important}.nfsc.nfx-gazzetta .nfx-testata{margin:0 18px !important}.nfsc.nfx-gazzetta .nfx-testata b{font-size:38px !important}.nfsc.nfx-gazzetta .nfx-testata span{font-size:8px !important;letter-spacing:1px !important}.nfsc.nfx-gazzetta .nfsc-r1{padding:18px 18px 0 !important}.nfsc.nfx-gazzetta .nfsc-name{font-size:46px !important}.nfsc.nfx-gazzetta .nfsc-polaroid{height:300px !important}.nfsc.nfx-gesso .nfx-sigillo{width:380px !important;height:380px !important;margin-left:-190px !important}.nfsc.nfx-gesso .nfsc-polaroid{width:220px !important;height:220px !important;margin-top:40px !important}.nfsc.nfx-gesso .nfsc-id{padding-top:80px !important}.nfsc.nfx-gesso .nfsc-name{font-size:38px !important}.nfsc.nfx-gesso .nfsc-stats{flex-wrap:wrap !important}.nfsc.nfx-gesso .nfsc-stats>div{width:64px !important;height:64px !important}}.nfsc.nfx-vhs{--bg:#0b0b10 !important;--ink:#e9e7f2 !important;--muted:#9a97ab !important;--acc:#B6FF3B !important;--quote:#e9e7f2 !important;--line:#24232f !important;--hf:Oswald,Arial,sans-serif !important;--bf:Inter,Arial,sans-serif !important;--lf:VT323,monospace !important;--qf:VT323,monospace !important;font-size:14.5px !important;background:#0b0b10 !important}.nfsc.nfx-vhs .nfx-righe{inset:0 !important;z-index:5 !important;pointer-events:none !important;background:repeating-linear-gradient(180deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px) !important}.nfsc.nfx-vhs .nfsc-r1{padding:50px 34px 0 !important}.nfsc.nfx-vhs .nfsc-polaroid{height:460px !important;border-radius:14px !important;background:#000 !important;box-shadow:0 0 0 2px #24232f,0 20px 50px rgba(0,0,0,.7) !important}.nfsc.nfx-vhs .nfsc-ph{border-radius:14px !important}.nfsc.nfx-vhs .nfsc-ph img{filter:saturate(1.25) contrast(1.15) hue-rotate(-8deg) !important}.nfsc.nfx-vhs .nfsc-polaroid::after{content:'' !important;position:absolute !important;inset:0 !important;z-index:1 !important;border-radius:14px !important;background:repeating-linear-gradient(180deg,rgba(0,0,0,.18) 0 2px,transparent 2px 4px),linear-gradient(180deg,transparent 78%,rgba(255,255,255,.12) 80%,transparent 83%) !important;box-shadow:inset 0 0 70px rgba(0,0,0,.8) !important}.nfsc.nfx-vhs .nfx-hud{z-index:3 !important;font:400 26px VT323,monospace !important;letter-spacing:2px !important;color:#f2f2f2 !important;text-shadow:2px 0 #E5197E,-2px 0 #00e5ff !important}.nfsc.nfx-vhs .nfx-hud.play{top:18px !important;left:24px !important}.nfsc.nfx-vhs .nfx-hud.rec{top:18px !important;right:24px !important;color:#ff3b3b !important}.nfsc.nfx-vhs .nfx-hud.rec::before{content:'\\25CF ' !important;animation:nfxrec 1.2s steps(1) infinite !important}.nfsc.nfx-vhs .nfx-hud.tempo{bottom:18px !important;left:24px !important}.nfsc.nfx-vhs .nfx-hud.data{bottom:18px !important;right:24px !important}@keyframes nfxrec{50%{opacity:0}}.nfsc.nfx-vhs .nfsc-id{padding:30px 0 0 !important;text-align:left !important}.nfsc.nfx-vhs .nfsc-name{font-size:86px !important;font-weight:600 !important;line-height:.95 !important;text-transform:uppercase !important;letter-spacing:2px !important;color:#f2f2f2 !important;text-shadow:-4px 0 #E5197E,4px 0 #00e5ff !important}.nfsc.nfx-vhs .nfx-n2{font-family:VT323,monospace !important;font-size:30px !important;letter-spacing:6px !important;color:#B6FF3B !important;text-shadow:none !important}.nfsc.nfx-vhs .nfsc-val{font:400 18px VT323,monospace !important;letter-spacing:2px !important;text-transform:uppercase !important;color:#9a97ab !important}.nfsc.nfx-vhs .nfsc-two,.nfsc.nfx-vhs .nfsc-id .nfsc-two{justify-content:flex-start !important;margin:14px 26px 0 0 !important}.nfsc.nfx-vhs .nfsc-id .nfsc-box{text-align:left !important}.nfsc.nfx-vhs .nfsc-id .nfsc-box h4{font:400 15px VT323,monospace !important;letter-spacing:2px !important;color:#B6FF3B !important}.nfsc.nfx-vhs .nfsc-quote{text-align:left !important;margin:20px 0 0 !important;font-style:normal !important;font-size:24px !important;color:#e9e7f2 !important}.nfsc.nfx-vhs .nfsc-quote::before{content:'>> ' !important;color:#E5197E !important}.nfsc.nfx-vhs .nfsc-sec h3{font:400 26px VT323,monospace !important;letter-spacing:3px !important;color:#B6FF3B !important;border-bottom:1px solid #24232f !important}.nfsc.nfx-vhs .nfsc-sec h3::before{content:'> ' !important}.nfsc.nfx-vhs .nfsc-sec h3::after{content:'_' !important;animation:nfxrec 1s steps(1) infinite !important}.nfsc.nfx-vhs .nfsc-stats{flex-direction:column !important;gap:10px !important}.nfsc.nfx-vhs .nfsc-stats>div{display:grid !important;grid-template-columns:130px 1fr 40px !important;align-items:center !important;gap:12px !important;padding:0 !important;text-align:left !important}.nfsc.nfx-vhs .nfsc-stats span{order:0 !important;font:400 20px VT323,monospace !important;letter-spacing:2px !important;color:#e9e7f2 !important}.nfsc.nfx-vhs .nfsc-stats i{display:block !important;height:14px !important;font-size:0 !important;color:transparent !important;background:repeating-linear-gradient(90deg,#B6FF3B 0 8px,transparent 8px 11px) left/calc(var(--p,10)*1%) 100% no-repeat,repeating-linear-gradient(90deg,#24232f 0 8px,transparent 8px 11px) !important}.nfsc.nfx-vhs .nfsc-stats>div.nfx-top i{background:repeating-linear-gradient(90deg,#E5197E 0 8px,transparent 8px 11px) left/calc(var(--p,10)*1%) 100% no-repeat,repeating-linear-gradient(90deg,#24232f 0 8px,transparent 8px 11px) !important}.nfsc.nfx-vhs .nfsc-stats b{order:0 !important;font:400 26px VT323,monospace !important;color:#f2f2f2 !important;text-align:right !important}.nfsc.nfx-vhs .nfsc-list li b,.nfsc.nfx-vhs .nfsc-curse-in b,.nfsc.nfx-vhs .nfsc-leg>b,.nfsc.nfx-vhs .nfsc-item>b{font:400 22px VT323,monospace !important;letter-spacing:1px !important}.nfsc.nfx-vhs .nfsc-leg .nfsc-ph,.nfsc.nfx-vhs .nfsc-item .nfsc-ph{border-radius:8px !important;box-shadow:-2px 0 #E5197E,2px 0 #00e5ff !important}.nfsc.nfx-vhs .nfsc-text{text-align:left !important;font-size:14.5px !important}@media (prefers-reduced-motion:reduce){.nfsc.nfx-vhs .nfx-hud.rec::before,.nfsc.nfx-vhs .nfsc-sec h3::after{animation:none !important}}.nfsc.nfx-cristallo{--bg:#0d0b14 !important;--ink:#f4f1fb !important;--muted:#a9a3bd !important;--acc:#ff4fa8 !important;--quote:#f4f1fb !important;--line:rgba(255,255,255,.12) !important;--hf:Unbounded,Inter,sans-serif !important;--bf:Inter,Arial,sans-serif !important;--lf:Inter,Arial,sans-serif !important;--qf:'Cormorant Garamond',Georgia,serif !important;font-size:14.5px !important;background:#0d0b14 !important;overflow:hidden !important}.nfsc.nfx-cristallo .nfx-bolla{z-index:0 !important;border-radius:50% !important;filter:blur(70px) !important;opacity:.55 !important}.nfsc.nfx-cristallo .nfx-bolla.a{top:-80px !important;left:-120px !important;width:520px !important;height:520px !important;background:#E5197E !important}.nfsc.nfx-cristallo .nfx-bolla.b{top:380px !important;right:-160px !important;width:480px !important;height:480px !important;background:#B6FF3B !important;opacity:.32 !important}.nfsc.nfx-cristallo .nfx-bolla.c{top:1400px !important;left:10% !important;width:560px !important;height:560px !important;background:#6a3cff !important;opacity:.35 !important}.nfsc.nfx-cristallo .nfsc-r1,.nfsc.nfx-cristallo .nfsc-sec,.nfsc.nfx-cristallo .nfsc-two{position:relative !important;z-index:1 !important}.nfsc.nfx-cristallo .nfsc-r1{padding:50px 34px 0 !important}.nfsc.nfx-cristallo .nfsc-polaroid{width:380px !important;height:470px !important;margin:0 auto !important;border-radius:30px !important;padding:10px !important;background:rgba(255,255,255,.08) !important;border:1px solid rgba(255,255,255,.22) !important;box-shadow:0 30px 60px rgba(0,0,0,.45) !important;-webkit-backdrop-filter:blur(12px) !important;backdrop-filter:blur(12px) !important}.nfsc.nfx-cristallo .nfsc-ph{border-radius:22px !important}.nfsc.nfx-cristallo .nfsc-id{margin:26px auto 0 !important;padding:26px 24px !important;max-width:720px !important;border-radius:26px !important;background:rgba(255,255,255,.07) !important;border:1px solid rgba(255,255,255,.16) !important;-webkit-backdrop-filter:blur(14px) !important;backdrop-filter:blur(14px) !important}.nfsc.nfx-cristallo .nfsc-name{font-size:48px !important;font-weight:600 !important;line-height:1.05 !important;letter-spacing:-1px !important}.nfsc.nfx-cristallo .nfx-n1{background:linear-gradient(90deg,#ff7cc0,#f4f1fb 55%,#d6ff8a) !important;-webkit-background-clip:text !important;background-clip:text !important;color:transparent !important}.nfsc.nfx-cristallo .nfx-n2{font-family:Inter,sans-serif !important;font-weight:500 !important;font-size:14px !important;letter-spacing:6px !important;color:#d9d3ea !important;margin-top:6px !important}.nfsc.nfx-cristallo .nfsc-val{font-size:11px !important;color:#a9a3bd !important}.nfsc.nfx-cristallo .nfsc-id .nfsc-box{padding:6px 12px !important;border-radius:14px !important;background:rgba(255,255,255,.06) !important}.nfsc.nfx-cristallo .nfsc-id .nfsc-box h4{color:#ff7cc0 !important}.nfsc.nfx-cristallo .nfsc-quote{font-size:21px !important}.nfsc.nfx-cristallo .nfsc-sec{margin-top:18px !important;padding:22px 24px !important;border-radius:24px !important;background:rgba(255,255,255,.055) !important;border:1px solid rgba(255,255,255,.13) !important;-webkit-backdrop-filter:blur(14px) !important;backdrop-filter:blur(14px) !important}.nfsc.nfx-cristallo .nfsc-sec h3{font:600 11px Inter,sans-serif !important;letter-spacing:4px !important;color:#f4f1fb !important;border-bottom:0 !important}.nfsc.nfx-cristallo .nfsc-sec h3::before{content:'' !important;display:inline-block !important;width:8px !important;height:8px !important;margin-right:10px !important;border-radius:50% !important;background:#B6FF3B !important;box-shadow:0 0 10px #B6FF3B !important;vertical-align:1px !important}.nfsc.nfx-cristallo .nfsc-stats{justify-content:center !important;gap:16px !important;flex-wrap:wrap !important}.nfsc.nfx-cristallo .nfsc-stats>div{flex:none !important;width:92px !important;height:92px !important;padding:0 !important;border-radius:50% !important;background:radial-gradient(closest-side,#191524 78%,transparent 80% 100%),conic-gradient(#ff4fa8 calc(var(--p,10)*1%),rgba(255,255,255,.1) 0) !important}.nfsc.nfx-cristallo .nfsc-stats>div.nfx-top{background:radial-gradient(closest-side,#191524 78%,transparent 80% 100%),conic-gradient(#B6FF3B calc(var(--p,10)*1%),rgba(255,255,255,.1) 0) !important}.nfsc.nfx-cristallo .nfsc-stats b{font:600 24px Unbounded,sans-serif !important;color:#f4f1fb !important}.nfsc.nfx-cristallo .nfsc-stats span{font-size:7px !important;letter-spacing:1px !important;color:#a9a3bd !important}.nfsc.nfx-cristallo .nfsc-list li b,.nfsc.nfx-cristallo .nfsc-curse-in b,.nfsc.nfx-cristallo .nfsc-leg>b,.nfsc.nfx-cristallo .nfsc-item>b{font:600 13px Unbounded,sans-serif !important}.nfsc.nfx-cristallo .nfsc-leg .nfsc-ph,.nfsc.nfx-cristallo .nfsc-item .nfsc-ph{border-radius:18px !important;border:1px solid rgba(255,255,255,.2) !important}.nfsc.nfx-cristallo .nfsc-text{text-align:left !important;font-size:14.5px !important}.nfsc.nfx-nebbia{--bg:#0b1220 !important;--ink:#e6ebf2 !important;--muted:#93a0b4 !important;--acc:#c9d6e6 !important;--quote:#dfe7f1 !important;--line:#1f2b3d !important;--hf:'Cormorant Garamond',Georgia,serif !important;--bf:'Cormorant Garamond',Georgia,serif !important;--lf:Cinzel,Georgia,serif !important;--qf:'Cormorant Garamond',Georgia,serif !important;font-size:17px !important;background:linear-gradient(180deg,#0f1a2e 0%,#0b1220 40%,#080d17 100%) !important;overflow:hidden !important}.nfsc.nfx-nebbia .nfx-luna{top:40px !important;left:50% !important;width:460px !important;height:460px !important;margin-left:-230px !important;z-index:0 !important;border-radius:50% !important;background:radial-gradient(circle at 38% 34%,rgba(200,210,224,.5) 0 18px,transparent 19px),radial-gradient(circle at 64% 58%,rgba(200,210,224,.45) 0 26px,transparent 27px),radial-gradient(circle at 46% 72%,rgba(200,210,224,.4) 0 12px,transparent 13px),radial-gradient(circle at 50% 50%,#f2f5f9 0%,#dfe6ef 55%,#c5d0de 70%) !important;box-shadow:0 0 90px rgba(220,230,245,.35),0 0 200px rgba(220,230,245,.15) !important}.nfsc.nfx-nebbia .nfx-foschia{left:-30% !important;width:160% !important;height:200px !important;z-index:2 !important;pointer-events:none !important;background:radial-gradient(ellipse at 30% 50%,rgba(220,228,240,.22),transparent 60%),radial-gradient(ellipse at 70% 50%,rgba(220,228,240,.18),transparent 55%) !important;filter:blur(10px) !important;animation:nfxfoschia 26s ease-in-out infinite alternate !important}.nfsc.nfx-nebbia .nfx-foschia.a{top:400px !important}.nfsc.nfx-nebbia .nfx-foschia.b{top:560px !important;animation-duration:34s !important;animation-direction:alternate-reverse !important}@keyframes nfxfoschia{from{transform:translateX(-8%)}to{transform:translateX(8%)}}@media (prefers-reduced-motion:reduce){.nfsc.nfx-nebbia .nfx-foschia{animation:none !important}}.nfsc.nfx-nebbia .nfsc-r1{padding-top:200px !important}.nfsc.nfx-nebbia .nfsc-polaroid{width:360px !important;height:460px !important;margin:0 auto !important;background:none !important;z-index:1 !important;-webkit-mask:linear-gradient(180deg,#000 70%,transparent) !important;mask:linear-gradient(180deg,#000 70%,transparent) !important}.nfsc.nfx-nebbia .nfsc-ph img{filter:saturate(.55) contrast(1.05) brightness(.9) hue-rotate(10deg) !important}.nfsc.nfx-nebbia .nfsc-id{padding-top:0 !important;margin-top:-30px !important;position:relative !important;z-index:3 !important}.nfsc.nfx-nebbia .nfsc-name{font-size:72px !important;font-weight:500 !important;letter-spacing:10px !important;text-transform:uppercase !important;color:#eef2f7 !important;text-shadow:0 0 24px rgba(220,230,245,.45) !important}.nfsc.nfx-nebbia .nfx-n2{font-family:Cinzel,serif !important;font-size:13px !important;letter-spacing:10px !important;color:#93a0b4 !important}.nfsc.nfx-nebbia .nfsc-val{color:#93a0b4 !important;font-style:italic !important;font-size:16px !important;letter-spacing:1px !important;text-transform:none !important}.nfsc.nfx-nebbia .nfsc-id .nfsc-box h4{color:#93a0b4 !important}.nfsc.nfx-nebbia .nfsc-sec h3{display:flex !important;align-items:center !important;gap:16px !important;border-bottom:0 !important;font-family:Cinzel,serif !important;font-weight:500 !important;letter-spacing:8px !important;color:#c9d6e6 !important}.nfsc.nfx-nebbia .nfsc-sec h3::before,.nfsc.nfx-nebbia .nfsc-sec h3::after{content:'' !important;flex:1 !important;height:1px !important;background:linear-gradient(90deg,transparent,rgba(201,214,230,.5)) !important}.nfsc.nfx-nebbia .nfsc-sec h3::after{transform:scaleX(-1) !important}.nfsc.nfx-nebbia .nfsc-stats{justify-content:center !important;gap:22px !important;flex-wrap:wrap !important}.nfsc.nfx-nebbia .nfsc-stats>div{flex:none !important;width:76px !important;padding:0 !important}.nfsc.nfx-nebbia .nfsc-stats i{display:block !important;order:0 !important;width:58px !important;height:58px !important;margin:0 auto 10px !important;font-size:0 !important;color:transparent !important;border-radius:50% !important;background:linear-gradient(90deg,#e6ebf2 calc(var(--p,10)*1%),#1b2738 0) !important;box-shadow:0 0 18px rgba(220,230,245,.25),inset 0 0 0 1px rgba(230,235,242,.35) !important}.nfsc.nfx-nebbia .nfsc-stats>div.nfx-top i{box-shadow:0 0 28px rgba(220,230,245,.6),inset 0 0 0 1px #fff !important}.nfsc.nfx-nebbia .nfsc-stats b{order:1 !important;font-family:'Cormorant Garamond',serif !important;font-size:26px !important;color:#eef2f7 !important}.nfsc.nfx-nebbia .nfsc-stats span{order:2 !important;color:#93a0b4 !important}.nfsc.nfx-nebbia .nfsc-leg .nfsc-ph,.nfsc.nfx-nebbia .nfsc-item .nfsc-ph{-webkit-mask:linear-gradient(180deg,#000 70%,transparent) !important;mask:linear-gradient(180deg,#000 70%,transparent) !important}.nfsc.nfx-nebbia .nfsc-leg .nfsc-ph img,.nfsc.nfx-nebbia .nfsc-item .nfsc-ph img{filter:saturate(.55) !important}.nfsc.nfx-taccuino{--bg:#fbf8f0 !important;--ink:#2a2a35 !important;--muted:#6a6a78 !important;--acc:#E5197E !important;--quote:#2a2a35 !important;--line:#cfd8e8 !important;--hf:'Permanent Marker',cursive !important;--bf:'Patrick Hand',cursive !important;--lf:'Patrick Hand',cursive !important;--qf:'Patrick Hand',cursive !important;font-size:19px !important;line-height:28px !important;background:linear-gradient(90deg,transparent 78px,#f2a3b4 78px 80px,transparent 80px),repeating-linear-gradient(180deg,transparent 0 27px,#cfdcef 27px 28px),#fbf8f0 !important;box-shadow:0 20px 60px rgba(0,0,0,.6) !important}.nfsc.nfx-taccuino .nfx-buchi{top:0 !important;bottom:0 !important;left:22px !important;width:26px !important;z-index:2 !important;background:radial-gradient(circle at 13px 13px,#1c1a22 0 9px,rgba(0,0,0,.12) 10px,transparent 11px) 0 30px/26px 90px repeat-y !important}.nfsc.nfx-taccuino .nfsc-r1{padding:56px 34px 0 110px !important;display:grid !important;grid-template-columns:300px 1fr !important;gap:34px !important;align-items:start !important}.nfsc.nfx-taccuino .nfsc-polaroid{width:300px !important;height:370px !important;padding:12px 12px 52px !important;background:#fff !important;transform:rotate(-3deg) !important;box-shadow:0 8px 20px rgba(40,40,60,.25) !important}.nfsc.nfx-taccuino .nfx-washi{width:130px !important;height:30px !important;z-index:3 !important;opacity:.82 !important;background:repeating-linear-gradient(45deg,#E5197E 0 8px,#ff7cc0 8px 16px) !important}.nfsc.nfx-taccuino .nfx-washi.a{top:-12px !important;left:-30px !important;transform:rotate(-28deg) !important}.nfsc.nfx-taccuino .nfx-washi.b{top:-10px !important;right:-34px !important;transform:rotate(24deg) !important;background:repeating-linear-gradient(45deg,#B6FF3B 0 8px,#e2ffae 8px 16px) !important}.nfsc.nfx-taccuino .nfx-firma{left:0 !important;right:0 !important;bottom:12px !important;text-align:center !important;font:400 22px 'Permanent Marker',cursive !important;color:#2a2a35 !important}.nfsc.nfx-taccuino .nfsc-id{padding:10px 0 0 !important;text-align:left !important}.nfsc.nfx-taccuino .nfsc-name{font-size:62px !important;line-height:1.05 !important;color:#2a2a35 !important;transform:rotate(-2deg) !important}.nfsc.nfx-taccuino .nfx-n1{background:linear-gradient(180deg,transparent 58%,rgba(182,255,59,.8) 58% 92%,transparent 92%) !important;padding:0 6px !important}.nfsc.nfx-taccuino .nfx-n2{font:400 26px 'Patrick Hand',cursive !important;letter-spacing:2px !important;color:#E5197E !important;margin-top:8px !important}.nfsc.nfx-taccuino .nfx-cuore{top:-12px !important;right:10px !important;width:70px !important;height:64px !important;transform:rotate(12deg) !important}.nfsc.nfx-taccuino .nfsc-id{position:relative !important}.nfsc.nfx-taccuino .nfsc-val{font:400 18px 'Patrick Hand',cursive !important;letter-spacing:0 !important;text-transform:none !important;color:#6a6a78 !important}.nfsc.nfx-taccuino .nfsc-two,.nfsc.nfx-taccuino .nfsc-id .nfsc-two{justify-content:flex-start !important;margin:10px 22px 0 0 !important}.nfsc.nfx-taccuino .nfsc-id .nfsc-box{text-align:left !important}.nfsc.nfx-taccuino .nfsc-id .nfsc-box h4{font:400 14px 'Patrick Hand',cursive !important;letter-spacing:1px !important;text-transform:none !important;color:#E5197E !important}.nfsc.nfx-taccuino .nfsc-id .nfsc-box p{font-size:19px !important}.nfsc.nfx-taccuino .nfsc-quote{text-align:left !important;margin:16px 0 0 !important;font-style:normal !important;font-size:22px !important}.nfsc.nfx-taccuino .nfsc-sec{padding-left:110px !important}.nfsc.nfx-taccuino .nfsc-sec h3{display:inline-block !important;font:400 26px 'Permanent Marker',cursive !important;letter-spacing:1px !important;text-transform:none !important;color:#2a2a35 !important;border-bottom:0 !important;background:linear-gradient(180deg,transparent 55%,rgba(229,25,126,.35) 55% 90%,transparent 90%) !important;padding:0 6px !important}.nfsc.nfx-taccuino .nfsc-stats{justify-content:flex-start !important;gap:16px !important;flex-wrap:wrap !important}.nfsc.nfx-taccuino .nfsc-stats>div{flex:none !important;width:80px !important;height:80px !important;padding:0 !important;border:2.5px solid #2a2a35 !important;border-radius:48% 52% 45% 55%/55% 45% 52% 48% !important}.nfsc.nfx-taccuino .nfsc-stats>div:nth-child(2n){transform:rotate(5deg) !important}.nfsc.nfx-taccuino .nfsc-stats b{font:400 32px 'Permanent Marker',cursive !important;color:#2a2a35 !important}.nfsc.nfx-taccuino .nfsc-stats span{font:400 13px 'Patrick Hand',cursive !important;letter-spacing:0 !important;text-transform:none !important;color:#6a6a78 !important}.nfsc.nfx-taccuino .nfsc-stats>div.nfx-top{border-color:#E5197E !important;background:rgba(182,255,59,.35) !important}.nfsc.nfx-taccuino .nfsc-list li b,.nfsc.nfx-taccuino .nfsc-curse-in b,.nfsc.nfx-taccuino .nfsc-leg>b,.nfsc.nfx-taccuino .nfsc-item>b{font:400 19px 'Permanent Marker',cursive !important}.nfsc.nfx-taccuino .nfsc-pol em,.nfsc.nfx-taccuino .nfsc-paper h5,.nfsc.nfx-taccuino .nfsc-box h4{font-family:'Patrick Hand',cursive !important;font-size:14px !important;letter-spacing:0 !important;text-transform:none !important;color:#E5197E !important}.nfsc.nfx-taccuino .nfsc-leg .nfsc-ph,.nfsc.nfx-taccuino .nfsc-item .nfsc-ph{border:6px solid #fff !important;box-shadow:0 4px 10px rgba(40,40,60,.25) !important;transform:rotate(-2deg) !important}.nfsc.nfx-taccuino .nfsc-text{text-align:left !important;font-size:19px !important;line-height:28px !important}@media (max-width:700px){.nfsc.nfx-vhs .nfsc-r1{padding:40px 18px 0 !important}.nfsc.nfx-vhs .nfsc-polaroid{height:300px !important}.nfsc.nfx-vhs .nfx-hud{font-size:18px !important}.nfsc.nfx-vhs .nfsc-name{font-size:54px !important}.nfsc.nfx-vhs .nfx-n2{font-size:22px !important}.nfsc.nfx-vhs .nfsc-stats>div{grid-template-columns:100px 1fr 32px !important}.nfsc.nfx-cristallo .nfsc-r1{padding:40px 16px 0 !important}.nfsc.nfx-cristallo .nfsc-polaroid{width:260px !important;height:330px !important}.nfsc.nfx-cristallo .nfsc-name{font-size:32px !important}.nfsc.nfx-cristallo .nfsc-stats>div{width:70px !important;height:70px !important}.nfsc.nfx-cristallo .nfsc-sec{padding:18px 16px !important}.nfsc.nfx-nebbia .nfx-luna{width:320px !important;height:320px !important;margin-left:-160px !important}.nfsc.nfx-nebbia .nfsc-r1{padding-top:140px !important}.nfsc.nfx-nebbia .nfsc-polaroid{width:260px !important;height:330px !important}.nfsc.nfx-nebbia .nfsc-name{font-size:40px !important;letter-spacing:5px !important}.nfsc.nfx-nebbia .nfx-foschia.a{top:300px !important}.nfsc.nfx-nebbia .nfx-foschia.b{top:420px !important}.nfsc.nfx-taccuino{background:linear-gradient(90deg,transparent 48px,#f2a3b4 48px 50px,transparent 50px),repeating-linear-gradient(180deg,transparent 0 27px,#cfdcef 27px 28px),#fbf8f0 !important}.nfsc.nfx-taccuino .nfx-buchi{left:10px !important;width:22px !important}.nfsc.nfx-taccuino .nfsc-r1{grid-template-columns:1fr !important;padding:44px 16px 0 62px !important}.nfsc.nfx-taccuino .nfsc-polaroid{width:240px !important;height:300px !important;margin:0 auto !important}.nfsc.nfx-taccuino .nfsc-name{font-size:42px !important}.nfsc.nfx-taccuino .nfsc-sec{padding-left:62px !important}.nfsc.nfx-taccuino .nfsc-stats>div{width:64px !important;height:64px !important}}.nfsc.nfx-noir{--bg:#0a0a0a !important;--ink:#ecebe8 !important;--muted:#9a9894 !important;--acc:#c3122b !important;--quote:#ecebe8 !important;--line:#262626 !important;--hf:'Bodoni Moda',Georgia,serif !important;--bf:'Cormorant Garamond',Georgia,serif !important;--lf:'Bodoni Moda',Georgia,serif !important;--qf:'Bodoni Moda',Georgia,serif !important;font-size:17px !important;background:radial-gradient(ellipse at 50% 20%,#1d1d1d,#0a0a0a 60%) !important}.nfsc.nfx-noir .nfsc-r1{padding:54px 34px 0 !important}.nfsc.nfx-noir .nfx-atto{display:block !important;margin:0 0 18px !important;text-align:center !important;font:italic 400 16px 'Bodoni Moda',serif !important;letter-spacing:6px !important;color:#c8c6c1 !important}.nfsc.nfx-noir .nfsc-polaroid{overflow:hidden !important;height:470px !important;background:#000 !important;box-shadow:0 0 0 1px #2c2c2c,0 30px 60px rgba(0,0,0,.8) !important}.nfsc.nfx-noir .nfsc-ph img{filter:grayscale(1) contrast(1.3) brightness(1.08) !important}.nfsc.nfx-noir .nfsc-polaroid::after{content:'' !important;position:absolute !important;inset:-20% !important;z-index:1 !important;background:repeating-linear-gradient(-28deg,rgba(255,255,255,.07) 0 34px,rgba(0,0,0,.42) 34px 58px) !important;transform:translateX(18%) !important}.nfsc.nfx-noir .nfsc-polaroid::before{content:'' !important;position:absolute !important;inset:0 !important;z-index:2 !important;box-shadow:inset 0 0 90px rgba(0,0,0,.7) !important}.nfsc.nfx-noir .nfsc-id{padding-top:36px !important}.nfsc.nfx-noir .nfsc-name{font-size:88px !important;font-style:italic !important;font-weight:400 !important;line-height:.95 !important;color:#f4f3f0 !important}.nfsc.nfx-noir .nfx-n2{font-family:'Bodoni Moda',serif !important;font-style:normal !important;font-size:14px !important;letter-spacing:12px !important;color:#ecebe8 !important;margin-top:14px !important}.nfsc.nfx-noir .nfx-n2::after{content:'' !important;display:block !important;width:60px !important;height:2px !important;margin:16px auto 0 !important;background:#c3122b !important}.nfsc.nfx-noir .nfsc-val{font-family:'Bodoni Moda',serif !important;font-style:italic !important;font-size:14px !important;letter-spacing:2px !important;text-transform:none !important;color:#9a9894 !important}.nfsc.nfx-noir .nfsc-id .nfsc-box h4{color:#c3122b !important}.nfsc.nfx-noir .nfsc-quote{font-size:22px !important;font-style:italic !important}.nfsc.nfx-noir .nfsc-sec h3{text-align:center !important;border-bottom:0 !important;font:400 13px 'Bodoni Moda',serif !important;letter-spacing:10px !important;color:#ecebe8 !important}.nfsc.nfx-noir .nfsc-sec h3::after{content:'' !important;display:block !important;width:30px !important;height:1px !important;margin:12px auto 0 !important;background:#c3122b !important}.nfsc.nfx-noir .nfsc-stats{justify-content:center !important;gap:30px !important}.nfsc.nfx-noir .nfsc-stats>div{flex:none !important;padding:0 !important}.nfsc.nfx-noir .nfsc-stats b{font:italic 400 52px/1 'Bodoni Moda',serif !important;color:#f4f3f0 !important}.nfsc.nfx-noir .nfsc-stats span{margin-top:8px !important;color:#9a9894 !important}.nfsc.nfx-noir .nfsc-stats>div.nfx-top b{color:#c3122b !important}.nfsc.nfx-noir .nfsc-list li b,.nfsc.nfx-noir .nfsc-curse-in b,.nfsc.nfx-noir .nfsc-leg>b,.nfsc.nfx-noir .nfsc-item>b{font-family:'Bodoni Moda',serif !important;font-style:italic !important;font-weight:400 !important}.nfsc.nfx-noir .nfsc-pol em,.nfsc.nfx-noir .nfsc-paper h5{color:#c3122b !important}.nfsc.nfx-noir .nfsc-leg .nfsc-ph img,.nfsc.nfx-noir .nfsc-item .nfsc-ph img{filter:grayscale(1) contrast(1.3) !important}.nfsc.nfx-tessera{--bg:#0e0c13 !important;--ink:#f3f0f8 !important;--muted:#a7a1b8 !important;--acc:#ff4fa8 !important;--quote:#f3f0f8 !important;--line:#28232f !important;--hf:Inter,Arial,sans-serif !important;--bf:Inter,Arial,sans-serif !important;--lf:'Space Mono',monospace !important;--qf:'Cormorant Garamond',Georgia,serif !important;font-size:14.5px !important;background:radial-gradient(ellipse at 50% 0%,#2a1630,#0e0c13 55%) !important}.nfsc.nfx-tessera .nfsc-r1{position:relative !important;display:grid !important;grid-template-columns:230px 1fr !important;gap:28px !important;align-items:start !important;margin:56px 34px 0 !important;padding:70px 30px 90px !important;border-radius:26px !important;overflow:hidden !important;background:linear-gradient(135deg,#3b1340,#1c1030 45%,#0f1d2a) !important;box-shadow:0 30px 60px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.12) !important}.nfsc.nfx-tessera .nfsc-r1::before{content:'' !important;position:absolute !important;inset:0 !important;z-index:0 !important;background:conic-gradient(from 200deg at 80% 20%,rgba(229,25,126,.0),rgba(229,25,126,.35),rgba(182,255,59,.25),rgba(0,229,255,.25),rgba(229,25,126,.0) 60%) !important;mix-blend-mode:screen !important;opacity:.7 !important}.nfsc.nfx-tessera .nfx-intestazione{top:22px !important;left:30px !important;right:30px !important;z-index:2 !important;display:flex !important;justify-content:space-between !important;font:700 11px 'Space Mono',monospace !important;letter-spacing:3px !important;color:#f3f0f8 !important}.nfsc.nfx-tessera .nfx-intestazione span{color:#B6FF3B !important}.nfsc.nfx-tessera .nfx-chip{right:34px !important;top:62px !important;width:58px !important;height:44px !important;z-index:2 !important}.nfsc.nfx-tessera .nfx-codice{left:30px !important;right:30px !important;bottom:22px !important;height:44px !important;z-index:2 !important}.nfsc.nfx-tessera .nfsc-polaroid{position:relative !important;z-index:1 !important;width:230px !important;height:290px !important;border-radius:16px !important;box-shadow:0 0 0 3px rgba(255,255,255,.15),0 12px 26px rgba(0,0,0,.5) !important}.nfsc.nfx-tessera .nfsc-ph{border-radius:16px !important}.nfsc.nfx-tessera .nfsc-id{position:relative !important;z-index:1 !important;padding:0 !important;text-align:left !important}.nfsc.nfx-tessera .nfsc-name{font-size:44px !important;font-weight:800 !important;line-height:1 !important;letter-spacing:-1px !important;color:#fff !important}.nfsc.nfx-tessera .nfx-n2{font:700 14px 'Space Mono',monospace !important;letter-spacing:4px !important;color:#ff7cc0 !important;margin-top:8px !important}.nfsc.nfx-tessera .nfsc-val{font:400 11px 'Space Mono',monospace !important;letter-spacing:1px !important;text-transform:none !important;color:#cfc8de !important}.nfsc.nfx-tessera .nfsc-id .nfsc-two{display:grid !important;grid-template-columns:repeat(3,auto) !important;justify-content:start !important;gap:12px 22px !important;margin:14px 0 0 !important}.nfsc.nfx-tessera .nfsc-id .nfsc-box{text-align:left !important}.nfsc.nfx-tessera .nfsc-id .nfsc-box h4{font:400 9px 'Space Mono',monospace !important;letter-spacing:2px !important;color:#B6FF3B !important}.nfsc.nfx-tessera .nfsc-id .nfsc-box p{font:700 13px 'Space Mono',monospace !important}.nfsc.nfx-tessera .nfsc-quote{text-align:left !important;margin:18px 0 0 !important;font-size:19px !important;color:#e8e2f2 !important}.nfsc.nfx-tessera .nfsc-sec h3{font:700 12px 'Space Mono',monospace !important;letter-spacing:4px !important;color:#f3f0f8 !important;border-bottom:1px solid #28232f !important}.nfsc.nfx-tessera .nfsc-sec h3::before{content:'// ' !important;color:#ff4fa8 !important}.nfsc.nfx-tessera .nfsc-stats{flex-direction:column !important;gap:10px !important}.nfsc.nfx-tessera .nfsc-stats>div{display:grid !important;grid-template-columns:130px 1fr 36px !important;align-items:center !important;gap:12px !important;padding:0 !important;text-align:left !important}.nfsc.nfx-tessera .nfsc-stats span{order:0 !important;font:400 12px 'Space Mono',monospace !important;letter-spacing:2px !important;color:#f3f0f8 !important}.nfsc.nfx-tessera .nfsc-stats i{display:block !important;height:8px !important;border-radius:8px !important;font-size:0 !important;color:transparent !important;background:linear-gradient(90deg,#ff4fa8,#b36bff calc(var(--p,10)*1%),#28232f 0) !important}.nfsc.nfx-tessera .nfsc-stats>div.nfx-top i{background:linear-gradient(90deg,#B6FF3B,#3bffd1 calc(var(--p,10)*1%),#28232f 0) !important}.nfsc.nfx-tessera .nfsc-stats b{order:0 !important;font:700 16px 'Space Mono',monospace !important;color:#fff !important;text-align:right !important}.nfsc.nfx-tessera .nfsc-list li b,.nfsc.nfx-tessera .nfsc-curse-in b,.nfsc.nfx-tessera .nfsc-leg>b,.nfsc.nfx-tessera .nfsc-item>b{font:700 14px Inter,sans-serif !important}.nfsc.nfx-tessera .nfsc-leg .nfsc-ph,.nfsc.nfx-tessera .nfsc-item .nfsc-ph{border-radius:14px !important}.nfsc.nfx-tessera .nfsc-text{text-align:left !important;font-size:14.5px !important}@media (max-width:700px){.nfsc.nfx-noir .nfsc-r1{padding:40px 16px 0 !important}.nfsc.nfx-noir .nfsc-polaroid{height:320px !important}.nfsc.nfx-noir .nfsc-name{font-size:54px !important}.nfsc.nfx-noir .nfsc-stats{gap:16px !important;flex-wrap:wrap !important}.nfsc.nfx-noir .nfsc-stats b{font-size:38px !important}.nfsc.nfx-tessera .nfsc-r1{grid-template-columns:1fr !important;margin:40px 12px 0 !important;padding:62px 18px 84px !important}.nfsc.nfx-tessera .nfsc-polaroid{width:200px !important;height:250px !important;margin:0 auto !important}.nfsc.nfx-tessera .nfx-chip{top:66px !important;right:18px !important}.nfsc.nfx-tessera .nfx-intestazione{left:18px !important;right:18px !important;font-size:9px !important;letter-spacing:2px !important}.nfsc.nfx-tessera .nfsc-name{font-size:34px !important}.nfsc.nfx-tessera .nfsc-id .nfsc-two{grid-template-columns:repeat(2,auto) !important}.nfsc.nfx-tessera .nfsc-stats>div{grid-template-columns:100px 1fr 30px !important}}.nfsc.nfx-synth{--bg:#0b0218 !important;--ink:#f7eefe !important;--muted:#b9a5d1 !important;--acc:#ff2e88 !important;--quote:#f7eefe !important;--line:#2c1145 !important;--hf:Orbitron,Oswald,sans-serif !important;--bf:Inter,Arial,sans-serif !important;--lf:Orbitron,Oswald,sans-serif !important;--qf:Yellowtail,cursive !important;font-size:14.5px !important;background:linear-gradient(180deg,#14022b 0,#2d0a4e 260px,#7a1468 470px,#ff2e88 560px,#0b0218 562px,#0b0218 100%) !important;overflow:hidden !important}.nfsc.nfx-synth .nfx-sole{top:150px !important;left:50% !important;width:420px !important;height:420px !important;margin-left:-210px !important;z-index:0 !important;border-radius:50% !important;background:linear-gradient(180deg,#ffe66b 0%,#ff9a3c 45%,#ff2e88 85%) !important;-webkit-mask:linear-gradient(180deg,#000 48%,transparent 48% 52%,#000 52% 60%,transparent 60% 65%,#000 65% 72%,transparent 72% 78%,#000 78% 84%,transparent 84% 91%,#000 91%) !important;mask:linear-gradient(180deg,#000 48%,transparent 48% 52%,#000 52% 60%,transparent 60% 65%,#000 65% 72%,transparent 72% 78%,#000 78% 84%,transparent 84% 91%,#000 91%) !important;box-shadow:0 0 120px rgba(255,46,136,.5) !important}.nfsc.nfx-synth .nfx-griglia{top:562px !important;left:0 !important;right:0 !important;height:300px !important;overflow:hidden !important;z-index:0 !important}.nfsc.nfx-synth .nfx-griglia::before{content:'' !important;position:absolute !important;top:0 !important;left:-50% !important;width:200% !important;height:700px !important;background:repeating-linear-gradient(90deg,rgba(0,229,255,.55) 0 2px,transparent 2px 70px),repeating-linear-gradient(180deg,rgba(255,46,136,.6) 0 2px,transparent 2px 46px) !important;transform:perspective(300px) rotateX(62deg) !important;transform-origin:50% 0 !important}.nfsc.nfx-synth .nfx-griglia::after{content:'' !important;position:absolute !important;inset:0 !important;background:linear-gradient(180deg,rgba(11,2,24,0) 0,rgba(11,2,24,.6) 45%,#0b0218 85%) !important}.nfsc.nfx-synth .nfx-stelle{top:0 !important;left:0 !important;right:0 !important;height:300px !important;z-index:0 !important;opacity:.7 !important}.nfsc.nfx-synth .nfsc-r1{position:relative !important;z-index:1 !important;padding-top:90px !important}.nfsc.nfx-synth .nfsc-polaroid{width:340px !important;height:420px !important;margin:0 auto !important;border-radius:6px !important;background:#000 !important;box-shadow:0 0 0 2px #00e5ff,0 0 18px #00e5ff,0 0 50px rgba(0,229,255,.45),0 30px 60px rgba(0,0,0,.6) !important}.nfsc.nfx-synth .nfsc-ph img{filter:saturate(1.2) contrast(1.08) !important}.nfsc.nfx-synth .nfsc-polaroid::after{content:'' !important;position:absolute !important;inset:0 !important;z-index:1 !important;background:linear-gradient(180deg,rgba(255,46,136,.15),rgba(0,229,255,.1)) !important}.nfsc.nfx-synth .nfsc-id{position:relative !important;z-index:1 !important;padding-top:80px !important}.nfsc.nfx-synth .nfsc-name{font-size:70px !important;font-weight:900 !important;font-style:italic !important;letter-spacing:4px !important;line-height:1 !important;transform:skewX(-8deg) !important}.nfsc.nfx-synth .nfx-n1{background:linear-gradient(180deg,#e9f9ff 0%,#9fe6ff 40%,#3d4cff 52%,#f6c9ff 56%,#ff2e88 100%) !important;-webkit-background-clip:text !important;background-clip:text !important;color:transparent !important;filter:drop-shadow(0 0 10px rgba(0,229,255,.5)) !important}.nfsc.nfx-synth .nfx-n2{display:block !important;font:400 46px Yellowtail,cursive !important;letter-spacing:1px !important;text-transform:none !important;color:#ff5fb0 !important;transform:rotate(-4deg) !important;margin-top:-6px !important;text-shadow:0 0 6px #ff2e88,0 0 18px #ff2e88 !important}.nfsc.nfx-synth .nfsc-val{font:500 11px Orbitron,sans-serif !important;letter-spacing:3px !important;color:#b9a5d1 !important}.nfsc.nfx-synth .nfsc-id .nfsc-box h4{font-family:Orbitron,sans-serif !important;color:#00e5ff !important}.nfsc.nfx-synth .nfsc-quote{font-style:normal !important;font-size:30px !important;color:#f7eefe !important;text-shadow:0 0 10px rgba(255,46,136,.6) !important}.nfsc.nfx-synth .nfsc-sec{position:relative !important;z-index:1 !important}.nfsc.nfx-synth .nfsc-sec h3{font:700 13px Orbitron,sans-serif !important;letter-spacing:6px !important;color:#00e5ff !important;text-shadow:0 0 8px #00e5ff !important;border-bottom:1px solid rgba(255,46,136,.5) !important}.nfsc.nfx-synth .nfsc-stats{flex-direction:column !important;gap:12px !important}.nfsc.nfx-synth .nfsc-stats>div{display:grid !important;grid-template-columns:130px 1fr 34px !important;align-items:center !important;gap:12px !important;padding:0 !important;text-align:left !important}.nfsc.nfx-synth .nfsc-stats span{order:0 !important;font:700 10px Orbitron,sans-serif !important;letter-spacing:3px !important;color:#f7eefe !important}.nfsc.nfx-synth .nfsc-stats i{display:block !important;height:8px !important;font-size:0 !important;color:transparent !important;background:linear-gradient(90deg,#00e5ff,#ff2e88 calc(var(--p,10)*1%),#2c1145 0) !important;box-shadow:0 0 10px rgba(255,46,136,.5) !important}.nfsc.nfx-synth .nfsc-stats>div.nfx-top i{background:linear-gradient(90deg,#ffe66b,#ff2e88 calc(var(--p,10)*1%),#2c1145 0) !important}.nfsc.nfx-synth .nfsc-stats b{order:0 !important;font:700 18px Orbitron,sans-serif !important;color:#f7eefe !important;text-align:right !important;text-shadow:0 0 8px #ff2e88 !important}.nfsc.nfx-synth .nfsc-list li b,.nfsc.nfx-synth .nfsc-curse-in b,.nfsc.nfx-synth .nfsc-leg>b,.nfsc.nfx-synth .nfsc-item>b{font:700 12px Orbitron,sans-serif !important;letter-spacing:1px !important}.nfsc.nfx-synth .nfsc-leg .nfsc-ph,.nfsc.nfx-synth .nfsc-item .nfsc-ph{box-shadow:0 0 0 2px #00e5ff,0 0 12px rgba(0,229,255,.5) !important}.nfsc.nfx-synth .nfsc-text{text-align:left !important;font-size:14.5px !important}.nfsc.nfx-provino{--bg:#121212 !important;--ink:#efefed !important;--muted:#9c9c98 !important;--acc:#ff8a1f !important;--quote:#efefed !important;--line:#2a2a2a !important;--hf:Oswald,Arial,sans-serif !important;--bf:Inter,Arial,sans-serif !important;--lf:'Space Mono',monospace !important;--qf:'Cormorant Garamond',Georgia,serif !important;font-size:14.5px !important;background:#121212 !important}.nfsc.nfx-provino .nfsc-r1{padding:54px 0 0 !important}.nfsc.nfx-provino .nfx-pellicola{position:relative !important;display:flex !important;justify-content:center !important;gap:14px !important;padding:34px 0 !important;margin:0 -20px !important;background:#1b1612 !important;background-image:radial-gradient(circle,#121212 0 5px,transparent 5.5px),radial-gradient(circle,#121212 0 5px,transparent 5.5px) !important;background-size:26px 14px,26px 14px !important;background-position:0 8px,0 calc(100% - 8px) !important;background-repeat:repeat-x !important;box-shadow:inset 0 0 0 1px #2a2420 !important}.nfsc.nfx-provino .nfx-fotogramma{position:relative !important;flex:none !important;width:250px !important;height:330px !important;overflow:hidden !important;background:#000 !important;opacity:.42 !important;filter:grayscale(.4) !important}.nfsc.nfx-provino .nfx-fotogramma img{width:100% !important;height:100% !important;object-fit:cover !important;display:block !important}.nfsc.nfx-provino .nfsc-polaroid{flex:none !important;width:250px !important;height:330px !important;margin:0 !important;border-radius:0 !important}.nfsc.nfx-provino .nfsc-ph{border-radius:0 !important}.nfsc.nfx-provino .nfx-numeri{left:0 !important;right:0 !important;font:700 10px 'Space Mono',monospace !important;letter-spacing:3px !important;color:#ff8a1f !important;display:flex !important;justify-content:space-around !important}.nfsc.nfx-provino .nfx-numeri.su{top:14px !important}.nfsc.nfx-provino .nfx-numeri.giu{bottom:12px !important}.nfsc.nfx-provino .nfx-cerchio{inset:-26px -22px !important;z-index:3 !important}.nfsc.nfx-provino .nfx-croce{z-index:3 !important;font:700 120px/1 'Permanent Marker',cursive !important;color:rgba(214,42,42,.85) !important}.nfsc.nfx-provino .nfsc-id{padding:34px 34px 0 !important;text-align:left !important}.nfsc.nfx-provino .nfsc-name{font-size:92px !important;font-weight:600 !important;line-height:.9 !important;text-transform:uppercase !important;letter-spacing:1px !important;color:#efefed !important}.nfsc.nfx-provino .nfx-n2{font-family:'Space Mono',monospace !important;font-weight:700 !important;font-size:15px !important;letter-spacing:6px !important;color:#ff8a1f !important;margin-top:10px !important}.nfsc.nfx-provino .nfsc-val{font:400 12px 'Space Mono',monospace !important;letter-spacing:1px !important;text-transform:none !important;color:#9c9c98 !important}.nfsc.nfx-provino .nfsc-two,.nfsc.nfx-provino .nfsc-id .nfsc-two{justify-content:flex-start !important;margin:14px 26px 0 0 !important}.nfsc.nfx-provino .nfsc-id .nfsc-box{text-align:left !important}.nfsc.nfx-provino .nfsc-id .nfsc-box h4{font-family:'Space Mono',monospace !important;color:#ff8a1f !important}.nfsc.nfx-provino .nfsc-quote{text-align:left !important;margin:20px 0 0 !important;font-size:22px !important}.nfsc.nfx-provino .nfsc-sec h3{font:600 14px Oswald,sans-serif !important;letter-spacing:5px !important;color:#efefed !important;border-bottom:1px solid #2a2a2a !important}.nfsc.nfx-provino .nfsc-sec h3::before{content:'\\25B8  ' !important;color:#ff8a1f !important}.nfsc.nfx-provino .nfsc-stats{justify-content:flex-start !important;gap:0 !important;border:1px solid #2a2a2a !important}.nfsc.nfx-provino .nfsc-stats>div{flex:1 !important;padding:16px 0 12px !important;border-right:1px solid #2a2a2a !important}.nfsc.nfx-provino .nfsc-stats>div:last-child{border-right:0 !important}.nfsc.nfx-provino .nfsc-stats b{font:600 40px Oswald,sans-serif !important;color:#efefed !important}.nfsc.nfx-provino .nfsc-stats span{font-family:'Space Mono',monospace !important;font-size:8px !important;color:#9c9c98 !important}.nfsc.nfx-provino .nfsc-stats>div.nfx-top b{color:#ff8a1f !important}.nfsc.nfx-provino .nfsc-list li b,.nfsc.nfx-provino .nfsc-curse-in b,.nfsc.nfx-provino .nfsc-leg>b,.nfsc.nfx-provino .nfsc-item>b{font:600 15px Oswald,sans-serif !important;letter-spacing:1px !important}.nfsc.nfx-provino .nfsc-leg .nfsc-ph,.nfsc.nfx-provino .nfsc-item .nfsc-ph{border-radius:0 !important;box-shadow:0 0 0 6px #1b1612 !important}.nfsc.nfx-provino .nfsc-text{text-align:left !important;font-size:14.5px !important}.nfsc.nfx-graffito{--bg:#262628 !important;--ink:#f1f1ee !important;--muted:#a9a9a5 !important;--acc:#ff2e9a !important;--quote:#f1f1ee !important;--line:#3a3a3d !important;--hf:'Permanent Marker',cursive !important;--bf:Inter,Arial,sans-serif !important;--lf:'Black Ops One',Impact,sans-serif !important;--qf:'Permanent Marker',cursive !important;font-size:14.5px !important;background:radial-gradient(ellipse at 20% 15%,rgba(255,255,255,.06),transparent 45%),radial-gradient(ellipse at 80% 60%,rgba(0,0,0,.35),transparent 50%),repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 2px,transparent 2px 120px),#262628 !important}.nfsc.nfx-graffito .nfx-spruzzo{z-index:0 !important;border-radius:50% !important;filter:blur(28px) !important}.nfsc.nfx-graffito .nfx-spruzzo.a{top:60px !important;left:6% !important;width:300px !important;height:220px !important;background:rgba(255,46,154,.35) !important}.nfsc.nfx-graffito .nfx-spruzzo.b{top:300px !important;right:4% !important;width:340px !important;height:240px !important;background:rgba(182,255,59,.28) !important}.nfsc.nfx-graffito .nfsc-r1{position:relative !important;z-index:1 !important;padding-top:70px !important}.nfsc.nfx-graffito .nfsc-polaroid{width:360px !important;height:450px !important;margin:0 auto !important;padding:14px 14px 30px !important;background:#eeece6 !important;transform:rotate(2deg) !important;box-shadow:0 14px 30px rgba(0,0,0,.5) !important;clip-path:polygon(0 0,100% 0,100% 94%,96% 97%,92% 94%,87% 98%,82% 95%,77% 99%,71% 95%,66% 98%,60% 94%,55% 98%,49% 95%,43% 99%,38% 95%,32% 98%,27% 94%,21% 98%,16% 95%,10% 99%,5% 95%,0 98%) !important}.nfsc.nfx-graffito .nfsc-ph img{filter:grayscale(.3) contrast(1.2) !important}.nfsc.nfx-graffito .nfx-nastro{width:120px !important;height:32px !important;z-index:3 !important;background:rgba(236,226,190,.82) !important;box-shadow:0 2px 4px rgba(0,0,0,.25) !important}.nfsc.nfx-graffito .nfx-nastro.a{top:-6px !important;left:24px !important;transform:rotate(-8deg) !important}.nfsc.nfx-graffito .nfx-nastro.b{top:-8px !important;right:20px !important;transform:rotate(10deg) !important}.nfsc.nfx-graffito .nfsc-id{position:relative !important;z-index:1 !important;padding-top:40px !important}.nfsc.nfx-graffito .nfsc-name{position:relative !important;font-size:110px !important;line-height:.95 !important;color:#ff2e9a !important;transform:rotate(-4deg) !important;text-shadow:0 0 2px #ff2e9a,0 0 18px rgba(255,46,154,.6),4px 4px 0 #111 !important}.nfsc.nfx-graffito .nfx-n1{-webkit-text-stroke:2px #B6FF3B !important;paint-order:stroke fill !important}.nfsc.nfx-graffito .nfx-n2{font:400 24px 'Black Ops One',sans-serif !important;letter-spacing:6px !important;color:#f1f1ee !important;-webkit-text-stroke:0 !important;text-shadow:3px 3px 0 #111 !important;transform:rotate(2deg) !important;margin-top:16px !important}.nfsc.nfx-graffito .nfx-colature{display:block !important;width:420px !important;max-width:100% !important;height:38px !important;margin:-4px auto 0 !important;transform:none !important}.nfsc.nfx-graffito .nfx-colature svg{display:block !important;width:100% !important;height:100% !important}.nfsc.nfx-graffito .nfsc-val{font:400 12px 'Black Ops One',sans-serif !important;letter-spacing:2px !important;color:#a9a9a5 !important}.nfsc.nfx-graffito .nfsc-id .nfsc-box h4{font:400 10px 'Black Ops One',sans-serif !important;letter-spacing:2px !important;color:#B6FF3B !important}.nfsc.nfx-graffito .nfsc-quote{font-style:normal !important;font-size:26px !important;color:#f1f1ee !important;transform:rotate(-1deg) !important}.nfsc.nfx-graffito .nfsc-sec{position:relative !important;z-index:1 !important}.nfsc.nfx-graffito .nfsc-sec h3{display:inline-block !important;padding:6px 16px !important;font:400 16px 'Black Ops One',sans-serif !important;letter-spacing:4px !important;color:#111 !important;background:#B6FF3B !important;border-bottom:0 !important;transform:rotate(-1.5deg) !important;box-shadow:3px 3px 0 #111 !important}.nfsc.nfx-graffito .nfsc-sec:nth-of-type(2n) h3{background:#ff2e9a !important;color:#fff !important;transform:rotate(1.5deg) !important}.nfsc.nfx-graffito .nfsc-stats{justify-content:center !important;gap:18px !important;flex-wrap:wrap !important}.nfsc.nfx-graffito .nfsc-stats>div{flex:none !important;width:90px !important;height:90px !important;padding:0 !important;border-radius:50% !important;background:radial-gradient(circle,rgba(255,46,154,.85) 0 52%,rgba(255,46,154,.35) 62%,transparent 72%) !important}.nfsc.nfx-graffito .nfsc-stats>div:nth-child(2n){background:radial-gradient(circle,rgba(182,255,59,.85) 0 52%,rgba(182,255,59,.35) 62%,transparent 72%) !important}.nfsc.nfx-graffito .nfsc-stats b{font:400 36px 'Permanent Marker',cursive !important;color:#111 !important}.nfsc.nfx-graffito .nfsc-stats span{font:400 8px 'Black Ops One',sans-serif !important;letter-spacing:1px !important;color:#111 !important}.nfsc.nfx-graffito .nfsc-stats>div.nfx-top{box-shadow:0 0 0 3px #f1f1ee !important}.nfsc.nfx-graffito .nfsc-list li b,.nfsc.nfx-graffito .nfsc-curse-in b,.nfsc.nfx-graffito .nfsc-leg>b,.nfsc.nfx-graffito .nfsc-item>b{font:400 15px 'Black Ops One',sans-serif !important;letter-spacing:1px !important}.nfsc.nfx-graffito .nfsc-leg .nfsc-ph,.nfsc.nfx-graffito .nfsc-item .nfsc-ph{border:8px solid #eeece6 !important;transform:rotate(-2deg) !important;box-shadow:0 8px 16px rgba(0,0,0,.4) !important}.nfsc.nfx-graffito .nfsc-text{text-align:left !important;font-size:14.5px !important}.nfsc.nfx-svizzero{--bg:#f1efe9 !important;--ink:#111 !important;--muted:#5a5a58 !important;--acc:#e4002b !important;--quote:#111 !important;--line:#111 !important;--hf:Inter,'Helvetica Neue',Arial,sans-serif !important;--bf:Inter,'Helvetica Neue',Arial,sans-serif !important;--lf:Inter,'Helvetica Neue',Arial,sans-serif !important;--qf:Inter,'Helvetica Neue',Arial,sans-serif !important;font-size:14.5px !important;background:#f1efe9 !important;overflow:hidden !important}.nfsc.nfx-svizzero .nfx-blocco{top:0 !important;left:0 !important;width:58% !important;height:520px !important;z-index:0 !important;background:#e4002b !important}.nfsc.nfx-svizzero .nfx-indice{top:24px !important;right:34px !important;z-index:2 !important;text-align:right !important;font:700 11px/1.5 Inter,sans-serif !important;letter-spacing:1px !important;color:#111 !important}.nfsc.nfx-svizzero .nfsc-r1{position:relative !important;z-index:1 !important;padding:90px 34px 0 !important}.nfsc.nfx-svizzero .nfsc-polaroid{width:380px !important;height:480px !important;margin:0 0 0 22% !important;border-radius:0 !important}.nfsc.nfx-svizzero .nfsc-ph img{filter:grayscale(1) contrast(1.2) !important}.nfsc.nfx-svizzero .nfsc-id{position:relative !important;z-index:1 !important;padding:24px 34px 0 !important;text-align:left !important}.nfsc.nfx-svizzero .nfsc-name{font-size:150px !important;font-weight:900 !important;line-height:.82 !important;letter-spacing:-7px !important;text-transform:lowercase !important;color:#111 !important}.nfsc.nfx-svizzero .nfx-n2{font-weight:700 !important;font-size:22px !important;letter-spacing:-.5px !important;text-transform:none !important;color:#e4002b !important;margin-top:14px !important}.nfsc.nfx-svizzero .nfsc-val{font:500 12px Inter,sans-serif !important;letter-spacing:0 !important;text-transform:none !important;color:#111 !important;border-top:2px solid #111 !important;padding-top:10px !important;margin-top:16px !important}.nfsc.nfx-svizzero .nfsc-id .nfsc-two{display:grid !important;grid-template-columns:repeat(3,1fr) !important;gap:0 !important;margin:0 !important;width:100% !important}.nfsc.nfx-svizzero .nfsc-id .nfsc-box{text-align:left !important;padding:10px 0 !important;border-bottom:1px solid #111 !important}.nfsc.nfx-svizzero .nfsc-id .nfsc-box h4{font:700 9px Inter,sans-serif !important;letter-spacing:1px !important;color:#e4002b !important}.nfsc.nfx-svizzero .nfsc-id .nfsc-box p{font:600 14px Inter,sans-serif !important}.nfsc.nfx-svizzero .nfsc-quote{text-align:left !important;margin:26px 0 0 !important;font-style:normal !important;font-weight:800 !important;font-size:30px !important;line-height:1.05 !important;letter-spacing:-1px !important;max-width:640px !important}.nfsc.nfx-svizzero .nfsc-sec{counter-increment:nfxsez !important}.nfsc.nfx-svizzero{counter-reset:nfxsez !important}.nfsc.nfx-svizzero .nfsc-sec h3{display:flex !important;gap:14px !important;font:800 20px Inter,sans-serif !important;letter-spacing:-.5px !important;text-transform:none !important;color:#111 !important;border-bottom:3px solid #111 !important;padding-bottom:6px !important}.nfsc.nfx-svizzero .nfsc-sec h3::before{content:counter(nfxsez,decimal-leading-zero) !important;color:#e4002b !important}.nfsc.nfx-svizzero .nfsc-stats{justify-content:flex-start !important;gap:0 !important}.nfsc.nfx-svizzero .nfsc-stats>div{flex:1 !important;padding:0 0 8px !important;text-align:left !important;border-left:1px solid #111 !important;padding-left:10px !important}.nfsc.nfx-svizzero .nfsc-stats b{font:900 64px/1 Inter,sans-serif !important;letter-spacing:-3px !important;color:#111 !important}.nfsc.nfx-svizzero .nfsc-stats span{order:2 !important;font:700 10px Inter,sans-serif !important;letter-spacing:0 !important;text-transform:none !important;color:#111 !important;margin-top:6px !important}.nfsc.nfx-svizzero .nfsc-stats>div.nfx-top b{color:#e4002b !important}.nfsc.nfx-svizzero .nfsc-list li b,.nfsc.nfx-svizzero .nfsc-curse-in b,.nfsc.nfx-svizzero .nfsc-leg>b,.nfsc.nfx-svizzero .nfsc-item>b{font:800 15px Inter,sans-serif !important;letter-spacing:-.3px !important}.nfsc.nfx-svizzero .nfsc-leg .nfsc-ph,.nfsc.nfx-svizzero .nfsc-item .nfsc-ph{border-radius:0 !important}.nfsc.nfx-svizzero .nfsc-leg .nfsc-ph img,.nfsc.nfx-svizzero .nfsc-item .nfsc-ph img{filter:grayscale(1) !important}.nfsc.nfx-svizzero .nfsc-text{text-align:left !important;font-size:14.5px !important}@media (max-width:700px){.nfsc.nfx-synth .nfx-sole{width:300px !important;height:300px !important;margin-left:-150px !important;top:110px !important}.nfsc.nfx-synth{background:linear-gradient(180deg,#14022b 0,#2d0a4e 200px,#7a1468 360px,#ff2e88 420px,#0b0218 422px,#0b0218 100%) !important}.nfsc.nfx-synth .nfx-griglia{top:422px !important;height:220px !important}.nfsc.nfx-synth .nfsc-polaroid{width:250px !important;height:310px !important}.nfsc.nfx-synth .nfsc-r1{padding-top:70px !important}.nfsc.nfx-synth .nfsc-id{padding-top:60px !important}.nfsc.nfx-synth .nfsc-name{font-size:40px !important}.nfsc.nfx-synth .nfx-n2{font-size:32px !important}.nfsc.nfx-synth .nfsc-stats>div{grid-template-columns:100px 1fr 30px !important}.nfsc.nfx-provino .nfx-fotogramma,.nfsc.nfx-provino .nfsc-polaroid{width:190px !important;height:250px !important}.nfsc.nfx-provino .nfsc-id{padding:28px 16px 0 !important}.nfsc.nfx-provino .nfsc-name{font-size:58px !important}.nfsc.nfx-provino .nfx-croce{font-size:80px !important}.nfsc.nfx-graffito .nfsc-polaroid{width:260px !important;height:330px !important}.nfsc.nfx-graffito .nfsc-name{font-size:62px !important}.nfsc.nfx-graffito .nfx-colature{width:260px !important;height:28px !important}.nfsc.nfx-graffito .nfx-n2{font-size:17px !important;letter-spacing:3px !important}.nfsc.nfx-graffito .nfsc-stats>div{width:70px !important;height:70px !important}.nfsc.nfx-svizzero .nfx-blocco{width:70% !important;height:380px !important}.nfsc.nfx-svizzero .nfsc-r1{padding:80px 16px 0 !important}.nfsc.nfx-svizzero .nfsc-polaroid{width:240px !important;height:300px !important;margin-left:14% !important}.nfsc.nfx-svizzero .nfsc-id{padding:20px 16px 0 !important}.nfsc.nfx-svizzero .nfsc-name{font-size:76px !important;letter-spacing:-3px !important}.nfsc.nfx-svizzero .nfsc-id .nfsc-two{grid-template-columns:repeat(2,1fr) !important}.nfsc.nfx-svizzero .nfsc-quote{font-size:22px !important}.nfsc.nfx-svizzero .nfsc-stats b{font-size:40px !important;letter-spacing:-2px !important}}";
 /* ===== Stili della scheda: basta aggiungere una parola alla prima riga, per esempio <div class="nfsc nfx-trailer"> =====
    stili: nfx-titoli, nfx-vetrata, nfx-balcone, nfx-nouveau, nfx-trailer, nfx-specchio ( con "vuoto" lo specchio resta vuoto), nfx-rivista, nfx-tarocco, nfx-locandina, nfx-insegna, nfx-fascicolo, nfx-grimorio, nfx-mardigras, nfx-gatsby, nfx-vinile, nfx-lapide, nfx-gazzetta, nfx-gesso, nfx-vhs, nfx-cristallo, nfx-nebbia, nfx-taccuino, nfx-noir, nfx-tessera, nfx-synth, nfx-provino, nfx-graffito, nfx-svizzero */
 var STILI = ['titoli', 'vetrata', 'balcone', 'nouveau', 'trailer', 'specchio', 'rivista', 'tarocco', 'locandina', 'insegna', 'fascicolo', 'grimorio', 'mardigras', 'gatsby', 'vinile', 'lapide', 'gazzetta', 'gesso', 'vhs', 'cristallo', 'nebbia', 'taccuino', 'noir', 'tessera', 'synth', 'provino', 'graffito', 'svizzero'];
 var TUTTE = document.querySelectorAll('.nfsc'), S = [];
 for (var i = 0; i !== TUTTE.length; i++) { for (var k = 0; k !== STILI.length; k++) { if (TUTTE[i].classList.contains('nfx-' + STILI[k])) { S.push([TUTTE[i], STILI[k]]); break; } } }
 if (S.length === 0) { return; }
 var AND = String.fromCharCode(38);
 if (!document.getElementById('nfx-font')) {
  var f = document.createElement('link'); f.id = 'nfx-font'; f.rel = 'stylesheet';
  f.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;900' + AND + 'family=Cinzel+Decorative:wght@700' + AND + 'family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600' + AND + 'family=Anton' + AND + 'family=Oswald:wght@500;600' + AND + 'family=Special+Elite' + AND + 'family=Courier+Prime' + AND + 'family=IM+Fell+English:ital@0;1' + AND + 'family=Poiret+One' + AND + 'family=Limelight' + AND + 'family=Bebas+Neue' + AND + 'family=UnifrakturMaguntia' + AND + 'family=Old+Standard+TT:ital,wght@0,400;0,700;1,400' + AND + 'family=VT323' + AND + 'family=Unbounded:wght@500;600' + AND + 'family=Bodoni+Moda:ital,wght@0,400;0,700;1,400;1,700' + AND + 'family=Space+Mono:wght@400;700' + AND + 'family=Orbitron:wght@500;700;900' + AND + 'family=Yellowtail' + AND + 'family=Black+Ops+One' + AND + 'family=Patrick+Hand' + AND + 'family=Permanent+Marker' + AND + 'family=Caveat:wght@400;700' + AND + 'family=Neonderthaw' + AND + 'family=Inter:wght@300;400;500;600;700;800;900' + AND + 'display=swap';
  document.head.appendChild(f);
 }
 if (!document.getElementById('nfx-css')) { var st = document.createElement('style'); st.id = 'nfx-css'; st.textContent = CSS; document.head.appendChild(st); }
 function tx(e) { return e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
 function el(t, c, testo) { var e = document.createElement(t); if (c) { e.className = c; } if (testo) { e.textContent = testo; } return e; }
 function deco(c, svg) { var d = el('div', 'nfx-deco ' + c); if (svg) { d.innerHTML = svg; } return d; }
 function vuoto(v) { var x = String(v || '').trim(); return x === '' || x === '\u2014' || x === '-' || x.charAt(0) === '['; }
 var ORO = '<defs><linearGradient id="nfxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe9b8"/><stop offset=".45" stop-color="#c9a35e"/><stop offset="1" stop-color="#5e4520"/></linearGradient></defs>';
 var SVG = {
  rosone: '<svg viewBox="0 0 120 56" width="100%" height="100%"><g fill="none" stroke="#c9a35e" stroke-width="1.3"><circle cx="60" cy="30" r="22"/><circle cx="60" cy="30" r="11"/><path d="M38 30 Q60 4 82 30 Q60 56 38 30"/><path d="M60 8 V52 M38 30 H82"/></g><circle cx="60" cy="30" r="3" fill="#c9a35e"/><path d="M57 8 L60 0 L63 8 Z" fill="#c9a35e"/></svg>',
  ringhiera: '<svg viewBox="0 0 900 120" width="100%" height="100%" preserveAspectRatio="none"><g fill="none" stroke="#0a070b" stroke-width="7"><path d="M0 14 H900 M0 112 H900"/><path d="M30 14 V112 M120 14 V112 M210 14 V112 M300 14 V112 M390 14 V112 M480 14 V112 M570 14 V112 M660 14 V112 M750 14 V112 M840 14 V112"/></g><g fill="none" stroke="#0a070b" stroke-width="4"><path d="M30 64 C30 34 75 34 75 58 C75 78 52 78 52 62 M120 64 C120 34 165 34 165 58 C165 78 142 78 142 62 M210 64 C210 34 255 34 255 58 C255 78 232 78 232 62 M300 64 C300 34 345 34 345 58 C345 78 322 78 322 62 M390 64 C390 34 435 34 435 58 C435 78 412 78 412 62 M480 64 C480 34 525 34 525 58 C525 78 502 78 502 62 M570 64 C570 34 615 34 615 58 C615 78 592 78 592 62 M660 64 C660 34 705 34 705 58 C705 78 682 78 682 62 M750 64 C750 34 795 34 795 58 C795 78 772 78 772 62 M840 64 C840 34 885 34 885 58 C885 78 862 78 862 62"/></g></svg>',
  ricciolo: '<svg viewBox="0 0 130 64" width="100%" height="100%"><g fill="none" stroke="#c9a35e" stroke-width="1.6"><path d="M4 60 C4 24 24 4 60 4 H126"/><path d="M60 4 C60 30 40 38 28 32 C16 26 22 12 34 16"/><path d="M4 60 C26 60 36 46 30 36"/><circle cx="34" cy="16" r="2.5" fill="#c9a35e"/></g></svg>',
  angolo: '<svg viewBox="0 0 120 120" width="100%" height="100%">' + ORO + '<g fill="none" stroke="url(#nfxg)" stroke-width="1.5"><path d="M4 116 V40 C4 18 18 4 40 4 H116"/><path d="M14 116 V46 C14 28 28 14 46 14 H116" opacity=".6"/><path d="M40 4 C40 40 70 52 86 38 C100 26 90 8 76 14 C66 18 70 32 80 30"/><path d="M4 40 C40 40 52 70 38 86 C26 100 8 90 14 76 C18 66 32 70 30 80"/></g><circle cx="28" cy="28" r="5" fill="url(#nfxg)"/></svg>',
  cornice: '<svg viewBox="50 40 300 410" width="100%" height="100%" preserveAspectRatio="none">' + ORO + '<path fill="url(#nfxg)" d="M200 48 C230 48 246 66 250 82 C264 70 290 72 296 90 C306 86 324 94 322 114 C340 120 346 142 334 156 C350 172 346 196 330 204 C344 224 340 252 324 260 C338 280 334 306 316 314 C326 334 316 358 296 362 C298 384 280 400 260 396 C252 418 228 428 200 426 C172 428 148 418 140 396 C120 400 102 384 104 362 C84 358 74 334 84 314 C66 306 62 280 76 260 C60 252 56 224 70 204 C54 196 50 172 66 156 C54 142 60 120 78 114 C76 94 94 86 104 90 C110 72 136 70 150 82 C154 66 170 48 200 48 Z"/><path d="M186 432 C190 450 210 450 214 432 Z M200 44 L194 40 L200 30 L206 40 Z" fill="url(#nfxg)"/></svg>',
  crepa: '<svg viewBox="0 0 280 380" width="100%" height="100%" preserveAspectRatio="none"><path d="M40 90 L118 170 L98 236 L196 330 M118 170 L186 108 L232 120 M98 236 L46 266 M186 108 L200 60" stroke="#e6eef2" stroke-width="1.2" fill="none" opacity=".5"/></svg>',
  stelle: "<svg viewBox=\"0 0 900 420\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMin slice\"><circle cx=\"331\" cy=\"77\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.69\"/><circle cx=\"74\" cy=\"274\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.52\"/><circle cx=\"59\" cy=\"259\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.32\"/><circle cx=\"444\" cy=\"214\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.44\"/><circle cx=\"564\" cy=\"217\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.80\"/><circle cx=\"126\" cy=\"114\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.65\"/><circle cx=\"406\" cy=\"25\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.33\"/><circle cx=\"879\" cy=\"68\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.55\"/><circle cx=\"553\" cy=\"60\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.64\"/><circle cx=\"698\" cy=\"92\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.65\"/><circle cx=\"654\" cy=\"96\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.36\"/><circle cx=\"729\" cy=\"32\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.67\"/><circle cx=\"508\" cy=\"348\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.77\"/><circle cx=\"476\" cy=\"299\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.52\"/><circle cx=\"254\" cy=\"92\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.35\"/><circle cx=\"307\" cy=\"268\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.83\"/><circle cx=\"746\" cy=\"229\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.67\"/><circle cx=\"74\" cy=\"60\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.40\"/><circle cx=\"350\" cy=\"77\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.55\"/><circle cx=\"684\" cy=\"39\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.50\"/><circle cx=\"358\" cy=\"304\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.65\"/><circle cx=\"467\" cy=\"35\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.87\"/><circle cx=\"485\" cy=\"356\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.34\"/><circle cx=\"718\" cy=\"158\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.47\"/><circle cx=\"395\" cy=\"342\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.31\"/><circle cx=\"472\" cy=\"181\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.67\"/><circle cx=\"505\" cy=\"30\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.76\"/><circle cx=\"132\" cy=\"378\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.54\"/><circle cx=\"892\" cy=\"254\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.40\"/><circle cx=\"411\" cy=\"281\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.83\"/><circle cx=\"838\" cy=\"220\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.72\"/><circle cx=\"367\" cy=\"349\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.87\"/><circle cx=\"154\" cy=\"42\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.39\"/><circle cx=\"674\" cy=\"119\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.59\"/><circle cx=\"603\" cy=\"93\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.47\"/><circle cx=\"149\" cy=\"214\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.67\"/><circle cx=\"326\" cy=\"64\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.57\"/><circle cx=\"891\" cy=\"399\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.54\"/><circle cx=\"403\" cy=\"53\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.68\"/><circle cx=\"63\" cy=\"97\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.89\"/><circle cx=\"451\" cy=\"83\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.50\"/><circle cx=\"53\" cy=\"52\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.64\"/><circle cx=\"549\" cy=\"51\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.67\"/><circle cx=\"72\" cy=\"106\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.39\"/><circle cx=\"258\" cy=\"177\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.58\"/><circle cx=\"118\" cy=\"249\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.59\"/><circle cx=\"319\" cy=\"43\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.36\"/><circle cx=\"350\" cy=\"379\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.59\"/><circle cx=\"708\" cy=\"82\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.42\"/><circle cx=\"540\" cy=\"185\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.71\"/><circle cx=\"27\" cy=\"388\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.89\"/><circle cx=\"884\" cy=\"46\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.61\"/><circle cx=\"171\" cy=\"182\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.62\"/><circle cx=\"797\" cy=\"257\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.68\"/><circle cx=\"627\" cy=\"388\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.78\"/><circle cx=\"837\" cy=\"205\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.42\"/><circle cx=\"504\" cy=\"182\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.89\"/><circle cx=\"809\" cy=\"143\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.46\"/><circle cx=\"709\" cy=\"309\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.57\"/><circle cx=\"740\" cy=\"178\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.35\"/><circle cx=\"104\" cy=\"116\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.42\"/><circle cx=\"209\" cy=\"247\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.59\"/><circle cx=\"668\" cy=\"176\" r=\"0.8\" fill=\"#f3dfa6\" opacity=\"0.80\"/><circle cx=\"122\" cy=\"198\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.59\"/><circle cx=\"182\" cy=\"222\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.35\"/><circle cx=\"739\" cy=\"202\" r=\"1.6\" fill=\"#f3dfa6\" opacity=\"0.54\"/><circle cx=\"86\" cy=\"371\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.40\"/><circle cx=\"130\" cy=\"14\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.65\"/><circle cx=\"476\" cy=\"335\" r=\"1.0\" fill=\"#f3dfa6\" opacity=\"0.67\"/><circle cx=\"610\" cy=\"242\" r=\"1.2\" fill=\"#f3dfa6\" opacity=\"0.39\"/><path d=\"M120 70 l3 -9 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3z\" fill=\"#d4af6a\" opacity=\".8\"/><path d=\"M780 110 l3 -9 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3z\" fill=\"#d4af6a\" opacity=\".8\"/><path d=\"M690 40 l3 -9 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3z\" fill=\"#d4af6a\" opacity=\".8\"/><path d=\"M210 260 l3 -9 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3z\" fill=\"#d4af6a\" opacity=\".8\"/><path d=\"M840 300 l3 -9 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3z\" fill=\"#d4af6a\" opacity=\".8\"/><path d=\"M450 18 a26 26 0 1 0 22 40 a20 20 0 1 1 -22 -40z\" fill=\"#d4af6a\" opacity=\".9\"/></svg>",
  raggi: "<svg viewBox=\"-380 -270 760 560\" width=\"100%\" height=\"100%\"><defs><radialGradient id=\"nfxr\" cx=\"0\" cy=\"0\" r=\"380\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".35\" stop-color=\"#d9b26a\" stop-opacity=\".32\"/><stop offset=\"1\" stop-color=\"#d9b26a\" stop-opacity=\"0\"/></radialGradient></defs><g fill=\"url(#nfxr)\"><path d=\"M0 0 L520.0 0.0 L518.0 45.3 Z\"/><path d=\"M0 0 L512.1 90.3 L502.3 134.6 Z\"/><path d=\"M0 0 L488.6 177.9 L471.3 219.8 Z\"/><path d=\"M0 0 L450.3 260.0 L426.0 298.3 Z\"/><path d=\"M0 0 L398.3 334.2 L367.7 367.7 Z\"/><path d=\"M0 0 L334.2 398.3 L298.3 426.0 Z\"/><path d=\"M0 0 L260.0 450.3 L219.8 471.3 Z\"/><path d=\"M0 0 L177.9 488.6 L134.6 502.3 Z\"/><path d=\"M0 0 L90.3 512.1 L45.3 518.0 Z\"/><path d=\"M0 0 L0.0 520.0 L-45.3 518.0 Z\"/><path d=\"M0 0 L-90.3 512.1 L-134.6 502.3 Z\"/><path d=\"M0 0 L-177.9 488.6 L-219.8 471.3 Z\"/><path d=\"M0 0 L-260.0 450.3 L-298.3 426.0 Z\"/><path d=\"M0 0 L-334.2 398.3 L-367.7 367.7 Z\"/><path d=\"M0 0 L-398.3 334.2 L-426.0 298.3 Z\"/><path d=\"M0 0 L-450.3 260.0 L-471.3 219.8 Z\"/><path d=\"M0 0 L-488.6 177.9 L-502.3 134.6 Z\"/><path d=\"M0 0 L-512.1 90.3 L-518.0 45.3 Z\"/><path d=\"M0 0 L-520.0 0.0 L-518.0 -45.3 Z\"/><path d=\"M0 0 L-512.1 -90.3 L-502.3 -134.6 Z\"/><path d=\"M0 0 L-488.6 -177.9 L-471.3 -219.8 Z\"/><path d=\"M0 0 L-450.3 -260.0 L-426.0 -298.3 Z\"/><path d=\"M0 0 L-398.3 -334.2 L-367.7 -367.7 Z\"/><path d=\"M0 0 L-334.2 -398.3 L-298.3 -426.0 Z\"/><path d=\"M0 0 L-260.0 -450.3 L-219.8 -471.3 Z\"/><path d=\"M0 0 L-177.9 -488.6 L-134.6 -502.3 Z\"/><path d=\"M0 0 L-90.3 -512.1 L-45.3 -518.0 Z\"/><path d=\"M0 0 L-0.0 -520.0 L45.3 -518.0 Z\"/><path d=\"M0 0 L90.3 -512.1 L134.6 -502.3 Z\"/><path d=\"M0 0 L177.9 -488.6 L219.8 -471.3 Z\"/><path d=\"M0 0 L260.0 -450.3 L298.3 -426.0 Z\"/><path d=\"M0 0 L334.2 -398.3 L367.7 -367.7 Z\"/><path d=\"M0 0 L398.3 -334.2 L426.0 -298.3 Z\"/><path d=\"M0 0 L450.3 -260.0 L471.3 -219.8 Z\"/><path d=\"M0 0 L488.6 -177.9 L502.3 -134.6 Z\"/><path d=\"M0 0 L512.1 -90.3 L518.0 -45.3 Z\"/></g><circle r=\"236\" fill=\"none\" stroke=\"#d9b26a\" stroke-opacity=\".35\"/><circle r=\"254\" fill=\"none\" stroke=\"#d9b26a\" stroke-opacity=\".18\"/></svg>",
  graffetta: "<svg viewBox=\"0 0 34 84\" width=\"100%\" height=\"100%\"><path d=\"M10 70 V16 a7 7 0 0 1 14 0 V66 a11 11 0 0 1 -22 0 V22\" fill=\"none\" stroke=\"#8d8f94\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M10 70 V16 a7 7 0 0 1 14 0\" fill=\"none\" stroke=\"#e6e8ec\" stroke-width=\"1\" stroke-linecap=\"round\" opacity=\".8\"/></svg>",
  fregio: "<svg viewBox=\"0 0 460 40\" width=\"100%\" height=\"100%\"><g fill=\"none\" stroke=\"#2b1d12\" stroke-width=\"1.4\"><path d=\"M20 20 H190 M270 20 H440\"/><path d=\"M190 20 C205 4 215 4 222 14 C226 20 220 26 214 22 M270 20 C255 4 245 4 238 14 C234 20 240 26 246 22\"/><path d=\"M20 20 C10 12 4 18 8 24 M440 20 C450 12 456 18 452 24\"/></g><path d=\"M230 8 L240 20 L230 32 L220 20Z\" fill=\"#8e1b1b\"/><circle cx=\"230\" cy=\"20\" r=\"2.5\" fill=\"#e6d8b8\"/></svg>",
  perline: "<svg viewBox=\"0 0 900 120\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"xMidYMin slice\"><circle cx=\"0.0\" cy=\"-6.0\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"-2.4\" cy=\"-8.4\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"15.0\" cy=\"-1.4\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"12.6\" cy=\"-3.9\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"30.0\" cy=\"3.0\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"27.6\" cy=\"0.6\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"45.0\" cy=\"7.3\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"42.5\" cy=\"4.8\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"60.0\" cy=\"11.4\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"57.5\" cy=\"9.0\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"75.0\" cy=\"15.4\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"72.5\" cy=\"12.9\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"90.0\" cy=\"19.2\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"87.5\" cy=\"16.8\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"105.0\" cy=\"22.9\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"102.5\" cy=\"20.4\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"120.0\" cy=\"26.4\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"117.5\" cy=\"23.9\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"135.0\" cy=\"29.7\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"132.6\" cy=\"27.2\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"150.0\" cy=\"32.9\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"147.6\" cy=\"30.4\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"165.0\" cy=\"35.9\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"162.6\" cy=\"33.5\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"180.0\" cy=\"38.8\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"177.6\" cy=\"36.4\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"195.0\" cy=\"41.5\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"192.6\" cy=\"39.1\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"210.0\" cy=\"44.1\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"207.6\" cy=\"41.6\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"225.0\" cy=\"46.5\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"222.6\" cy=\"44.0\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"240.0\" cy=\"48.8\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"237.6\" cy=\"46.3\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"255.0\" cy=\"50.9\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"252.6\" cy=\"48.4\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"270.0\" cy=\"52.8\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"267.6\" cy=\"50.3\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"285.0\" cy=\"54.6\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"282.6\" cy=\"52.1\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"300.0\" cy=\"56.2\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"297.6\" cy=\"53.8\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"315.0\" cy=\"57.7\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"312.6\" cy=\"55.2\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"330.0\" cy=\"59.0\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"327.6\" cy=\"56.6\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"345.0\" cy=\"60.2\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"342.6\" cy=\"57.7\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"360.0\" cy=\"61.2\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"357.6\" cy=\"58.8\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"375.0\" cy=\"62.1\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"372.6\" cy=\"59.6\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"390.0\" cy=\"62.8\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"387.6\" cy=\"60.3\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"405.0\" cy=\"63.3\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"402.6\" cy=\"60.9\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"420.0\" cy=\"63.7\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"417.6\" cy=\"61.2\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"435.0\" cy=\"63.9\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"432.6\" cy=\"61.5\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"450.0\" cy=\"64.0\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"447.6\" cy=\"61.5\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"465.0\" cy=\"63.9\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"462.6\" cy=\"61.5\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"480.0\" cy=\"63.7\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"477.6\" cy=\"61.2\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"495.0\" cy=\"63.3\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"492.6\" cy=\"60.8\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"510.0\" cy=\"62.8\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"507.6\" cy=\"60.3\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"525.0\" cy=\"62.1\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"522.5\" cy=\"59.6\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"540.0\" cy=\"61.2\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"537.5\" cy=\"58.8\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"555.0\" cy=\"60.2\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"552.5\" cy=\"57.7\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"570.0\" cy=\"59.0\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"567.5\" cy=\"56.6\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"585.0\" cy=\"57.7\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"582.5\" cy=\"55.2\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"600.0\" cy=\"56.2\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"597.5\" cy=\"53.8\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"615.0\" cy=\"54.6\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"612.5\" cy=\"52.1\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"630.0\" cy=\"52.8\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"627.5\" cy=\"50.4\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"645.0\" cy=\"50.9\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"642.5\" cy=\"48.4\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"660.0\" cy=\"48.8\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"657.5\" cy=\"46.3\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"675.0\" cy=\"46.5\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"672.5\" cy=\"44.0\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"690.0\" cy=\"44.1\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"687.5\" cy=\"41.6\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"705.0\" cy=\"41.5\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"702.5\" cy=\"39.1\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"720.0\" cy=\"38.8\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"717.5\" cy=\"36.3\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"735.0\" cy=\"35.9\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"732.5\" cy=\"33.5\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"750.0\" cy=\"32.9\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"747.5\" cy=\"30.4\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"765.0\" cy=\"29.7\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"762.5\" cy=\"27.3\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"780.0\" cy=\"26.4\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"777.5\" cy=\"23.9\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"795.0\" cy=\"22.9\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"792.5\" cy=\"20.4\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"810.0\" cy=\"19.2\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"807.5\" cy=\"16.7\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"825.0\" cy=\"15.4\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"822.5\" cy=\"12.9\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"840.0\" cy=\"11.4\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"837.5\" cy=\"9.0\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"855.0\" cy=\"7.3\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"852.5\" cy=\"4.9\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"870.0\" cy=\"3.0\" r=\"7\" fill=\"#2f9e5b\"/><circle cx=\"867.5\" cy=\"0.6\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"885.0\" cy=\"-1.4\" r=\"7\" fill=\"#f2c14e\"/><circle cx=\"882.5\" cy=\"-3.9\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"900.0\" cy=\"-6.0\" r=\"7\" fill=\"#8a3fc2\"/><circle cx=\"897.5\" cy=\"-8.4\" r=\"2.1\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"0.0\" cy=\"0.0\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"-2.1\" cy=\"-2.1\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"15.0\" cy=\"3.0\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"12.9\" cy=\"0.9\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"30.0\" cy=\"5.9\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"27.9\" cy=\"3.8\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"45.0\" cy=\"8.7\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"42.9\" cy=\"6.6\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"60.0\" cy=\"11.4\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"57.9\" cy=\"9.3\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"75.0\" cy=\"14.1\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"72.9\" cy=\"12.0\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"90.0\" cy=\"16.6\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"87.9\" cy=\"14.5\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"105.0\" cy=\"19.0\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"102.9\" cy=\"16.9\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"120.0\" cy=\"21.3\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"117.9\" cy=\"19.2\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"135.0\" cy=\"23.5\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"132.9\" cy=\"21.4\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"150.0\" cy=\"25.6\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"147.9\" cy=\"23.5\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"165.0\" cy=\"27.5\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"162.9\" cy=\"25.4\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"180.0\" cy=\"29.4\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"177.9\" cy=\"27.3\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"195.0\" cy=\"31.2\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"192.9\" cy=\"29.1\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"210.0\" cy=\"32.9\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"207.9\" cy=\"30.8\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"225.0\" cy=\"34.5\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"222.9\" cy=\"32.4\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"240.0\" cy=\"36.0\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"237.9\" cy=\"33.9\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"255.0\" cy=\"37.4\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"252.9\" cy=\"35.3\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"270.0\" cy=\"38.6\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"267.9\" cy=\"36.5\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"285.0\" cy=\"39.8\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"282.9\" cy=\"37.7\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"300.0\" cy=\"40.9\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"297.9\" cy=\"38.8\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"315.0\" cy=\"41.9\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"312.9\" cy=\"39.8\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"330.0\" cy=\"42.7\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"327.9\" cy=\"40.6\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"345.0\" cy=\"43.5\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"342.9\" cy=\"41.4\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"360.0\" cy=\"44.2\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"357.9\" cy=\"42.1\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"375.0\" cy=\"44.7\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"372.9\" cy=\"42.6\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"390.0\" cy=\"45.2\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"387.9\" cy=\"43.1\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"405.0\" cy=\"45.5\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"402.9\" cy=\"43.4\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"420.0\" cy=\"45.8\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"417.9\" cy=\"43.7\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"435.0\" cy=\"45.9\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"432.9\" cy=\"43.8\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"450.0\" cy=\"46.0\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"447.9\" cy=\"43.9\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"465.0\" cy=\"45.9\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"462.9\" cy=\"43.8\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"480.0\" cy=\"45.8\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"477.9\" cy=\"43.7\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"495.0\" cy=\"45.5\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"492.9\" cy=\"43.4\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"510.0\" cy=\"45.2\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"507.9\" cy=\"43.1\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"525.0\" cy=\"44.7\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"522.9\" cy=\"42.6\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"540.0\" cy=\"44.2\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"537.9\" cy=\"42.1\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"555.0\" cy=\"43.5\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"552.9\" cy=\"41.4\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"570.0\" cy=\"42.7\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"567.9\" cy=\"40.6\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"585.0\" cy=\"41.9\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"582.9\" cy=\"39.8\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"600.0\" cy=\"40.9\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"597.9\" cy=\"38.8\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"615.0\" cy=\"39.8\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"612.9\" cy=\"37.7\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"630.0\" cy=\"38.6\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"627.9\" cy=\"36.5\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"645.0\" cy=\"37.4\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"642.9\" cy=\"35.3\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"660.0\" cy=\"36.0\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"657.9\" cy=\"33.9\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"675.0\" cy=\"34.5\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"672.9\" cy=\"32.4\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"690.0\" cy=\"32.9\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"687.9\" cy=\"30.8\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"705.0\" cy=\"31.2\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"702.9\" cy=\"29.1\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"720.0\" cy=\"29.4\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"717.9\" cy=\"27.3\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"735.0\" cy=\"27.5\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"732.9\" cy=\"25.4\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"750.0\" cy=\"25.6\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"747.9\" cy=\"23.5\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"765.0\" cy=\"23.5\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"762.9\" cy=\"21.4\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"780.0\" cy=\"21.3\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"777.9\" cy=\"19.2\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"795.0\" cy=\"19.0\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"792.9\" cy=\"16.9\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"810.0\" cy=\"16.6\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"807.9\" cy=\"14.5\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"825.0\" cy=\"14.1\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"822.9\" cy=\"12.0\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"840.0\" cy=\"11.4\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"837.9\" cy=\"9.3\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"855.0\" cy=\"8.7\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"852.9\" cy=\"6.6\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"870.0\" cy=\"5.9\" r=\"6\" fill=\"#f2c14e\"/><circle cx=\"867.9\" cy=\"3.8\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"885.0\" cy=\"3.0\" r=\"6\" fill=\"#8a3fc2\"/><circle cx=\"882.9\" cy=\"0.9\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"900.0\" cy=\"0.0\" r=\"6\" fill=\"#2f9e5b\"/><circle cx=\"897.9\" cy=\"-2.1\" r=\"1.8\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"0.0\" cy=\"6.0\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"-2.3\" cy=\"3.7\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"15.0\" cy=\"12.3\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"12.7\" cy=\"10.0\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"30.0\" cy=\"18.4\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"27.7\" cy=\"16.1\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"45.0\" cy=\"24.2\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"42.7\" cy=\"22.0\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"60.0\" cy=\"29.9\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"57.7\" cy=\"27.6\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"75.0\" cy=\"35.3\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"72.7\" cy=\"33.1\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"90.0\" cy=\"40.6\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"87.7\" cy=\"38.3\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"105.0\" cy=\"45.6\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"102.7\" cy=\"43.3\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"120.0\" cy=\"50.4\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"117.7\" cy=\"48.1\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"135.0\" cy=\"55.0\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"132.7\" cy=\"52.7\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"150.0\" cy=\"59.3\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"147.7\" cy=\"57.1\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"165.0\" cy=\"63.5\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"162.7\" cy=\"61.2\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"180.0\" cy=\"67.4\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"177.7\" cy=\"65.2\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"195.0\" cy=\"71.2\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"192.7\" cy=\"68.9\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"210.0\" cy=\"74.7\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"207.7\" cy=\"72.4\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"225.0\" cy=\"78.0\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"222.7\" cy=\"75.7\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"240.0\" cy=\"81.1\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"237.7\" cy=\"78.8\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"255.0\" cy=\"84.0\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"252.7\" cy=\"81.7\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"270.0\" cy=\"86.6\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"267.7\" cy=\"84.4\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"285.0\" cy=\"89.1\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"282.7\" cy=\"86.8\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"300.0\" cy=\"91.3\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"297.7\" cy=\"89.1\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"315.0\" cy=\"93.4\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"312.7\" cy=\"91.1\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"330.0\" cy=\"95.2\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"327.7\" cy=\"92.9\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"345.0\" cy=\"96.8\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"342.7\" cy=\"94.5\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"360.0\" cy=\"98.2\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"357.7\" cy=\"95.9\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"375.0\" cy=\"99.3\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"372.7\" cy=\"97.1\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"390.0\" cy=\"100.3\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"387.7\" cy=\"98.0\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"405.0\" cy=\"101.0\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"402.7\" cy=\"98.8\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"420.0\" cy=\"101.6\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"417.7\" cy=\"99.3\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"435.0\" cy=\"101.9\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"432.7\" cy=\"99.6\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"450.0\" cy=\"102.0\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"447.7\" cy=\"99.7\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"465.0\" cy=\"101.9\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"462.7\" cy=\"99.6\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"480.0\" cy=\"101.6\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"477.7\" cy=\"99.3\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"495.0\" cy=\"101.0\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"492.7\" cy=\"98.8\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"510.0\" cy=\"100.3\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"507.7\" cy=\"98.0\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"525.0\" cy=\"99.3\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"522.7\" cy=\"97.1\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"540.0\" cy=\"98.2\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"537.7\" cy=\"95.9\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"555.0\" cy=\"96.8\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"552.7\" cy=\"94.5\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"570.0\" cy=\"95.2\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"567.7\" cy=\"92.9\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"585.0\" cy=\"93.4\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"582.7\" cy=\"91.1\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"600.0\" cy=\"91.3\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"597.7\" cy=\"89.1\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"615.0\" cy=\"89.1\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"612.7\" cy=\"86.8\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"630.0\" cy=\"86.6\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"627.7\" cy=\"84.4\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"645.0\" cy=\"84.0\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"642.7\" cy=\"81.7\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"660.0\" cy=\"81.1\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"657.7\" cy=\"78.8\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"675.0\" cy=\"78.0\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"672.7\" cy=\"75.7\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"690.0\" cy=\"74.7\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"687.7\" cy=\"72.4\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"705.0\" cy=\"71.2\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"702.7\" cy=\"68.9\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"720.0\" cy=\"67.4\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"717.7\" cy=\"65.2\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"735.0\" cy=\"63.5\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"732.7\" cy=\"61.2\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"750.0\" cy=\"59.3\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"747.7\" cy=\"57.1\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"765.0\" cy=\"55.0\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"762.7\" cy=\"52.7\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"780.0\" cy=\"50.4\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"777.7\" cy=\"48.1\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"795.0\" cy=\"45.6\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"792.7\" cy=\"43.3\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"810.0\" cy=\"40.6\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"807.7\" cy=\"38.3\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"825.0\" cy=\"35.3\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"822.7\" cy=\"33.1\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"840.0\" cy=\"29.9\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"837.7\" cy=\"27.6\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"855.0\" cy=\"24.2\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"852.7\" cy=\"22.0\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"870.0\" cy=\"18.4\" r=\"6.5\" fill=\"#8a3fc2\"/><circle cx=\"867.7\" cy=\"16.1\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"885.0\" cy=\"12.3\" r=\"6.5\" fill=\"#2f9e5b\"/><circle cx=\"882.7\" cy=\"10.0\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/><circle cx=\"900.0\" cy=\"6.0\" r=\"6.5\" fill=\"#f2c14e\"/><circle cx=\"897.7\" cy=\"3.7\" r=\"1.9\" fill=\"#fff\" opacity=\".55\"/></svg>",
  ventaglio: "<svg viewBox=\"0 0 320 120\" width=\"100%\" height=\"100%\"><g fill=\"none\" stroke=\"#d9b25c\" stroke-width=\"1.2\"><path d=\"M160 118 L10.0 118.0\"/><path d=\"M160 118 L15.1 79.2\"/><path d=\"M160 118 L30.1 43.0\"/><path d=\"M160 118 L53.9 11.9\"/><path d=\"M160 118 L85.0 -11.9\"/><path d=\"M160 118 L121.2 -26.9\"/><path d=\"M160 118 L160.0 -32.0\"/><path d=\"M160 118 L198.8 -26.9\"/><path d=\"M160 118 L235.0 -11.9\"/><path d=\"M160 118 L266.1 11.9\"/><path d=\"M160 118 L289.9 43.0\"/><path d=\"M160 118 L304.9 79.2\"/><path d=\"M160 118 L310.0 118.0\"/><path d=\"M20 118 A140 140 0 0 1 300 118\"/><path d=\"M50 118 A110 110 0 0 1 270 118\" opacity=\".6\"/><path d=\"M90 118 A70 70 0 0 1 230 118\"/></g><path d=\"M130 118 A30 30 0 0 1 190 118Z\" fill=\"#d9b25c\"/></svg>",
  spigolo: "<svg viewBox=\"0 0 96 96\" width=\"100%\" height=\"100%\"><g fill=\"none\" stroke=\"#d9b25c\" stroke-width=\"1.3\"><path d=\"M0 70 H18 V18 H70 V0\"/><path d=\"M0 84 H30 V30 H84 V0\" opacity=\".6\"/><path d=\"M18 18 L46 46\"/></g><path d=\"M46 40 L52 46 L46 52 L40 46Z\" fill=\"#d9b25c\"/></svg>",
  telaio: "<svg viewBox=\"0 0 352 462\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\"><g fill=\"none\" stroke=\"#d9b25c\"><polygon points=\"44,16 308,16 336,44 336,418 308,446 44,446 16,418 16,44\" stroke-width=\"2\"/><polygon points=\"38,4 314,4 348,38 348,424 314,458 38,458 4,424 4,38\" stroke-width=\"1\" opacity=\".55\"/></g><g fill=\"#d9b25c\"><path d=\"M176 0 L184 8 L176 16 L168 8Z\"/><path d=\"M176 446 L184 454 L176 462 L168 454Z\"/></g></svg>",
  disco: "<svg viewBox=\"-200 -200 400 400\" width=\"100%\" height=\"100%\"><circle r=\"198\" fill=\"#0b0a0a\"/><circle r=\"66\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"70\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"74\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"78\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"82\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"86\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"90\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"94\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"98\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"102\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"106\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"110\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"114\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"118\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"122\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"126\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"130\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"134\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"138\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"142\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"146\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"150\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"154\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"158\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"162\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"166\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"170\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"174\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"178\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"182\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"186\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"190\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><circle r=\"194\" fill=\"none\" stroke=\"#2c2828\" stroke-width=\"1\"/><path d=\"M-150 -90 A175 175 0 0 1 60 -165\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".08\" stroke-width=\"30\"/><circle r=\"62\" fill=\"#ff7a2f\"/><circle r=\"56\" fill=\"none\" stroke=\"#121011\" stroke-opacity=\".3\"/><circle r=\"5\" fill=\"#121011\"/></svg>",
  croce: "<svg viewBox=\"0 0 40 56\" width=\"100%\" height=\"100%\"><path d=\"M16 0 H24 V16 H40 V24 H24 V56 H16 V24 H0 V16 H16Z\" fill=\"#8f897d\"/><path d=\"M17 1 H23 V17 H39 V23 H23\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".6\"/></svg>",
  sigillo: "<svg viewBox=\"0 0 520 520\" width=\"100%\" height=\"100%\"><defs><filter id=\"nfxgs\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".9\" numOctaves=\"2\"/><feDisplacementMap in=\"SourceGraphic\" scale=\"3\"/></filter></defs><g fill=\"none\" stroke=\"#ecebe6\" stroke-width=\"2\" stroke-linecap=\"round\" filter=\"url(#nfxgs)\"><circle cx=\"260\" cy=\"260\" r=\"236\"/><circle cx=\"260\" cy=\"260\" r=\"218\" stroke-dasharray=\"3 9\"/><circle cx=\"260\" cy=\"260\" r=\"196\"/><path d=\"M260 24 L399 451 L36 187 L484 187 L121 451Z\" stroke-opacity=\".55\"/><g transform=\"translate(260 53) rotate(0)\"><path d=\"M-7 -7 L7 7 M7 -7 L-7 7 M0 -10 V10\"/></g><g transform=\"translate(406 114) rotate(45)\"><path d=\"M-7 -7 L7 7 M7 -7 L-7 7 M0 -10 V10\"/></g><g transform=\"translate(467 260) rotate(90)\"><path d=\"M-7 -7 L7 7 M7 -7 L-7 7 M0 -10 V10\"/></g><g transform=\"translate(406 406) rotate(135)\"><path d=\"M-7 -7 L7 7 M7 -7 L-7 7 M0 -10 V10\"/></g><g transform=\"translate(260 467) rotate(180)\"><path d=\"M-7 -7 L7 7 M7 -7 L-7 7 M0 -10 V10\"/></g><g transform=\"translate(114 406) rotate(225)\"><path d=\"M-7 -7 L7 7 M7 -7 L-7 7 M0 -10 V10\"/></g><g transform=\"translate(53 260) rotate(270)\"><path d=\"M-7 -7 L7 7 M7 -7 L-7 7 M0 -10 V10\"/></g><g transform=\"translate(114 114) rotate(315)\"><path d=\"M-7 -7 L7 7 M7 -7 L-7 7 M0 -10 V10\"/></g></g></svg>",
  cuore: "<svg viewBox=\"0 0 70 64\" width=\"100%\" height=\"100%\"><path d=\"M35 58 C10 40 4 26 8 16 C13 4 29 4 35 18 C41 4 57 4 62 16 C66 26 60 40 35 58Z M33 55 C14 40 9 28 12 19\" fill=\"none\" stroke=\"#E5197E\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
  chip: "<svg viewBox=\"0 0 58 44\" width=\"100%\" height=\"100%\"><rect x=\"1\" y=\"1\" width=\"56\" height=\"42\" rx=\"8\" fill=\"#e2c46e\" stroke=\"#9a7a2e\"/><path d=\"M1 15 H20 V29 H1 M57 15 H38 V29 H57 M20 22 H38 M29 1 V15 M29 29 V43\" fill=\"none\" stroke=\"#9a7a2e\" stroke-width=\"1.2\"/></svg>",
  codice: "<svg viewBox=\"0 0 640 44\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\"><rect x=\"0\" y=\"0\" width=\"6\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"9\" y=\"0\" width=\"6\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"22\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"26\" y=\"0\" width=\"4\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"34\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"38\" y=\"0\" width=\"4\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"49\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"54\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"62\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"76\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"87\" y=\"0\" width=\"3\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"98\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"104\" y=\"0\" width=\"6\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"114\" y=\"0\" width=\"3\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"120\" y=\"0\" width=\"3\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"126\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"132\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"150\" y=\"0\" width=\"4\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"156\" y=\"0\" width=\"4\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"175\" y=\"0\" width=\"3\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"196\" y=\"0\" width=\"3\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"201\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"220\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"225\" y=\"0\" width=\"3\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"235\" y=\"0\" width=\"4\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"247\" y=\"0\" width=\"4\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"255\" y=\"0\" width=\"6\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"281\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"297\" y=\"0\" width=\"4\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"304\" y=\"0\" width=\"3\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"310\" y=\"0\" width=\"3\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"329\" y=\"0\" width=\"4\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"355\" y=\"0\" width=\"3\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"361\" y=\"0\" width=\"3\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"368\" y=\"0\" width=\"6\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"386\" y=\"0\" width=\"3\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"405\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"409\" y=\"0\" width=\"4\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"429\" y=\"0\" width=\"3\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"454\" y=\"0\" width=\"6\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"474\" y=\"0\" width=\"4\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"503\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"536\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"541\" y=\"0\" width=\"4\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"549\" y=\"0\" width=\"6\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"562\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"575\" y=\"0\" width=\"6\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"583\" y=\"0\" width=\"6\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"591\" y=\"0\" width=\"3\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"597\" y=\"0\" width=\"6\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"606\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"612\" y=\"0\" width=\"6\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"620\" y=\"0\" width=\"2\" height=\"32\" fill=\"#f3f0f8\"/><rect x=\"632\" y=\"0\" width=\"6\" height=\"32\" fill=\"#f3f0f8\"/><text x=\"0\" y=\"43\" font-family=\"Space Mono,monospace\" font-size=\"9\" fill=\"#cfc8de\" letter-spacing=\"3\">NOLA 2027 0217 3348 NFS</text></svg>",
  cerchio: "<svg viewBox=\"0 0 300 380\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\"><path d=\"M160 14 C 250 10, 292 90, 288 190 C 284 300, 230 368, 146 366 C 60 364, 12 300, 12 196 C 12 90, 64 20, 170 22 C 200 24, 214 30, 226 38\" fill=\"none\" stroke=\"#d62a2a\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".9\"/></svg>",
  colature: "<svg viewBox=\"0 0 540 40\" preserveAspectRatio=\"none\"><path d=\"M19 0 V28\" stroke=\"#B6FF3B\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"19\" cy=\"28\" r=\"4.5\" fill=\"#B6FF3B\" opacity=\".85\"/><path d=\"M48 0 V21\" stroke=\"#ff2e9a\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"48\" cy=\"21\" r=\"4.5\" fill=\"#ff2e9a\" opacity=\".85\"/><path d=\"M91 0 V30\" stroke=\"#ff2e9a\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"91\" cy=\"30\" r=\"4.5\" fill=\"#ff2e9a\" opacity=\".85\"/><path d=\"M110 0 V29\" stroke=\"#B6FF3B\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"110\" cy=\"29\" r=\"2.7\" fill=\"#B6FF3B\" opacity=\".85\"/><path d=\"M155 0 V18\" stroke=\"#ff2e9a\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"155\" cy=\"18\" r=\"4.5\" fill=\"#ff2e9a\" opacity=\".85\"/><path d=\"M179 0 V16\" stroke=\"#ff2e9a\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"179\" cy=\"16\" r=\"4.5\" fill=\"#ff2e9a\" opacity=\".85\"/><path d=\"M219 0 V27\" stroke=\"#B6FF3B\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"219\" cy=\"27\" r=\"4.5\" fill=\"#B6FF3B\" opacity=\".85\"/><path d=\"M251 0 V22\" stroke=\"#ff2e9a\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"251\" cy=\"22\" r=\"4.5\" fill=\"#ff2e9a\" opacity=\".85\"/><path d=\"M272 0 V17\" stroke=\"#ff2e9a\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"272\" cy=\"17\" r=\"4.5\" fill=\"#ff2e9a\" opacity=\".85\"/><path d=\"M304 0 V26\" stroke=\"#B6FF3B\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"304\" cy=\"26\" r=\"3.6\" fill=\"#B6FF3B\" opacity=\".85\"/><path d=\"M332 0 V31\" stroke=\"#ff2e9a\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"332\" cy=\"31\" r=\"2.7\" fill=\"#ff2e9a\" opacity=\".85\"/><path d=\"M369 0 V34\" stroke=\"#ff2e9a\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"369\" cy=\"34\" r=\"4.5\" fill=\"#ff2e9a\" opacity=\".85\"/><path d=\"M397 0 V19\" stroke=\"#B6FF3B\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"397\" cy=\"19\" r=\"2.7\" fill=\"#B6FF3B\" opacity=\".85\"/><path d=\"M436 0 V25\" stroke=\"#ff2e9a\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"436\" cy=\"25\" r=\"4.5\" fill=\"#ff2e9a\" opacity=\".85\"/><path d=\"M472 0 V32\" stroke=\"#ff2e9a\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"472\" cy=\"32\" r=\"3.6\" fill=\"#ff2e9a\" opacity=\".85\"/><path d=\"M504 0 V33\" stroke=\"#B6FF3B\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\".85\"/><circle cx=\"504\" cy=\"33\" r=\"4.5\" fill=\"#B6FF3B\" opacity=\".85\"/></svg>"
 };
 function sezione(s, h) { var r = null; Array.prototype.forEach.call(s.querySelectorAll('.nfsc-sec'), function (x) { var t = x.querySelector('h3'); if (t && tx(t).toLowerCase() === h) { r = x; } }); return r; }
 function campo(s, h) { var r = ''; Array.prototype.forEach.call(s.querySelectorAll('.nfsc-box'), function (x) { var t = x.querySelector('h4'), p = x.querySelector('p'); if (t && p && tx(t).toLowerCase().indexOf(h) === 0) { var c = p.cloneNode(true), b = c.querySelector('b'); if (b) { b.remove(); } r = tx(c); } }); return vuoto(r) ? '' : r; }
 function carta(s, h) { var r = ''; Array.prototype.forEach.call(s.querySelectorAll('.nfsc-paper'), function (x) { var t = x.querySelector('h5'); if (t && tx(t).toLowerCase() === h) { r = tx(x.querySelector('p')); } }); return vuoto(r) ? '' : r; }
 S.forEach(function (c) {
  var s = c[0], stile = c[1];
  if (s.classList.contains('nfx')) { return; }
  s.classList.add('nfx');
  var r1 = s.querySelector('.nfsc-r1'), pol = s.querySelector('.nfsc-polaroid'), ph = pol ? pol.querySelector('.nfsc-ph') : null, id = s.querySelector('.nfsc-id');
  var nome = s.querySelector('.nfsc-name'), q = s.querySelector('.nfsc-quote');
  var cit = q ? tx(q).replace(/^[\u201c"\u00ab\u2018']+|[\u201d"\u00bb\u2019']+$/g, '') : '';
  if (vuoto(cit)) { cit = ''; }
  var fazione = campo(s, 'fazione'), via = campo(s, 'via'), rango = campo(s, 'rango'), volto = campo(s, 'prestavolto'), player = campo(s, 'player');
  if (nome && !nome.querySelector('.nfx-n1')) {
   var p = tx(nome).split(' '), n1 = p.shift(), n2 = p.join(' ');
   if (stile === 'rivista' && p.length) { n2 = p[p.length - 1]; }
   nome.textContent = '';
   nome.appendChild(el('span', 'nfx-n1', n1));
   if (n2) { nome.appendChild(el('span', 'nfx-n2', n2)); }
  }
  var rad = sezione(s, 'radici'); if (rad) { rad.classList.add('nfx-radici'); }
  var stats = s.querySelectorAll('.nfsc-stats>div'), max = 10, top = null, tv = -1;
  Array.prototype.forEach.call(stats, function (d) { var v = parseInt(tx(d.querySelector('b')), 10) || 0; if (v > max) { max = v; } if (v > tv) { tv = v; top = d; } });
  Array.prototype.forEach.call(stats, function (d) { var v = parseInt(tx(d.querySelector('b')), 10) || 0; d.style.setProperty('--p', Math.round(Math.min(100, v * 100 / max))); });
  if (top) { top.classList.add('nfx-top'); }
  var crediti = [];
  if (volto) { crediti.push('interpretato da ' + volto); }
  if (player) { crediti.push('player ' + player); }
  var nasc = tx(s.querySelector('.nfsc-val')); if (!vuoto(nasc)) { crediti.push(nasc.split('(')[0].trim()); }
  var play = s.querySelector('.nfsc-playlist');
  if (stile === 'titoli' && r1) {
   r1.appendChild(deco('nfx-presenta')).textContent = 'The Nightfall Society presenta';
   if (id && crediti.length) { id.appendChild(el('div', 'nfx-crediti', crediti.join(' \u00b7 '))); }
  }
  if (stile === 'vetrata' && r1 && pol) {
   r1.insertBefore(deco('nfx-rosone', SVG.rosone), r1.firstChild);
   pol.parentNode.insertBefore(el('div', 'nfx-davanzale'), pol.nextSibling);
  }
  if (stile === 'balcone' && pol) {
   pol.appendChild(deco('nfx-ringhiera', SVG.ringhiera));
   pol.appendChild(deco('nfx-ricciolo l', SVG.ricciolo));
   pol.appendChild(deco('nfx-ricciolo r', SVG.ricciolo));
  }
  if (stile === 'nouveau') { ['tl', 'tr', 'bl', 'br'].forEach(function (a) { s.insertBefore(deco('nfx-angolo ' + a, SVG.angolo), s.firstChild); }); }
  if (stile === 'trailer' && pol && r1) {
   pol.appendChild(deco('nfx-rec')).textContent = '\u25cf REC 03:17:00';
   if (cit) { pol.appendChild(deco('nfx-sub')).textContent = '\u2014 ' + cit; }
   r1.insertBefore(el('div', 'nfx-tag', 'Questa notte, a New Orleans'), id);
   if (id && crediti.length) { id.appendChild(el('div', 'nfx-crediti', crediti.join(' \u00b7 '))); }
  }
  if (stile === 'specchio' && pol && ph) {
   pol.insertBefore(deco('nfx-cornice', SVG.cornice), pol.firstChild);
   ph.appendChild(deco('nfx-crepa', SVG.crepa));
   if (s.classList.contains('vuoto')) { pol.appendChild(deco('nfx-riflesso')).textContent = 'NESSUN RIFLESSO'; }
  }
  if (stile === 'tarocco' && pol && r1) {
   var ARC = { vampir: ['XVIII', 'La Luna'], strega: ['II', 'La Papessa'], streghe: ['II', 'La Papessa'], lup: ['VIII', 'La Forza'], cacciator: ['XI', 'La Giustizia'], celestial: ['XIV', 'La Temperanza'], demon: ['XV', 'Il Diavolo'] }, ar = ['0', 'Il Matto'], fz = fazione.toLowerCase();
   Object.keys(ARC).forEach(function (k) { if (fz.indexOf(k) !== -1) { ar = ARC[k]; } });
   r1.insertBefore(deco('nfx-stelle', SVG.stelle), r1.firstChild);
   pol.appendChild(deco('nfx-numero')).textContent = ar[0];
   pol.appendChild(deco('nfx-arcano')).textContent = ar[1].toUpperCase();
  }
  if (stile === 'locandina' && pol && r1) {
   r1.insertBefore(deco('nfx-raggi', SVG.raggi), r1.firstChild);
   r1.insertBefore(el('div', 'nfx-stanotte', 'Stanotte a New Orleans'), pol);
   pol.parentNode.insertBefore(el('div', 'nfx-gradino'), pol.nextSibling);
   if (id && crediti.length) { id.appendChild(el('div', 'nfx-crediti', crediti.join(' \u00b7 '))); }
  }
  if (stile === 'insegna' && pol && r1) {
   r1.insertBefore(el('div', 'nfx-aperto', 'Aperto tutta la notte'), pol);
  }
  if (stile === 'fascicolo' && pol) {
   s.appendChild(deco('nfx-linguetta')).textContent = 'Fascicolo riservato \u00b7 New Orleans';
   s.appendChild(deco('nfx-timbro')).textContent = 'RISERVATO';
   pol.appendChild(deco('nfx-graffetta', SVG.graffetta));
   var n1x = nome ? nome.querySelector('.nfx-n1') : null;
   if (n1x) { pol.appendChild(deco('nfx-scritta')).textContent = tx(n1x).toUpperCase(); }
  }
  if (stile === 'grimorio') {
   s.appendChild(deco('nfx-fregio su', SVG.fregio));
   s.appendChild(deco('nfx-fregio giu', SVG.fregio));
  }
  if (stile === 'mardigras' && pol) {
   s.appendChild(deco('nfx-perline', SVG.perline));
  }
  if (stile === 'gatsby' && pol && r1) {
   ['tl', 'tr', 'bl', 'br'].forEach(function (a) { s.insertBefore(deco('nfx-spigolo ' + a, SVG.spigolo), s.firstChild); });
   r1.insertBefore(deco('nfx-ventaglio', SVG.ventaglio), r1.firstChild);
   pol.appendChild(deco('nfx-telaio', SVG.telaio));
   if (nome) { nome.parentNode.insertBefore(el('div', 'nfx-champagne', 'New Orleans \u00b7 MMXXVII'), nome); }
  }
  if (stile === 'vinile' && pol && r1) {
   var gd = el('div', 'nfx-giradischi');
   r1.insertBefore(el('div', 'nfx-lato', 'Lato A \u00b7 New Orleans'), pol);
   r1.insertBefore(gd, pol);
   gd.appendChild(deco('nfx-disco', SVG.disco));
   var n1v = nome ? nome.querySelector('.nfx-n1') : null;
   gd.appendChild(deco('nfx-etichetta')).textContent = n1v ? tx(n1v) : '';
   gd.appendChild(pol);
  }
  if (stile === 'lapide' && r1) {
   s.insertBefore(deco('nfx-croce', SVG.croce), s.firstChild);
   var anno = (tx(s.querySelector('.nfsc-val')).match(/\b(\d{3,4})\b/) || [])[1];
   if (anno && nome) {
    var RM = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']], nn = parseInt(anno, 10), rr = '';
    RM.forEach(function (x) { while (nn >= x[0]) { rr += x[1]; nn -= x[0]; } });
    nome.parentNode.insertBefore(el('div', 'nfx-anni', rr), nome.nextSibling);
   }
   s.appendChild(deco('nfx-croci')).textContent = 'XXX';
   s.appendChild(deco('nfx-croci due')).textContent = 'XXX';
  }
  if (stile === 'gazzetta' && r1 && pol && id) {
   var tt = el('div', 'nfx-testata'); tt.appendChild(el('b', '', 'Edizione della Notte'));
   var rg = el('span'); ['New Orleans', 'MMXXVII', 'Prezzo 1 D'].forEach(function (x) { rg.appendChild(el('i', '', x)); }); tt.appendChild(rg);
   s.insertBefore(tt, r1);
   r1.insertBefore(id, pol);
   if (nome) { id.insertBefore(el('div', 'nfx-occhiello', 'Il caso della settimana'), nome); }
   pol.parentNode.insertBefore(el('div', 'nfx-didascalia', 'Nella foto: ' + [tx(nome.querySelector('.nfx-n1')), tx(nome.querySelector('.nfx-n2'))].join(' ').trim()), pol.nextSibling);
  }
  if (stile === 'gesso' && r1) { r1.insertBefore(deco('nfx-sigillo', SVG.sigillo), r1.firstChild); }
  if (stile === 'vhs' && pol) {
   s.appendChild(deco('nfx-righe'));
   [['play', '\u25B6 PLAY'], ['rec', 'REC'], ['tempo', 'SP 0:23:59'], ['data', 'OTT. 31 2027']].forEach(function (h) { pol.appendChild(deco('nfx-hud ' + h[0])).textContent = h[1]; });
  }
  if (stile === 'cristallo') { ['a', 'b', 'c'].forEach(function (k) { s.insertBefore(deco('nfx-bolla ' + k), s.firstChild); }); }
  if (stile === 'nebbia' && r1) {
   r1.insertBefore(deco('nfx-luna'), r1.firstChild);
   s.appendChild(deco('nfx-foschia a'));
   s.appendChild(deco('nfx-foschia b'));
  }
  if (stile === 'taccuino' && pol) {
   s.insertBefore(deco('nfx-buchi'), s.firstChild);
   pol.appendChild(deco('nfx-washi a'));
   pol.appendChild(deco('nfx-washi b'));
   var n1t = nome ? nome.querySelector('.nfx-n1') : null;
   if (n1t) { pol.appendChild(deco('nfx-firma')).textContent = tx(n1t); }
   if (id) { id.appendChild(deco('nfx-cuore', SVG.cuore)); }
  }
  if (stile === 'noir' && pol && r1) { r1.insertBefore(el('div', 'nfx-atto', 'Atto primo \u00b7 New Orleans'), pol); }
  if (stile === 'tessera' && r1) {
   var hh = 0, nt = tx(nome); for (var q = 0; q < nt.length; q++) { hh = (hh * 31 + nt.charCodeAt(q)) % 10000; }
   var it = deco('nfx-intestazione'); it.appendChild(el('b', '', 'The Nightfall Society')); it.appendChild(el('span', '', 'Tessera n. ' + ('000' + hh).slice(-4)));
   r1.appendChild(it);
   r1.appendChild(deco('nfx-chip', SVG.chip));
   r1.appendChild(deco('nfx-codice', SVG.codice));
  }
  if (stile === 'synth') {
   s.insertBefore(deco('nfx-griglia'), s.firstChild);
   s.insertBefore(deco('nfx-sole'), s.firstChild);
   s.insertBefore(deco('nfx-stelle', SVG.stelle), s.firstChild);
  }
  if (stile === 'provino' && pol && r1) {
   var pl = el('div', 'nfx-pellicola'), im0 = pol.querySelector('img');
   r1.insertBefore(pl, pol);
   var mk = function () { var f = el('div', 'nfx-fotogramma'); if (im0) { f.appendChild(im0.cloneNode(false)); } return f; };
   var f1 = mk(), f2 = mk();
   pl.appendChild(f1); pl.appendChild(pol); pl.appendChild(f2);
   var nu = deco('nfx-numeri su'); ['14A', '15', '15A'].forEach(function (x) { nu.appendChild(el('span', '', x)); }); pl.appendChild(nu);
   var ng = deco('nfx-numeri giu'); ['NOLA 400', '\u25B6 16', '2027'].forEach(function (x) { ng.appendChild(el('span', '', x)); }); pl.appendChild(ng);
   pol.appendChild(deco('nfx-cerchio', SVG.cerchio));
   var cx = deco('nfx-croce'); cx.textContent = 'X'; cx.style.cssText = 'top:20px;left:40px'; f2.appendChild(cx);
  }
  if (stile === 'graffito' && pol) {
   s.insertBefore(deco('nfx-spruzzo b'), s.firstChild);
   s.insertBefore(deco('nfx-spruzzo a'), s.firstChild);
   pol.appendChild(deco('nfx-nastro a'));
   pol.appendChild(deco('nfx-nastro b'));
   var n1g = nome ? nome.querySelector('.nfx-n1') : null;
   if (n1g) { var cl = el('span', 'nfx-colature'); cl.innerHTML = SVG.colature; n1g.parentNode.insertBefore(cl, n1g.nextSibling); }
  }
  if (stile === 'svizzero') {
   s.insertBefore(deco('nfx-blocco'), s.firstChild);
   var ix = deco('nfx-indice'); ['The Nightfall Society', 'New Orleans 2027', fazione || ''].forEach(function (x) { ix.appendChild(el('div', '', x)); }); s.appendChild(ix);
  }
  if (play && r1) { r1.parentNode.insertBefore(play, r1.nextSibling); }
  if (stile === 'rivista' && r1) {
   var prof = carta(s, 'professione'), mestiere = prof ? prof.split(/[\s,\u00b7]/)[0] : '';
   if (nome) { nome.parentNode.insertBefore(el('div', 'nfx-ruolo', [fazione, mestiere].filter(function (x) { return x; }).join(' \u00b7 ')), nome.nextSibling); }
   s.appendChild(deco('nfx-vert', 'New Orleans'));
   var ev = el('div', 'nfx-evidenza');
   [['\u266b', mestiere ? 'mestiere' : '', prof ? prof.split(/[,\u00b7]/)[0] : ''], ['\u25c6', 'fazione', fazione], ['\u2726', 'via', via + (rango ? ' \u00b7 rango ' + rango : '')], ['\u25ce', 'volto', volto]].forEach(function (v) {
    if (!v[2] || !v[1]) { return; }
    var d = el('div'); d.appendChild(el('i', '', v[0])); d.appendChild(document.createTextNode(v[2])); d.appendChild(el('span', '', v[1])); ev.appendChild(d);
   });
   var GRUPPI = [['Storia', ['radici', 'carattere', 'appunti']], ['Legami', ['legami']], ['Poteri', ['punti', 'poteri', 'debolezze', 'maledizione', 'patti e giuramenti']], ['Inventario', ['portafoglio', 'reliquie', 'gris-gris', 'altro']]];
   var nav = el('div', 'nfx-tabs'), dopo = play || r1;
   dopo.parentNode.insertBefore(nav, r1.nextSibling);
   if (play) { nav.parentNode.insertBefore(play, nav.nextSibling); }
   (play || nav).parentNode.insertBefore(ev, (play || nav).nextSibling);
   var mappa = [];
   GRUPPI.forEach(function (g, gi) {
    var b = el('div', 'nfx-tab' + (gi === 0 ? ' on' : ''), g[0]); b.setAttribute('role', 'button'); b.tabIndex = 0;
    var membri = g[1].map(function (h) { return sezione(s, h); }).filter(function (x) { return x; });
    if (gi === 0) { membri.push(ev); if (play) { membri.push(play); } }
    mappa.push(membri);
    b.onclick = function () {
     Array.prototype.forEach.call(nav.children, function (x, xi) { x.classList.toggle('on', xi === gi); });
     mappa.forEach(function (m, mi) { m.forEach(function (x) { x.classList.toggle('nfx-nascosta', mi !== gi); }); });
    };
    b.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } };
    nav.appendChild(b);
   });
   mappa.forEach(function (m, mi) { m.forEach(function (x) { x.classList.toggle('nfx-nascosta', mi !== 0); }); });
  }
 });
})();

/* ===== Neve ===== */
(function () {
 /* ===== Neve: dall'8 dicembre al 6 gennaio compresi, il 7 gennaio sparisce da sola. Prova: #neve in fondo all'indirizzo ===== */
 var oggi = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Rome' }).split('-'), m = parseInt(oggi[1], 10), g = parseInt(oggi[2], 10);
 var prova = /#neve\b/.test(location.hash), via = /#noneve\b/.test(location.hash);
 if (via || (!prova && !((m === 12 && g >= 8) || (m === 1 && g < 7)))) { return; }
 var lento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 var CUMULO = '<svg viewBox="0 0 160 90" width="100%" height="100%" preserveAspectRatio="none"><defs><linearGradient id="nfneve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dce8f2"/></linearGradient></defs><path fill="url(#nfneve)" d="M0 0 H160 C156 5 148 7 138 7 C127 7 122 13 110 13 C98 13 92 21 79 20 C66 19 60 28 48 29 C36 30 32 38 28 46 C25 54 23 62 17 66 C11 70 8 64 5 72 C3 78 2 84 0 86 Z"/><path fill="none" stroke="#b9cfe0" stroke-width="1.5" opacity=".75" d="M160 1 C156 6 148 8 138 8 C127 8 122 14 110 14 C98 14 92 22 79 21 C66 20 60 29 48 30 C36 31 32 39 28 47 C25 55 23 63 17 67 C11 71 8 65 5 73 C3 79 2 85 0 87"/><g fill="#ffffff"><circle cx="44" cy="16" r="2"/><circle cx="16" cy="34" r="1.5"/><circle cx="100" cy="8" r="1.7"/></g></svg>';
 function stile(e, css) { css.split(';').forEach(function (r) { var i = r.indexOf(':'); if (i > 0) { e.style.setProperty(r.slice(0, i).trim(), r.slice(i + 1).trim(), 'important'); } }); }
 function cumuli() {
  var box = Array.prototype.slice.call(document.querySelectorAll('.nfsc'));
  Array.prototype.forEach.call(document.querySelectorAll('.nf-role-text'), function (t) {
   var top = null, e = t.parentNode;
   while (e && e !== document.body) { if (typeof e.className === 'string' && e.className.indexOf('nf-role') !== -1) { top = e; } e = e.parentNode; }
   if (top && box.indexOf(top) === -1) { box.push(top); }
  });
  box.forEach(function (b) {
   if (b.querySelector(':scope > .nf-neve')) { return; }
   if (getComputedStyle(b).position === 'static') { b.style.setProperty('position', 'relative', 'important'); }
   var w = b.offsetWidth < 520 ? 84 : 124;
   ['l', 'r'].forEach(function (lato) {
    var d = document.createElement('div'); d.className = 'nf-neve'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = CUMULO;
    stile(d, 'position:absolute;top:-1px;' + (lato === 'l' ? 'left:-1px' : 'right:-1px;transform:scaleX(-1)') + ';width:' + w + 'px;height:' + Math.round(w * 0.56) + 'px;pointer-events:none;z-index:20;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35));display:block;margin:0;padding:0;border:0;background:none');
    b.appendChild(d);
   });
  });
 }
 function via1() { cumuli(); setTimeout(cumuli, 1500); }
 if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', via1); } else { via1(); }
 if (lento || document.getElementById('nf-neve-cielo')) { return; }
 var c = document.createElement('canvas'); c.id = 'nf-neve-cielo'; c.setAttribute('aria-hidden', 'true');
 stile(c, 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9970;display:block;margin:0;padding:0;border:0;background:none');
 document.documentElement.appendChild(c);
 var x = c.getContext('2d'), W = 0, H = 0, F = [], dpr = Math.min(window.devicePixelRatio || 1, 2);
 function misura() { W = window.innerWidth; H = window.innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); var n = W < 700 ? 40 : 85; while (F.length < n) { F.push(fiocco(true)); } F.length = n; }
 function fiocco(ovunque) { var r = Math.random() * 2.4 + 0.8; return { x: Math.random() * W, y: ovunque ? Math.random() * H : -10, r: r, v: 0.3 + r * 0.28, o: Math.random() * Math.PI * 2, a: 0.45 + Math.random() * 0.45 }; }
 misura(); window.addEventListener('resize', misura);
 var t0 = 0;
 function giro(t) {
  if (!document.hidden) {
   var dt = t0 ? Math.min(50, t - t0) / 16 : 1; t0 = t;
   x.clearRect(0, 0, W, H);
   for (var i = 0; i !== F.length; i++) {
    var f = F[i]; f.o += 0.01 * dt; f.y += f.v * dt; f.x += Math.sin(f.o) * 0.35 * dt;
    if (f.y > H + 10) { F[i] = fiocco(false); continue; }
    x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.2832); x.fillStyle = 'rgba(255,255,255,' + f.a + ')'; x.fill();
   }
  } else { t0 = 0; }
  requestAnimationFrame(giro);
 }
 requestAnimationFrame(giro);
})();
