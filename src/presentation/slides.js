// The twelve slides, in order. Text stays short: the 3D stage and the drawings do the explaining.
import { slide, go, panel, stage, player, playerHTML, $, $$ } from './deck.js';
import { prop } from './scenes.js';
import { axes, line, dot } from './chart.js';
import { calm, clamp } from './stage.js';
import { logo } from './logo.js';
import { qr, QR_LINK } from './qr.js';
import { RUNS, PROTOTYPE_PHOTO } from './results.js';

const I = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
const bars = (n) => `<div class="dots">${Array.from({ length: n }, (_, i) => `<i data-bar="${i}"></i>`).join('')}</div>`;
const paintBars = (el, n) => $$('[data-bar]', el).forEach((b, i) => { b.className = i < n ? 'was' : i === n ? 'now' : ''; });
const choose = (el, set) => $$('.tabs .btn', el).forEach((b, i, all) => { b.onclick = () => { all.forEach((x) => x.setAttribute('aria-pressed', x === b)); set(i); }; });

// ---------- 1. Cover ----------
slide({ id: 'cover', sec: 'CryoCap', layout: 'side cover-slide', notes: 'Hello, we are the CryoCap team. We built a cooling cap that helps protect hair during chemotherapy. It works with a frozen pouch and a small pump, so it does not need an expensive cooling machine.',
  html: `<div class="title">${logo('big')}<p class="say">A cooling cap that helps protect hair during chemotherapy.</p><p>Semi-automated · no cooling machine · our prototype is built</p></div>`,
  enter() { stage({ scene: 'system', cam: { x: 0.1, y: 2.35, dist: 14.8, yaw: 0.32, pitch: 0.16, side: 0.2, light: 0.55, spin: 0.35, far: 1.3 } }); } });

// ---------- 2. Why ----------
slide({ id: 'why', sec: 'The problem', steps: 1, notes: 'First show the crowd, then press next. Each small person is one patient. About 65 of every 100 lose their hair. Say it slowly and let the visitor look.',
  html: panel('Imagine 100 patients', `<div class="swap"><div data-only="0"><p class="lead">They all start chemotherapy on the same day.</p><p>The medicine fights the cancer. It also attacks other cells that grow fast, and hair is one of them.</p></div>
    <div data-only="1"><div class="num hot">65 <small>of 100</small></div><p class="lead">lose their hair.</p><p>It changes how they see themselves, at a time that is already hard.</p></div></div><p class="small">About 65% of patients who receive chemotherapy (from our research).</p>`),
  enter() { prop('people').lost = 0; stage({ scene: 'people', cam: { y: 0.1, dist: 17, pitch: 0.62, yaw: 0.35, side: 0.21, light: 0.45 } }); }, step(n) { prop('people').lost = n ? 65 : 0; } });

// ---------- 3. The science ----------
slide({ id: 'science', sec: 'The idea', notes: 'Drag the slider yourself, or let the visitor do it. Yellow is the drug. When the skin is cold, the blood vessel becomes narrow, so less of the drug reaches the hair root. The root also works more slowly. The target is 18 to 22 degrees on the skin.',
  html: panel('Cold protects the hair root', `<p class="lead talk"></p><label class="slider"><span><b>Warm skin</b><b>Cooled skin</b></span><input type="range" min="0" max="100" value="0" aria-label="Cool the skin"></label>
    <div class="cols three signs"><div class="box" data-s="0">${I('<path d="M4 15c14 0 14 5 20 5s6-5 20-5M4 33c14 0 14-5 20-5s6 5 20 5" stroke="#D2493A" stroke-width="4"/>')}<b>Narrow vessel</b></div><div class="box" data-s="1">${I('<path d="M24 5l12 19-12 19-12-19z" fill="#F5C04A"/><path d="M9 39L39 9" stroke="#0A1430" stroke-width="4"/>')}<b>Less drug</b></div><div class="box" data-s="2">${I('<path d="M24 5c-3 10-2 18 0 24" stroke="#4A3024" stroke-width="5"/><circle cx="24" cy="35" r="9" fill="#2E7FD8"/>')}<b>Safer root</b></div></div><p class="small">Simple drawing. Our target for the scalp is 18–22 °C.</p>`),
  setup(el) { const r = $('input', el), talk = $('.talk', el); el.set = (v) => { r.value = v; r.style.setProperty('--fill', v + '%'); prop('follicle').cold = v / 100; const k = v < 34 ? 0 : v < 72 ? 1 : 2; talk.innerHTML = ['The blood carries the drug <b>straight to the hair root</b>.', 'The skin gets colder and the vessel <b>starts to close</b>.', 'Now <b>much less</b> of the drug reaches the root.'][k]; $$('.signs .box', el).forEach((b, i) => b.classList.toggle('lit', v > 30 + i * 22)); }; r.oninput = () => { el.auto = false; el.set(+r.value); }; },
  enter(el) { el.v = 0; el.set(0); el.auto = !calm; el.wait = 0; if (calm) el.set(100); stage({ scene: 'follicle', labels: true, cam: { y: 2.6, dist: 14.5, yaw: -0.12, pitch: 0.1, side: 0.2, light: 0.4 } }); },
  tick(dt, t, el) { if (!el.auto || (el.wait += dt) < 2.6) return; el.v = Math.min(100, el.v + dt * 22); el.set(el.v); if (el.v >= 100) el.auto = false; } });

