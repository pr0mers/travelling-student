// Score codes. The game makes one, the scoreboard reads it.
// 7 letters hold the length of the tour (in km), the time (in 0.1 s) and a check number,
// so the board notices when somebody types a letter wrong.

const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no I, O, 0 or 1, they look alike

function checkNumber(km, time) {
  let h = km * 7919 + time * 104729 + 20126;
  h = ((h ^ (h >>> 13)) * 48271) >>> 0;
  return (h ^ (h >>> 9)) & 511;
}

function makeCode(km, seconds) {
  const a = Math.min(8191, Math.round(km));
  const b = Math.min(8191, Math.round(seconds * 10));
  let value = (((BigInt(a) << 13n) | BigInt(b)) << 9n) | BigInt(checkNumber(a, b));
  let code = "";
  for (let i = 0; i < 7; i++) {
    code = LETTERS[Number(value & 31n)] + code;
    value >>= 5n;
  }
  return code.slice(0, 3) + "-" + code.slice(3);
}

// gives null when the code is wrong
function readCode(text) {
  const code = text.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (code.length !== 7) return null;
  let value = 0n;
  for (const letter of code) {
    const i = LETTERS.indexOf(letter);
    if (i < 0) return null;
    value = (value << 5n) | BigInt(i);
  }
  const check = Number(value & 511n);
  const b = Number((value >> 9n) & 8191n);
  const a = Number(value >> 22n);
  if (check !== checkNumber(a, b)) return null;
  return { code, km: a, seconds: b / 10 };
}
