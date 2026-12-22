export function initChess() {
  const CHESS_ESM_URL = 'https://cdn.jsdelivr.net/npm/chess.js@1.1.0/+esm';
  const tabMsBtn = document.getElementById('tabMsBtn');
  const tabChessBtn = document.getElementById('tabChessBtn');
  const msPane = document.getElementById('msPane');
  const chessPane = document.getElementById('chessPane');
  const msReadout = document.getElementById('msReadout');
  const chessReadout = document.getElementById('chessReadout');
  const boardEl = document.getElementById('chessBoard');
  const promoEl = document.getElementById('chessPromo');
  const newBtn = document.getElementById('chessNewBtn');
  const flipBtn = document.getElementById('chessFlipBtn');
  const undoBtn = document.getElementById('chessUndoBtn');
  const eloBtn = document.getElementById('chessEloBtn');
  const metaEl = document.getElementById('chessMeta');
  if (!tabMsBtn || !tabChessBtn || !boardEl) return;

  const MERIDA_BASE = 'https://cdn.jsdelivr.net/gh/lichess-org/lila@master/public/piece/merida/';
  function pieceHtml(color, type) {
    const src = MERIDA_BASE + color + type.toUpperCase() + '.svg';
    return '<img class="chess-piece is-' + color + '" src="' + src + '" alt="" draggable="false">';
  }

  const WORKER_SRC = [
    "const VAL = [0, 100, 320, 330, 500, 900, 20000];",
    "const MATE = 100000, MAX_PLY = 64;",
    "const PST = [null,",
    "  [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5, 0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],",
    "  [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],",
    "  [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],",
    "  [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],",
    "  [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],",
    "  [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20]",
    "];",
    "const KEG = [-50,-40,-30,-20,-20,-30,-40,-50, -30,-20,-10,0,0,-10,-20,-30, -30,-10,20,30,30,20,-10,-30, -30,-10,30,40,40,30,-10,-30, -30,-10,30,40,40,30,-10,-30, -30,-10,20,30,30,20,-10,-30, -30,-30,0,0,0,0,-30,-30, -50,-30,-30,-30,-30,-30,-30,-50];",
    "const N_OFF = [-33,-31,-18,-14,14,18,31,33], K_OFF = [-17,-16,-15,-1,1,15,16,17];",
    "const B_OFF = [-17,-15,15,17], R_OFF = [-16,-1,1,16];",
    "const SLIDE_OFF = [null, null, N_OFF, B_OFF, R_OFF, K_OFF, K_OFF];",
    "const CASTLE_MASK = new Uint8Array(128).fill(15);",
    "CASTLE_MASK[0x00] = 7; CASTLE_MASK[0x04] = 3; CASTLE_MASK[0x07] = 11;",
    "CASTLE_MASK[0x70] = 13; CASTLE_MASK[0x74] = 12; CASTLE_MASK[0x77] = 14;",
    "let _rng = 0x9e3779b9;",
    "const rand32 = () => { _rng ^= _rng << 13; _rng ^= _rng >>> 17; _rng ^= _rng << 5; return _rng | 0; };",
    "const ZP_LO = new Int32Array(13 * 128), ZP_HI = new Int32Array(13 * 128);",
    "for (let i = 0; i < ZP_LO.length; i++) { ZP_LO[i] = rand32(); ZP_HI[i] = rand32(); }",
    "const Z_SIDE_LO = rand32(), Z_SIDE_HI = rand32();",
    "const ZC_LO = new Int32Array(16), ZC_HI = new Int32Array(16);",
    "for (let i = 0; i < 16; i++) { ZC_LO[i] = rand32(); ZC_HI[i] = rand32(); }",
    "const ZE_LO = new Int32Array(8), ZE_HI = new Int32Array(8);",
    "for (let i = 0; i < 8; i++) { ZE_LO[i] = rand32(); ZE_HI[i] = rand32(); }",
    "const TT_SIZE = 1 << 18, TT_MASK = TT_SIZE - 1;",
    "const ttKey = new Int32Array(TT_SIZE), ttMove = new Int32Array(TT_SIZE);",
    "const ttScore = new Int32Array(TT_SIZE), ttDepth = new Int8Array(TT_SIZE), ttFlag = new Uint8Array(TT_SIZE);",
    "const killer1 = new Int32Array(MAX_PLY), killer2 = new Int32Array(MAX_PLY);",
    "const moveBuf = new Int32Array(MAX_PLY * 256), scoreBuf = new Int32Array(MAX_PLY * 256);",
    "const uCastle = new Uint8Array(MAX_PLY), uEp = new Int16Array(MAX_PLY), uHalf = new Uint8Array(MAX_PLY);",
    "const uHashLo = new Int32Array(MAX_PLY), uHashHi = new Int32Array(MAX_PLY);",
    "const repLo = new Int32Array(MAX_PLY), repHi = new Int32Array(MAX_PLY);",
    "const board = new Int8Array(128);",
    "let side = 1, castle = 0, ep = -1, halfmove = 0, wk = 0, bk = 0, hashLo = 0, hashHi = 0;",
    "let nodes = 0, deadline = 0, stopped = false;",
    "const PCHARS = { p:1, n:2, b:3, r:4, q:5, k:6, P:1, N:2, B:3, R:4, Q:5, K:6 };",
    "const PROMO_CHARS = ['', '', 'n', 'b', 'r', 'q'];",
    "const sqName = (sq) => 'abcdefgh'[sq & 7] + (8 - (sq >> 4));",
    "function loadFen(fen) {",
    "  board.fill(0); hashLo = 0; hashHi = 0; wk = 0; bk = 0;",
    "  const parts = fen.split(' ');",
    "  const rows = parts[0].split('/');",
    "  for (let r = 0; r < 8; r++) {",
    "    let c = 0;",
    "    for (let i = 0; i < rows[r].length; i++) {",
    "      const ch = rows[r][i];",
    "      if (ch >= '1' && ch <= '8') { c += ch.charCodeAt(0) - 48; continue; }",
    "      const sq = (r << 4) | c;",
    "      const p = ch <= 'Z' ? PCHARS[ch] : -PCHARS[ch];",
    "      board[sq] = p;",
    "      if (p === 6) wk = sq; else if (p === -6) bk = sq;",
    "      const zi = (p + 6) * 128 + sq;",
    "      hashLo ^= ZP_LO[zi]; hashHi ^= ZP_HI[zi];",
    "      c++;",
    "    }",
    "  }",
    "  side = parts[1] === 'b' ? -1 : 1;",
    "  if (side === -1) { hashLo ^= Z_SIDE_LO; hashHi ^= Z_SIDE_HI; }",
    "  castle = 0;",
    "  const cs = parts[2] || '-';",
    "  if (cs.includes('K')) castle |= 1; if (cs.includes('Q')) castle |= 2;",
    "  if (cs.includes('k')) castle |= 4; if (cs.includes('q')) castle |= 8;",
    "  hashLo ^= ZC_LO[castle]; hashHi ^= ZC_HI[castle];",
    "  const es = parts[3] || '-';",
    "  ep = es !== '-' ? ((8 - (es.charCodeAt(1) - 48)) << 4) | (es.charCodeAt(0) - 97) : -1;",
    "  if (ep !== -1) { hashLo ^= ZE_LO[ep & 7]; hashHi ^= ZE_HI[ep & 7]; }",
    "  halfmove = Number(parts[4]) || 0;",
    "}",
    "function isAttacked(sq, by) {",
    "  const pDir = by === 1 ? 16 : -16;",
    "  if (!((sq + pDir - 1) & 0x88) && board[sq + pDir - 1] === by) return true;",
    "  if (!((sq + pDir + 1) & 0x88) && board[sq + pDir + 1] === by) return true;",
    "  for (let i = 0; i < 8; i++) {",
    "    const nsq = sq + N_OFF[i];",
    "    if (!(nsq & 0x88) && board[nsq] === by * 2) return true;",
    "    const ksq = sq + K_OFF[i];",
    "    if (!(ksq & 0x88) && board[ksq] === by * 6) return true;",
    "  }",
    "  for (let i = 0; i < 4; i++) {",
    "    const d = B_OFF[i];",
    "    for (let s = sq + d; !(s & 0x88); s += d) {",
    "      const p = board[s];",
    "      if (p) { if (p === by * 3 || p === by * 5) return true; break; }",
    "    }",
    "    const o = R_OFF[i];",
    "    for (let s = sq + o; !(s & 0x88); s += o) {",
    "      const p = board[s];",
    "      if (p) { if (p === by * 4 || p === by * 5) return true; break; }",
    "    }",
    "  }",
    "  return false;",
    "}",
    "function genMoves(ply, capsOnly) {",
    "  let count = 0;",
    "  const base = ply << 8, us = side, them = -side;",
    "  const pDir = us === 1 ? -16 : 16, startRank = us === 1 ? 6 : 1, promoRank = us === 1 ? 0 : 7;",
    "  for (let r = 0; r < 8; r++) {",
    "    for (let c = 0; c < 8; c++) {",
    "      const sq = (r << 4) | c, p = board[sq];",
    "      if (p * us <= 0) continue;",
    "      const pt = p > 0 ? p : -p;",
    "      if (pt === 1) {",
    "        const to1 = sq + pDir;",
    "        if (!(to1 & 0x88) && !board[to1]) {",
    "          if ((to1 >> 4) === promoRank) {",
    "            for (let pr = 5; pr >= 2; pr--) moveBuf[base + count++] = sq | (to1 << 7) | (pr << 14);",
    "          } else if (!capsOnly) {",
    "            moveBuf[base + count++] = sq | (to1 << 7);",
    "            if (r === startRank) {",
    "              const to2 = to1 + pDir;",
    "              if (!board[to2]) moveBuf[base + count++] = sq | (to2 << 7) | (4 << 20);",
    "            }",
    "          }",
    "        }",
    "        for (let k = -1; k <= 1; k += 2) {",
    "          const capSq = to1 + k;",
    "          if (capSq & 0x88) continue;",
    "          const target = board[capSq];",
    "          if (target * them > 0) {",
    "            const cpt = target > 0 ? target : -target;",
    "            if ((capSq >> 4) === promoRank) {",
    "              for (let pr = 5; pr >= 2; pr--) moveBuf[base + count++] = sq | (capSq << 7) | (pr << 14) | (cpt << 17);",
    "            } else {",
    "              moveBuf[base + count++] = sq | (capSq << 7) | (cpt << 17);",
    "            }",
    "          } else if (capSq === ep) {",
    "            moveBuf[base + count++] = sq | (capSq << 7) | (1 << 17) | (1 << 20);",
    "          }",
    "        }",
    "      } else if (pt === 2 || pt === 6) {",
    "        const offs = SLIDE_OFF[pt];",
    "        for (let i = 0; i < 8; i++) {",
    "          const to = sq + offs[i];",
    "          if (to & 0x88) continue;",
    "          const target = board[to];",
    "          if (target * us > 0) continue;",
    "          if (target) moveBuf[base + count++] = sq | (to << 7) | ((target > 0 ? target : -target) << 17);",
    "          else if (!capsOnly) moveBuf[base + count++] = sq | (to << 7);",
    "        }",
    "        if (pt === 6 && !capsOnly) {",
    "          if (us === 1 && sq === 0x74) {",
    "            if ((castle & 1) && !board[0x75] && !board[0x76] && board[0x77] === 4 && !isAttacked(0x74, -1) && !isAttacked(0x75, -1) && !isAttacked(0x76, -1)) moveBuf[base + count++] = 0x74 | (0x76 << 7) | (2 << 20);",
    "            if ((castle & 2) && !board[0x73] && !board[0x72] && !board[0x71] && board[0x70] === 4 && !isAttacked(0x74, -1) && !isAttacked(0x73, -1) && !isAttacked(0x72, -1)) moveBuf[base + count++] = 0x74 | (0x72 << 7) | (2 << 20);",
    "          } else if (us === -1 && sq === 0x04) {",
    "            if ((castle & 4) && !board[0x05] && !board[0x06] && board[0x07] === -4 && !isAttacked(0x04, 1) && !isAttacked(0x05, 1) && !isAttacked(0x06, 1)) moveBuf[base + count++] = 0x04 | (0x06 << 7) | (2 << 20);",
    "            if ((castle & 8) && !board[0x03] && !board[0x02] && !board[0x01] && board[0x00] === -4 && !isAttacked(0x04, 1) && !isAttacked(0x03, 1) && !isAttacked(0x02, 1)) moveBuf[base + count++] = 0x04 | (0x02 << 7) | (2 << 20);",
    "          }",
    "        }",
    "      } else {",
    "        const offs = SLIDE_OFF[pt];",
    "        for (let i = 0; i < offs.length; i++) {",
    "          const d = offs[i];",
    "          for (let to = sq + d; !(to & 0x88); to += d) {",
    "            const target = board[to];",
    "            if (target * us > 0) break;",
    "            if (target) { moveBuf[base + count++] = sq | (to << 7) | ((target > 0 ? target : -target) << 17); break; }",
    "            if (!capsOnly) moveBuf[base + count++] = sq | (to << 7);",
    "          }",
    "        }",
    "      }",
    "    }",
    "  }",
    "  return count;",
    "}",
    "function togglePiece(sq, p) {",
    "  const zi = (p + 6) * 128 + sq;",
    "  hashLo ^= ZP_LO[zi]; hashHi ^= ZP_HI[zi];",
    "}",
    "function makeMove(m, ply) {",
    "  uCastle[ply] = castle; uEp[ply] = ep; uHalf[ply] = halfmove; uHashLo[ply] = hashLo; uHashHi[ply] = hashHi;",
    "  const from = m & 0x7f, to = (m >> 7) & 0x7f, promo = (m >> 14) & 7, cap = (m >> 17) & 7, flags = (m >> 20) & 7;",
    "  const p = board[from], pt = p > 0 ? p : -p;",
    "  if (ep !== -1) { hashLo ^= ZE_LO[ep & 7]; hashHi ^= ZE_HI[ep & 7]; }",
    "  hashLo ^= ZC_LO[castle]; hashHi ^= ZC_HI[castle];",
    "  togglePiece(from, p);",
    "  if (flags === 1) {",
    "    const epCapSq = to + (side === 1 ? 16 : -16);",
    "    togglePiece(epCapSq, board[epCapSq]); board[epCapSq] = 0;",
    "  } else if (cap) {",
    "    togglePiece(to, board[to]);",
    "  }",
    "  const placed = promo ? side * promo : p;",
    "  board[from] = 0; board[to] = placed; togglePiece(to, placed);",
    "  if (pt === 6) { if (side === 1) wk = to; else bk = to; }",
    "  if (flags === 2) {",
    "    const rf = to > from ? from + 3 : from - 4, rt = to > from ? from + 1 : from - 1, rp = board[rf];",
    "    togglePiece(rf, rp); togglePiece(rt, rp); board[rf] = 0; board[rt] = rp;",
    "  }",
    "  castle &= CASTLE_MASK[from] & CASTLE_MASK[to];",
    "  hashLo ^= ZC_LO[castle]; hashHi ^= ZC_HI[castle];",
    "  ep = flags === 4 ? (from + to) >> 1 : -1;",
    "  if (ep !== -1) { hashLo ^= ZE_LO[ep & 7]; hashHi ^= ZE_HI[ep & 7]; }",
    "  halfmove = (pt === 1 || cap) ? 0 : halfmove + 1;",
    "  side = -side; hashLo ^= Z_SIDE_LO; hashHi ^= Z_SIDE_HI;",
    "  if (isAttacked(side === -1 ? wk : bk, side)) { unmakeMove(m, ply); return false; }",
    "  return true;",
    "}",
    "function unmakeMove(m, ply) {",
    "  side = -side;",
    "  const from = m & 0x7f, to = (m >> 7) & 0x7f, promo = (m >> 14) & 7, cap = (m >> 17) & 7, flags = (m >> 20) & 7;",
    "  const moved = promo ? side : board[to];",
    "  if ((moved > 0 ? moved : -moved) === 6) { if (side === 1) wk = from; else bk = from; }",
    "  board[from] = moved;",
    "  if (flags === 1) { board[to] = 0; board[to + (side === 1 ? 16 : -16)] = -side; }",
    "  else board[to] = cap ? -side * cap : 0;",
    "  if (flags === 2) { const rf = to > from ? from + 3 : from - 4, rt = to > from ? from + 1 : from - 1; board[rf] = board[rt]; board[rt] = 0; }",
    "  castle = uCastle[ply]; ep = uEp[ply]; halfmove = uHalf[ply]; hashLo = uHashLo[ply]; hashHi = uHashHi[ply];",
    "}",
    "function evalBoard() {",
    "  let score = 0, phase = 0, wB = 0, bB = 0;",
    "  for (let r = 0; r < 8; r++) {",
    "    for (let c = 0; c < 8; c++) {",
    "      const p = board[(r << 4) | c];",
    "      if (!p) continue;",
    "      const pt = p > 0 ? p : -p, sq64 = p > 0 ? (r << 3) | c : ((r ^ 7) << 3) | c;",
    "      if (pt !== 6) {",
    "        const v = VAL[pt] + PST[pt][sq64];",
    "        score += p > 0 ? v : -v;",
    "        if (pt > 1) phase += VAL[pt];",
    "        if (pt === 3) { if (p > 0) wB++; else bB++; }",
    "      }",
    "    }",
    "  }",
    "  const wk64 = ((wk >> 4) << 3) | (wk & 7), bk64 = (((bk >> 4) ^ 7) << 3) | (bk & 7);",
    "  const kTbl = phase <= 2600 ? KEG : PST[6];",
    "  score += kTbl[wk64] - kTbl[bk64];",
    "  if (wB >= 2) score += 25; if (bB >= 2) score -= 25;",
    "  return side === 1 ? score : -score;",
    "}",
    "function scoreMoves(ply, count, ttM) {",
    "  const base = ply << 8, k1 = killer1[ply], k2 = killer2[ply];",
    "  for (let i = 0; i < count; i++) {",
    "    const m = moveBuf[base + i];",
    "    if (m === ttM) { scoreBuf[base + i] = 2000000; continue; }",
    "    const cap = (m >> 17) & 7, promo = (m >> 14) & 7, from = m & 0x7f;",
    "    const p = board[from], pt = p > 0 ? p : -p;",
    "    if (cap) scoreBuf[base + i] = 1000000 + 10 * VAL[cap] - VAL[pt];",
    "    else if (promo) scoreBuf[base + i] = 900000 + VAL[promo];",
    "    else if (m === k1) scoreBuf[base + i] = 800000;",
    "    else if (m === k2) scoreBuf[base + i] = 700000;",
    "    else if (pt < 6) {",
    "      const to = (m >> 7) & 0x7f, tbl = PST[pt];",
    "      const f64 = p > 0 ? ((from >> 4) << 3) | (from & 7) : (((from >> 4) ^ 7) << 3) | (from & 7);",
    "      const t64 = p > 0 ? ((to >> 4) << 3) | (to & 7) : (((to >> 4) ^ 7) << 3) | (to & 7);",
    "      scoreBuf[base + i] = tbl[t64] - tbl[f64];",
    "    } else scoreBuf[base + i] = 0;",
    "  }",
    "}",
    "function pickMove(base, idx, count) {",
    "  let bestI = idx, bestS = scoreBuf[base + idx];",
    "  for (let j = idx + 1; j < count; j++) {",
    "    if (scoreBuf[base + j] > bestS) { bestS = scoreBuf[base + j]; bestI = j; }",
    "  }",
    "  if (bestI !== idx) {",
    "    const tm = moveBuf[base + idx], ts = scoreBuf[base + idx];",
    "    moveBuf[base + idx] = moveBuf[base + bestI]; scoreBuf[base + idx] = bestS;",
    "    moveBuf[base + bestI] = tm; scoreBuf[base + bestI] = ts;",
    "  }",
    "  return moveBuf[base + idx];",
    "}",
    "function qsearch(alpha, beta, ply, qply) {",
    "  if ((++nodes & 1023) === 0 && performance.now() >= deadline) { stopped = true; return 0; }",
    "  const stand = evalBoard();",
    "  if (stand >= beta) return beta;",
    "  if (stand > alpha) alpha = stand;",
    "  if (qply >= 8 || ply >= MAX_PLY - 1) return alpha;",
    "  const count = genMoves(ply, true), base = ply << 8;",
    "  scoreMoves(ply, count, 0);",
    "  for (let i = 0; i < count; i++) {",
    "    const m = pickMove(base, i, count), cap = (m >> 17) & 7, promo = (m >> 14) & 7;",
    "    if (stand + VAL[cap] + (promo ? VAL[promo] - 100 : 0) + 200 < alpha) continue;",
    "    if (!makeMove(m, ply)) continue;",
    "    const sc = -qsearch(-beta, -alpha, ply + 1, qply + 1);",
    "    unmakeMove(m, ply);",
    "    if (stopped) return 0;",
    "    if (sc >= beta) return beta;",
    "    if (sc > alpha) alpha = sc;",
    "  }",
    "  return alpha;",
    "}",
    "function negamax(depth, alpha, beta, ply) {",
    "  if ((++nodes & 1023) === 0 && performance.now() >= deadline) { stopped = true; return 0; }",
    "  if (ply > 0) {",
    "    if (halfmove >= 100) return 0;",
    "    for (let i = ply - 2; i >= 0; i -= 2) { if (repLo[i] === hashLo && repHi[i] === hashHi) return 0; }",
    "  }",
    "  const inCheck = isAttacked(side === 1 ? wk : bk, -side);",
    "  if (inCheck && depth < 12 && ply < MAX_PLY - 2) depth++;",
    "  if (depth <= 0) return qsearch(alpha, beta, ply, 0);",
    "  if (ply >= MAX_PLY - 1) return evalBoard();",
    "  const ttIdx = hashLo & TT_MASK, alphaOrig = alpha;",
    "  let ttM = 0;",
    "  if (ttFlag[ttIdx] && ttKey[ttIdx] === hashHi) {",
    "    ttM = ttMove[ttIdx];",
    "    if (ttDepth[ttIdx] >= depth) {",
    "      let sc = ttScore[ttIdx];",
    "      if (sc > MATE - 128) sc -= ply; else if (sc < -MATE + 128) sc += ply;",
    "      const f = ttFlag[ttIdx];",
    "      if (f === 1) return sc;",
    "      if (f === 2 && sc > alpha) alpha = sc;",
    "      else if (f === 3 && sc < beta) beta = sc;",
    "      if (alpha >= beta) return sc;",
    "    }",
    "  }",
    "  repLo[ply] = hashLo; repHi[ply] = hashHi;",
    "  const count = genMoves(ply, false), base = ply << 8;",
    "  scoreMoves(ply, count, ttM);",
    "  let legal = 0, best = -Infinity, bestM = 0;",
    "  for (let i = 0; i < count; i++) {",
    "    const m = pickMove(base, i, count);",
    "    if (!makeMove(m, ply)) continue;",
    "    legal++;",
    "    const sc = -negamax(depth - 1, -beta, -alpha, ply + 1);",
    "    unmakeMove(m, ply);",
    "    if (stopped) return 0;",
    "    if (sc > best) { best = sc; bestM = m; }",
    "    if (sc > alpha) alpha = sc;",
    "    if (alpha >= beta) {",
    "      if (!((m >> 17) & 7) && !((m >> 14) & 7) && m !== killer1[ply]) { killer2[ply] = killer1[ply]; killer1[ply] = m; }",
    "      break;",
    "    }",
    "  }",
    "  if (!legal) return inCheck ? -MATE + ply : 0;",
    "  ttKey[ttIdx] = hashHi; ttMove[ttIdx] = bestM; ttDepth[ttIdx] = depth;",
    "  ttScore[ttIdx] = best > MATE - 128 ? best + ply : (best < -MATE + 128 ? best - ply : best);",
    "  ttFlag[ttIdx] = best <= alphaOrig ? 3 : (best >= beta ? 2 : 1);",
    "  return best;",
    "}",
    "self.onmessage = (e) => {",
    "  const { reqId, fen, maxDepth = 10, budgetMs = 400, noise = 0 } = e.data;",
    "  const t0 = performance.now(); deadline = t0 + budgetMs; nodes = 0; stopped = false;",
    "  killer1.fill(0); killer2.fill(0);",
    "  loadFen(fen);",
    "  const count = genMoves(0, false), legalMoves = [];",
    "  for (let i = 0; i < count; i++) {",
    "    const m = moveBuf[i];",
    "    if (makeMove(m, 0)) { legalMoves.push(m); unmakeMove(m, 0); }",
    "  }",
    "  if (!legalMoves.length) { self.postMessage({ reqId, move: null, depth: 0, score: 0, nodes: 0, ms: 0 }); return; }",
    "  let bestMove = legalMoves[0], bestScore = 0, completed = 0;",
    "  for (let d = 1; d <= maxDepth; d++) {",
    "    for (let i = 0; i < legalMoves.length; i++) moveBuf[i] = legalMoves[i];",
    "    scoreMoves(0, legalMoves.length, bestMove);",
    "    let alpha = -Infinity, beta = Infinity, curBest = legalMoves[0], curScore = -Infinity, curPick = -Infinity;",
    "    repLo[0] = hashLo; repHi[0] = hashHi;",
    "    for (let i = 0; i < legalMoves.length; i++) {",
    "      const m = pickMove(0, i, legalMoves.length);",
    "      makeMove(m, 0);",
    "      const sc = -negamax(d - 1, -beta, -alpha, 1);",
    "      unmakeMove(m, 0);",
    "      if (stopped && d > 1) break;",
    "      const pickSc = (noise > 0 && Math.abs(sc) < MATE - 128) ? sc + Math.round((Math.random() - 0.5) * 2 * noise) : sc;",
    "      if (pickSc > curPick) { curPick = pickSc; curScore = sc; curBest = m; }",
    "      if (noise === 0 && sc > alpha) alpha = sc;",
    "    }",
    "    if (stopped && d > 1) break;",
    "    bestMove = curBest; bestScore = curScore; completed = d;",
    "    if (Math.abs(bestScore) >= MATE - 64 || performance.now() >= deadline) break;",
    "  }",
    "  const pr = (bestMove >> 14) & 7;",
    "  self.postMessage({ reqId, move: { from: sqName(bestMove & 0x7f), to: sqName((bestMove >> 7) & 0x7f), promotion: pr ? PROMO_CHARS[pr] : undefined }, depth: completed, score: bestScore, nodes, ms: Math.round(performance.now() - t0) });",
    "};"
  ].join('\n');

  let ChessCtor = null;
  let loadPromise = null;
  let game = null;
  let worker = null;
  let playerColor = 'w';
  let selectedSq = null;
  let legalTargets = [];
  let lastMove = null;
  let promoPending = null;
  let aiThinking = false;
  let activeReqId = 0;
  let sqButtons = null;
  let aiElo = 1200;

  function switchTab(mode) {
    const isChess = mode === 'chess';
    if (isChess) {
      const msSolveBtn = document.getElementById('msSolveBtn');
      if (msSolveBtn && msSolveBtn.getAttribute('aria-pressed') === 'true') msSolveBtn.click();
    }
    tabMsBtn.classList.toggle('is-active', !isChess);
    tabMsBtn.setAttribute('aria-selected', String(!isChess));
    tabChessBtn.classList.toggle('is-active', isChess);
    tabChessBtn.setAttribute('aria-selected', String(isChess));
    if (msPane) msPane.hidden = isChess;
    if (chessPane) chessPane.hidden = !isChess;
    if (msReadout) msReadout.hidden = isChess;
    if (chessReadout) chessReadout.hidden = !isChess;
    if (isChess) ensureChessLoaded();
  }

  tabMsBtn.addEventListener('click', function () { switchTab('ms'); });
  tabChessBtn.addEventListener('click', function () { switchTab('chess'); });

  function buildBoardDom() {
    if (sqButtons) return;
    sqButtons = [];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 64; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chess-sq';
      btn.setAttribute('role', 'gridcell');
      sqButtons.push(btn);
      frag.appendChild(btn);
    }
    boardEl.appendChild(frag);
    boardEl.addEventListener('click', function (e) {
      const btn = e.target.closest('.chess-sq');
      if (!btn || !game) return;
      handleSquareClick(btn.getAttribute('data-sq'));
    });
  }

  function ensureChessLoaded() {
    if (game) { renderBoard(); return; }
    if (loadPromise) return;
    buildBoardDom();
    if (chessReadout) chessReadout.textContent = 'LOADING ENGINE...';
    loadPromise = import(CHESS_ESM_URL)
      .then(function (mod) {
        ChessCtor = mod.Chess;
        game = new ChessCtor();
        const blobUrl = URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' }));
        worker = new Worker(blobUrl);
        URL.revokeObjectURL(blobUrl);
        worker.onerror = function () {
          aiThinking = false;
          if (chessReadout) chessReadout.textContent = 'AI ERROR \u2022 TRY NEW GAME';
        };
        worker.onmessage = function (e) {
          const msg = e.data;
          if (!msg || msg.reqId !== activeReqId || !game) return;
          aiThinking = false;
          if (msg.move) {
            const res = game.move(msg.move);
            if (res) lastMove = { from: res.from, to: res.to };
          }
          if (metaEl) {
            const wScore = playerColor === 'w' ? -msg.score : msg.score;
            const evalStr = Math.abs(wScore) >= 99000
              ? (wScore > 0 ? '+M' : '-M')
              : ((wScore >= 0 ? '+' : '') + (wScore / 100).toFixed(1));
            metaEl.textContent = 'D' + msg.depth + ' \u2022 ' + msg.ms + 'MS \u2022 EVAL ' + evalStr;
          }
          renderBoard();
        };
        renderBoard();
      })
      .catch(function () {
        loadPromise = null;
        if (chessReadout) chessReadout.textContent = 'FAILED TO LOAD ENGINE';
      });
  }

  function updateStatus() {
    if (!game || !chessReadout) return;
    const turn = game.turn();
    if (game.isCheckmate()) {
      chessReadout.textContent = turn === playerColor ? 'CHECKMATE \u2022 AI WINS' : 'CHECKMATE \u2022 YOU WIN';
    } else if (game.isStalemate()) {
      chessReadout.textContent = 'STALEMATE \u2022 DRAW';
    } else if (game.isDraw()) {
      chessReadout.textContent = 'DRAW \u2022 GAME OVER';
    } else if (aiThinking) {
      chessReadout.textContent = 'AI THINKING...';
    } else {
      const side = turn === 'w' ? 'WHITE' : 'BLACK';
      chessReadout.textContent = (game.inCheck() ? 'CHECK \u2022 ' : '') + side + ' TO MOVE';
    }
  }

  function renderBoard() {
    if (!game || !sqButtons) return;
    const board = game.board();
    const inCheck = game.inCheck();
    const turn = game.turn();
    const legalSet = Object.create(null);
    legalTargets.forEach(function (m) { legalSet[m.to] = m; });

    for (let i = 0; i < 64; i++) {
      const vr = Math.floor(i / 8);
      const vc = i % 8;
      const r = playerColor === 'w' ? vr : 7 - vr;
      const c = playerColor === 'w' ? vc : 7 - vc;
      const sqName = 'abcdefgh'[c] + (8 - r);
      const piece = board[r][c];
      const btn = sqButtons[i];

      let cls = 'chess-sq' + ((r + c) % 2 === 1 ? ' is-dark' : '');
      if (lastMove && (lastMove.from === sqName || lastMove.to === sqName)) cls += ' is-last';
      if (selectedSq === sqName) cls += ' is-selected';
      if (inCheck && piece && piece.type === 'k' && piece.color === turn) cls += ' is-check';
      if (legalSet[sqName]) {
        cls += ' is-legal';
        if (piece || legalSet[sqName].captured) cls += ' is-capture';
      }

      if (btn.className !== cls) btn.className = cls;
      btn.setAttribute('data-sq', sqName);
      btn.setAttribute('aria-label', sqName + (piece ? ' ' + (piece.color === 'w' ? 'white ' : 'black ') + piece.type : ''));
      const nextKey = piece ? piece.color + piece.type : '';
      if (btn._pieceKey !== nextKey) {
        btn._pieceKey = nextKey;
        btn.innerHTML = piece ? pieceHtml(piece.color, piece.type) : '';
      }
    }
    updateStatus();
  }

  function openPromo(moves) {
    promoPending = moves;
    promoEl.innerHTML = '';
    ['q', 'r', 'b', 'n'].forEach(function (pt) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chess-promo-btn';
      btn.setAttribute('aria-label', 'Promote to ' + pt.toUpperCase());
      btn.innerHTML = pieceHtml(playerColor, pt);
      btn.addEventListener('click', function () {
        const chosen = promoPending.find(function (m) { return m.promotion === pt; });
        closePromo();
        if (chosen) commitPlayerMove(chosen);
      });
      promoEl.appendChild(btn);
    });
    promoEl.hidden = false;
  }

  function closePromo() {
    promoPending = null;
    promoEl.hidden = true;
    promoEl.innerHTML = '';
  }

  function requestAiMove() {
    if (!game || !worker || game.isGameOver() || game.turn() === playerColor) return;
    aiThinking = true;
    updateStatus();
    const cfg = aiElo === 1200
      ? { maxDepth: 2, budgetMs: 80, noise: 65 }
      : { maxDepth: 10, budgetMs: 400, noise: 0 };
    worker.postMessage({ reqId: ++activeReqId, fen: game.fen(), maxDepth: cfg.maxDepth, budgetMs: cfg.budgetMs, noise: cfg.noise });
  }

  function commitPlayerMove(moveObj) {
    const res = game.move({ from: moveObj.from, to: moveObj.to, promotion: moveObj.promotion });
    if (!res) return;
    lastMove = { from: res.from, to: res.to };
    selectedSq = null;
    legalTargets = [];
    renderBoard();
    if (!game.isGameOver()) requestAiMove();
  }

  function handleSquareClick(sq) {
    if (!game || aiThinking || promoPending || game.isGameOver() || game.turn() !== playerColor) return;
    const matching = legalTargets.filter(function (m) { return m.to === sq; });
    if (matching.length) {
      if (matching.some(function (m) { return m.promotion; })) {
        openPromo(matching);
      } else {
        commitPlayerMove(matching[0]);
      }
      return;
    }
    const piece = game.get(sq);
    if (piece && piece.color === playerColor) {
      if (selectedSq === sq) {
        selectedSq = null;
        legalTargets = [];
      } else {
        selectedSq = sq;
        legalTargets = game.moves({ square: sq, verbose: true });
      }
    } else {
      selectedSq = null;
      legalTargets = [];
    }
    renderBoard();
  }

  function syncLastMoveFromHistory() {
    const hist = game.history({ verbose: true });
    const tail = hist.length ? hist[hist.length - 1] : null;
    lastMove = tail ? { from: tail.from, to: tail.to } : null;
  }

  newBtn.addEventListener('click', function () {
    if (!game) return;
    ++activeReqId;
    aiThinking = false;
    closePromo();
    game.reset();
    selectedSq = null;
    legalTargets = [];
    lastMove = null;
    if (metaEl) metaEl.textContent = 'CLICK TO MOVE \u2022 ' + aiElo + ' ELO';
    renderBoard();
    if (playerColor === 'b') requestAiMove();
  });

  flipBtn.addEventListener('click', function () {
    if (!game) return;
    ++activeReqId;
    aiThinking = false;
    closePromo();
    playerColor = playerColor === 'w' ? 'b' : 'w';
    flipBtn.textContent = 'SIDE: ' + (playerColor === 'w' ? 'WHITE' : 'BLACK');
    selectedSq = null;
    legalTargets = [];
    renderBoard();
    if (!game.isGameOver() && game.turn() !== playerColor) requestAiMove();
  });

  undoBtn.addEventListener('click', function () {
    if (!game) return;
    ++activeReqId;
    closePromo();
    if (aiThinking || game.turn() !== playerColor) {
      aiThinking = false;
      game.undo();
    } else if (game.history().length >= 2) {
      game.undo();
      game.undo();
    }
    selectedSq = null;
    legalTargets = [];
    syncLastMoveFromHistory();
    renderBoard();
  });

  if (eloBtn) {
    eloBtn.addEventListener('click', function () {
      aiElo = aiElo === 1200 ? 1700 : 1200;
      eloBtn.textContent = 'ELO: ' + aiElo;
      if (!aiThinking && metaEl) metaEl.textContent = 'CLICK TO MOVE \u2022 ' + aiElo + ' ELO';
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && promoPending) {
      closePromo();
      selectedSq = null;
      legalTargets = [];
      renderBoard();
    }
  });
}