// ---------- 4. What exists today ----------
const list = (cls, l) => `<ul class="list ${cls}">${l.map((x) => `<li>${x}</li>`).join('')}</ul>`;
slide({ id: 'today', sec: 'Today', layout: 'wide', steps: 1, notes: 'Cooling the scalp is not our invention; hospitals already use it. The problem is that the good machine is expensive, and the cheap cap needs a nurse to change it again and again. Press next to show where CryoCap fits.',
  html: panel('Two choices, and a gap between them', `<div class="cols three kinds">${[
    ['Cooling machine', I('<rect x="9" y="5" width="30" height="34" rx="4" fill="#A9C4E2"/><rect x="14" y="9" width="20" height="5" rx="2" fill="#0E2F5E"/><g class="a-spin"><path d="M24 17.5v13M18.4 20.8l11.2 6.4M18.4 27.2l11.2-6.4" stroke="#0E2F5E" stroke-width="3"/></g><circle cx="15" cy="43" r="3" fill="#0A1430"/><circle cx="33" cy="43" r="3" fill="#0A1430"/>'), ['Cools steadily for hours'], ['Too expensive for most clinics']],
    ['Frozen gel cap', I('<path d="M7 30C7 7 41 7 41 30z" fill="#6E97CC"/><path d="M5 31h38" stroke="#0A1430" stroke-width="4"/><g class="a-drop" fill="#2E7FD8"><circle cx="14" cy="39" r="2.6"/><circle cx="25" cy="42" r="2.6"/><circle cx="35" cy="39" r="2.6"/></g>'), ['Simple, with no machine'], ['Warms up, so staff keep changing it']],
    ['CryoCap', I('<path d="M7 29C7 6 41 6 41 29z" fill="#2E5FA8"/><path d="M13 25c0-13 22-13 22 0M19 25c0-6 10-6 10 0" stroke="#fff" stroke-width="2.6"/><path d="M5 30h38" stroke="#0A1430" stroke-width="4"/><path d="M37 32c0 8-4 9.5-10 9.5" stroke="#2E7FD8"/><rect x="9" y="36" width="18" height="10" rx="3" fill="#fff"/><path d="M13 41h10" stroke="#2E7FD8"/>'), ['Steady cold from a pump', 'Swap one pouch, not the cap', 'Built from ordinary parts'], ['Needs a normal freezer']],
  ].map(([n, i, yes, no], k) => `<div class="box ${k === 2 ? 'us' : ''}" ${k === 2 ? 'data-step="1"' : ''}>${i}<h3>${n}</h3>${list('', yes)}${list('no', no)}</div>`).join('')}</div>`),
  enter() { stage({ cam: { light: 0.4, dist: 16 } }); } });

