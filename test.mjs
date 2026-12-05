import { chromium } from 'playwright-core';
const URL = process.argv[2] || 'file:///workspace/handshake_missions/work/campdice/index.html';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const mk = async n => { const c = await b.newContext({ viewport: { width: 420, height: 900 } }); const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', n, e.message)); return p; };
const A = await mk('A'), B = await mk('B'), C = await mk('C');
await A.goto(URL); await A.fill('#nm', 'Ann'); await A.click('#create'); await A.waitForFunction(() => document.getElementById('code').textContent.length === 4); const code = await A.textContent('#code'); console.log('room', code);
const link = URL.split('?')[0] + '?room=' + code;
await B.goto(link); await B.fill('#nm', 'Bo'); await B.click('#join');
await A.waitForFunction(() => document.querySelectorAll('#players .pl').length === 2, null, { timeout: 15000 });
await A.click('#start'); await B.waitForSelector('#banner:has-text("Ann")', { timeout: 15000 });
console.log('B sees:', await B.textContent('#banner'), '| B roll disabled', await B.isDisabled('#roll'));
// A rolls until a bank is possible then banks
await A.click('#roll'); await A.waitForTimeout(1500);
let pot = await A.textContent('#pot'); console.log('A pot', pot.trim(), 'B sees pot', (await B.textContent('#pot')).trim());
await C.goto(link); await C.fill('#nm', 'Cy'); await C.click('#join'); await C.waitForTimeout(2500); console.log('C (late) wait text:', await C.textContent('#wait'), '| players on C', await C.locator('#players .pl').count());
// play turns until someone wins or 14 actions
for (let i = 0; i < 14; i++) { for (const P of [A, B]) { if (await P.isEnabled('#roll')) { await P.click('#roll'); await P.waitForTimeout(1300); if (await P.isEnabled('#bank')) { await P.click('#bank'); await P.waitForTimeout(1300); } } } }
console.log('A banner', await A.textContent('#banner'), '| B banner', await B.textContent('#banner'));
console.log('scores A view', (await A.locator('#players').innerText()).replace(/\n/g, ' '));
console.log('scores B view', (await B.locator('#players').innerText()).replace(/\n/g, ' '));
await A.screenshot({ path: '/tmp/cd-a.png' }); await b.close();
