/* 250×250 猿脸生成：几何沿用 ape_mutant_svg.js 里那只（已在流程图里验证过），
   只把配色、耳/眼/嘴/头饰换成按 编号+种子 选出的变体。 */
const BG   = ["#ef962e","#e9e4a8","#3a677e","#d9a14c","#33324a","#bf5548","#4f6b4a","#5b3a63","#1f4e5a","#dcdcdc","#7a4a2a","#2f6b5f"];
const FUR  = ["#e0a723","#d8a259","#b5834a","#8d6a4a","#e8c9a0","#6b4f3a","#efe6d5","#a8865f","#4a3a2c","#c4693f","#7e8a4a","#9c8ea8"];
const MUZ  = ["#e8c79a","#f0d3ab","#d9b489","#cfa87a","#efe6d5","#d8b48a"];
const LINE = ["#221a12","#1d1a10","#2a1d16"];

function hashOf(id, salt){
  let x = (id * 2654435761 + salt * 1013904223) >>> 0;
  x ^= x >>> 15; x = Math.imul(x, 2246822519) >>> 0;
  x ^= x >>> 13; x = Math.imul(x, 3266489917) >>> 0;
  x ^= x >>> 16;
  return x >>> 0;
}
function shade(hex, amt){
  const n = parseInt(hex.slice(1),16);
  let r=(n>>16)+amt, g=((n>>8)&255)+amt, b=(n&255)+amt;
  r=Math.max(0,Math.min(255,r)); g=Math.max(0,Math.min(255,g)); b=Math.max(0,Math.min(255,b));
  return "#"+((r<<16)|(g<<8)|b).toString(16).padStart(6,"0");
}

function look(id, seed){
  const a = hashOf(id, seed), b = hashOf(id * 7 + 13, seed + 3);
  const h = (a ^ b) >>> 0;
  return {
    bg: BG[a % BG.length],
    fur: FUR[(a >>> 4) % FUR.length],
    muzzle: MUZ[(a >>> 8) % MUZ.length],
    line: LINE[(a >>> 11) % LINE.length],
    ear:   (b >>> 2) % 3,    // 0 圆耳 1 大耳 2 小耳
    brow:  (b >>> 4) % 3,    // 0 平 1 挑 2 皱
    eyes:  (b >>> 6) % 4,    // 0 圆眼 1 半睁 2 瞪 3 眯眼
    mouth: (b >>> 8) % 5,    // 0 平 1 笑 2 咧嘴 3 龇牙 4 吐舌
    hat:   (b >>> 11) % 6,   // 0 无 1 棒球帽 2 头巾 3 头带 4 皇冠 5 礼帽
    chain: (b >>> 14) % 3,   // 0 无 1 金链
    tuft:  (b >>> 16) % 2    // 0 无 1 呆毛
  };
}