// ---------- 5. How it works ----------
const PARTS = [
  ['1. Frozen pouches make the cold', 'Pouches from the freezer sit in the box and chill the liquid around them.', { x: -1.7, y: 1.2, dist: 8.4, yaw: 0.35, pitch: 0.16 }, [0]],
  ['2. A small pump moves it', 'The pump pushes the cold liquid through a soft tube, all the time.', { x: -1.2, y: 0.9, dist: 6.4, yaw: 0.15, pitch: 0.12 }, [1]],
  ['3. The cap takes the heat away', 'The liquid runs over the scalp in four zones, picks up heat and goes back to the box.', { x: 2.0, y: 3.2, dist: 7.6, yaw: 0.3, pitch: 0.2 }, [2]],
  ['4. The controller watches', 'Sensors read the temperature. The controller records it and tells the nurse when to swap a pouch.', { x: 0.1, y: 1.1, dist: 6.6, yaw: 0.02, pitch: 0.4 }, [3]],
];
slide({ id: 'how', sec: 'How it works', steps: 4, notes: 'Go around the loop with the arrow key: cold box, pump, cap, controller. The last step shows the whole loop. Blue dots are cold liquid going to the head, orange dots are the liquid coming back with the heat.',
  html: panel('Follow the cold', `${bars(5)}<div class="swap">${PARTS.map(([h, p], i) => `<div data-only="${i}"><h3 class="mid">${h}</h3><p class="lead">${p}</p></div>`).join('')}<div data-only="4"><h3 class="mid">One closed loop</h3><p class="lead"><b class="chip cold-dot">Cold liquid</b> goes to the head. <b class="chip warm-dot">Warmer liquid</b> comes back to be cooled again.</p></div></div><p class="small">Drag the model to turn it.</p>`),
  step(n, el) { paintBars(el, n); const p = PARTS[n]; stage(p ? { scene: 'system', labels: p[3], cam: { side: 0.21, light: 0.5, ...p[2] } } : { scene: 'system', labels: true, cam: { x: 0.1, y: 2.4, dist: 15.2, yaw: 0.25, pitch: 0.18, side: 0.21, light: 0.55 } }); } });

// ---------- 6. Which cold ----------
const COLD = [
  ['Plain ice', 0, '#e3eef8', 'A little too warm', 'It melts at 0 °C, so the cap cannot get as cold as a hospital machine.', ''],
  ['Table salt', -21, '#8fb3e0', 'Much too cold', 'It melts at −21 °C. That could hurt the skin.', 'hot'],
  ['Epsom salt', -3.8, '#7fd0f2', 'Just right', 'It melts near −4 °C, close to a hospital machine, and <b>stays there while it melts</b>. It is also cheap.', 'good'],
];
slide({ id: 'cold', sec: 'The pouch', steps: 2, notes: 'Watch the thermometer. Ice is a little too warm, table salt is much too cold, and Epsom salt mixed with water is close to the machines in hospitals. While it melts, its temperature stays almost the same. That is why we call it a cold battery.',
  html: panel('Which frozen water is best?', `<div class="tabs">${COLD.map(([n], i) => `<button class="btn">${n}</button>`).join('')}</div><div class="swap">${COLD.map(([, , , h, p, c], i) => `<div data-only="${i}"><div class="num word ${c}">${h}</div><p class="lead">${p}</p></div>`).join('')}</div>`),
  setup(el) { $$('.tabs .btn', el).forEach((b, i) => { b.onclick = () => go('cold', i); }); },
  enter() { stage({ scene: 'cold', labels: true, cam: { x: 0.3, y: 2.7, dist: 14.4, yaw: 0.2, pitch: 0.12, side: 0.2, light: 0.5 } }); },
  step(n, el) { const p = prop('cold'); p.temp = COLD[n][1]; p.color = COLD[n][2]; $$('.tabs .btn', el).forEach((b, i) => b.setAttribute('aria-pressed', i === n)); } });

