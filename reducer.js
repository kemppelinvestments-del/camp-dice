// Pure game rules. Every browser replays the same message log through this, so everyone sees the same game.
const GOAL = 50, MAX = 8;
function init() { return { players: [], started: false, turn: 0, pot: 0, last: null, winner: null, log: [] }; }
function reduce(s, m) {
  const cur = s.players[s.turn], name = id => (s.players.find(p => p.id === id) || {}).name;
  const say = t => ({ ...s, log: [...s.log, t].slice(-60) });
  if (m.t === 'join') {
    if (s.started || s.players.length >= MAX || s.players.some(p => p.id === m.p)) return s;
    const n = String(m.n || 'Player').slice(0, 16).trim() || 'Player';
    return { ...say(`${n} joined`), players: m.h ? [{ id: m.p, name: n, score: 0 }, ...s.players] : [...s.players, { id: m.p, name: n, score: 0 }] };
  }
  if (m.t === 'start') { if (s.started || s.players.length < 2 || m.p !== s.players[0].id) return s; return { ...say('Game started. ' + s.players[0].name + ' goes first.'), started: true }; }
  if (!s.started || s.winner || !cur || m.p !== cur.id) return s;
  if (m.t === 'roll') {
    const v = m.v; if (!(v >= 1 && v <= 6)) return s;
    if (v === 1) { const nx = (s.turn + 1) % s.players.length; return { ...say(`${cur.name} rolled a 1 and lost ${s.pot} points. ${s.players[nx].name} is up.`), turn: nx, pot: 0, last: 1 }; }
    return { ...say(`${cur.name} rolled a ${v}`), pot: s.pot + v, last: v };
  }
  if (m.t === 'bank') {
    if (s.pot === 0) return s;
    const players = s.players.map((p, i) => i === s.turn ? { ...p, score: p.score + s.pot } : p), sc = players[s.turn].score;
    if (sc >= GOAL) return { ...say(`${cur.name} banked ${s.pot} and wins with ${sc}!`), players, pot: 0, winner: cur.id, last: null };
    const nx = (s.turn + 1) % s.players.length; return { ...say(`${cur.name} banked ${s.pot} (total ${sc}). ${s.players[nx].name} is up.`), players, turn: nx, pot: 0, last: null };
  }
  return s;
}
if (typeof module !== 'undefined') module.exports = { init, reduce, GOAL, MAX };