function apeSVG(id, seed){
  const t = look(id, seed);
  const fur = t.fur, dark = shade(fur,-26), deep = shade(fur,-50), lite = shade(fur,18);
  const skin = t.muzzle, skinD = shade(skin,-26);
  const line = t.line;
  const S  = `stroke="${line}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
  const S4 = `stroke="${line}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"`;

  // ---------- 耳（锚点 98/302,188）----------
  let ears;
  if(t.ear === 0){
    ears = `<circle cx="98" cy="188" r="30" fill="${dark}" ${S}/><circle cx="302" cy="188" r="30" fill="${dark}" ${S}/>
            <circle cx="98" cy="188" r="14" fill="${deep}" opacity=".85"/><circle cx="302" cy="188" r="14" fill="${deep}" opacity=".85"/>`;
  } else if(t.ear === 1){
    ears = `<ellipse cx="92" cy="184" rx="30" ry="40" fill="${dark}" ${S}/><ellipse cx="308" cy="184" rx="30" ry="40" fill="${dark}" ${S}/>
            <ellipse cx="92" cy="184" rx="13" ry="20" fill="${deep}" opacity=".85"/><ellipse cx="308" cy="184" rx="13" ry="20" fill="${deep}" opacity=".85"/>`;
  } else {
    ears = `<circle cx="108" cy="192" r="22" fill="${dark}" ${S}/><circle cx="292" cy="192" r="22" fill="${dark}" ${S}/>
            <circle cx="108" cy="192" r="10" fill="${deep}" opacity=".85"/><circle cx="292" cy="192" r="10" fill="${deep}" opacity=".85"/>`;
  }

  // ---------- 眉毛线（锚点 y162）----------
  let brow;
  if(t.brow === 0) brow = `<path d="M146 162c14-6 28-6 38 0M216 162c10-6 24-6 38 0" stroke="${line}" stroke-width="5" fill="none" opacity=".8"/>`;
  else if(t.brow === 1) brow = `<path d="M144 166c14-14 30-18 42-16M256 150c-14-2-30 2-42 16" stroke="${line}" stroke-width="5" fill="none" opacity=".85"/>`;
  else brow = `<path d="M144 152c14 10 30 14 42 14M258 166c-14 0-30-4-42-14" stroke="${line}" stroke-width="5" fill="none" opacity=".85"/>`;

  // ---------- 眼（锚点 164/236,178）----------
  let eyes;
  if(t.eyes === 0){
    eyes = `<ellipse cx="164" cy="178" rx="16" ry="11" fill="#fff8ec" ${S4}/><ellipse cx="236" cy="178" rx="16" ry="11" fill="#fff8ec" ${S4}/>
            <circle cx="168" cy="179" r="6" fill="#1a1410"/><circle cx="240" cy="179" r="6" fill="#1a1410"/>`;
  } else if(t.eyes === 1){
    eyes = `<path d="M150 178c10-12 30-12 40 0c-12 6-28 6-40 0Z" fill="#fff8ec" ${S4}/>
            <path d="M210 178c10-12 30-12 40 0c-12 6-28 6-40 0Z" fill="#fff8ec" ${S4}/>
            <circle cx="170" cy="177" r="5" fill="#1a1410"/><circle cx="230" cy="177" r="5" fill="#1a1410"/>`;
  } else if(t.eyes === 2){
    eyes = `<circle cx="164" cy="178" r="15" fill="#fff8ec" ${S4}/><circle cx="236" cy="178" r="15" fill="#fff8ec" ${S4}/>
            <circle cx="164" cy="178" r="6.5" fill="#1a1410"/><circle cx="236" cy="178" r="6.5" fill="#1a1410"/>
            <circle cx="166" cy="175" r="2.2" fill="#fff"/><circle cx="238" cy="175" r="2.2" fill="#fff"/>`;
  } else {
    eyes = `<path d="M148 180c10-8 24-8 34 0M218 180c10-8 24-8 34 0" stroke="${line}" stroke-width="5" fill="none" stroke-linecap="round"/>
            <circle cx="166" cy="181" r="5" fill="#1a1410"/><circle cx="238" cy="181" r="5" fill="#1a1410"/>`;
  }

  // ---------- 嘴（锚点 200,272）----------
  let mouth;
  if(t.mouth === 0) mouth = `<path d="M176 272c14 10 34 10 48 0" stroke="${line}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  else if(t.mouth === 1) mouth = `<path d="M166 264c16 22 52 22 68 0" stroke="${line}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  else if(t.mouth === 2) mouth = `<path d="M168 262c16 34 48 34 64 0Z" fill="#3a1418" ${S4}/>`
       + `<path d="M180 266l7 13 7-13M198 269l7 14 7-14" fill="#fff8ec"/>`;
  else if(t.mouth === 3) mouth = `<path d="M170 266c14 20 46 20 60 0" stroke="${line}" stroke-width="6" fill="none" stroke-linecap="round"/>`
       + `<path d="M182 282l6 16 7-14M200 286l6 16 7-16" fill="#fff8ec" stroke="${line}" stroke-width="2"/>`;
  else mouth = `<path d="M170 266c14 20 46 20 60 0" stroke="${line}" stroke-width="6" fill="none" stroke-linecap="round"/>
       <path d="M188 286c-3 16 4 26 12 26s15-10 12-26Z" fill="#e0576a" ${S4}/>`;

  // ---------- 头饰 ----------
  let hat = "";
  if(t.hat === 1) hat = `<path d="M118 118c0-42 34-70 82-70s82 28 82 70Z" fill="#2f3f5a" ${S}/>
    <path d="M92 118h216c0 14-8 20-20 20H112c-12 0-20-6-20-20Z" fill="#3a4b6b" ${S}/>`;
  else if(t.hat === 2) hat = `<path d="M108 112c16-42 48-62 92-62s76 20 92 62c-28-14-58-20-92-20s-64 6-92 20Z" fill="#c8442f" ${S}/>`;
  else if(t.hat === 3) hat = `<path d="M100 114c0-48 44-84 100-84s100 36 100 84" stroke="#f2f2f2" stroke-width="24" fill="none"/>`;
  else if(t.hat === 4) hat = `<path d="M148 84l14-40 20 26 18-40 18 40 20-26 14 40Z" fill="#ffd352" ${S}/>`;
  else if(t.hat === 5) hat = `<path d="M126 96c0-42 32-70 74-70s74 28 74 70v10H126Z" fill="#23232b" ${S}/>
    <path d="M96 108h208c0 14-10 20-22 20H118c-12 0-22-6-22-20Z" fill="#2e2e38" ${S}/>`;
  else if(t.tuft === 1) hat = `<path d="M172 66c-6-16 8-26 20-20 4-12 22-14 26 0 10-8 22 2 16 16 8 4 8 14 2 20Z" fill="${lite}" ${S4}/>`;

  const chain = t.chain === 0
    ? `<path d="M150 322c30 16 70 16 100 0" stroke="#f4d64a" stroke-width="11" fill="none"/>
       <path d="M150 322c30 16 70 16 100 0" stroke="#a88400" stroke-width="11" fill="none" stroke-dasharray="2 14"/>
       <circle cx="200" cy="338" r="12" fill="#ffd94a" ${S4}/>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
    <rect width="400" height="400" fill="${t.bg}"/>
    <rect y="268" width="400" height="132" fill="${shade(t.bg,-24)}" opacity=".45"/>
    <ellipse cx="200" cy="372" rx="120" ry="16" fill="#000" opacity=".35"/>
    ${ears}
    <path d="M92 400c0-70 36-110 108-110s108 40 108 110Z" fill="${fur}" ${S}/>
    <path d="M106 178c0-70 42-114 94-114s94 44 94 114c0 62-34 108-94 108s-94-46-94-108Z" fill="${fur}" ${S}/>
    <path d="M126 160c26-18 60-24 74-24s48 6 74 24c-4 14-16 18-26 12-16-8-32-12-48-12s-32 4-48 12c-10 6-22 2-26-12Z" fill="${dark}" ${S}/>
    ${eyes}
    <path d="M186 214c-30 6-50 26-50 50 0 30 28 54 64 54s64-24 64-54c0-24-20-44-50-50Z" fill="${skin}" ${S}/>
    <path d="M168 236c6-6 14-6 20 0M232 236c-6-6-14-6-20 0" stroke="${line}" stroke-width="5" fill="none" opacity=".8"/>
    <ellipse cx="200" cy="230" rx="9" ry="7" fill="${skinD}"/>
    <path d="M200 236v10" stroke="${line}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="184" cy="250" r="4" fill="${deep}"/><circle cx="216" cy="250" r="4" fill="${deep}"/>
    ${mouth}
    ${brow}
    ${hat}
    ${chain}
  </svg>`;
}

async function makeImage(id, seed){
  const svg = apeSVG(id, seed);
  const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  const img = new Image();
  await new Promise((res, rej)=>{ img.onload=res; img.onerror=rej; img.src=url; });
  const cv = document.createElement("canvas");
  cv.width = 250; cv.height = 250;
  const cx = cv.getContext("2d");
  cx.fillStyle = "#fff"; cx.fillRect(0,0,250,250);
  cx.drawImage(img, 0, 0, 250, 250);
  const dataUrl = cv.toDataURL("image/jpeg", 0.82);
  return { base64: dataUrl.split(",")[1], preview: dataUrl, svg };
}