// ---------- 7. The prototype ----------
const ITEMS = [['box', 'Foam box', 'keeps the cold inside'], ['pouch', 'Epsom-salt pouches', 'the cold battery'], ['pump', 'Small pump', 'moves the liquid'], ['tube', 'Medical tubes', 'carry the liquid'], ['board', 'ESP32 board', 'reads the sensors'], ['cap', 'The cap', 'holds the cold on the head']];
slide({ id: 'prototype', sec: 'Our prototype', notes: 'Point at the real prototype on the table while the parts change on the screen. Everything came from a pharmacy, an electronics shop or a home shop. The total was 1,465 pounds.',
  html: panel('We built it from ordinary parts', `${PROTOTYPE_PHOTO ? `<img class="photo" src="${PROTOTYPE_PHOTO}" alt="Our finished prototype">` : ''}<div class="picks two">${ITEMS.map(([k, n, w]) => `<button class="pick6" data-k="${k}"><span><b>${n}</b><small>${w}</small></span></button>`).join('')}</div><p class="lead center">All the parts together: <b>1,465 EGP</b></p>`),
  setup(el) { const b = $$('.pick6', el); el.pick = (i) => { el.now = i; el.wait = 0; b.forEach((x, k) => x.setAttribute('aria-pressed', k === i)); stage({ scene: 'item-' + ITEMS[i][0], cam: { y: 1.4, dist: 11, yaw: 0.35, pitch: 0.26, side: 0.21, light: 0.55 } }); }; b.forEach((x, i) => { x.onclick = () => { el.pick(i); el.held = true; }; }); },
  enter(el) { el.held = calm; el.pick(0); }, tick(dt, t, el) { if (!el.held && (el.wait += dt) > 2.8) el.pick((el.now + 1) % ITEMS.length); } });

// ---------- 8. Contact ----------
slide({ id: 'contact', sec: 'Better contact', steps: 1, notes: 'Ask the visitor: which one cools better? Then press next to lift the tubes. The blue marks show where the cold really touches the skin. Round tubes leave thin lines. Flat channels leave wide marks.',
  html: panel('Which one cools better?', `<div class="swap"><div data-only="0"><p class="lead">Both carry the same cold liquid. One has round tubes, the other has flat channels.</p><p>Take a guess, then lift them up.</p></div><div data-only="1"><p class="lead">The blue marks show where the cold <b>really touches</b> the skin.</p><p>A round tube touches along a thin line. A flat channel touches almost everywhere, so the <b>flat one should cool better</b>.</p></div></div><p class="small">Simple drawing. We are checking this in our tests.</p>`),
  enter() { stage({ scene: 'contact', labels: true, cam: { y: 1.0, dist: 14.2, yaw: 0.22, pitch: 0.42, side: 0.21, light: 0.5 } }); }, step(n) { prop('contact').lift = n; } });

// ---------- 9. The test ----------
slide({ id: 'test', sec: 'How we test', steps: 1, notes: 'We do not test on people. The rules of the fair need an ethics approval for that, and we agree with them. This small plate copies a head: a heater is the blood, soft foam is the scalp, and real hair is on top. Press next to close the layers.',
  html: panel('A head made of layers', `<p class="lead">We never test on people. This small plate <b>copies a head</b> and stays as warm as a body.</p><div class="swap"><div data-only="0"><p>Read it from the bottom: warm blood, scalp, skin, hair, and our cooling on top.</p></div><div data-only="1"><p>We press the layers together, start the pump and watch <b>how cold the skin gets</b>.</p></div></div>`),
  enter() { prop('plate').skin = 0; }, step(n) { const p = prop('plate'); p.open = n ? 0 : 1; p.skin = n; stage({ scene: 'plate', labels: n ? [4, 6] : true, cam: n ? { x: 0.2, y: 1.6, dist: 12, yaw: 0.55, pitch: 0.24, side: 0.2, light: 0.55 } : { x: 0.7, y: 3.1, dist: 17.6, yaw: 0.5, pitch: 0.2, side: 0.2, light: 0.55, far: 1.15 } }); } });

