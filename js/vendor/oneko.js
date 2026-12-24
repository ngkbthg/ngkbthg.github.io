const Si = 32;
const te = "h1,h2,h3,h4,h5,h6,p,blockquote,a,button,img,svg,picture,video,nav,header,label,[role='button'],[data-oneko-obstacle]", vi = 16;
const ki = 180;
const an = [
  "I am a curious cat Myra",
  "waiting is an art form",
  "pixels are just tiny warm squares",
  "I see the cursor. I simply do not care",
  "404: motivation not found",
  "contemplating the void...",
  "this spot is mine now",
  "do not disturb. cat at work",
  "I could move. but why",
  "every pixel is a potential nap spot",
  "hooman scroll too much",
  "loading personality... 12%",
  "technically I'm working",
  "I'm not staring. I'm supervising",
  "existential crisis in 3... 2...",
  "local cat does nothing, is perfect",
  "this is my emotional support pixel",
  "I have opinions about your CSS",
  "the internet is my territory",
  "your scroll speed is offensive",
  "have you tried turning it off and on again",
  "I don't do mornings. or afternoons",
  "this viewport could use more cat",
  "meow means meow",
  "I live here now. deal with it",
  "my attention span is... oh look a pixel",
  "human. hooman. same thing. irrelevant.",
  "running on 1% battery and pure spite",
  "I accept tribute in the form of attention"
], sn = [
  "stalking the cursor like it's prey",
  "tiny hunter, big ambitions",
  "tail up, confidence higher",
  "pat pat pat — stealth engaged",
  "whiskers first, questions later",
  "almost caught it... almost",
  "following my favorite hooman",
  "zoomies (polite edition)",
  "this carpet has excellent traction",
  "ear twitch: target acquired",
  "main character energy, four paws",
  "excuse me, I'm busy chasing vibes",
  "the dot moved, I moved — it's science",
  "low crouch, high drama",
  "slink mode: activated",
  "padding along with purpose",
  "if I fits, I sprints",
  "practicing my runway walk",
  "big stretch, bigger chase",
  "focused. fluffy. unstoppable.",
  "trotting toward mild chaos",
  "pounce trajectory: instinct only",
  "hunting the invisible red dot",
  "catch me if you can (you can't)",
  "left paw, right paw, repeat",
  "look at me go!",
  "I'm not lost, I'm exploring",
  "on my way... eventually",
  "they call it wandering, I call it art",
  "my paws are doing their best"
], cn = [
  "dizzy hooman detected",
  "are we training for the Olympics",
  "this is not a merry-go-round",
  "pick a direction. any direction.",
  "my inner ear is offended",
  "stop orbiting me like a moon",
  "you're making the room spin",
  "that's enough circles for one day",
  "I'm getting motion sickness up here",
  "chasing your own tail much?",
  "whiskers say: please stop the loop",
  "clockwise, counter… pick one forever",
  "the cursor is not a hula hoop",
  "I can't settle on a nap with this chaos",
  "tiny circles, big drama",
  "you're stressing the carpet out",
  "I'm a cat not a centrifuge",
  "round and round we do NOT go",
  "save some spins for the washing machine",
  "my brain is doing donuts too now",
  "vertical tail = concerned",
  "this is a desk not a racetrack",
  "I need a ginger snap for my tummy",
  "hooman.exe has entered spin cycle",
  "one lap was cute. this is a lot.",
  "the red dot retired. you replaced it."
], ht = [
  "zzz...",
  "five more minutes...",
  "dreaming of fish",
  "according to my calculations... nap time",
  "nap.exe has stopped working",
  "the mouse will wait. it always does",
  "sleep is the best superpower",
  "do not wake the cat",
  "currently offline",
  "battery at 2%",
  "in a meeting (with my pillow)",
  "auto-reply: gone fishing (in my dreams)",
  "shhh... genius at rest",
  "consciousness is overrated",
  "nap-driven development",
  "out of office until further notice",
  "REM cycle in progress",
  "do not disturb sign: activated",
  "napping is my cardio",
  "subconscious loading...",
  "snore.wav playing",
  "zoning out professionally",
  "dreams: 100%, productivity: 0%",
  "powered off. goodbye.",
  "the pillow is winning"
], ln = [
  "itchy spot right here",
  "don't judge me",
  "self-care is important",
  "spa day!",
  "found a speck... on me",
  "adjusting the floof distribution",
  "something tickled under the fur",
  "scratching away a whole Tuesday",
  "exfoliating like a pro",
  "this is a feature not a bug"
], un = [
  "I need a mass break",
  "running on vibes and caffeine",
  "can someone carry me",
  "this is exhausting",
  "why is the cursor so far",
  "legs.exe needs an update",
  "low power mode activated",
  "I'm too pretty for this",
  "yawn... where was I going",
  "energy level: potato"
], fn = [
  "this wall has it coming",
  "redecorating!",
  "abstract art in progress",
  "your walls needed texture",
  "sharpening my claws for later",
  "leaving my mark on this windowsill",
  "vandalism? I call it expression",
  "the wall started it",
  "claiming this territory",
  "I do my best work on walls"
], dn = [
  "what was that?!",
  "I heard something!",
  "ears: activated",
  "threat level: probably nothing",
  "investigating...",
  "something moved!",
  "on high alert!",
  "defense mode engaged",
  "my spidey senses are tingling",
  "I swear I saw something"
], Te = [
  "I don't follow rules ya silly hooman",
  "corners are optional in my book",
  "watch me ignore the floor plan",
  "obstacles? you mean decorations?",
  "rules are for dogs",
  "I go where I please",
  "your furniture layout is a suggestion",
  "try to stop me hooman",
  "boundaries are a social construct",
  "I am the monarch of this room",
  "shortcut time!",
  "physics is optional... probably",
  "forbidden spots taste better",
  "you can't out-sneak a cat",
  "slipping through impossible gaps",
  "walls are just vertical carpets",
  "catch me if you can",
  "ghost mode: highly unsneaky",
  "free roam, full drama"
];
const hn = [
  "purrrr",
  "right there. yes. there.",
  "you may continue",
  "head scritches accepted",
  "*slow blink*",
  "best hooman"
], mn = [
  "/cat-sounds/Cat_purr1.ogg",
  "/cat-sounds/Cat_purr2.ogg",
  "/cat-sounds/Cat_purreow1.ogg"
], gn = ["/cat-sounds/Cat_eat1.ogg", "/cat-sounds/Cat_eat2.ogg"], Ze = [
  "/cat-sounds/Cat_hiss1.ogg",
  "/cat-sounds/Cat_hiss2.ogg",
  "/cat-sounds/Cat_hiss3.ogg"
], pn = {
  idle: [
    "/cat-sounds/Cat_idle1.ogg",
    "/cat-sounds/Cat_idle2.ogg",
    "/cat-sounds/Cat_idle3.ogg",
    "/cat-sounds/Cat_idle4.ogg"
  ],
  moving: [
    "/cat-sounds/Cat_baby_ambient1.ogg",
    "/cat-sounds/Cat_baby_ambient2.ogg",
    "/cat-sounds/Cat_baby_ambient3.ogg",
    "/cat-sounds/Cat_baby_ambient4.ogg",
    "/cat-sounds/Cat_baby_ambient5.ogg",
    "/cat-sounds/Cat_baby_ambient6.ogg",
    "/cat-sounds/Cat_baby_ambient7.ogg"
  ],
  sleeping: ["/cat-sounds/Cat_purr1.ogg", "/cat-sounds/Cat_purr2.ogg", "/cat-sounds/Cat_purr3.ogg"],
  scratchSelf: ["/cat-sounds/Cat_beg1.ogg", "/cat-sounds/Cat_beg2.ogg", "/cat-sounds/Cat_beg3.ogg"],
  scratchWall: Ze,
  tired: ["/cat-sounds/Cat_purreow1.ogg", "/cat-sounds/Cat_purreow2.ogg"],
  freerun: [
    "/cat-sounds/Cat_royal_ambient1.ogg",
    "/cat-sounds/Cat_royal_ambient2.ogg",
    "/cat-sounds/Cat_royal_ambient3.ogg",
    "/cat-sounds/Cat_royal_ambient4.ogg"
  ],
  alert: [
    "/cat-sounds/Cat_idle1.ogg",
    "/cat-sounds/Cat_idle2.ogg",
    "/cat-sounds/Cat_idle3.ogg",
    "/cat-sounds/Cat_idle4.ogg"
  ],
  pet: mn,
  eat: gn,
  hiss: Ze
}, mt = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA"
], bn = mt.join(","), yn = [
  { min: -22.5, max: 22.5, dir: "E" },
  { min: 22.5, max: 67.5, dir: "SE" },
  { min: 67.5, max: 112.5, dir: "S" },
  { min: 112.5, max: 157.5, dir: "SW" },
  { min: -157.5, max: -112.5, dir: "NW" },
  { min: -112.5, max: -67.5, dir: "N" },
  { min: -67.5, max: -22.5, dir: "NE" }
], gt = [
  [-1, 0, 1],
  [1, 0, 1],
  [0, -1, 1],
  [0, 1, 1],
  [-1, -1, Math.SQRT2],
  [-1, 1, Math.SQRT2],
  [1, -1, Math.SQRT2],
  [1, 1, Math.SQRT2]
], We = {
  idle: [[-3, -3]],
  alert: [[-7, -3]],
  scratchSelf: [
    [-5, 0],
    [-6, 0],
    [-7, 0]
  ],
  scratchWallN: [
    [0, 0],
    [0, -1]
  ],
  scratchWallS: [
    [-7, -1],
    [-6, -2]
  ],
  scratchWallE: [
    [-2, -2],
    [-2, -3]
  ],
  scratchWallW: [
    [-4, 0],
    [-4, -1]
  ],
  tired: [[-3, -2]],
  sleeping: [
    [-2, 0],
    [-2, -1]
  ],
  N: [
    [-1, -2],
    [-1, -3]
  ],
  NE: [
    [0, -2],
    [0, -3]
  ],
  E: [
    [-3, 0],
    [-3, -1]
  ],
  SE: [
    [-5, -1],
    [-5, -2]
  ],
  S: [
    [-6, -3],
    [-7, -2]
  ],
  SW: [
    [-5, -3],
    [-6, -1]
  ],
  W: [
    [-4, -2],
    [-4, -3]
  ],
  NW: [
    [-1, 0],
    [-1, -1]
  ]
}, pt = {
  sleeping: 80,
  scratchSelf: 24,
  tired: 40,
  scratchWallN: 24,
  scratchWallS: 24,
  scratchWallE: 24,
  scratchWallW: 24
}, Ke = {
  x: typeof window < "u" ? window.innerWidth / 2 : 512,
  y: typeof window < "u" ? window.innerHeight / 2 : 384
};
const D = {
  paused: !1,
  followCursor: !0,
  sleepEnabled: !0,
  bubblePlacement: "auto",
  bubbleScale: 1,
  soundBasePath: "/cat-sounds",
  storageKey: "oneko",
  zoneAttractionChance: 0.3,
  zoneAttractionDuration: 4e3,
  skin: "classic",
  persistPosition: !0,
  reducedMotion: "hide",
  zIndex: 2147483646,
  speed: 10,
  scale: 1,
  opacity: 1,
  rotationAmount: 15,
  idleThreshold: 1e3,
  meow: !1,
  freerunChance: 0.06,
  freerunDuration: 40,
  bubbleEnabled: !0,
  bubbleDisplayFrames: 180,
  bubbleCooldown: 120,
  hueRotate: 0,
  bubbleChance: 0.5,
  followDistance: 20,
  animationSpeed: 1,
  bubbleText: "",
  volume: 0.5,
  laserPointer: !1,
  chase: "cursor",
  napWhileTyping: !1,
  followFocus: !1,
  perchOnHover: !1,
  pettable: !1,
  seasonal: !0,
  grabbable: !1,
  treats: !1,
  timeOfDay: !1,
  affection: !1
}, wn = "#1b1b1b";
function bt(e, t) {
  const n = e[0].length + 2, o = e.length + 2, r = (s, c) => !!t[e[c]?.[s] ?? "."], i = [];
  for (let s = -1; s <= e.length; s++)
    for (let c = -1; c <= e[0].length; c++) {
      const u = r(c, s) ? t[e[s][c]] : r(c - 1, s) || r(c + 1, s) || r(c, s - 1) || r(c, s + 1) ? wn : null;
      u && i.push(`<rect x="${c + 1}" y="${s + 1}" width="1" height="1" fill="${u}"/>`);
    }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${o}" viewBox="0 0 ${n} ${o}" shape-rendering="crispEdges" style="display:block;width:100%;height:100%">${i.join("")}</svg>`;
}
const En = ["halloween", "winter", "newYear"];
function Be(e) {
  return En.includes(e);
}
function An(e) {
  const t = e.getMonth() + 1, n = e.getDate();
  return t === 10 && n >= 20 ? "halloween" : t === 12 && n >= 18 && n <= 29 ? "winter" : t === 12 && n >= 30 || t === 1 && n <= 2 ? "newYear" : null;
}
function Tn(e, t = /* @__PURE__ */ new Date()) {
  return e === !1 ? null : e === !0 ? An(t) : Be(e) ? e : null;
}
const Sn = {
  halloween: [
    "trick or treat. mostly treat",
    "I am the spooky one in this house",
    "black cat energy, any coat",
    "boo. did I scare you",
    "this pumpkin smells like nap",
    "I dressed up as a cat"
  ],
  winter: [
    "is the tree for climbing",
    "I helped wrap the presents",
    "the box is the present",
    "warm lap wanted, apply within",
    "snow is just cold sand"
  ],
  newYear: [
    "new year, same nap spot",
    "resolution: more treats",
    "the fireworks can stop now",
    "I stayed up past midnight. barely",
    "counting down to my next nap"
  ]
}, qe = {
  halloween: {
    rows: [
      ".......PP..",
      "......PPP..",
      ".....PPPP..",
      ".....PPPP..",
      "....PPPPPP.",
      "....PPPPPP.",
      "...POOOOOP.",
      "PPPPPPPPPPP"
    ],
    colors: { P: "#4a2470", O: "#f28c28" }
  },
  winter: {
    rows: [
      "........WW.",
      ".......RWW.",
      "......RR...",
      ".....RRRR..",
      "....RRRRRR.",
      "...RRRRRRR.",
      "WWWWWWWWWWW",
      "WWWWWWWWWWW"
    ],
    colors: { R: "#d62839", W: "#f4f1ea" }
  },
  newYear: {
    rows: [
      ".....YY....",
      ".....GG....",
      "....GBBG...",
      "....BGGB...",
      "...GBBBBG..",
      "...BGGGGB..",
      "..GBBBBBBG.",
      "..BGGGGGGB."
    ],
    colors: { Y: "#ffd23f", G: "#ffb627", B: "#2e86de" }
  }
}, yt = 13, wt = 10;
function vn(e) {
  return bt(qe[e].rows, qe[e].colors);
}
function kn(e, t) {
  const n = Cn[`${e},${t}`];
  return n ? { left: n[0] - Math.floor(yt / 2), top: n[1] - (wt - 1) } : null;
}
const Cn = {
  // idle, tired, alert: sitting, facing the viewer
  "-3,-3": [16, 6],
  "-3,-2": [16, 6],
  "-7,-3": [16, 5],
  // scratchSelf
  "-5,0": [11, 7],
  "-6,0": [11, 7],
  "-7,0": [14, 5],
  // scratchWallN: seen from behind
  "0,0": [15, 4],
  "0,-1": [15, 4],
  // scratchWallS
  "-7,-1": [16, 13],
  "-6,-2": [16, 13],
  // scratchWallE
  "-2,-2": [25, 4],
  "-2,-3": [25, 4],
  // scratchWallW
  "-4,0": [7, 4],
  "-4,-1": [7, 4],
  // sleeping
  "-2,0": [18, 13],
  "-2,-1": [19, 16],
  // N
  "-1,-2": [16, 4],
  "-1,-3": [16, 4],
  // NE
  "0,-2": [22, 5],
  "0,-3": [22, 4],
  // E
  "-3,0": [25, 7],
  "-3,-1": [25, 7],
  // SE
  "-5,-1": [26, 12],
  "-5,-2": [23, 10],
  // S
  "-6,-3": [16, 4],
  "-7,-2": [16, 4],
  // SW
  "-5,-3": [7, 12],
  "-6,-1": [7, 10],
  // W
  "-4,-2": [7, 7],
  "-4,-3": [7, 7],
  // NW
  "-1,0": [10, 5],
  "-1,-1": [10, 5]
}, O = [], ue = /* @__PURE__ */ new WeakMap();
let xn = 0;
function Mn(e) {
  return ue.has(e) || ue.set(e, xn++), O.includes(e) || (O.push(e), O.sort((t, n) => ue.get(t) - ue.get(n))), () => {
    const t = O.indexOf(e);
    t !== -1 && O.splice(t, 1);
    for (const n of O) n.leaderTarget = null;
  };
}
function Pn(e) {
  if (e.cfg.chase !== "cat") return null;
  const t = O[O.indexOf(e) - 1];
  return t ? { x: t.nekoPosX, y: t.nekoPosY } : null;
}
function Ln(e, t) {
  const n = (i) => Math.hypot(i.nekoPosX - t.x, i.nekoPosY - t.y), o = n(e), r = O.indexOf(e);
  return O.every(
    (i, s) => i === e || n(i) > o || n(i) === o && s > r
  );
}
function In() {
  return O.length;
}
function Rn(e) {
  const t = 32 * Math.max(1, e.cfg.scale) * 2;
  return O.some(
    (n) => n !== e && n.idleAnimation === "sleeping" && Math.hypot(n.nekoPosX - e.nekoPosX, n.nekoPosY - e.nekoPosY) < t
  );
}
const we = "oneko:hidden", Me = "oneko:hiddenchange";
let Et = !1;
function Ye() {
  try {
    return localStorage.getItem(we) === "1";
  } catch {
    return Et;
  }
}
function On(e) {
  Et = e;
  try {
    e ? localStorage.setItem(we, "1") : localStorage.removeItem(we);
  } catch {
  }
  window.dispatchEvent(new CustomEvent(Me, { detail: { hidden: e } }));
}
function At(e) {
  const t = (n) => {
    (n.key === we || n.key === null) && e();
  };
  return window.addEventListener(Me, e), window.addEventListener("storage", t), () => {
    window.removeEventListener(Me, e), window.removeEventListener("storage", t);
  };
}
const Tt = 100, St = 500, _n = St / Tt, Qe = ["mousemove", "pointerdown", "focusin"], N = [], fe = /* @__PURE__ */ new WeakMap();
let Nn = 0, pe, G = !1, vt = 0;
function Dn() {
  return vt;
}
function Fn(e) {
  return e.idleAnimation === "sleeping" && !e.paused && !e.cfg.paused && !e.debugMode && !e.grab && !e.errand && !e.sayRequest && !e.petRequest && !e.freerunMode && !e.zoneState.targetId;
}
function Wn() {
  const e = G ? _n : 1;
  vt += e;
  for (const n of N.slice()) {
    const o = n.stateRef.current;
    if (!(!N.includes(n) || o.paused || o.cfg.paused)) {
      o.frameStep = e;
      try {
        n.frame();
      } catch (r) {
        queueMicrotask(() => {
          throw r;
        });
      }
      o.frameStep = 1;
    }
  }
  const t = N.length > 0 && N.every((n) => Fn(n.stateRef.current));
  t !== G && (G = t, $());
}
function $() {
  clearInterval(pe), pe = void 0, !(!N.length || document.hidden) && (pe = setInterval(Wn, G ? St : Tt));
}
function F() {
  G && (G = !1, pe !== void 0 && $());
}
function Bn(e, t) {
  const n = e.current;
  fe.has(n) || fe.set(n, Nn++);
  const o = { stateRef: e, frame: t };
  if (N.push(o), N.sort((r, i) => fe.get(r.stateRef.current) - fe.get(i.stateRef.current)), N.length === 1) {
    document.addEventListener("visibilitychange", $);
    for (const r of Qe)
      document.addEventListener(r, F, {
        capture: !0,
        passive: !0
      });
    G = !1, $();
  } else F();
  return () => {
    const r = N.indexOf(o);
    if (r !== -1 && (N.splice(r, 1), !N.length)) {
      document.removeEventListener("visibilitychange", $);
      for (const i of Qe)
        document.removeEventListener(i, F, { capture: !0 });
      G = !1, $();
    }
  };
}
const Yn = bt([".OO...O", "OOOO.OO", "OBOOOOO", "OOOO.OO", ".OO...O"], {
  O: "#f4a261",
  B: "#1b1b1b"
}), $e = 2, Hn = 5, z = [];
function Xn(e, t, n) {
  let o;
  for (const r of z)
    n?.(r) || (!o || Math.hypot(r.x - e, r.y - t) < Math.hypot(o.x - e, o.y - t)) && (o = r);
  return o;
}
function kt(e, t, n) {
  const o = document.createElement("div");
  o.setAttribute("aria-hidden", "true"), o.setAttribute("data-oneko-treat", ""), o.innerHTML = Yn;
  const r = 9 * $e, i = 7 * $e, s = Math.max(r, Math.min(window.innerWidth - r, e)), c = Math.max(i, Math.min(window.innerHeight - i, t));
  o.style.cssText = [
    "position:fixed",
    "pointer-events:none",
    `left:${s - r / 2}px`,
    `top:${c - i / 2}px`,
    `width:${r}px`,
    `height:${i}px`,
    `z-index:${n}`
  ].join(";"), document.body.appendChild(o), o.animate?.(
    [
      { transform: "translateY(-14px)", opacity: 0 },
      { transform: "none", opacity: 1 }
    ],
    { duration: 220, easing: "cubic-bezier(0.3, 1.4, 0.6, 1)" }
  );
  const u = { x: s, y: c, el: o, eaten: !1 };
  for (z.push(u), F(); z.length > Hn; ) He(z[0]);
  return u;
}
function He(e) {
  e.eaten = !0, e.el.remove();
  const t = z.indexOf(e);
  t !== -1 && z.splice(t, 1);
}
function Vn(e) {
  return e.eaten ? !1 : (He(e), !0);
}
function Gn() {
  for (; z.length; ) He(z[0]);
}
function zn(e) {
  const t = () => e.current, n = () => {
    F();
    const o = t().errand;
    o?.kind === "goTo" && o.resolve?.(!1), t().errand = null;
  };
  return {
    goTo(o) {
      const r = Un(o);
      return n(), r ? new Promise((i) => {
        const s = t();
        s.errand = {
          kind: "goTo",
          target: r,
          frames: 0,
          arrived: !1,
          resolve: i
        }, s.typingNap = !1;
      }) : Promise.resolve(!1);
    },
    say(o, r = {}) {
      const i = t(), s = Number.isFinite(r.duration) ? Math.max(1, Math.round(r.duration / 100)) : i.cfg.bubbleDisplayFrames;
      i.sayRequest = { text: String(o).slice(0, 280), frames: s }, F();
    },
    sit() {
      n(), t().errand = { kind: "sit" };
    },
    follow: n,
    pet() {
      t().petRequest = !0, F();
    },
    dropTreat(o, r) {
      const i = t();
      kt(o ?? i.mousePosX, r ?? i.mousePosY, i.zIndex);
    }
  };
}
function Un(e) {
  if (typeof e == "string")
    try {
      return document.querySelector(e);
    } catch {
      return null;
    }
  return "nodeType" in e || Number.isFinite(e.x) && Number.isFinite(e.y) ? e : null;
}
function Zn(e) {
  return Object.values(e).every(Number.isFinite) && e.right > e.left && e.bottom > e.top;
}
function Ct(e, t) {
  return {
    left: e.left - t,
    top: e.top - t,
    right: e.right + t,
    bottom: e.bottom + t
  };
}
function Ee(e, t) {
  return t.x > e.left && t.x < e.right && t.y > e.top && t.y < e.bottom;
}
function xt(e) {
  return 32 / 2 * Math.max(0.1, Number.isFinite(e) ? e : 1) * Math.SQRT2 + 1;
}
const Se = /* @__PURE__ */ new WeakMap();
let Kn = 0;
function je(e) {
  return Se.has(e) || Se.set(e, ++Kn), Se.get(e);
}
function qn(e, t = []) {
  const n = [], o = (i, s, c, u = 0) => {
    if (!Zn(c)) return;
    const f = Number.isFinite(u) ? Math.max(0, u) : 0;
    n.push({ id: i, type: s, rect: Ct(c, s === "avoid" ? f : 0) });
  }, r = (i, s, c, u = 0) => {
    t.push(c);
    const f = getComputedStyle(c);
    if (f.visibility === "hidden" || f.display === "none") return;
    const { left: h, top: g, right: d, bottom: m } = c.getBoundingClientRect();
    o(i, s, { left: h, top: g, right: d, bottom: m }, u);
  };
  for (const i of e)
    if (!(i.type !== "avoid" && i.type !== "attract"))
      if (i.selector)
        try {
          document.querySelectorAll(i.selector).forEach(
            (s) => r(`${i.id}:${je(s)}`, i.type, s, i.padding)
          );
        } catch {
        }
      else i.rect && o(i.id, i.type, i.rect, i.padding);
  return document.querySelectorAll('[data-oneko-zone="avoid"], [data-oneko-zone="attract"]').forEach((i) => {
    r(
      `data-zone:${je(i)}`,
      i.getAttribute("data-oneko-zone"),
      i
    );
  }), n;
}
function Mt(e, t, n, o, r) {
  if (n < r * 2 || o < r * 2) return null;
  const i = (d) => Math.max(r, Math.min(n - r, d)), s = (d) => Math.max(r, Math.min(o - r, d)), c = { x: i(e.x), y: s(e.y) };
  if (!t.some((d) => Ee(d, c))) return c;
  const u = [
    c.x,
    r,
    n - r,
    ...t.flatMap((d) => [d.left, d.right])
  ].map(i), f = [
    c.y,
    r,
    o - r,
    ...t.flatMap((d) => [d.top, d.bottom])
  ].map(s);
  let h = null, g = 1 / 0;
  for (const d of u)
    for (const m of f) {
      const b = { x: d, y: m };
      if (t.some((y) => Ee(y, b))) continue;
      const T = Math.hypot(d - e.x, m - e.y);
      T < g && (g = T, h = b);
    }
  return h;
}
function Pt(e, t, n) {
  let o = 1;
  const r = t.x - e.x, i = t.y - e.y;
  for (const s of n) {
    let c = -1 / 0, u = 1 / 0, f = !1;
    for (const [h, g, d, m] of [
      [e.x, r, s.left, s.right],
      [e.y, i, s.top, s.bottom]
    ])
      if (Math.abs(g) < 1e-9) {
        if (h <= d || h >= m) {
          f = !0;
          break;
        }
      } else {
        const b = (d - h) / g, T = (m - h) / g;
        c = Math.max(c, Math.min(b, T)), u = Math.min(u, Math.max(b, T));
      }
    !f && c < u && u > 0 && c >= 0 && c < o && (o = Math.max(0, c - 1e-3));
  }
  return { x: e.x + r * o, y: e.y + i * o };
}
const X = (e, t, n) => Math.max(t, Math.min(Math.max(t, n), e));
function ve(e) {
  if (!e.isConnected) return null;
  const t = e.getBoundingClientRect();
  return t.width === 0 || t.height === 0 || t.bottom < 0 || t.right < 0 || t.top > window.innerHeight || t.left > window.innerWidth ? null : t;
}
function Lt(e, t) {
  const n = 32 * e.cfg.scale / 2, o = window.innerWidth - 16, r = window.innerHeight - 16;
  switch (t.kind) {
    case "sit":
      return { x: e.nekoPosX, y: e.nekoPosY };
    case "treat":
      return t.treat.eaten ? null : { x: t.treat.x, y: t.treat.y };
    case "goTo": {
      const { target: i } = t;
      if (!(i instanceof Element))
        return { x: X(i.x, 16, o), y: X(i.y, 16, r) };
      const s = ve(i);
      if (!s) return null;
      const c = s.bottom + n + 4;
      return {
        x: X(s.left + s.width / 2, 16, o),
        y: c < r ? c : X(s.top - n - 4, 16, r)
      };
    }
    case "box": {
      const i = ve(t.el);
      return i ? {
        x: X(i.left + i.width / 2, 16, o),
        y: X(Math.max(i.top + n, i.bottom - n - 2), 16, r)
      } : null;
    }
    case "knock": {
      const i = ve(t.el);
      if (!i) return null;
      const s = t.direction === 1 ? i.left - n * 0.75 : i.right + n * 0.75;
      return {
        x: X(s, 16, o),
        y: X(Math.max(i.top + n / 2, i.bottom - n), 16, r)
      };
    }
  }
}
const Qn = "[data-oneko-zone]", $n = "[data-oneko-cat],[data-oneko-treat],[data-oneko-debug]", B = /* @__PURE__ */ new Set();
let de = null, J = null;
const ee = /* @__PURE__ */ new Set(), ke = /* @__PURE__ */ new WeakMap();
function jn() {
  const e = /* @__PURE__ */ new Set([Qn]);
  for (const t of B)
    for (const n of t.state().zoneState.definitions)
      n.selector && e.add(n.selector);
  return [...e];
}
function It() {
  const e = /* @__PURE__ */ new Set();
  for (const t of B)
    for (const n of t.state().zoneState.elements) e.add(n);
  return e;
}
function Jn(e, t) {
  return t.some((n) => {
    try {
      return e.matches(n) || e.querySelector(n) !== null;
    } catch {
      return !1;
    }
  });
}
function eo(e) {
  if (e.nodeType !== 1) return !0;
  const t = e;
  for (const n of B)
    if (n.own.some((o) => o.contains(t))) return !0;
  return t.closest($n) !== null;
}
function to(e, t, n) {
  if (eo(e)) return !1;
  const o = e;
  for (const r of n) if (o.contains(r)) return !0;
  return Jn(o, t);
}
function Rt() {
  for (const e of B) e.invalidate();
}
function no(e) {
  const t = jn(), n = It(), o = /* @__PURE__ */ new Set(), r = (s) => o.has(s) ? !1 : (o.add(s), to(s, t, n));
  e.some(
    (s) => s.type === "attributes" ? r(s.target) : [...s.removedNodes, ...s.addedNodes].some(r)
  ) && Rt();
}
function oo(e) {
  let t = !1;
  for (const { target: n, contentRect: o } of e) {
    const r = `${o.width}x${o.height}`;
    ke.has(n) && ke.get(n) !== r && (t = !0), ke.set(n, r);
  }
  t && Rt();
}
function Pe() {
  if (!J) return;
  const e = It();
  for (const t of ee)
    e.has(t) || (J.unobserve(t), ee.delete(t));
  for (const t of e)
    ee.has(t) || (J.observe(t), ee.add(t));
}
function ro(e) {
  return B.add(e), B.size === 1 && typeof MutationObserver < "u" && (de = new MutationObserver(no), de.observe(document, {
    subtree: !0,
    childList: !0,
    attributes: !0
  })), B.size === 1 && typeof ResizeObserver < "u" && (J = new ResizeObserver(oo)), Pe(), () => {
    if (B.delete(e)) {
      if (B.size) {
        Pe();
        return;
      }
      de?.disconnect(), J?.disconnect(), de = J = null, ee.clear();
    }
  };
}
const Ot = [];
function io() {
  return {
    definitions: Ot,
    blocked: [],
    favorites: [],
    signature: "",
    collectedFrame: -1 / 0,
    elements: [],
    targetId: null,
    visitFrames: 0,
    cooldownFrames: 50,
    chance: 0.3,
    duration: 40,
    movementTarget: { x: 0, y: 0 }
  };
}
function Le(e) {
  e.zoneState.collectedFrame = -1 / 0, F();
}
function ao(e, t) {
  const n = e.zoneState;
  n.collectedFrame = e.frameCount;
  const o = [], r = qn(n.definitions, o);
  (o.length !== n.elements.length || o.some((s, c) => s !== n.elements[c])) && (n.elements = o, Pe());
  const i = JSON.stringify([r, t]);
  i !== n.signature && (n.signature = i, n.blocked = r.filter((s) => s.type === "avoid").map((s) => Ct(s.rect, t)), n.favorites = r.filter((s) => s.type === "attract"), e.lastObstacleRefresh = -30, e.lastPathRecalcFrame = -10);
}
function _t(e) {
  const t = e.stateRef.current, n = t.zoneState, o = xt(t.cfg.scale);
  if (t.frameCount - n.collectedFrame >= 30 && ao(t, o), !n.blocked.length)
    return e.el.style.visibility = "", e.bubbleEl.style.visibility = "", !0;
  const r = Mt(
    { x: t.nekoPosX, y: t.nekoPosY },
    n.blocked,
    window.innerWidth,
    window.innerHeight,
    o
  );
  return e.el.style.visibility = r ? "" : "hidden", e.bubbleEl.style.visibility = r ? "" : "hidden", r ? ((r.x !== t.nekoPosX || r.y !== t.nekoPosY) && (t.nekoPosX = r.x, t.nekoPosY = r.y, t.nekoVelX = 0, t.nekoVelY = 0, e.el.style.left = `${r.x - 32 / 2}px`, e.el.style.top = `${r.y - 32 / 2}px`, t.lastPathRecalcFrame = -10), !0) : (t.nekoVelX = 0, t.nekoVelY = 0, !1);
}
function so(e, t, n, o = Math.random) {
  const r = e.zoneState, i = r.targetId, s = xt(e.cfg.scale), c = r.favorites.filter((d) => {
    const m = {
      x: (d.rect.left + d.rect.right) / 2,
      y: (d.rect.top + d.rect.bottom) / 2
    };
    return m.x >= s && m.x <= t - s && m.y >= s && m.y <= n - s && !r.blocked.some((b) => Ee(b, m));
  });
  if (!e.cfg.followCursor || e.cfg.laserPointer || e.noFollow || e.stateLocked || r.chance === 0)
    r.targetId = null, r.visitFrames = 0, r.cooldownFrames = 50;
  else if (r.targetId)
    r.visitFrames -= e.frameStep, (r.visitFrames <= 0 || !c.some((d) => d.id === r.targetId)) && (r.targetId = null, r.cooldownFrames = 80);
  else if ((r.cooldownFrames -= e.frameStep) <= 0 && (r.cooldownFrames = 50, c.length && o() < r.chance)) {
    const d = Math.min(c.length - 1, Math.floor(o() * c.length));
    r.targetId = c[d].id, r.visitFrames = r.duration;
  }
  const u = c.find((d) => d.id === r.targetId), f = e.errand && Lt(e, e.errand), h = e.errand?.kind === "goTo" || e.errand?.kind === "sit", g = f && h ? f : !e.cfg.followCursor || e.typingNap || e.held ? { x: e.nekoPosX, y: e.nekoPosY } : f ?? e.perchTarget ?? (u ? {
    x: (u.rect.left + u.rect.right) / 2,
    y: (u.rect.top + u.rect.bottom) / 2
  } : e.leaderTarget ?? e.focusTarget ?? { x: e.mousePosX, y: e.mousePosY });
  r.movementTarget = r.blocked.length ? Mt(g, r.blocked, t, n, s) ?? {
    x: e.nekoPosX,
    y: e.nekoPosY
  } : g, i !== r.targetId && (e.lastPathRecalcFrame = -10);
}
const co = ["auto", "above", "below"], lo = ["cursor", "cat"];
function Je(e, t) {
  return typeof t == "string" && e.includes(t);
}
function C(e, t, n, o = 1 / 0) {
  return typeof e == "number" && Number.isFinite(e) ? Math.max(n, Math.min(o, e)) : t;
}
function Nt(e) {
  const t = D, n = e.seasonal ?? t.seasonal;
  return {
    paused: e.paused ?? t.paused,
    followCursor: e.followCursor ?? t.followCursor,
    sleepEnabled: e.sleepEnabled ?? t.sleepEnabled,
    bubblePlacement: Je(co, e.bubblePlacement) ? e.bubblePlacement : t.bubblePlacement,
    bubbleScale: C(e.bubbleScale, t.bubbleScale, 0.5, 2),
    soundBasePath: (e.soundBasePath ?? t.soundBasePath).replace(/\/+$/, ""),
    sounds: e.sounds ?? {},
    speed: C(e.speed, t.speed, 0),
    scale: C(e.scale, t.scale, 0.1, 20),
    opacity: C(e.opacity, t.opacity, 0, 1),
    rotationAmount: C(e.rotationAmount, t.rotationAmount, 0, 180),
    idleThreshold: C(e.idleThreshold, t.idleThreshold, 0),
    freerunChance: C(e.freerunChance, t.freerunChance, 0, 1),
    freerunDuration: C(e.freerunDuration, t.freerunDuration, 0),
    bubbleEnabled: e.bubbleEnabled ?? t.bubbleEnabled,
    bubbleDisplayFrames: C(e.bubbleDisplayFrames, t.bubbleDisplayFrames, 1),
    bubbleCooldown: C(e.bubbleCooldown, t.bubbleCooldown, 0),
    bubbleChance: C(e.bubbleChance, t.bubbleChance, 0, 1),
    followDistance: C(e.followDistance, t.followDistance, 0),
    animationSpeed: C(e.animationSpeed, t.animationSpeed, 0.5, 2),
    bubbleText: e.bubbleText ?? t.bubbleText,
    meow: e.meow ?? t.meow,
    // HTMLMediaElement.volume throws outside 0–1.
    volume: C(e.volume, t.volume, 0, 1),
    laserPointer: e.laserPointer ?? t.laserPointer,
    chase: Je(lo, e.chase) ? e.chase : t.chase,
    napWhileTyping: e.napWhileTyping ?? t.napWhileTyping,
    followFocus: e.followFocus ?? t.followFocus,
    perchOnHover: e.perchOnHover ?? t.perchOnHover,
    seasonal: typeof n == "boolean" || Be(n) ? n : !0,
    grabbable: e.grabbable ?? t.grabbable,
    treats: e.treats ?? t.treats,
    timeOfDay: e.timeOfDay ?? t.timeOfDay,
    affection: e.affection ?? t.affection
  };
}
function Dt(e, t) {
  const n = Nt(t), o = e.cfg;
  e.cfg = n, n.followCursor || (e.freerunMode = !1, e.freerunTimer = 0, e.currentPath = [], e.pathWaypointIdx = 0, e.nekoVelX = 0, e.nekoVelY = 0);
  const r = t.zones ?? Ot;
  (r !== e.zoneState.definitions || n.scale !== o.scale) && Le(e), e.zoneState.definitions = r, e.zoneState.chance = C(
    t.zoneAttractionChance,
    D.zoneAttractionChance,
    0,
    1
  ), e.zoneState.duration = Number.isFinite(t.zoneAttractionDuration) ? Math.max(1, Math.min(600, Math.round(t.zoneAttractionDuration / 100))) : D.zoneAttractionDuration / 100, n.laserPointer || (e.laserCaught = !1), n.napWhileTyping || (e.typingNap = !1), n.perchOnHover || (e.perchTarget = null), n.followFocus || (e.focusTarget = null), e.handlers = {
    onPet: t.onPet,
    onCatchCursor: t.onCatchCursor,
    onSleep: t.onSleep,
    onToss: t.onToss,
    onTreat: t.onTreat
  }, !n.grabbable && e.grab?.phase === "held" && (e.grab = null);
}
function uo() {
  return {
    season: null,
    grab: null,
    errand: null,
    errandCooldown: 50,
    sayRequest: null,
    bubbleForced: !1,
    petRequest: !1,
    chasingFar: !1,
    mood: { speed: 1, freerun: 1, idle: 1 },
    moodCheckedFrame: -1 / 0,
    affection: 0,
    affectionLoaded: !1,
    affectionKey: "oneko:affection",
    zIndex: 2147483646
  };
}
function fo(e) {
  const t = e.initialPos?.x ?? Ke.x, n = e.initialPos?.y ?? Ke.y, o = {
    zoneState: io(),
    nekoPosX: t,
    nekoPosY: n,
    nekoVelX: 0,
    nekoVelY: 0,
    mousePosX: t,
    mousePosY: n,
    frameCount: 0,
    frameStep: 1,
    idleTime: 0,
    idleAnimation: null,
    idleAnimationFrame: 0,
    obstacleRects: [],
    lastObstacleRefresh: -30,
    obstacleVersion: 0,
    grid: null,
    gridCols: 0,
    gridRows: 0,
    currentPath: [],
    pathWaypointIdx: 0,
    lastPathRecalcFrame: -10,
    lastPathTargetCol: -1,
    lastPathTargetRow: -1,
    debugMode: !1,
    paused: !1,
    stateLocked: !1,
    noFollow: !1,
    cfg: Nt(e),
    currentRotation: 0,
    soundCooldown: 0,
    bubbleTimer: 0,
    bubbleCooldown: 0,
    bubbleVisible: !1,
    lastBubbleMsg: -1,
    laserCaught: !1,
    handlers: {},
    loopPrevAngle: null,
    mouseCircleWinding: 0,
    freerunMode: !1,
    freerunTimer: 0,
    lastFreerunMsg: -1,
    typingNap: !1,
    held: !1,
    perchTarget: null,
    focusTarget: null,
    leaderTarget: null,
    ...uo()
  };
  return Dt(o, e), o;
}
const ho = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true" focusable="false" style="display:block;width:100%;height:100%"><rect x="3" y="0" width="1" height="1" fill="var(--destructive)"/><rect x="2" y="1" width="3" height="1" fill="var(--destructive)"/><rect x="1" y="2" width="5" height="1" fill="var(--destructive)"/><rect x="0" y="3" width="7" height="1" fill="var(--destructive)"/><rect x="1" y="4" width="5" height="1" fill="var(--destructive)"/><rect x="2" y="5" width="3" height="1" fill="var(--destructive)"/><rect x="3" y="6" width="1" height="1" fill="var(--destructive)"/><rect x="2" y="2" width="1" height="1" fill="var(--accent)"/></svg>', mo = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 5" shape-rendering="crispEdges" aria-hidden="true" focusable="false" style="display:block;width:100%;height:100%"><rect x="2" y="0" width="16" height="1" fill="var(--destructive)"/><rect x="1" y="1" width="18" height="1" fill="var(--destructive)"/><rect x="0" y="2" width="20" height="1" fill="var(--destructive)"/><rect x="1" y="3" width="18" height="1" fill="var(--destructive)"/><rect x="2" y="4" width="16" height="1" fill="var(--destructive)"/><rect x="11" y="1" width="1" height="1" fill="var(--primary-foreground)"/><rect x="13" y="1" width="1" height="1" fill="var(--primary-foreground)"/><rect x="15" y="1" width="1" height="1" fill="var(--primary-foreground)"/><rect x="11" y="2" width="1" height="1" fill="var(--primary-foreground)"/><rect x="13" y="2" width="1" height="1" fill="var(--primary-foreground)"/><rect x="15" y="2" width="1" height="1" fill="var(--primary-foreground)"/><rect x="11" y="3" width="1" height="1" fill="var(--primary-foreground)"/><rect x="13" y="3" width="1" height="1" fill="var(--primary-foreground)"/><rect x="15" y="3" width="1" height="1" fill="var(--primary-foreground)"/><rect x="4" y="0" width="3" height="1" fill="var(--primary)"/><rect x="4" y="1" width="3" height="1" fill="var(--primary)"/><rect x="18" y="1" width="3" height="1" fill="var(--accent)"/><rect x="18" y="2" width="3" height="1" fill="var(--accent)"/><rect x="18" y="3" width="3" height="1" fill="var(--accent)"/></svg>', Ft = 9, Wt = 88, Bt = 20, he = 10, Ie = 22;
function Yt(e, t, n, o) {
  const r = document.createElement("div");
  return r.setAttribute("aria-hidden", "true"), r.style.cssText = [
    "position:fixed",
    `width:${t}px`,
    `height:${t}px`,
    "pointer-events:none",
    `z-index:${e}`,
    "left:0",
    "top:0",
    "image-rendering:pixelated",
    `opacity:${n}`,
    "transform:translate(-50%,-50%) translate(-100px,-100px)",
    "will-change:transform",
    o ? "filter:drop-shadow(0 0 4px var(--destructive)) drop-shadow(0 0 12px color-mix(in srgb, var(--destructive) 55%, transparent))" : ""
  ].join(";"), r.innerHTML = ho, r;
}
function go(e) {
  const t = [];
  for (let n = 1; n <= Ie; n++) {
    const o = n / (Ie + 1), r = Math.max(2, Ft * (1 - o * 0.85)), i = 0.55 * (1 - o);
    t.push(Yt(e, r, i, !1));
  }
  return t;
}
function po(e) {
  const t = document.createElement("div");
  return t.setAttribute("aria-hidden", "true"), t.style.cssText = [
    "position:fixed",
    `width:${Wt}px`,
    `height:${Bt}px`,
    "pointer-events:none",
    `z-index:${e}`,
    "left:0",
    "top:0",
    "image-rendering:pixelated",
    "transform-origin:100% 50%",
    "filter:drop-shadow(0 0 6px color-mix(in srgb, var(--destructive) 45%, transparent))",
    "will-change:transform"
  ].join(";"), t.innerHTML = mo, t;
}
function bo(e) {
  const t = Yt(e, Ft, 1, !0), n = go(e), o = po(e);
  document.body.appendChild(o);
  for (const w of n)
    document.body.appendChild(w);
  document.body.appendChild(t);
  const r = document.body.style.getPropertyValue("cursor"), i = document.body.style.getPropertyPriority("cursor");
  document.body.style.setProperty("cursor", "none");
  let s = window.innerWidth / 2, c = window.innerHeight / 2;
  const u = Ie + 1, f = new Float64Array(u).fill(s), h = new Float64Array(u).fill(c);
  let g = 0;
  const d = () => {
    const w = he + Wt, S = he + Bt / 2, x = s - w, M = c - S, I = Math.atan2(M, x) * 180 / Math.PI + 180;
    o.style.transform = `translate(${he}px, ${he}px) rotate(${I}deg)`;
  };
  let m = 0, b = 0;
  const T = (w, S) => {
    w.style.transform = `translate(-50%,-50%) translate(${f[S]}px, ${h[S]}px)`;
  }, y = () => {
    g = (g + u - 1) % u, f[g] = s, h[g] = c, T(t, g);
    for (let w = 0; w < n.length; w++) T(n[w], (g + w + 1) % u);
    b++, m = b > u ? 0 : window.requestAnimationFrame(y);
  }, W = () => {
    b = 0, m || (m = window.requestAnimationFrame(y));
  }, k = (w) => {
    s = w.clientX, c = w.clientY, d(), W();
  };
  return d(), m = window.requestAnimationFrame(y), document.addEventListener("mousemove", k), window.addEventListener("resize", d), window.addEventListener("scroll", d, { passive: !0 }), () => {
    window.cancelAnimationFrame(m), document.removeEventListener("mousemove", k), window.removeEventListener("resize", d), window.removeEventListener("scroll", d), t.parentNode && t.parentNode.removeChild(t);
    for (const w of n)
      w.parentNode && w.parentNode.removeChild(w);
    o.parentNode && o.parentNode.removeChild(o), r ? document.body.style.setProperty("cursor", r, i) : document.body.style.removeProperty("cursor");
  };
}
function Ht(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e;
  if (t.version !== void 0 && t.version !== 1) return null;
  const n = t.version === 1 ? t.x : t.nekoPosX, o = t.version === 1 ? t.y : t.nekoPosY;
  return typeof n != "number" || !Number.isFinite(n) || typeof o != "number" || !Number.isFinite(o) ? null : { version: 1, x: n, y: o };
}
function Xt(e = D.storageKey) {
  let t;
  try {
    t = Ht(
      JSON.parse(window.localStorage.getItem(e) ?? "null")
    );
  } catch {
    return null;
  }
  if (!t) return null;
  const n = (o, r) => {
    const i = Math.min(16, Math.max(0, r / 2));
    return Math.max(i, Math.min(Math.max(i, r - i), o));
  };
  return {
    x: n(t.x, window.innerWidth),
    y: n(t.y, window.innerHeight)
  };
}
function yo(e, t, n = D.storageKey) {
  const o = Xt(n);
  if (!o) return;
  const r = e.current;
  r.nekoPosX = r.mousePosX = o.x, r.nekoPosY = r.mousePosY = o.y, r.nekoVelX = r.nekoVelY = 0, r.currentPath = [], r.pathWaypointIdx = 0, t.style.left = `${r.nekoPosX - 32 / 2}px`, t.style.top = `${r.nekoPosY - 32 / 2}px`;
}
function wo(e, t = D.storageKey) {
  return () => {
    const n = e.current, o = Ht({
      version: 1,
      x: n.nekoPosX,
      y: n.nekoPosY
    });
    if (o)
      try {
        window.localStorage.setItem(t, JSON.stringify(o));
      } catch {
      }
  };
}
const Eo = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAACAAgMAAACZ21+ZAAAACVBMVEUAAAAAAAD///+D3c/SAAAAAXRSTlMAQObYZgAAC05JREFUeNqtWcGK47oSlaCtxaxmIA60vkYN071OQ2SIVnfRCVhfMXf3lm6Iw4t2DyyB6isfVSXZTmZ67tw7N4tWJ3KOqqRSnVMVIcTm85fP4uNXI/7q1f8cQJm/BGhfWxyt/THA8NEXd2U8uoj/Sjis19rT3wch1PQRwLFaAIAAqoNxt7KL/m6EUbniFkc39RFfJk4h4SJbiLCytqfZN2Hc/OkbD48V0JcJRwDyJR9g5YPGWTmJJ4CprN+XmTMNrfBxDSBUzmsAcl1N4iUUgLdqss487F153gNkIdoXyHm1QxLfuLgA9LL4omnLhM6eP5DWZ2uEthXA8lb6nZAAxlUA/0T/NDsNE206gKcZCWTBNgIkMgn+aPABH00DaXDZF4ALPiZUdJDfGCDwTBfCWYgmO0hkUvPt0x/k2VlBGl4ucLWLp7xeAQA+l6OPb0JIj4gYkkrIPw0+mDUCAHCcaADcNAkQGCBDZgscQKTh5HNPe9B0BAAOYHoaPR+kBj4lDz4fyRRfnGt93heTAAHgf58uDADRTcZBJNs1XAhAZ8ieTYm7ciy0AvrANjVGDwwAMFmAQLZr8JmPL2aKwd6FYRUHBJTRF9lZd64AgwfwAEODhvZ4wq0PfDAa0nyMZJsCSFe8FCH4K3sEo2m7jDiP6AJ9EQ12uGLTxf0NAP4TdkL4ECEZjBPIGGA9etKL9hQthewJJo5mdWcB+gIT7i5Apr1DgEZY3M0sGhjJ1wYu2bHPFwJ4RYBnBggLgM+uBEBDmymE7T1to/VlOz1vPp5zdnzCaQbY9d0I2Z/L8eC1kTCGEot15EyGgVRCJMMkFAJch+P4ZC09KJyD0ZCp9H4Z07spntdzzF0WCq4O+qEzQjRHBG6tpxiO4PGLNEYa3QUDoc3d6PcFQCJAiDmfiQ60G4Q4Zhgp9r130+3IN32vhpaTEGTRCwUJfOJ71jRGiGMNE0/BT+PAYwnmmrilZYAM6fC25KbWWgRovPe93a/HE3TTnL1KLn/EzbU2fk8GW+gdRtJ6rNepXwAaIawDm87fAbTWttbu78Y7qujLo092J/7Rqxe/+dr8o299+fx5tybUv60Pvnz+QpfC2ulv6gPGlq/tK1NbN/2qPmgLSzJ26yKeRntinmisWUuE3awPlomGQ7+S5SMl440LDPApfyuPkTDYO9YHzV5D2aOm48tXA3AbMBVK7wtTvZR1HGA0WWAK1bnxld/BcjKcZnqPnI/4g/+Wm8GXvCv6oPGmL1/wwMLAlkCeAWYhYGuONcic5WM9lviWUFNR5W1eygNrJPkfQbugKJHtTjNAduiCNB0AOadKHir6APO9j4Y2WxWegUEOxxmgkOtwhEqWhQ6KBRo4d36Cb7amumk7eLcCeDdCTn1RFiXXVn0wZ2+k129CyAQZojc+Fn2AABezkdl7zL2UvVmnsT5gxJpajFARwAcwbq0PwusbJvVEADlkZteiD9YAchD6nVjVPFfDcFP9ZZIAiQCanBKZXvUB53eKOqMGoZ+I1wdZ9QHqAUgFYBDCnVJKJEeLPmAAkpeDHkSPIgoFQ1f0ATFfGlQIBCAh5UBIsz5wsQCo0Z3Fmy4AxFQDZVW0aAawLruMqW9mZx0KB7rkr2KH/D4iQK6GEUAXgs30XtdAmgEcP7kN2ScSSb53UcgeVj4OuJcfAQQ+ME/0LiTEQI+QPiCAMed3Fe4BZn2g7gD6ju9XM68AfT7TaXpekLTxog/UhVwo+kDIPnMFoWrMap/zIC8QODFUgFkfyCPEdOZdj4NQoYM93goZHJCYQRMHYa2/5gIwByA7c/DJ4rFdPRwGoZyPAxOVh2daK0JCCe+vE5M5VxyLPji49I7sHMacz6JRloQP6wOOVYv50Qem3gbgKm70QQd2t9IHjeEcWPQBGh1Rt2jLqv6hi/2qPKJjMmKz6ANp9mt9QEICH21kR7nw4Xnf35ZvTMkf6QMCYJZp6AsPXx/6H3LyB/qA8viaph6+Phx+zMkf64O9NDcAX39PDPw2wPdsvfuuMP/pS94Sv7Qu1vOSg/iFlsSyoyS21AHgOPykZzDrF23unpIkidUlpMuwDi0jzFz0t6LNxS/p75ZpOhjx1mKyG+ojEv0gTzYlVvzcXtDTLYACUgIrAAVRzmHzWLREa2FaFfYrAAlHfzWUN3Ktz+GJAneqHqtJSFdoR3asC2Q3mgLgffgmFLJ0BUjvqLrIVtoPPVBmM2wflHxQexvew3V/awECaK6tXOT7tsUqUJolmVZCIgDMRCGENANEIR5dPtDlNKLJTK4HFI0eKlNVnwIAlqqjp3zBzYkohE6nTIlwJ9EUnQF6XYrqYV0uqgAR2xUJINAH9gSXqxC6x+yrAgxbyFw7Y9VddcGsD/Y6MQ9kFym1EA9chWhTGAlgQpoXGnUBmFkXzPqg9/mKzLMwFEDuenQhsOsRCkDg/WBdoHCcuJEFNyztwWGpWwGiY2RVAKouUCklKp41Mxll3wPnxARgsbYOU9FeFSClYdYFCkcEcFVhOtp7pPVMtsjM1d0dQNUFKmRHDYtTKBHlyeQ3Ys8R726HslF23IhAIrIpjXMgEU0j96a5fZACGNGjzb2d5ksjO7RoYM7EpQrANnDHQ8OsEwjA455Zyml61g8OIgOkBaBBgDOF7Q2ArroQj6OGRfRZyFy0TqF17ULGtpFGKbUCIAljytKkrbLP3dgL0ecEFzMDPCLAgSL0BkB2ELkceCVtLHyye9ldhfCnbF/JeQJoQ8h5REYtRXyNRAmZChLsE1xQsBxQyuFunXKRe6S1JZL4gDd9BojcYezAH5d+gWKe3aHTiXx75HIBxRemJMyWpSE1zdt+XPoFcldJRgUuLHUXv4qlj9QLX+jED6pUIOQC9gm8XRWzzWi4lfm8Z05s9lwh9XOXV+a7foFPq09kzeq3pLqbAfpbpVD7BN+9Hu9ZuV9K91+q3h8+AvjV18PXB/MvNA1+UIv/qj5opLlbU7OOa12sW/ZTffD4MhzuAEbPBcXcGlc/A9AvQ19p/4E/Sdc9V/HnuTPfzPpg8VGydisADzj/uQCkuMFrmmpLy8d21gf4lrekhanFeuLyTpcO5wuTpZzNGkBRVp5l5baU+33e4T30F+4PP82yU6davufaYcD+XdEHNEEr6V6izGFy3fD8RizFD+qDCoDZt+iD2kjATepq0W2ENDhPSq/p4DsLsCnC+qApjQR0IfoFQGxwHg2QLpd+QOnCEMChGqawQczd1zL6FYeK2lOfqIaugaSZGyn3qXNJ/E2zNB7yquha8vi2pCrUB24GkNmBh2A2qqsAHttGlublfqn6Z6lL+iDOAJAygBseX1IB6EMOq7pxBkCOC7XTAK/VVElc+zLprtbQfUphtQeyVn1Ilmmo+sAgc/QHbtkDPE06YIGJX0R9QNmZ5nkP1wCkD8ZZD2rsd8PQExCZfMohmUUvIgBJwaoTVS2umdoYYHokgDPrCG6vFepDgFSRoCgK1uOkD7RH54eGAEzpuTB5dhFvIz4fpxW1kT4ws6h20WeopEsZEAGey/wbH1paA7A+mH9UQ1GAlPfifce846i4p3lZugNpWADknT7Awxp7I7a+L9IYab38oPFSXL6sAO71AVYTHlWd9/kWQLKy3QZXfivl26gvt/pA2hbGNFA8FCleIvAV4Eq1eMh9STx4TP71Vh8IoVyOA0oi7gagPoir+f4lxKNYKpAW9cFh9XuCkNEOOyG9LdnikfsGdb5vLMXdkswlK9b6ewL+VIkaZXQ1W3DfoM5vhOzyLcC9PmgxcTVTbTPoSF+g+X1pGP+ITu70gRr0XC7Kqc7Hn/Sw7/SBGpaClQDWvy/8uJi+r7QrB6udfPstMpdG7P7FnsH/AUDXZtHDzI5RAAAAAElFTkSuQmCC", Vt = {
  classic: Eo
}, Ao = {
  black: () => import("./oneko/black-CSnOi7Js.js"),
  "blue-frost": () => import("./oneko/blue-frost-CzoWqm9I.js"),
  calico: () => import("./oneko/calico-DlSQ3YRN.js"),
  catppuccin: () => import("./oneko/catppuccin-CakPsts6.js"),
  ghost: () => import("./oneko/ghost-ChHhx0TR.js"),
  ginger: () => import("./oneko/ginger-CmRzKyaP.js"),
  gray: () => import("./oneko/gray-CDeII2-x.js"),
  honey: () => import("./oneko/honey-k7yJW9HL.js"),
  lavender: () => import("./oneko/lavender-qcD36CNx.js"),
  maia: () => import("./oneko/maia-Drkyyhjf.js"),
  "midnight-blue": () => import("./oneko/midnight-blue-mJmGRlEs.js"),
  mint: () => import("./oneko/mint-COx44DO2.js"),
  mocha: () => import("./oneko/mocha-CJDgZKkT.js"),
  peach: () => import("./oneko/peach-Dn2u-VVg.js"),
  sage: () => import("./oneko/sage-Dweo4Jco.js"),
  siamese: () => import("./oneko/siamese-DnBAlMKg.js"),
  silver: () => import("./oneko/silver-DbjnXuwQ.js"),
  spirit: () => import("./oneko/spirit-iZXCZLlX.js"),
  "strawberry-milk": () => import("./oneko/strawberry-milk-BXWFYS7y.js"),
  tora: () => import("./oneko/tora-BKS1lD50.js"),
  tuxedo: () => import("./oneko/tuxedo-CxcBiwPl.js"),
  valentine: () => import("./oneko/valentine-BGFalFXn.js"),
  vaporwave: () => import("./oneko/vaporwave-CUo1Qkib.js")
}, To = [
  { id: "classic", name: "Classic", description: "The little cat that started it all" },
  { id: "black", name: "Black", description: "A tiny midnight shadow" },
  { id: "gray", name: "Gray", description: "Soft fur, softer footsteps" },
  { id: "calico", name: "Calico", description: "A patchwork of mischief" },
  { id: "tora", name: "Tora", description: "A little tiger at heart" },
  { id: "catppuccin", name: "Catppuccin", description: "A warm cup of cat" },
  { id: "ghost", name: "Ghost", description: "A pleasantly spooky companion" },
  { id: "silver", name: "Silver", description: "Moonlight on little paws" },
  { id: "spirit", name: "Spirit", description: "A curious little daydream" },
  { id: "valentine", name: "Valentine", description: "Wears a heart on every paw" },
  { id: "maia", name: "Maia", description: "Small paws, big personality" },
  { id: "vaporwave", name: "Vaporwave", description: "Dreaming in pink and purple" },
  { id: "ginger", name: "Ginger", description: "Marmalade fur and a cream-colored chest" },
  { id: "sage", name: "Sage", description: "A little garden companion" },
  { id: "siamese", name: "Siamese", description: "Chocolate points and bright blue eyes" },
  {
    id: "strawberry-milk",
    name: "Strawberry Milk",
    description: "Soft pink with a splash of cream"
  },
  { id: "blue-frost", name: "Blue Frost", description: "Snowy paws and an icy blue coat" },
  { id: "lavender", name: "Lavender", description: "Lilac fur and a little daydream" },
  { id: "tuxedo", name: "Tuxedo", description: "Dressed up in a white bib and socks" },
  { id: "peach", name: "Peach", description: "Apricot fur with a touch of vanilla" },
  { id: "honey", name: "Honey", description: "Golden fur and a sunny disposition" },
  { id: "mocha", name: "Mocha", description: "Cocoa fur with a splash of milk" },
  { id: "mint", name: "Mint", description: "Fresh turquoise and snowy little paws" },
  { id: "midnight-blue", name: "Midnight Blue", description: "Navy fur with a silver lining" }
], Gt = Ao, So = /* @__PURE__ */ new Set(["classic", ...Object.keys(Gt)]);
To.filter(
  (e) => Xe(e.id)
);
function Xe(e) {
  return typeof e == "string" && So.has(e);
}
const Re = /* @__PURE__ */ new Map([["classic", Vt.classic]]), Ce = /* @__PURE__ */ new Map();
function vo(e = "classic") {
  return Re.get(Xe(e) ? e : "classic");
}
async function ko(e = "classic") {
  const t = Xe(e) ? e : "classic", n = Re.get(t);
  if (n) return n;
  const o = Gt[t];
  if (!o) return Vt.classic;
  let r = Ce.get(t);
  return r || (r = o().then(
    ({ default: i }) => (Re.set(t, i), i),
    (i) => {
      throw Ce.delete(t), i;
    }
  ), Ce.set(t, r)), r;
}
const Co = 1800 * 1e3, zt = 999;
function xo(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const { version: t, affection: n, lastVisit: o } = e;
  return t !== 1 || typeof n != "number" || !Number.isFinite(n) || typeof o != "number" || !Number.isFinite(o) ? null : {
    version: 1,
    affection: Math.max(0, Math.min(zt, Math.floor(n))),
    lastVisit: o
  };
}
function Mo(e) {
  try {
    return xo(JSON.parse(window.localStorage.getItem(e) ?? "null"));
  } catch {
    return null;
  }
}
function Oe(e, t, n = Date.now()) {
  try {
    window.localStorage.setItem(e, JSON.stringify({ version: 1, affection: t, lastVisit: n }));
  } catch {
  }
}
function Ut(e) {
  return e >= 15 ? 3 : e >= 5 ? 2 : e >= 1 ? 1 : 0;
}
const Po = {
  0: ["oh. a new hooman", "who are you. do you have snacks", "hello, stranger"],
  1: ["you again. acceptable", "I remember you. vaguely", "back so soon?"],
  2: ["my hooman is back!", "I saved you a warm pixel", "there you are. I waited"],
  3: [
    "I missed you. don't tell anyone",
    "best hooman has returned",
    "finally. I have so much to tell you"
  ]
};
function Lo(e, t = Date.now()) {
  if (e && t - e.lastVisit < Co) return null;
  const n = Po[Ut(e?.affection ?? 0)];
  return n[Math.floor(Math.random() * n.length)];
}
const Io = { speed: 1, freerun: 1, idle: 1 };
function Ro(e) {
  return e >= 5 && e < 8 ? { speed: 1.25, freerun: 2.5, idle: 1.5 } : e >= 8 && e < 12 ? { speed: 1.1, freerun: 1.4, idle: 1 } : e >= 12 && e < 17 ? { speed: 0.9, freerun: 0.7, idle: 0.6 } : e >= 17 && e < 21 ? { speed: 1.25, freerun: 2.5, idle: 1.5 } : e >= 21 && e < 23 ? { speed: 1, freerun: 0.8, idle: 0.8 } : { speed: 0.7, freerun: 0.25, idle: 0.35 };
}
const Oo = [
  "nom nom nom",
  "fish! my favorite food group",
  "more please",
  "this is why I keep you around",
  "crunchy. 5 stars"
], _o = [
  "I meant to do that",
  "nailed the landing",
  "10/10 would fly again",
  "always land on my feet",
  "wheee. again?"
], No = [
  "HEY. rude",
  "I was not done being held",
  "this is a lawsuit",
  "my dignity. gone",
  "do that again and I sit on your keyboard"
], Do = [
  "put me down",
  "unhand me, hooman",
  "I am a liquid",
  "where are we going"
], Fo = [
  "if I fits, I sits",
  "this box is mine now",
  "perfect fit",
  "box. good."
], Wo = [
  "...",
  "don't you dare look away",
  "what's this",
  "watch this"
], Bo = [
  "oops",
  "it was in my way",
  "gravity check: still works",
  "I regret nothing",
  "you saw nothing"
], Yo = [
  "purrrrrr",
  "you are my favorite",
  "more pets. now. forever",
  "this is the good stuff",
  "*slow blink*"
];
function Ho(e) {
  const t = e.stateRef.current;
  return t.grab && t.grab.phase !== "landed" ? "alert" : t.freerunMode ? "freerun" : t.idleAnimation === "sleeping" ? "sleeping" : t.idleAnimation ? t.idleAnimation : t.idleTime > 0 ? "idle" : "moving";
}
function Ci(e) {
  return e.bubbleVisible ? "showing" : e.bubbleCooldown > 0 ? `cd ${e.bubbleCooldown}f` : "ready";
}
function Xo(e, t) {
  const n = e.cfg.sounds[t], o = n ?? pn[t], r = typeof o == "string" ? o : o[Math.floor(Math.random() * o.length)];
  return !r || n !== void 0 ? r : `${e.cfg.soundBasePath}/${r.slice(r.lastIndexOf("/") + 1)}`;
}
function Y(e, t, n = !1) {
  const o = e.stateRef.current;
  if (!o.cfg.meow || o.soundCooldown > 0 && !n) return;
  const r = Xo(o, t);
  if (!r) return;
  const i = new Audio(r);
  i.volume = o.cfg.volume, o.soundCooldown = 20, i.play().catch(() => {
    o.soundCooldown = 0;
  });
}
function Vo(e) {
  const t = e.frameStep;
  e.frameCount += t, e.mouseCircleWinding *= 0.96 ** t, Math.abs(e.mouseCircleWinding) < 0.35 && (e.mouseCircleWinding = 0, e.loopPrevAngle = null), e.soundCooldown = Math.max(0, e.soundCooldown - t);
}
function et(e, t) {
  return Math.floor(e.frameCount / t) > Math.floor((e.frameCount - e.frameStep) / t);
}
function tt(e, t) {
  const n = Math.max(0, Math.min(1, t));
  return e.frameStep === 1 ? n : 1 - (1 - n) ** e.frameStep;
}
function _(e, t) {
  const n = e.stateRef.current;
  let o = Math.floor(Math.random() * t.length);
  return o === n.lastBubbleMsg && (o = (o + 1) % t.length), n.lastBubbleMsg = o, t[o];
}
function Go(e) {
  const t = e.stateRef.current;
  if (t.idleAnimation === "sleeping")
    return _(e, ht);
  if (typeof t.cfg.bubbleText == "string") {
    if (t.cfg.bubbleText.trim()) return t.cfg.bubbleText;
  } else {
    const n = [...new Set(t.cfg.bubbleText.filter((o) => o.trim()))];
    if (n.length) return _(e, n);
  }
  if (t.idleAnimation === "tired")
    return _(e, un);
  if (t.idleAnimation === "scratchSelf")
    return _(e, ln);
  if (t.idleAnimation === "alert")
    return _(e, dn);
  if (t.idleAnimation?.startsWith("scratchWall"))
    return _(e, fn);
}
function zo(e) {
  const t = e.stateRef.current, n = Go(e);
  return n || (t.season && Math.random() < 0.35 ? _(e, Sn[t.season]) : t.idleTime > 0 ? _(e, an) : Math.abs(t.mouseCircleWinding) >= 6.2 ? _(e, cn) : _(e, sn));
}
function Uo(e) {
  return zo(e);
}
function Ae(e, t, n, { forced: o = !1 } = {}) {
  const r = e.stateRef.current;
  return !o && (!r.cfg.bubbleEnabled || r.bubbleForced && r.bubbleVisible) ? !1 : (r.bubbleVisible = !0, r.bubbleForced = o, r.bubbleTimer = n, r.bubbleCooldown = 0, e.bubbleTextEl.textContent = t(), e.bubbleEl.style.opacity = "1", !0);
}
function Zo(e, t) {
  Ae(
    e,
    () => Uo(e),
    e.stateRef.current.cfg.bubbleDisplayFrames,
    t
  );
}
function Zt(e) {
  const t = e.stateRef.current;
  t.bubbleVisible = !1, t.bubbleForced = !1, e.bubbleEl.style.opacity = "0", t.bubbleCooldown = t.cfg.bubbleCooldown;
}
function Ko(e, t) {
  e.bubbleEl.style.transformOrigin = "top center", e.bubbleEl.style.flexDirection = t ? "column-reverse" : "column", e.bubbleTail.style.cssText = t ? "transform:scaleY(-1);margin-top:0;margin-bottom:-2px;" : "transform:none;margin-top:-2px;margin-bottom:0;";
}
function qo(e) {
  const t = e.stateRef.current, n = Math.floor(t.nekoPosX), o = Math.floor(t.nekoPosY), r = window.innerWidth, i = window.innerHeight, s = e.bubbleEl.offsetWidth || e.bubbleTextEl.offsetWidth || 100, c = e.bubbleEl.offsetHeight || 34, u = t.cfg.scale * t.cfg.bubbleScale, f = 6, h = 32 * t.cfg.scale / 2, g = Math.floor(o - h - 8 - c * u), d = Math.floor(o + h + 8), m = t.cfg.bubblePlacement === "below" || t.cfg.bubblePlacement === "auto" && g < f && o < i / 2, b = Math.max(
    f,
    Math.min(i - f - c * u, m ? d : g)
  );
  e.bubbleEl.style.top = `${Math.round(b)}px`, e.bubbleEl.style.transform = `translateX(-50%) scale(${u})`, Ko(e, m);
  const T = s * u / 2;
  let y = n;
  T * 2 > r - f * 2 ? y = r / 2 : n - T < f ? y = f + T : n + T > r - f && (y = r - f - T), e.bubbleEl.style.left = `${Math.round(y)}px`;
}
function Qo(e) {
  const t = e.stateRef.current;
  t.bubbleTimer -= t.frameStep, t.bubbleTimer <= 0 && Zt(e);
}
function $o(e) {
  const t = e.stateRef.current;
  t.bubbleCooldown -= t.frameStep;
}
function jo(e) {
  const t = e.stateRef.current, n = Math.max(1, Math.round(t.cfg.idleThreshold / 100)), o = t.cfg.bubbleChance * 0.16, r = t.cfg.bubbleChance * 0.01, i = Math.abs(t.mouseCircleWinding), c = t.idleTime === 0 && i >= 6.2 ? 4.2 : 1;
  return t.idleTime > n && Math.random() < tt(t, o) ? !0 : t.idleTime === 0 && Math.random() < tt(t, r * c);
}
function Kt(e) {
  const t = e.stateRef.current;
  if (t.sayRequest) {
    const { text: n, frames: o } = t.sayRequest;
    Ae(e, () => n, o, { forced: !0 }), t.sayRequest = null;
  }
  if (!t.cfg.bubbleEnabled && !t.bubbleForced) {
    t.bubbleVisible && Zt(e);
    return;
  }
  if (qo(e), t.bubbleVisible) {
    Qo(e);
    return;
  }
  if (t.bubbleCooldown > 0) {
    $o(e);
    return;
  }
  jo(e) && Zo(e);
}
function V(e, t, n) {
  const o = We[t];
  if (!o?.length)
    return;
  const r = o[n % o.length];
  if (e.el.style.backgroundPosition = `${r[0] * 32}px ${r[1] * 32}px`, e.hat) {
    const i = kn(r[0], r[1]);
    e.hat.style.display = i ? "" : "none", i && (e.hat.style.transform = `translate(${i.left}px, ${i.top}px)`);
  }
}
function Jo(e) {
  if (e >= 157.5 || e < -157.5)
    return "W";
  for (const t of yn)
    if (e >= t.min && e < t.max)
      return t.dir;
  return "E";
}
function er(e, t) {
  return Math.abs(e) < 1 && Math.abs(t) < 1 ? null : Jo(Math.atan2(t, e) * (180 / Math.PI));
}
function ne(e) {
  const t = e.stateRef.current;
  t.currentRotation !== 0 && (t.currentRotation = 0, e.el.style.transform = `scale(${t.cfg.scale}) rotate(0deg)`);
}
const nt = 600, tr = 50, nr = 0.25, me = 300, or = 150, ot = 12, rr = 5e3, ge = 3, ir = 1.6, ar = "a,button,input,select,textarea,label,summary,[role='button'],[contenteditable]";
function U(e, t) {
  Ae(
    e,
    () => _(e, t),
    e.stateRef.current.cfg.bubbleDisplayFrames
  );
}
function qt(e) {
  return e.affection = Math.min(zt, e.affection + 1), e.cfg.affection && Oe(e.affectionKey, e.affection), e.affection;
}
function be(e) {
  e.typingNap = !1, e.freerunMode = !1, e.idleAnimation = null, e.idleAnimationFrame = 0, e.idleTime = Math.max(e.idleTime, 1);
}
function _e(e) {
  const t = e.stateRef.current;
  F(), be(t);
  const n = qt(t);
  U(e, t.cfg.affection && Ut(n) >= 2 ? Yo : hn), Y(e, "pet"), t.handlers.onPet?.({ affection: n });
}
const K = /* @__PURE__ */ new Map();
function sr(e, t) {
  if (K.has(e) || !(e instanceof HTMLElement || e instanceof SVGElement)) return;
  const n = e.getBoundingClientRect(), o = Math.max(0, window.innerHeight - n.bottom - 4), r = e.animate(
    [
      { transform: "none", offset: 0 },
      {
        transform: `translateX(${t * 6}px) rotate(${t * 12}deg)`,
        offset: 0.25
      },
      {
        transform: `translate(${t * 48}px, ${o}px) rotate(${t * 100}deg)`,
        offset: 1
      }
    ],
    {
      duration: 700,
      easing: "cubic-bezier(0.5, 0, 0.9, 0.6)",
      fill: "forwards"
    }
  ), i = setTimeout(() => {
    r.playbackRate = 2, r.reverse();
    const s = () => {
      K.get(e)?.animation === r && K.delete(e);
    };
    r.finished.then(() => {
      r.cancel(), s();
    }, s);
  }, rr);
  K.set(e, { animation: r, tidy: i });
}
function cr() {
  for (const { animation: e, tidy: t } of K.values())
    clearTimeout(t), e.cancel();
  K.clear();
}
function rt(e) {
  const t = e.getBoundingClientRect();
  return t.width > 0 && t.height > 0 && t.top >= 0 && t.left >= 0 && t.bottom <= window.innerHeight && t.right <= window.innerWidth;
}
const it = /* @__PURE__ */ new WeakSet();
function lr(e, t) {
  const n = document.caretRangeFromPoint?.(e, t)?.startContainer;
  if (!n || n.nodeType !== Node.TEXT_NODE || !n.textContent?.trim()) return !1;
  const o = document.createRange();
  return o.selectNodeContents(n), [...o.getClientRects()].some(
    (r) => e >= r.left && e <= r.right && t >= r.top && t <= r.bottom
  );
}
function ur(e) {
  const t = () => e.stateRef.current, { el: n } = e;
  let o = "", r = -1 / 0, i = null, s = 0, c = null, u;
  const f = /* @__PURE__ */ new WeakSet(), h = () => {
    const a = t(), l = String(a.cfg.seasonal);
    if (l === o && a.frameCount - r < nt) return;
    o = l, r = a.frameCount;
    const p = Tn(a.cfg.seasonal);
    if (p === a.season && (e.hat || !p) || (a.season = p, e.hat?.remove(), e.hat = void 0, !p)) return;
    const A = document.createElement("div");
    A.setAttribute("data-oneko-hat", p), A.style.cssText = `position:absolute;left:0;top:0;width:${yt}px;height:${wt}px;pointer-events:none;display:none`, A.innerHTML = vn(p), n.appendChild(A), e.hat = A;
  }, g = () => {
    const a = t();
    a.cfg.timeOfDay ? a.frameCount - a.moodCheckedFrame >= nt && (a.mood = Ro((/* @__PURE__ */ new Date()).getHours()), a.moodCheckedFrame = a.frameCount) : (a.mood = Io, a.moodCheckedFrame = -1 / 0);
  }, d = () => {
    const a = t();
    if (!a.cfg.affection) {
      a.affectionLoaded = !1;
      return;
    }
    if (a.affectionLoaded) return;
    a.affectionLoaded = !0;
    const l = Mo(a.affectionKey);
    a.affection = Math.max(a.affection, l?.affection ?? 0);
    const p = Lo(l);
    Oe(a.affectionKey, a.affection), p && a.cfg.bubbleEnabled && (a.sayRequest = {
      text: p,
      frames: a.cfg.bubbleDisplayFrames
    });
  }, m = () => {
    const a = t().cfg.grabbable;
    a !== i && (i = a, n.style.pointerEvents = a ? "auto" : "none", n.style.cursor = a ? "grab" : "", n.style.touchAction = a ? "none" : "", a ? n.hasAttribute("aria-label") || (n.title = "Drag to toss, click to pet") : n.removeAttribute("title"));
  }, b = () => {
    const a = t();
    if (a.grab || !a.cfg.followCursor || a.typingNap || a.held) return;
    const l = a.errand?.kind;
    if (l === "goTo" || l === "sit") return;
    const p = Xn(a.nekoPosX, a.nekoPosY, (E) => f.has(E));
    if (p && l !== "treat") {
      be(a), a.errand = { kind: "treat", treat: p, frames: 0 };
      return;
    }
    if (a.errand || a.cfg.laserPointer || a.perchTarget || a.zoneState.targetId || (a.errandCooldown -= a.frameStep) > 0 || (a.errandCooldown = tr, a.idleTime === 0 || Math.random() >= nr)) return;
    const A = 32 * a.cfg.scale, P = [...document.querySelectorAll("[data-oneko-box]")].filter((E) => {
      const L = E.getBoundingClientRect();
      return rt(E) && L.width >= A * 0.75 && L.height >= A * 0.5;
    }), R = [...document.querySelectorAll("[data-oneko-knockable]")].filter(
      (E) => rt(E) && !K.has(E)
    ), v = [...P, ...R][Math.floor(Math.random() * (P.length + R.length))];
    if (v)
      if (P.includes(v))
        a.errand = { kind: "box", el: v, frames: 0, arrived: !1 };
      else {
        const E = v.getBoundingClientRect();
        a.errand = {
          kind: "knock",
          el: v,
          frames: 0,
          phase: "approach",
          // Approach from the side the cat is already on, then push the other way.
          direction: a.nekoPosX <= E.left + E.width / 2 ? 1 : -1
        };
      }
  }, T = () => {
    const a = t();
    h(), g(), d(), m(), a.petRequest && (a.petRequest = !1, _e(e)), b();
  }, y = (a = 0) => {
    const l = t();
    l.errand = null, a && (l.errandCooldown = a);
  }, W = () => {
    const a = t(), l = a.errand, p = !l && a.cfg.followCursor && !a.typingNap && !a.held && !a.perchTarget && !a.focusTarget && !a.leaderTarget && !a.zoneState.targetId, A = Math.hypot(a.mousePosX - a.nekoPosX, a.mousePosY - a.nekoPosY);
    if (p ? A > 160 && a.idleTime === 0 ? a.chasingFar = !0 : a.chasingFar && a.idleTime > 0 && (a.chasingFar = !1, a.handlers.onCatchCursor?.()) : a.chasingFar = !1, !l || l.kind === "sit") return;
    const P = Lt(a, l);
    if (!P) {
      l.kind === "goTo" && l.resolve?.(!1), y();
      return;
    }
    const R = Math.hypot(P.x - a.nekoPosX, P.y - a.nekoPosY), v = R < 14 || a.idleTime > 2 && R < 64;
    switch (l.kind) {
      case "goTo":
        !l.arrived && (v || a.idleTime > 2 && ++l.frames > 30) && (l.arrived = !0, l.resolve?.(!0), l.resolve = void 0);
        return;
      case "treat":
        if (v) {
          if (Vn(l.treat)) {
            const E = qt(a);
            U(e, Oo), Y(e, "eat"), a.handlers.onTreat?.({ affection: E });
          }
          y();
        } else (++l.frames > 300 || a.idleTime > 20) && (f.add(l.treat), y());
        return;
      case "box":
        l.arrived ? ++l.frames > or && y(me) : v ? (l.arrived = !0, l.frames = 0, U(e, Fo), a.cfg.sleepEnabled && (a.idleAnimation = "sleeping", a.idleAnimationFrame = 0)) : ++l.frames > 100 && y(me);
        return;
      case "knock":
        if (l.phase === "approach") {
          v ? (l.phase = "stare", l.frames = 0, be(a), U(e, Wo)) : ++l.frames > 100 && y(me);
          return;
        }
        V(
          e,
          ++l.frames >= ot ? l.direction === 1 ? "E" : "W" : "idle",
          l.frames
        ), l.frames >= ot && (sr(l.el, l.direction), U(e, Bo), Y(e, "hiss", !0), y(me));
        return;
    }
  }, k = (a, l) => {
    const p = t();
    p.nekoPosX = a, p.nekoPosY = l, n.style.left = `${Math.floor(a - 32 / 2)}px`, n.style.top = `${Math.floor(l - 32 / 2)}px`;
  }, w = (a) => {
    const l = t();
    cancelAnimationFrame(s), s = 0, l.grab = { phase: "landed", frames: 8 }, l.nekoVelX = l.nekoVelY = 0, l.currentPath = [], ne(e), U(e, a ? No : _o), Y(e, a ? "hiss" : "pet");
  }, S = (a, l, p) => {
    let A = performance.now(), P = 0;
    const R = (v) => {
      const E = t();
      if (E.grab?.phase !== "flying") return;
      const L = Math.min(50, v - A);
      if (A = v, E.cfg.paused) {
        s = requestAnimationFrame(R);
        return;
      }
      const q = { x: E.nekoPosX, y: E.nekoPosY };
      let H = q.x + a * L, Q = q.y + l * L;
      const Ge = window.innerWidth - 16, ze = window.innerHeight - 16;
      (H < 16 || H > Ge) && (a *= -0.5, H = Math.max(16, Math.min(Ge, H))), (Q < 16 || Q > ze) && (l *= -0.5, Q = Math.max(16, Math.min(ze, Q)));
      const le = Pt(q, { x: H, y: Q }, E.zoneState.blocked);
      (le.x !== H || le.y !== Q) && (a = l = 0), k(le.x, le.y);
      const Ue = Math.exp(-L / 260);
      a *= Ue, l *= Ue, P += a * L * 0.9, n.style.transform = `scale(${E.cfg.scale}) rotate(${P}deg)`, Math.hypot(a, l) < 0.06 ? w(p) : s = requestAnimationFrame(R);
    };
    s = requestAnimationFrame(R);
  }, x = () => {
    const a = t(), l = a.grab;
    return l ? (a.idleAnimation = null, a.freerunMode = !1, l.phase === "landed" ? (V(e, "idle", 0), a.idleTime = Math.max(a.idleTime, 1), --l.frames <= 0 && (a.grab = null), !0) : (V(e, "alert", 0), a.idleTime = 0, !0)) : !1;
  }, M = (a) => {
    const l = t();
    !l.cfg.grabbable || a.button > 0 || l.cfg.paused || (a.preventDefault(), n.setPointerCapture?.(a.pointerId), cancelAnimationFrame(s), be(l), (l.errand?.kind === "box" || l.errand?.kind === "knock") && y(), l.grab = {
      phase: "held",
      samples: [{ x: a.clientX, y: a.clientY, t: a.timeStamp }],
      startT: a.timeStamp,
      travel: 0
    }, n.style.cursor = "grabbing", V(e, "alert", 0), ne(e));
  }, I = (a) => {
    const l = t(), p = l.grab;
    if (p?.phase !== "held") return;
    const A = p.samples.at(-1);
    p.travel += Math.hypot(a.clientX - A.x, a.clientY - A.y), p.samples.push({
      x: a.clientX,
      y: a.clientY,
      t: a.timeStamp
    }), p.samples.length > 8 && p.samples.shift(), k(
      Math.max(16, Math.min(window.innerWidth - 16, a.clientX)),
      Math.max(16, Math.min(window.innerHeight - 16, a.clientY))
    ), l.mousePosX = a.clientX, l.mousePosY = a.clientY, p.travel > 40 && !l.bubbleVisible && Math.random() < 0.02 && U(e, Do);
  }, oe = (a) => {
    const l = t(), p = l.grab;
    if (p?.phase !== "held") return;
    if (n.style.cursor = "grab", p.travel < 6 && a.timeStamp - p.startT < 500) {
      l.grab = null, _e(e);
      return;
    }
    const P = p.samples.filter((H) => a.timeStamp - H.t < 100)[0] ?? p.samples.at(-1), R = Math.max(16, a.timeStamp - P.t);
    let v = (a.clientX - P.x) / R, E = (a.clientY - P.y) / R;
    const L = Math.hypot(v, E);
    if (L > ge && (v = v / L * ge, E = E / L * ge), L < 0.25) {
      w(!1);
      return;
    }
    const q = L > ir;
    l.grab = { phase: "flying", vx: v, vy: E, spin: 0, hard: q }, l.handlers.onToss?.({
      speed: Math.round(Math.min(L, ge) * 1e3)
    }), S(v, E, q);
  }, re = () => {
    t().grab?.phase === "held" && w(!1);
  }, ie = (a) => {
    const l = t();
    if (!l.cfg.treats || it.has(a) || a.target instanceof Element && a.target.closest(ar) || window.getSelection()?.toString().trim() || lr(a.clientX, a.clientY))
      return;
    const p = { x: a.clientX, y: a.clientY };
    l.zoneState.blocked.some((A) => Ee(A, p)) || (it.add(a), kt(p.x, p.y, l.zIndex));
  }, ae = (a) => {
    const l = t(), p = a.getAttribute("data-oneko-say")?.trim();
    if (!p || !l.cfg.bubbleEnabled || l.cfg.paused) return;
    const A = a.getBoundingClientRect();
    Ln(l, {
      x: A.left + A.width / 2,
      y: A.top + A.height / 2
    }) && (l.sayRequest = {
      text: p.slice(0, 200),
      frames: l.cfg.bubbleDisplayFrames
    }, F());
  }, se = (a) => {
    const l = a.target instanceof Element ? a.target.closest("[data-oneko-say]") : null;
    l !== c && (c = l, clearTimeout(u), l && (u = setTimeout(() => ae(l), 350)));
  }, ce = (a) => {
    const l = a.target instanceof Element ? a.target.closest("[data-oneko-say]") : null;
    l && ae(l);
  };
  return m(), n.addEventListener("pointerdown", M), n.addEventListener("pointermove", I), n.addEventListener("pointerup", oe), n.addEventListener("pointercancel", re), document.addEventListener("dblclick", ie), document.addEventListener("mouseover", se), document.addEventListener("focusin", ce), { upkeep: T, tickGrab: x, tickErrand: W, dispose: () => {
    const a = t();
    cancelAnimationFrame(s), clearTimeout(u), n.removeEventListener("pointerdown", M), n.removeEventListener("pointermove", I), n.removeEventListener("pointerup", oe), n.removeEventListener("pointercancel", re), document.removeEventListener("dblclick", ie), document.removeEventListener("mouseover", se), document.removeEventListener("focusin", ce), a.cfg.affection && a.affectionLoaded && Oe(a.affectionKey, a.affection), a.errand?.kind === "goTo" && a.errand.resolve?.(!1), a.errand = null, a.grab = null, a.season = null, e.hat?.remove(), e.hat = void 0;
  } };
}
const fr = "a[href],button,[role='button'],[data-oneko-perch]", dr = 700, hr = /* @__PURE__ */ new Set([
  "button",
  "checkbox",
  "color",
  "file",
  "image",
  "radio",
  "range",
  "reset",
  "submit"
]);
function Qt(e) {
  return e.errand || e.perchTarget ? Math.min(e.cfg.followDistance, 8) : e.leaderTarget ? Math.max(e.cfg.followDistance, 32 * e.cfg.scale) : e.cfg.followDistance;
}
function mr(e) {
  const t = e.stateRef.current;
  t.leaderTarget = Pn(t), t.typingNap && t.cfg.sleepEnabled && t.idleAnimation !== "sleeping" && (t.freerunMode = !1, t.idleAnimation = "sleeping", t.idleAnimationFrame = 0, t.idleTime = Math.max(t.idleTime, 1));
}
function gr(e) {
  return e instanceof HTMLElement ? e.isContentEditable || e instanceof HTMLTextAreaElement ? !0 : e instanceof HTMLInputElement && !hr.has(e.type) : !1;
}
function pr(e) {
  return e.ctrlKey || e.metaKey || e.altKey ? !1 : e.key.length === 1 || e.key === "Backspace" || e.key === "Delete";
}
function $t(e) {
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function br(e) {
  const t = () => e.stateRef.current;
  let n, o = null;
  const r = (u) => {
    const f = t();
    !f.cfg.napWhileTyping || !gr(u.target) || !pr(u) || (f.typingNap = !0, f.perchTarget = null, o = { x: f.mousePosX, y: f.mousePosY });
  }, i = (u) => {
    const f = t();
    if (f.typingNap && (!o || Math.hypot(u.clientX - o.x, u.clientY - o.y) > 4) && (f.typingNap = !1), f.perchTarget = null, f.focusTarget = null, clearTimeout(n), !f.cfg.perchOnHover) return;
    const { clientX: h, clientY: g } = u;
    n = setTimeout(() => {
      const d = t(), m = document.elementFromPoint(h, g)?.closest(fr);
      if (!d.cfg.perchOnHover || !m || m === e.el) return;
      const b = m.getBoundingClientRect();
      b.width === 0 || b.width > window.innerWidth * 0.6 || (d.perchTarget = {
        x: b.left + b.width / 2,
        y: Math.max(16, b.top - 32 * d.cfg.scale / 2 + 4)
      });
    }, dr);
  }, s = (u) => {
    const f = t(), h = u.target;
    if (!f.cfg.followFocus || !(h instanceof Element) || h === e.el || !$t(h)) return;
    const g = h.getBoundingClientRect(), d = 32 * f.cfg.scale / 2 + 8, m = g.bottom + d;
    f.focusTarget = {
      x: Math.min(window.innerWidth - 16, Math.max(16, g.left + g.width / 2)),
      y: m < window.innerHeight - 16 ? m : Math.max(16, g.top - d)
    }, f.perchTarget = null;
  }, c = () => {
    t().perchTarget = null;
  };
  return document.addEventListener("keydown", r, !0), document.addEventListener("mousemove", i), document.addEventListener("focusin", s), window.addEventListener("scroll", c, { passive: !0 }), () => {
    clearTimeout(n), document.removeEventListener("keydown", r, !0), document.removeEventListener("mousemove", i), document.removeEventListener("focusin", s), window.removeEventListener("scroll", c);
    const u = t();
    u.typingNap = !1, u.perchTarget = null, u.focusTarget = null, u.held = !1;
  };
}
const yr = "position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap";
function wr(e) {
  const { el: t } = e, n = document.createElement("span");
  n.setAttribute("aria-live", "polite"), n.style.cssText = yr, t.appendChild(n), t.removeAttribute("aria-hidden"), t.setAttribute("role", "button"), t.setAttribute("aria-label", "Pet the cat"), t.tabIndex = 0;
  let o = 0;
  const r = () => {
    e.stateRef.current.held = !0, $t(t) && (t.style.outline = "2px solid var(--ring, Highlight)", t.style.outlineOffset = "2px");
  }, i = () => {
    e.stateRef.current.held = !1, t.style.outline = "";
  }, s = (u) => {
    u.key !== "Enter" && u.key !== " " || (u.preventDefault(), u.repeat || c());
  }, c = () => {
    _e(e), n.textContent = ++o % 2 ? "The cat purrs." : "The cat purrs happily.";
  };
  return t.addEventListener("focus", r), t.addEventListener("blur", i), t.addEventListener("keydown", s), () => {
    t.removeEventListener("focus", r), t.removeEventListener("blur", i), t.removeEventListener("keydown", s), n.remove(), e.stateRef.current.held = !1;
  };
}
function Er(e, t, n) {
  if (!e.liveStateRef?.current)
    return;
  const o = e.stateRef.current, r = e.liveStateRef.current;
  r.state = n, r.posX = o.nekoPosX, r.posY = o.nekoPosY, r.velMag = Math.hypot(o.nekoVelX, o.nekoVelY), r.idleTime = o.idleTime, r.distToMouse = t, r.frameCount = o.frameCount, r.freerunActive = o.freerunMode, r.freerunTimer = o.freerunTimer, r.bubbleVisible = o.bubbleVisible, r.pathLength = o.currentPath.length, r.obstacleCount = o.obstacleRects.length;
}
function Ar(e, t, n) {
  return !(e.width * e.height < 500 || e.right < 0 || e.bottom < 0 || e.left > t || e.top > n || e.width > t * 0.85 && e.height > n * 0.5);
}
function jt(e, t, n, o, r, i) {
  const s = e + n, c = t + o;
  return s < 0 || s >= r || c < 0 || c >= i ? -1 : s * i + c;
}
function Tr(e = document.querySelectorAll(te)) {
  const t = window.innerWidth, n = window.innerHeight, o = [];
  for (const r of e) {
    if (r.closest('[data-oneko-zone="attract"],[data-oneko-box]')) continue;
    const i = r.getBoundingClientRect();
    Ar(i, t, n) && o.push({ left: i.left, top: i.top, right: i.right, bottom: i.bottom });
  }
  return o;
}
function Sr(e, t, n) {
  const o = new Uint8Array(t * n);
  for (const r of e) {
    const i = Math.max(0, Math.floor((r.left - 8) / 16)), s = Math.min(t - 1, Math.ceil((r.right + 8) / 16)), c = Math.max(0, Math.floor((r.top - 8) / 16)), u = Math.min(n - 1, Math.ceil((r.bottom + 8) / 16));
    for (let f = c; f <= u; f++)
      for (let h = i; h <= s; h++)
        o[f * t + h] = 1;
  }
  return o;
}
function at(e, t, n, o) {
  const r = Math.max(0, Math.min(n - 1, Math.floor(e / 16)));
  return Math.max(0, Math.min(o - 1, Math.floor(t / 16))) * n + r;
}
function Jt(e, t) {
  return {
    x: (e % t + 0.5) * 16,
    y: (Math.floor(e / t) + 0.5) * 16
  };
}
function st(e, t, n, o) {
  if (t[e] === 0)
    return e;
  const r = new Uint8Array(t.length), i = [e];
  r[e] = 1;
  let s = 0;
  for (; s < i.length; ) {
    const c = i[s++], u = Math.floor(c / n), f = c % n;
    for (const [h, g] of gt) {
      const d = jt(u, f, h, g, o, n);
      if (!(d === -1 || r[d])) {
        if (r[d] = 1, t[d] === 0)
          return d;
        i.push(d);
      }
    }
  }
  return e;
}
function vr(e, t) {
  let n = t;
  for (; n > 0; ) {
    const o = Math.floor((n - 1) / 2);
    if (e[o][0] <= e[n][0])
      break;
    const r = e[o];
    e[o] = e[n], e[n] = r, n = o;
  }
}
function kr(e, t) {
  const n = e.length;
  let o = t;
  for (let r = 0; r < n; r++) {
    let i = o;
    const s = 2 * o + 1, c = 2 * o + 2;
    if (s < n && e[s][0] < e[i][0] && (i = s), c < n && e[c][0] < e[i][0] && (i = c), i === o)
      break;
    const u = e[i];
    e[i] = e[o], e[o] = u, o = i;
  }
}
function Cr(e, t) {
  const n = e.map((r) => Jt(r, t));
  if (n.length <= 2)
    return n;
  const o = [n[0]];
  for (let r = 1; r < n.length - 1; r++) {
    const i = o.at(-1), s = n[r], c = n[r + 1], u = (s.x - i.x) * (c.y - s.y) - (s.y - i.y) * (c.x - s.x);
    Math.abs(u) > 1e-6 && o.push(s);
  }
  return o.push(n.at(-1)), o;
}
function xr(e, t, n, o, r, i, s) {
  const c = Math.floor(e / t), u = e % t;
  for (const [f, h, g] of gt) {
    const d = jt(c, u, f, h, n, t);
    if (d === -1 || o[d] === 1 || f !== 0 && h !== 0 && (o[c * t + u + h] || o[(c + f) * t + u])) continue;
    const m = r[e] + g;
    m < r[d] && (r[d] = m, i[d] = e, s.push([m, d]), vr(s, s.length - 1));
  }
}
function Mr(e, t, n, o, r) {
  const i = new Float64Array(n.length).fill(Number.POSITIVE_INFINITY), s = new Int32Array(n.length).fill(-1), c = [];
  for (i[e] = 0, c.push([0, e]); c.length > 0; ) {
    const u = c.at(0), f = c.at(-1);
    c[0] = f, c.pop(), kr(c, 0);
    const [h, g] = u;
    if (g === t)
      break;
    h > i[g] || xr(g, o, r, n, i, s, c);
  }
  return Number.isFinite(i[t]) ? s : null;
}
function Pr(e, t) {
  const n = [];
  let o = t;
  for (; o !== -1; )
    n.push(o), o = e[o];
  return n.reverse(), n;
}
function Lr(e, t, n, o, r) {
  if (e === t)
    return [Jt(e, o)];
  const i = Mr(e, t, n, o, r);
  return i ? Cr(Pr(i, t), o) : [];
}
let Z = null, en = 0, j = null, ct = 0;
const Ir = "200px";
function Rr() {
  return en;
}
function Or(e) {
  return (!Z || e - Z.clock >= 30 || e < Z.clock) && (Z = {
    rects: Tr(j?.ready ? j.visible : void 0),
    clock: e,
    version: ++en
  }), Z;
}
function _r() {
  Z = null;
}
function lt(e) {
  if (e.nodeType !== 1) return [];
  const t = e, n = [...t.querySelectorAll(te)];
  return t.matches(te) && n.push(t), n;
}
function Nr() {
  if (typeof IntersectionObserver > "u") return null;
  const e = /* @__PURE__ */ new Set(), t = {
    visible: e,
    ready: !1,
    intersections: new IntersectionObserver(
      (r) => {
        for (const i of r)
          i.isIntersecting ? e.add(i.target) : e.delete(i.target);
        t.ready = !0;
      },
      { rootMargin: Ir }
    ),
    mutations: null
  }, { intersections: n } = t, o = (r) => {
    n.unobserve(r), e.delete(r);
  };
  typeof MutationObserver < "u" && (t.mutations = new MutationObserver((r) => {
    for (const i of r) {
      if (i.type === "attributes") {
        const s = i.target;
        s.matches(te) ? n.observe(s) : o(s);
        continue;
      }
      for (const s of i.removedNodes) lt(s).forEach(o);
      for (const s of i.addedNodes)
        for (const c of lt(s)) n.observe(c);
    }
  }), t.mutations.observe(document, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["role", "data-oneko-obstacle"]
  }));
  for (const r of document.querySelectorAll(te))
    n.observe(r);
  return t;
}
function Dr() {
  ct++ === 0 && (j = Nr());
  let e = !1;
  return () => {
    e || (e = !0, !(--ct > 0) && (j?.intersections.disconnect(), j?.mutations?.disconnect(), j = null, Z = null));
  };
}
function Fr(e) {
  return Math.max(1, Math.round(e.cfg.idleThreshold * e.mood.idle / 100));
}
function Wr(e) {
  return [
    e.nekoPosX <= 18 && "scratchWallW",
    e.nekoPosX >= window.innerWidth - 18 && "scratchWallE",
    e.nekoPosY <= 18 && "scratchWallN",
    e.nekoPosY >= window.innerHeight - 18 && "scratchWallS"
  ].filter(Boolean);
}
function Br(e) {
  const t = [
    "scratchSelf",
    ...e.cfg.sleepEnabled ? ["tired"] : [],
    ...Wr(e)
  ];
  return t[Math.floor(Math.random() * t.length)];
}
function Yr(e) {
  const t = e.stateRef.current;
  t.idleAnimation = "sleeping", t.bubbleVisible && (e.bubbleTextEl.textContent = _(e, ht));
}
function Hr(e) {
  const t = e.stateRef.current, n = Fr(t);
  if (!(t.idleAnimation != null || t.idleTime < n || Math.random() >= 0.1)) {
    if (t.idleAnimationFrame = 0, t.cfg.sleepEnabled && (t.idleTime > n * 3 || Rn(t))) {
      Yr(e);
      return;
    }
    t.idleAnimation = Br(t);
  }
}
function Xr(e, t, n) {
  const o = We[e], r = pt[e] ?? (o ? o.length * 8 : 8), i = Math.max(1, Math.round(r / n)), s = o?.length || 1, c = Math.max(1, Math.floor(i / s));
  return Math.floor(t / c) % s;
}
function Vr(e, t) {
  const n = We[e], o = pt[e] ?? (n ? n.length * 8 : 8);
  return Math.max(1, Math.round(o / t));
}
function Gr(e, t, n) {
  if (!(e.idleAnimationFrame < n || t === "sleeping")) {
    if (e.stateLocked || e.noFollow) {
      e.idleAnimationFrame = 0;
      return;
    }
    e.idleAnimation = null, e.idleAnimationFrame = 0;
  }
}
function zr(e) {
  const t = e.stateRef.current;
  if (!t.cfg.sleepEnabled && (t.idleAnimation === "sleeping" || t.idleAnimation === "tired") && (t.idleAnimation = null, t.idleAnimationFrame = 0, t.idleTime = 0), !t.idleAnimation)
    return !1;
  const n = t.idleAnimation, o = Xr(n, t.idleAnimationFrame, t.cfg.animationSpeed);
  return V(e, n, o), ne(e), t.idleAnimationFrame += t.frameStep, Gr(t, n, Vr(n, t.cfg.animationSpeed)), !0;
}
function Ur(e) {
  const t = e.stateRef.current;
  return !(t.stateLocked || t.noFollow) || t.freerunMode && !t.noFollow ? !1 : (t.nekoVelX *= 0.5, t.nekoVelY *= 0.5, t.idleTime = Math.max(t.idleTime, 1), V(e, "idle", t.frameCount), ne(e), !0);
}
function Zr(e) {
  const t = e.stateRef.current, { grid: n, gridCols: o, gridRows: r } = t;
  if (!n || o === 0 || r === 0) {
    t.currentPath = [];
    return;
  }
  const i = st(
    at(t.nekoPosX, t.nekoPosY, o, r),
    n,
    o,
    r
  ), s = st(
    at(t.zoneState.movementTarget.x, t.zoneState.movementTarget.y, o, r),
    n,
    o,
    r
  );
  t.currentPath = Lr(i, s, n, o, r), t.pathWaypointIdx = 0, t.lastPathRecalcFrame = t.frameCount, t.lastPathTargetCol = Math.floor(t.zoneState.movementTarget.x / 16), t.lastPathTargetRow = Math.floor(t.zoneState.movementTarget.y / 16);
}
function Kr(e) {
  const t = e.stateRef.current, { currentPath: n } = t;
  if (n.length === 0)
    return { x: t.zoneState.movementTarget.x, y: t.zoneState.movementTarget.y };
  for (; t.pathWaypointIdx < n.length - 1; ) {
    const o = n[t.pathWaypointIdx];
    if (Math.hypot(o.x - t.nekoPosX, o.y - t.nekoPosY) < 16)
      t.pathWaypointIdx++;
    else
      break;
  }
  return n[t.pathWaypointIdx];
}
function Ne(e, t, n) {
  const o = e.stateRef.current, r = t - o.nekoPosX, i = n - o.nekoPosY, s = Math.hypot(r, i);
  if (s < 1) {
    o.nekoVelX *= 0.5, o.nekoVelY *= 0.5;
    return;
  }
  const c = o.cfg.speed * o.mood.speed;
  o.nekoVelX += (r / s * c - o.nekoVelX) * 0.3, o.nekoVelY += (i / s * c - o.nekoVelY) * 0.3;
  const u = Math.hypot(o.nekoVelX, o.nekoVelY), f = c * 1.5, h = Math.min(u, f);
  u > f && (o.nekoVelX = o.nekoVelX / u * f, o.nekoVelY = o.nekoVelY / u * f);
  const g = { x: o.nekoPosX, y: o.nekoPosY }, d = {
    x: Math.max(16, Math.min(window.innerWidth - 16, o.nekoPosX + o.nekoVelX)),
    y: Math.max(16, Math.min(window.innerHeight - 16, o.nekoPosY + o.nekoVelY))
  }, m = Pt(g, d, o.zoneState.blocked);
  if ((m.x !== d.x || m.y !== d.y) && (o.nekoVelX = 0, o.nekoVelY = 0), m.x === g.x && m.y === g.y && (m.x !== d.x || m.y !== d.y)) {
    tn(e);
    return;
  }
  o.nekoPosX = m.x, o.nekoPosY = m.y, o.nekoPosX = Math.max(16, Math.min(window.innerWidth - 16, o.nekoPosX)), o.nekoPosY = Math.max(16, Math.min(window.innerHeight - 16, o.nekoPosY)), e.el.style.left = `${Math.floor(o.nekoPosX - 32 / 2)}px`, e.el.style.top = `${Math.floor(o.nekoPosY - 32 / 2)}px`;
  const b = er(o.nekoVelX, o.nekoVelY) ?? "idle";
  if (V(e, b, o.frameCount), h > 0.5 && o.cfg.rotationAmount > 0) {
    const T = Math.atan2(o.nekoVelY, o.nekoVelX) * (180 / Math.PI);
    o.currentRotation = T / 180 * o.cfg.rotationAmount;
  } else
    o.currentRotation = 0;
  e.el.style.transform = `scale(${o.cfg.scale}) rotate(${o.currentRotation}deg)`, o.idleTime = 0;
}
function qr(e) {
  const t = e.stateRef.current;
  let n = Math.floor(Math.random() * Te.length);
  return n === t.lastFreerunMsg && (n = (n + 1) % Te.length), t.lastFreerunMsg = n, Te[n];
}
function Qr(e) {
  const t = e.stateRef.current;
  t.freerunMode = !0, t.freerunTimer = t.cfg.freerunDuration, Ae(e, () => qr(e), t.cfg.freerunDuration);
}
function $r(e) {
  const t = e.stateRef.current;
  if (t.freerunTimer -= 1, t.freerunTimer <= 0) {
    const n = t.stateLocked;
    t.freerunMode = n, n && (t.freerunTimer = t.cfg.freerunDuration);
  }
  Ne(e, t.zoneState.movementTarget.x, t.zoneState.movementTarget.y);
}
function tn(e) {
  const t = e.stateRef.current;
  V(e, "idle", t.frameCount), ne(e), t.nekoVelX *= 0.5, t.nekoVelY *= 0.5, t.idleTime += 1, t.stateLocked || t.noFollow || (t.freerunMode = !1), Hr(e);
}
function jr(e) {
  const t = e.stateRef.current;
  if (t.freerunMode) {
    $r(e);
    return;
  }
  if (!t.noFollow && !t.errand && Math.random() < t.cfg.freerunChance * t.mood.freerun) {
    Qr(e), Ne(e, t.zoneState.movementTarget.x, t.zoneState.movementTarget.y);
    return;
  }
  const n = Kr(e);
  Ne(e, n.x, n.y);
}
function Jr(e, t) {
  const n = e.stateRef.current, o = n.currentPath.at(-1), r = Qt(n), i = !n.freerunMode && o && n.pathWaypointIdx === n.currentPath.length - 1 && Math.hypot(o.x - n.nekoPosX, o.y - n.nekoPosY) < r;
  if (t < r || i) {
    tn(e);
    return;
  }
  jr(e);
}
function ei(e) {
  const t = e.stateRef.current;
  if (t.frameCount - t.lastObstacleRefresh < 30 && t.obstacleVersion === Rr())
    return;
  const n = Or(Dn());
  t.obstacleVersion = n.version;
  const o = n.rects.filter(
    (r) => !t.zoneState.favorites.some(
      ({ rect: i }) => r.left >= i.left && r.right <= i.right && r.top >= i.top && r.bottom <= i.bottom
    )
  );
  t.obstacleRects = [...o, ...t.zoneState.blocked], t.lastObstacleRefresh = t.frameCount, t.gridCols = Math.ceil(window.innerWidth / 16), t.gridRows = Math.ceil(window.innerHeight / 16), t.grid = Sr(t.obstacleRects, t.gridCols, t.gridRows), t.lastPathRecalcFrame = -10;
}
function ti(e) {
  const t = e.stateRef.current, n = Math.floor(t.zoneState.movementTarget.x / 16), o = Math.floor(t.zoneState.movementTarget.y / 16), r = Math.abs(n - t.lastPathTargetCol) > 2 || Math.abs(o - t.lastPathTargetRow) > 2;
  (t.frameCount - t.lastPathRecalcFrame >= 10 || r) && Zr(e);
}
function ni(e, t) {
  const n = Math.max(32, Qt(e) + 12);
  e.idleAnimation && t > n && !e.stateLocked && !e.noFollow && (e.idleAnimation = null, e.idleAnimationFrame = 0, e.idleTime = 0);
}
function oi(e, t) {
  const n = e.stateRef.current;
  if (!n.cfg.laserPointer)
    return;
  const o = t < n.cfg.followDistance + 4;
  o && !n.laserCaught ? (n.laserCaught = !0, Y(e, "eat")) : !o && t > n.cfg.followDistance + 24 && (n.laserCaught = !1);
}
function ri(e, t) {
  const n = e.stateRef.current;
  ei(e);
  const o = n.zoneState.movementTarget, r = Math.hypot(o.x - n.nekoPosX, o.y - n.nekoPosY);
  ni(n, r), ti(e), Kt(e), oi(e, t), !zr(e) && !Ur(e) && Jr(e, r);
}
function ii(e) {
  return e.startsWith("scratchWall") ? "scratchWall" : e;
}
function ai(e, t) {
  const n = e.stateRef.current, { idleTime: o } = n;
  t === "idle" && o > 0 && o % 60 === 0 ? Y(e, "idle") : t === "sleeping" && et(n, 100) ? Y(e, "sleeping") : t === "moving" && et(n, 80) && Y(e, "moving");
}
function si(e) {
  const t = Ho(e);
  return t !== e.lastStateRef.current && (e.lastStateRef.current = t, e.onStateChangeRef.current?.(t), t === "sleeping" && e.stateRef.current.handlers.onSleep?.(), Y(e, ii(t))), ai(e, t), t;
}
function ci(e, t) {
  return () => {
    const o = e.stateRef.current;
    if (o.cfg.paused || !_t(e)) return;
    Vo(o), t?.upkeep(), mr(e), so(o, window.innerWidth, window.innerHeight);
    const r = Math.hypot(o.mousePosX - o.nekoPosX, o.mousePosY - o.nekoPosY);
    t?.tickGrab() ? Kt(e) : (ri(e, r), t?.tickErrand()), o.debugMode && e.renderDebug?.();
    const i = si(e);
    Er(e, r, i);
  };
}
function li(e) {
  return (t) => {
    const n = t.clientX, o = t.clientY, r = e.stateRef.current, i = r.mousePosX, s = r.mousePosY, c = n - i, u = o - s;
    if (Math.hypot(c, u) >= 5) {
      const h = Math.atan2(u, c);
      if (r.loopPrevAngle !== null) {
        let g = h - r.loopPrevAngle;
        for (; g > Math.PI; )
          g -= 2 * Math.PI;
        for (; g < -Math.PI; )
          g += 2 * Math.PI;
        r.mouseCircleWinding += g, r.mouseCircleWinding > 13 ? r.mouseCircleWinding = 13 : r.mouseCircleWinding < -13 && (r.mouseCircleWinding = -13);
      }
      r.loopPrevAngle = h;
    }
    r.mousePosX = n, r.mousePosY = o;
  };
}
function ui(e, t) {
  const n = document.createElement("div");
  return document.getElementById("oneko-react") || (n.id = "oneko-react"), n.setAttribute("data-oneko-cat", ""), n.setAttribute("aria-hidden", "true"), n.style.cssText = [
    "width:32px",
    "height:32px",
    "position:fixed",
    "pointer-events:none",
    "image-rendering:pixelated",
    `left:${e.nekoPosX - 32 / 2}px`,
    `top:${e.nekoPosY - 32 / 2}px`,
    `z-index:${t}`,
    "background-repeat:no-repeat",
    "background-size:256px 128px",
    "transform:scale(1)",
    "opacity:1"
  ].join(";"), n;
}
const ut = "http://www.w3.org/2000/svg";
function fi(e) {
  const t = document.createElement("div");
  t.setAttribute("aria-hidden", "true"), t.style.cssText = [
    "position:fixed",
    "pointer-events:none",
    `z-index:${e}`,
    "opacity:0",
    "transition:opacity 0.2s ease-out",
    "transform:translateX(-50%)",
    "display:flex",
    "flex-direction:column",
    "align-items:center",
    "outline:none"
  ].join(";");
  const n = document.createElement("div");
  n.style.cssText = [
    "padding:4px 8px",
    "border-radius:8px",
    "box-sizing:border-box",
    "font-size:9px",
    "line-height:1.25",
    "font-weight:500",
    "font-family:var(--font-geist-pixel-square), monospace",
    "color:var(--foreground)",
    "background-color:var(--background)",
    "border:1px solid var(--border)",
    "max-width:150px",
    "width:max-content",
    "white-space:normal",
    "word-break:break-word",
    "outline:none"
  ].join(";"), t.appendChild(n);
  const o = document.createElement("div");
  o.style.cssText = "position:relative;line-height:0;flex-shrink:0;outline:none;";
  const r = document.createElementNS(ut, "svg");
  r.setAttribute("width", "12"), r.setAttribute("height", "7"), r.setAttribute("viewBox", "0 0 12 7"), r.setAttribute("overflow", "visible"), r.style.cssText = "display:block;outline:none;";
  const i = document.createElementNS(ut, "path");
  return i.setAttribute("d", "M 6 7 L 1.5 1.5 L 10.5 1.5 Z"), i.setAttribute("fill", "var(--background)"), i.setAttribute("stroke", "var(--border)"), i.setAttribute("stroke-width", "1"), i.setAttribute("stroke-linejoin", "miter"), i.setAttribute("stroke-linecap", "butt"), i.setAttribute("stroke-miterlimit", "2"), i.style.paintOrder = "stroke fill", r.appendChild(i), o.appendChild(r), t.appendChild(o), { wrapper: t, textEl: n, tailWrap: o };
}
function di(e, t) {
  const n = [];
  let o, r = !1, i = !1;
  const s = () => {
    e.current.debugMode = !1, e.current.paused = !1, e.current.stateLocked = !1, e.current.noFollow = !1;
  }, c = () => {
    if (o) {
      o.show(!0);
      return;
    }
    r || (r = !0, t().then(
      (h) => {
        r = !1, !i && (o = h, o.attach(), o.show(e.current.debugMode));
      },
      () => {
        r = !1, !i && e.current.debugMode && s();
      }
    ));
  };
  return { onKeyDown: (h) => {
    if (n.push(h.code), n.length > mt.length && n.shift(), n.join(",") === bn) {
      if (!e.current.debugMode) {
        e.current.debugMode = !0, c();
        return;
      }
      o?.show(!1), s();
    }
  }, dispose: () => {
    i = !0, o?.remove(), o = void 0;
  } };
}
function hi({ el: e, bubbleEl: t }, {
  onMouseMove: n,
  onPointerDown: o,
  onKeyDown: r,
  invalidateObstacles: i,
  persist: s,
  onVisibilityChange: c,
  stopAnimationLoop: u,
  stopObservers: f
}) {
  document.removeEventListener("mousemove", n), document.removeEventListener("pointerdown", o), document.removeEventListener("keydown", r), window.removeEventListener("scroll", i), window.removeEventListener("resize", i), s && (document.removeEventListener("visibilitychange", c), window.removeEventListener("pagehide", s)), u(), f();
  for (const h of [e, t])
    h.parentNode && h.parentNode.removeChild(h);
}
const mi = {
  persistPosition: !0,
  storageKey: !0,
  zIndex: !0,
  pettable: !0
}, gi = Object.keys(mi);
function ye(e) {
  return e.laserPointer && e.followCursor && !e.paused;
}
function pi({
  stateRef: e,
  elRef: t,
  lastStateRef: n,
  onStateChangeRef: o,
  liveStateRef: r,
  persistPosition: i,
  storageKey: s = D.storageKey,
  zIndex: c,
  pettable: u = D.pettable
}) {
  e.current.bubbleVisible = !1, e.current.bubbleTimer = 0, e.current.zIndex = c, e.current.affectionKey = `${s}:affection`;
  const f = ui(e.current, c);
  t.current = f;
  const { wrapper: h, textEl: g, tailWrap: d } = fi(c), m = {
    stateRef: e,
    el: f,
    bubbleEl: h,
    bubbleTextEl: g,
    bubbleTail: d,
    lastStateRef: n,
    onStateChangeRef: o,
    liveStateRef: r
  }, b = ur(m), T = ci(m, b);
  i && yo(e, f, s), _t(m), document.body.appendChild(f), document.body.appendChild(h);
  const y = li(m);
  document.addEventListener("mousemove", y);
  const W = (a) => {
    a.pointerType === "touch" && (a.target instanceof Element && a.target.closest(
      "button,a,input,select,textarea,label,summary,[role='button'],[data-oneko-cat]"
    ) || y(a));
  };
  document.addEventListener("pointerdown", W);
  let k;
  const w = () => {
    Le(e.current), clearTimeout(k), k = setTimeout(() => {
      _r(), e.current.lastObstacleRefresh = -30, e.current.lastPathRecalcFrame = -10;
    }, 150);
  };
  window.addEventListener("scroll", w, { passive: !0 }), window.addEventListener("resize", w, { passive: !0 });
  const S = i ? wo(e, s) : null, x = () => {
    document.hidden && S?.();
  };
  S && (document.addEventListener("visibilitychange", x), window.addEventListener("pagehide", S));
  const M = di(
    e,
    () => import("./oneko/debug-tools-BKbWy0xO.js").then(({ createDebugTools: a }) => a(m, T, c))
  ), I = M.onKeyDown;
  document.addEventListener("keydown", I);
  const oe = Mn(e.current), re = br(m), ie = u ? wr(m) : void 0, ae = Dr(), se = ro({
    state: () => e.current,
    own: [f, h],
    invalidate: () => Le(e.current)
  }), ce = () => {
    se(), ae();
  }, Ve = Bn(e, T);
  return () => {
    ie?.(), re(), b.dispose(), oe(), In() === 0 && (Gn(), cr()), S?.(), clearTimeout(k), M.dispose(), hi(
      { el: f, bubbleEl: h },
      {
        onMouseMove: y,
        onPointerDown: W,
        onKeyDown: I,
        invalidateObstacles: w,
        persist: S,
        onVisibilityChange: x,
        stopAnimationLoop: Ve,
        stopObservers: ce
      }
    ), t.current = null, e.current.bubbleVisible = !1, e.current.bubbleTimer = 0, r && (r.current.bubbleVisible = !1);
  };
}
function bi({
  position: e,
  scale: t,
  zIndex: n
}) {
  const o = 32 * t / 2 + 16 - 16;
  return {
    position: "fixed",
    left: e ? `${e.x - 32 / 2}px` : "",
    top: e ? `${e.y - 32 / 2}px` : "",
    right: e ? "" : `${o}px`,
    bottom: e ? "" : `${o}px`,
    width: "32px",
    height: "32px",
    pointerEvents: "none",
    imageRendering: "pixelated",
    backgroundRepeat: "no-repeat",
    backgroundSize: "256px 128px",
    // Sleeping frame, matching defaultSpriteSets.sleeping[0].
    backgroundPosition: "-64px 0",
    zIndex: String(n)
  };
}
const yi = "(prefers-reduced-motion: reduce)";
function wi(e = {}, t = {}) {
  const n = { ...D, ...t }, o = (S) => Object.fromEntries(
    Object.entries(S).map(([x, M]) => [
      x,
      M === void 0 ? n[x] : M
    ])
  );
  let r = { ...n, ...o(e) };
  const i = { current: fo(ft(r)) }, s = { current: null }, c = { current: "idle" }, u = { current: r.onStateChange }, f = window.matchMedia?.(yi);
  let h, g, d, m = 0, b = !1;
  const T = () => f?.matches ?? !1, y = () => {
    const S = s.current ?? d;
    if (!S) return;
    const x = d ? 0 : i.current.currentRotation;
    S.style.transform = `scale(${r.scale}) rotate(${x}deg)`, S.style.opacity = String(r.opacity), S.style.filter = r.hueRotate ? `hue-rotate(${r.hueRotate}deg)` : "";
    const M = r.spriteSrc || vo(r.skin);
    if (M) {
      S.style.backgroundImage = `url(${JSON.stringify(M)})`;
      return;
    }
    const I = ++m;
    ko(r.skin).then(
      () => I === m && !b && y(),
      () => {
      }
    );
  }, W = () => {
    h?.(), g?.(), d?.remove(), h = g = d = void 0, s.current = null;
  }, k = () => {
    if (W(), !Ye()) {
      if (T()) {
        r.reducedMotion === "rest" && (d = Ei(r), document.body.appendChild(d), y());
        return;
      }
      h = pi({
        stateRef: i,
        elRef: s,
        lastStateRef: c,
        onStateChangeRef: u,
        persistPosition: r.persistPosition,
        storageKey: r.storageKey,
        zIndex: r.zIndex,
        pettable: r.pettable
      }), ye(r) && (g = bo(r.zIndex)), y();
    }
  };
  f?.addEventListener("change", k);
  const w = At(k);
  return k(), {
    ...zn(i),
    update(S) {
      if (b) return;
      const x = r;
      r = { ...r, ...o(S) }, u.current = r.onStateChange, Dt(i.current, ft(r)), [...gi, "reducedMotion"].some(
        (I) => x[I] !== r[I]
      ) || ye(x) !== ye(r) ? k() : y();
    },
    destroy() {
      b || (b = !0, f?.removeEventListener("change", k), w(), W());
    }
  };
}
function ft(e) {
  return {
    ...e,
    laserPointer: ye(e)
  };
}
function Ei(e) {
  const t = e.persistPosition && Xt(e.storageKey) || e.initialPos, n = document.createElement("div");
  return n.setAttribute("aria-hidden", "true"), Object.assign(
    n.style,
    bi({ position: t, scale: e.scale, zIndex: e.zIndex })
  ), n;
}
const Ai = {
  soundBasePath: new URL(
    /* @vite-ignore */
    "./cat-sounds",
    import.meta.url
  ).href
};
function nn(e = {}) {
  return wi(e, Ai);
}
const De = [...Object.keys(D), "spriteSrc"], on = (e) => e.replace(/[A-Z]/g, (t) => `-${t.toLowerCase()}`);
function rn(e) {
  const t = {};
  for (const n of De) {
    const o = e(on(n));
    if (o === null) continue;
    const r = D[n];
    if (n === "seasonal" && Be(o)) t[n] = o;
    else if (typeof r == "boolean") t[n] = o !== "false";
    else if (typeof r == "number") {
      const i = Number(o);
      o.trim() !== "" && Number.isFinite(i) && (t[n] = i);
    } else n === "bubbleText" ? t[n] = o.includes("|") ? o.split("|") : o : t[n] = o;
  }
  return t;
}
class Ti extends HTMLElement {
  static {
    this.observedAttributes = De.map(on);
  }
  #e;
  #t() {
    const t = (n) => (o) => this.dispatchEvent(new CustomEvent(n, { detail: o }));
    return {
      ...rn((n) => this.getAttribute(n)),
      // Lets frameworks without a wrapper listen with addEventListener("statechange", ...).
      onStateChange: (n) => t("statechange")({ state: n }),
      onPet: t("pet"),
      onCatchCursor: t("catchcursor"),
      onSleep: t("sleep"),
      onToss: t("toss"),
      onTreat: t("treat")
    };
  }
  /** Walk to an element, selector, or point; see OnekoControls. Resolves false before connecting. */
  goTo(t) {
    return this.#e?.goTo(t) ?? Promise.resolve(!1);
  }
  say(t, n) {
    this.#e?.say(t, n);
  }
  sit() {
    this.#e?.sit();
  }
  follow() {
    this.#e?.follow();
  }
  pet() {
    this.#e?.pet();
  }
  dropTreat(t, n) {
    this.#e?.dropTreat(t, n);
  }
  connectedCallback() {
    this.#e ??= nn(this.#t());
  }
  disconnectedCallback() {
    this.#e?.destroy(), this.#e = void 0;
  }
  attributeChangedCallback() {
    const t = Object.fromEntries(De.map((n) => [n, void 0]));
    this.#e?.update({ ...t, ...this.#t() });
  }
}
customElements.get("oneko-cat") || customElements.define("oneko-cat", Ti);
const xe = [...document.querySelectorAll("script[src]")].find(
  (e) => e.src === import.meta.url
), dt = () => {
  !xe || xe.hasAttribute("data-manual") || document.querySelector("oneko-cat") || nn(rn((e) => xe.getAttribute(`data-${e}`)));
};
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", dt) : dt();
const Fe = () => {
  for (const e of document.querySelectorAll("[data-oneko-toggle]"))
    e.setAttribute("aria-pressed", String(Ye()));
};
document.addEventListener("click", (e) => {
  e.target instanceof Element && e.target.closest("[data-oneko-toggle]") && On(!Ye());
});
At(Fe);
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Fe) : Fe();
export {
  ki as B,
  vi as C,
  Si as T,
  Ci as a,
  Ye as areCatsHidden,
  nn as createOneko,
  Ho as g,
  Zt as h,
  rn as readOptions,
  Zo as s,
  On as setCatsHidden
};