// ---------- 10. Safety ----------
const FAULTS = [
  ['Water on the wires', 0, 'Too much current flows. The <b>fuse</b> burns and cuts the power.'],
  ['The switch gets stuck', 1, 'The heater cannot stop by itself. The <b>heat switch</b> opens, even if the code is frozen.'],
  ['The plate gets too warm', 2, 'The sensor sees it and the <b>code</b> turns the heater off.'],
];
const guard = (x, k, name, pic) => `<g class="guard" data-g="${k}" transform="translate(${x} 0)"><rect x="-85" y="70" width="170" height="150" rx="22"/>${pic}<text y="200">${name}</text></g>`;
slide({ id: 'safety', sec: 'Safety', layout: 'wide', notes: 'The test plate has a heater, so we asked what could go wrong. Press each button. For every problem there is a different guard, and any one of them can stop the heater alone.',
  html: panel('What if something goes wrong?', `<div class="tabs">${FAULTS.map(([n]) => `<button class="btn">${n}</button>`).join('')}</div><svg class="chain" viewBox="0 0 1100 290" role="img" aria-label="Power passes three guards before it reaches the heater">
    <path class="wire" d="M120 145H980"/><path class="flowing" d="M120 145H980"/>
    <g class="end" transform="translate(95 145)"><circle r="58"/><path d="M8-34L-18 6H0L-8 34 20-8H2z" fill="#F5C04A"/><text y="95">Power</text></g>
    ${guard(310, 0, 'Fuse', '<path class="ok" d="M-50 130h100" /><path class="cut" d="M-50 130h36M50 130h-36M-8 118l16 24M8 118l-16 24"/>')}
    ${guard(550, 1, 'Heat switch', '<path class="ok" d="M-50 130h100"/><path class="cut" d="M-50 130h32l44-30M50 130h-22"/>')}
    ${guard(790, 2, 'Code', '<path class="ok" d="M-22 112l-20 18 20 18M22 112l20 18-20 18M8 104l-16 52"/><path class="cut" d="M-28 104h56v52h-56z"/>')}
    <g class="end heat" transform="translate(1005 145)"><circle r="58"/><path d="M-22 24c-14-16 14-26 0-46M2 24c-14-16 14-26 0-46M26 24c-14-16 14-26 0-46" stroke="#fff" stroke-width="7"/><text y="95">Heater</text></g></svg><p class="lead center talk"></p>`),
  setup(el) { const talk = $('.talk', el), c = $('.chain', el); el.reset = () => { c.dataset.fault = ''; $$('.guard', el).forEach((g) => g.classList.remove('open')); $$('.tabs .btn', el).forEach((b) => b.setAttribute('aria-pressed', false)); talk.innerHTML = 'Power must pass <b>three guards</b> to reach the heater. Press a problem to see which one stops it.'; }; choose(el, (i) => { const k = FAULTS[i][1]; c.dataset.fault = k; $$('.guard', el).forEach((g) => g.classList.toggle('open', +g.dataset.g === k)); talk.innerHTML = FAULTS[i][2]; }); },
  enter(el) { el.reset(); stage({ cam: { light: 0.4, dist: 16 } }); } });

// ---------- 11. Results ----------
const skinAt = (run, m) => (m <= 10 ? 36 : run.predicted + (36 - run.predicted) * Math.exp(-(m - 10) / 3.6));
const measured = RUNS.filter((r) => r.skin !== null || r.curve);
const ax = axes({ w: 640, h: 330, x: [0, 40], y: [14, 40], xt: [0, 10, 20, 30, 40], yt: [18, 22, 30, 37], xl: 'Minutes', yl: 'Skin sensor, °C', r: 100 });
let film;
const early = RUNS.map((r) => [r, ax.Y(r.predicted)]);
slide({ id: 'results', sec: 'Results', layout: 'side wider', notes: 'Be honest here. The dashed lines are what our computer model expects, not measurements. Say: the prototype is finished and we are measuring now. When a test is done, its number goes into the file results.js and appears here as a big dot.',
  html: panel(measured.length ? 'Prediction and measurement' : 'What we expect to see', `<div class="row"><span class="badge ${measured.length ? 'done' : ''}">${measured.length === RUNS.length ? 'Tests finished' : 'Testing now'}</span><p class="grow">${measured.length ? 'Dashed lines are our prediction. <b>Big dots are our measurements.</b>' : 'The green band is the target. Our model expects CryoCap to reach it.'}</p></div>
    ${ax.wrap(`<rect x="${ax.X(0)}" y="${ax.Y(22)}" width="${ax.X(40) - ax.X(0)}" height="${ax.Y(18) - ax.Y(22)}" fill="#63C48D" opacity=".38"/><text class="axis" x="${ax.X(1)}" y="${ax.Y(20) + 5}">Target</text><line class="ref" x1="${ax.X(10)}" x2="${ax.X(10)}" y1="${ax.t}" y2="${ax.Y(14)}"/><text class="axis" x="${ax.X(10) + 7}" y="${ax.t + 12}">Pump starts</text>
      <clipPath id="run"><rect x="0" y="0" width="0" height="330"/></clipPath><g clip-path="url(#run)">${RUNS.map((r) => line(Array.from({ length: 81 }, (_, i) => [ax.X(i / 2), ax.Y(skinAt(r, i / 2))]), r.color).replace('class="line"', 'class="line guess"') + (r.curve ? line(r.curve.map(([m, v]) => [ax.X(m), ax.Y(v)]), r.color) : '')).join('')}</g>
      ${early.map(([r, y], i) => `<text class="val" x="${ax.X(40) + 8}" y="${y + 6 + (1 - i) * 9}" style="fill:${r.color};font-size:15px">${r.short}</text>${r.skin !== null ? dot(ax.X(35), ax.Y(r.skin), r.color, `${r.name}: ${r.skin} °C measured`, 10) : ''}`).join('')}`, 'Predicted skin temperature during a 40 minute test')}${playerHTML}<p class="small">Lines: prediction from our heat model, give or take 3 °C. ${measured.length ? 'Dots: average of the last 10 minutes of a test.' : 'Measurements will replace them.'}</p>`),
  setup(el) { const clip = $('#run rect', el); film = player(el, 9, (t, k) => { clip.setAttribute('width', ax.X(40 * k) + 4); if (el.classList.contains('active')) prop('plate').skin = clamp((36 - skinAt(RUNS[0], 40 * k)) / 17); }); },
  space() { film.on ? film.pause() : film.play(); },
  enter(el) { prop('plate').open = 0; stage({ scene: 'plate', labels: [4], cam: { x: 0.1, y: 1.7, dist: 13.2, yaw: 0.6, pitch: 0.24, side: 0.25, light: 0.5 } }); film.reset(); calm ? film.end() : film.play(); }, tick(dt, t, el) { film.tick(dt); } });

// ---------- 12. The end ----------
slide({ id: 'end', sec: 'What is next', layout: 'end', notes: 'Finish with the three steps. Then invite the visitor to scan the code and try the simulator, and ask if they have questions.',
  html: `<div class="finish"><div class="title">${logo('big')}<p>Steady cold, from a pouch and a pump.</p></div><div class="people next">
    ${[['Now', 'Test the prototype', 'Measure it again and again until the numbers agree.', '<path d="M16 7h16M20 7v14L9 40h30L28 21V7" stroke="#fff" stroke-width="3.5"/><path class="a-drop" d="M16 32h16l5 8H11z" fill="#F5C04A"/>'],
       ['Next', 'A full warm head', 'Try the whole cap on a heated model head with real hair.', '<circle cx="24" cy="23" r="13" fill="#A9C4E2"/><path d="M9 21C9 3 39 3 39 21z" fill="#F5C04A"/><path d="M14 42c0-8 20-8 20 0z" fill="#A9C4E2"/>'],
       ['Later', 'With a hospital', 'Doctors and an ethics approval first. Then patients.', '<path d="M8 42V14h32v28z" fill="#A9C4E2"/><path class="a-beat" d="M24 19v14M17 26h14" stroke="#D2493A" stroke-width="6"/><path d="M4 42h40" stroke="#fff" stroke-width="3.5"/>'],
      ].map(([w, h, p, d]) => `<figure><div class="face">${I(d)}</div><figcaption><small>${w}</small><b>${h}</b><span>${p}</span></figcaption></figure>`).join('')}
    <a class="scan" href="/#simulator">${qr}<b>Try the simulator</b><span>${QR_LINK.replace(/^https:\/\/|\/$/g, '')}</span></a></div><p class="thanks"><b>Thank you for listening. Do you have a question?</b></p></div>`,
  enter() { stage({ cam: { light: 0.6, dist: 16 } }); } });
