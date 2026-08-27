"use strict";

const TOTAL_ROUNDS = 10;
const NS = "http://www.w3.org/2000/svg";

const palette = {
  sky: "#dff4ff",
  grass: "#bde89d",
  trunk: "#9a6944",
  leaves: "#58b86a",
  blue: "#65a9ef",
  yellow: "#ffd45e",
  red: "#ef6d70",
  purple: "#8a72dd",
  brown: "#a86f45",
  cream: "#fff5d7",
  dark: "#34405f",
};

function sceneSvg(title, description, content, background = palette.sky) {
  return `
    <svg viewBox="0 0 800 410" role="img" aria-labelledby="sceneTitle sceneDesc">
      <title id="sceneTitle">${title}</title>
      <desc id="sceneDesc">${description}</desc>
      <rect width="800" height="410" fill="${background}"/>
      <circle cx="700" cy="70" r="38" fill="#ffdc64" opacity=".9"/>
      <g fill="#fff" opacity=".8">
        <ellipse cx="110" cy="75" rx="62" ry="22"/>
        <circle cx="84" cy="61" r="24"/>
        <circle cx="130" cy="57" r="29"/>
      </g>
      ${content}
    </svg>`;
}

function ball(x, y, color = palette.red) {
  return `
    <g transform="translate(${x} ${y})">
      <circle r="31" fill="${color}" stroke="${palette.dark}" stroke-width="4"/>
      <path d="M-25 11 Q0-5 25 11M-8-28 Q4 0-8 28" fill="none" stroke="#fff" stroke-width="6" opacity=".65"/>
    </g>`;
}

function tree(x, y, scale = 1) {
  return `
    <g transform="translate(${x} ${y}) scale(${scale})">
      <rect x="-19" y="-8" width="38" height="130" rx="12" fill="${palette.trunk}" stroke="${palette.dark}" stroke-width="4"/>
      <circle cx="-38" cy="-30" r="58" fill="${palette.leaves}" stroke="${palette.dark}" stroke-width="4"/>
      <circle cx="30" cy="-42" r="62" fill="#63c475" stroke="${palette.dark}" stroke-width="4"/>
      <circle cx="0" cy="-82" r="60" fill="#75cf7e" stroke="${palette.dark}" stroke-width="4"/>
    </g>`;
}

function cat(x, y, color = "#f2a85d") {
  return `
    <g transform="translate(${x} ${y})">
      <ellipse cy="24" rx="42" ry="35" fill="${color}" stroke="${palette.dark}" stroke-width="4"/>
      <circle cy="-20" r="34" fill="${color}" stroke="${palette.dark}" stroke-width="4"/>
      <path d="M-27-40L-20-70 0-48M27-40L20-70 0-48" fill="${color}" stroke="${palette.dark}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="-11" cy="-21" r="4" fill="${palette.dark}"/><circle cx="11" cy="-21" r="4" fill="${palette.dark}"/>
      <path d="M0-11l-5 5h10zM-7 1Q0 8 7 1" fill="${palette.red}" stroke="${palette.dark}" stroke-width="2"/>
      <path d="M38 22 Q78-5 65-38" fill="none" stroke="${palette.dark}" stroke-width="14" stroke-linecap="round"/>
      <path d="M38 22 Q78-5 65-38" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round"/>
    </g>`;
}

function teddy(x, y) {
  return `
    <g transform="translate(${x} ${y})">
      <circle cx="-26" cy="-44" r="18" fill="${palette.brown}" stroke="${palette.dark}" stroke-width="4"/>
      <circle cx="26" cy="-44" r="18" fill="${palette.brown}" stroke="${palette.dark}" stroke-width="4"/>
      <circle cy="-25" r="38" fill="${palette.brown}" stroke="${palette.dark}" stroke-width="4"/>
      <ellipse cy="29" rx="42" ry="49" fill="${palette.brown}" stroke="${palette.dark}" stroke-width="4"/>
      <ellipse cy="-14" rx="19" ry="15" fill="#e8b582"/>
      <circle cx="-13" cy="-32" r="4" fill="${palette.dark}"/><circle cx="13" cy="-32" r="4" fill="${palette.dark}"/>
      <ellipse cy="-17" rx="5" ry="4" fill="${palette.dark}"/>
      <path d="M-8-8Q0 0 8-8" fill="none" stroke="${palette.dark}" stroke-width="3"/>
    </g>`;
}

function house(x, y) {
  return `
    <g transform="translate(${x} ${y})">
      <path d="M-125-35L0-135 125-35V115H-125Z" fill="#fff0bf" stroke="${palette.dark}" stroke-width="5"/>
      <path d="M-145-25L0-150 145-25" fill="none" stroke="${palette.red}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="-32" y="34" width="64" height="81" rx="3" fill="${palette.purple}" stroke="${palette.dark}" stroke-width="4"/>
      <rect x="62" y="5" width="42" height="48" fill="${palette.blue}" stroke="${palette.dark}" stroke-width="4"/>
      <path d="M83 5v48M62 29h42" stroke="#fff" stroke-width="4"/>
    </g>`;
}

function dog(x, y) {
  return `
    <g transform="translate(${x} ${y})">
      <ellipse cy="20" rx="55" ry="38" fill="#d59b62" stroke="${palette.dark}" stroke-width="4"/>
      <circle cx="-41" cy="-20" r="34" fill="#d59b62" stroke="${palette.dark}" stroke-width="4"/>
      <ellipse cx="-64" cy="-25" rx="16" ry="28" fill="#8d603f" stroke="${palette.dark}" stroke-width="4" transform="rotate(20 -64 -25)"/>
      <circle cx="-49" cy="-26" r="4" fill="${palette.dark}"/>
      <circle cx="-70" cy="-10" r="6" fill="${palette.dark}"/>
      <path d="M44 0Q78-28 70-55" fill="none" stroke="#d59b62" stroke-width="14" stroke-linecap="round"/>
      <path d="M-30 50v27M28 50v27" stroke="${palette.dark}" stroke-width="9" stroke-linecap="round"/>
      <path d="M-30 50v25M28 50v25" stroke="#d59b62" stroke-width="5" stroke-linecap="round"/>
    </g>`;
}

const handcraftedExercises = [
  {
    answer: "unter",
    choices: ["auf", "unter", "neben", "vor"],
    start: "Der Ball ist",
    end: "dem Tisch.",
    spoken: "Der Ball ist unter dem Tisch.",
    scene: () =>
      sceneSvg(
        "Ball unter dem Tisch",
        "Ein roter Ball liegt unter einem Tisch.",
        `<rect y="320" width="800" height="90" fill="${palette.grass}"/>
         <g stroke="${palette.dark}" stroke-width="5">
           <rect x="215" y="137" width="370" height="38" rx="12" fill="#d8985c"/>
           <path d="M255 171v172M545 171v172" stroke="#815332" stroke-width="25" stroke-linecap="round"/>
         </g>
         ${ball(400, 282)}`
      ),
  },
  {
    answer: "über",
    choices: ["hinter", "über", "unter", "zwischen"],
    start: "Der Schmetterling ist",
    end: "der Schulter.",
    spoken: "Der Schmetterling ist über der Schulter.",
    scene: () =>
      sceneSvg(
        "Schmetterling über der Schulter",
        "Ein Schmetterling fliegt über der Schulter eines Kindes.",
        `<rect y="330" width="800" height="80" fill="${palette.grass}"/>
         <g transform="translate(410 235)">
           <circle cy="-77" r="48" fill="#ffd2a8" stroke="${palette.dark}" stroke-width="4"/>
           <path d="M-45-83Q0-150 47-82Q18-127-45-83" fill="#704934" stroke="${palette.dark}" stroke-width="4"/>
           <circle cx="-16" cy="-78" r="4" fill="${palette.dark}"/><circle cx="16" cy="-78" r="4" fill="${palette.dark}"/>
           <path d="M-10-57Q0-48 10-57" fill="none" stroke="${palette.dark}" stroke-width="3"/>
           <path d="M-90 80Q-70-18 0-20Q70-18 90 80" fill="${palette.purple}" stroke="${palette.dark}" stroke-width="5"/>
           <path d="M-80 12l-70 80M80 12l70 80" stroke="#ffd2a8" stroke-width="20" stroke-linecap="round"/>
         </g>
         <g transform="translate(280 75)">
           <ellipse cx="-22" rx="28" ry="22" fill="#ff8eb4" stroke="${palette.dark}" stroke-width="4" transform="rotate(30 -22 0)"/>
           <ellipse cx="22" rx="28" ry="22" fill="${palette.yellow}" stroke="${palette.dark}" stroke-width="4" transform="rotate(-30 22 0)"/>
           <ellipse rx="6" ry="25" fill="${palette.dark}"/>
           <path d="M-2-20Q-17-38-23-25M2-20Q17-38 23-25" fill="none" stroke="${palette.dark}" stroke-width="3"/>
         </g>`
      ),
  },
  {
    answer: "im",
    choices: ["im", "auf", "vor", "über"],
    start: "Der Teddy ist",
    end: "Auto.",
    spoken: "Der Teddy ist im Auto.",
    scene: () =>
      sceneSvg(
        "Teddy im Auto",
        "Ein Teddybär sitzt in einem blauen Auto.",
        `<rect y="320" width="800" height="90" fill="#b8d889"/>
         <path d="M0 351h800" stroke="#8291a6" stroke-width="60"/><path d="M0 351h800" stroke="#fff" stroke-width="6" stroke-dasharray="35 28"/>
         <g transform="translate(400 235)">
           <path d="M-210 38L-165-52Q-150-74-120-74H83Q110-74 130-50L185 18Q210 29 210 55V86H-210Z" fill="${palette.blue}" stroke="${palette.dark}" stroke-width="6"/>
           <path d="M-120-60H64Q90-60 108-36L140 5H-145Z" fill="#d9f6ff" stroke="${palette.dark}" stroke-width="5"/>
           <path d="M0-60V5" stroke="${palette.dark}" stroke-width="5"/>
           <circle cx="-130" cy="83" r="35" fill="${palette.dark}"/><circle cx="-130" cy="83" r="16" fill="#d9e1e8"/>
           <circle cx="140" cy="83" r="35" fill="${palette.dark}"/><circle cx="140" cy="83" r="16" fill="#d9e1e8"/>
           <circle cx="186" cy="36" r="10" fill="${palette.yellow}"/>
         </g>
         <g transform="translate(350 184) scale(.68)">${teddy(0, 0)}</g>`
      ),
  },
  {
    answer: "zwischen",
    choices: ["hinter", "neben", "zwischen", "auf"],
    start: "Das Eichhörnchen ist",
    end: "den Bäumen.",
    spoken: "Das Eichhörnchen ist zwischen den Bäumen.",
    scene: () =>
      sceneSvg(
        "Eichhörnchen zwischen den Bäumen",
        "Ein Eichhörnchen sitzt zwischen zwei Bäumen.",
        `<rect y="315" width="800" height="95" fill="${palette.grass}"/>
         ${tree(180, 195, 1.05)}${tree(620, 195, 1.05)}
         <g transform="translate(400 270)">
           <ellipse cy="17" rx="37" ry="48" fill="#d77f42" stroke="${palette.dark}" stroke-width="4"/>
           <circle cy="-35" r="32" fill="#d77f42" stroke="${palette.dark}" stroke-width="4"/>
           <path d="M-25-55L-22-83-5-62M25-55L22-83 5-62" fill="#d77f42" stroke="${palette.dark}" stroke-width="4"/>
           <circle cx="-10" cy="-39" r="4" fill="${palette.dark}"/><circle cx="11" cy="-39" r="4" fill="${palette.dark}"/>
           <path d="M31 13Q99-51 112 17Q117 75 58 66Q102 42 73 15Q52-3 31 13" fill="#e58a49" stroke="${palette.dark}" stroke-width="5"/>
         </g>`
      ),
  },
  {
    answer: "auf",
    choices: ["unter", "hinter", "auf", "im"],
    start: "Die Katze ist",
    end: "dem Stuhl.",
    spoken: "Die Katze ist auf dem Stuhl.",
    scene: () =>
      sceneSvg(
        "Katze auf dem Stuhl",
        "Eine orange Katze sitzt auf einem violetten Stuhl.",
        `<rect y="325" width="800" height="85" fill="#f1d79f"/>
         <g transform="translate(405 240)">
           <rect x="-105" y="-70" width="210" height="45" rx="12" fill="${palette.purple}" stroke="${palette.dark}" stroke-width="5"/>
           <rect x="-88" y="-185" width="35" height="120" rx="12" fill="${palette.purple}" stroke="${palette.dark}" stroke-width="5"/>
           <path d="M-76-25v116M76-25v116" stroke="${palette.dark}" stroke-width="24" stroke-linecap="round"/>
           <path d="M-76-25v112M76-25v112" stroke="${palette.purple}" stroke-width="15" stroke-linecap="round"/>
         </g>
         <g transform="translate(400 125)">${cat(0, 0)}</g>`
      ),
  },
  {
    answer: "neben",
    choices: ["zwischen", "neben", "über", "im"],
    start: "Der Ball ist",
    end: "der Kiste.",
    spoken: "Der Ball ist neben der Kiste.",
    scene: () =>
      sceneSvg(
        "Ball neben der Kiste",
        "Ein Ball liegt neben einer gelben Kiste.",
        `<rect y="315" width="800" height="95" fill="${palette.grass}"/>
         <g transform="translate(450 225)">
           <rect x="-70" y="-70" width="180" height="160" rx="8" fill="${palette.yellow}" stroke="${palette.dark}" stroke-width="5"/>
           <path d="M-70-70L20-120 195-66 110-70M110-70l85 4v150l-85 6M20-120v50" fill="#ffe28c" stroke="${palette.dark}" stroke-width="5" stroke-linejoin="round"/>
           <path d="M-70 12h180" stroke="#dfad31" stroke-width="5"/>
         </g>
         ${ball(270, 281, palette.red)}`
      ),
  },
  {
    answer: "vor",
    choices: ["unter", "vor", "hinter", "auf"],
    start: "Der Hund ist",
    end: "dem Haus.",
    spoken: "Der Hund ist vor dem Haus.",
    scene: () =>
      sceneSvg(
        "Hund vor dem Haus",
        "Ein Hund steht vor einem Haus.",
        `<rect y="320" width="800" height="90" fill="${palette.grass}"/>
         <g transform="translate(400 204) scale(.78)">${house(0, 0)}</g>
         <g transform="translate(400 276)">${dog(0, 0)}</g>`
      ),
  },
  {
    answer: "hinter",
    choices: ["neben", "hinter", "zwischen", "über"],
    start: "Der Fuchs ist",
    end: "dem Baum.",
    spoken: "Der Fuchs ist hinter dem Baum.",
    scene: () =>
      sceneSvg(
        "Fuchs hinter dem Baum",
        "Ein Fuchs schaut hinter einem Baum hervor.",
        `<rect y="315" width="800" height="95" fill="${palette.grass}"/>
         <g transform="translate(455 235)">
           <path d="M0 0Q75-38 112 13Q69 73 0 43Z" fill="#ef7b3e" stroke="${palette.dark}" stroke-width="5"/>
           <path d="M70-21L97-71 110-7M23-11L31-66 56-22" fill="#ef7b3e" stroke="${palette.dark}" stroke-width="5" stroke-linejoin="round"/>
           <ellipse cx="91" cy="15" rx="6" ry="5" fill="${palette.dark}"/>
           <circle cx="67" cy="-2" r="4" fill="${palette.dark}"/>
         </g>
         ${tree(400, 185, 1.14)}`
      ),
  },
  {
    answer: "über",
    choices: ["unter", "neben", "über", "im"],
    start: "Die Lampe ist",
    end: "dem Tisch.",
    spoken: "Die Lampe ist über dem Tisch.",
    scene: () =>
      sceneSvg(
        "Lampe über dem Tisch",
        "Eine gelbe Lampe hängt über einem Tisch.",
        `<rect y="325" width="800" height="85" fill="#f0d9ae"/>
         <path d="M400 0v75" stroke="${palette.dark}" stroke-width="7"/>
         <path d="M340 140L370 75h60l30 65z" fill="${palette.yellow}" stroke="${palette.dark}" stroke-width="5"/>
         <path d="M352 141Q400 190 448 141" fill="#fff4b0" opacity=".72"/>
         <g>
           <rect x="235" y="245" width="330" height="35" rx="10" fill="#d5965a" stroke="${palette.dark}" stroke-width="5"/>
           <path d="M270 278v88M530 278v88" stroke="#815332" stroke-width="23" stroke-linecap="round"/>
         </g>`
      ),
  },
  {
    answer: "unter",
    choices: ["vor", "auf", "unter", "hinter"],
    start: "Die Schuhe sind",
    end: "dem Bett.",
    spoken: "Die Schuhe sind unter dem Bett.",
    scene: () =>
      sceneSvg(
        "Schuhe unter dem Bett",
        "Zwei Schuhe stehen unter einem Bett.",
        `<rect y="330" width="800" height="80" fill="#e6cfa8"/>
         <g>
           <rect x="165" y="135" width="470" height="125" rx="15" fill="#fff" stroke="${palette.dark}" stroke-width="5"/>
           <path d="M180 145Q350 210 620 160v95H180z" fill="#7fb3f3"/>
           <path d="M185 255v110M615 255v110" stroke="${palette.dark}" stroke-width="22" stroke-linecap="round"/>
           <rect x="164" y="115" width="100" height="145" rx="14" fill="#ffd8a8" stroke="${palette.dark}" stroke-width="5"/>
         </g>
         <g fill="${palette.red}" stroke="${palette.dark}" stroke-width="4">
           <path d="M325 315q38-13 55 12l36 14q13 25-19 28h-87q-19-31 15-54z"/>
           <path d="M470 315q38-13 55 12l36 14q13 25-19 28h-87q-19-31 15-54z"/>
         </g>`
      ),
  },
  {
    answer: "zwischen",
    choices: ["zwischen", "auf", "vor", "neben"],
    start: "Die Ente ist",
    end: "den Blumen.",
    spoken: "Die Ente ist zwischen den Blumen.",
    scene: () =>
      sceneSvg(
        "Ente zwischen den Blumen",
        "Eine gelbe Ente steht zwischen bunten Blumen.",
        `<rect y="285" width="800" height="125" fill="${palette.grass}"/>
         <g transform="translate(400 270)">
           <ellipse cy="28" rx="60" ry="43" fill="${palette.yellow}" stroke="${palette.dark}" stroke-width="5"/>
           <circle cx="41" cy="-19" r="36" fill="${palette.yellow}" stroke="${palette.dark}" stroke-width="5"/>
           <circle cx="51" cy="-26" r="5" fill="${palette.dark}"/>
           <path d="M72-10l44 15-43 16z" fill="#ef9145" stroke="${palette.dark}" stroke-width="4" stroke-linejoin="round"/>
           <path d="M-23 67v35M21 67v35" stroke="#e58c3c" stroke-width="7"/>
         </g>
         <g stroke="${palette.dark}" stroke-width="4">
           <path d="M220 350v-92M580 350v-92" stroke="#4e9d55" stroke-width="8"/>
           <g transform="translate(220 252)" fill="#f27da1">${flowerPetals()}</g>
           <g transform="translate(580 252)" fill="${palette.purple}">${flowerPetals()}</g>
         </g>`
      ),
  },
  {
    answer: "neben",
    choices: ["über", "im", "neben", "unter"],
    start: "Der Hase ist",
    end: "der Möhre.",
    spoken: "Der Hase ist neben der Möhre.",
    scene: () =>
      sceneSvg(
        "Hase neben der Möhre",
        "Ein Hase sitzt neben einer großen Möhre.",
        `<rect y="300" width="800" height="110" fill="${palette.grass}"/>
         <g transform="translate(330 255)">
           <ellipse cy="25" rx="52" ry="61" fill="#d8d3ce" stroke="${palette.dark}" stroke-width="5"/>
           <circle cy="-39" r="40" fill="#d8d3ce" stroke="${palette.dark}" stroke-width="5"/>
           <ellipse cx="-18" cy="-97" rx="15" ry="53" fill="#d8d3ce" stroke="${palette.dark}" stroke-width="5" transform="rotate(-8 -18 -97)"/>
           <ellipse cx="18" cy="-97" rx="15" ry="53" fill="#d8d3ce" stroke="${palette.dark}" stroke-width="5" transform="rotate(8 18 -97)"/>
           <circle cx="-13" cy="-43" r="4" fill="${palette.dark}"/><circle cx="13" cy="-43" r="4" fill="${palette.dark}"/>
           <circle cy="-25" r="6" fill="#ef8798"/>
         </g>
         <g transform="translate(500 290)">
           <path d="M0-50Q72-27 0 82Q-72-27 0-50" fill="#f38b38" stroke="${palette.dark}" stroke-width="5"/>
           <path d="M0-48Q-50-103-24-113Q5-91 0-48M3-48Q50-101 67-78Q49-50 3-48" fill="#5ab966" stroke="${palette.dark}" stroke-width="5"/>
         </g>`
      ),
  },
];

const generatedSubjects = [
  { name: "Ball", article: "Der", kind: "ball", color: "#ef6d70" },
  { name: "Teddy", article: "Der", kind: "teddy", color: "#a86f45" },
  { name: "Katze", article: "Die", kind: "cat", color: "#f2a85d" },
  { name: "Hund", article: "Der", kind: "dog", color: "#d59b62" },
  { name: "Ente", article: "Die", kind: "duck", color: "#ffd45e" },
  { name: "Hase", article: "Der", kind: "rabbit", color: "#d8d3ce" },
  { name: "Fuchs", article: "Der", kind: "fox", color: "#ef7b3e" },
  { name: "Roboter", article: "Der", kind: "robot", color: "#65a9ef" },
  { name: "Maus", article: "Die", kind: "mouse", color: "#b8b2c3" },
  { name: "Marienkäfer", article: "Der", kind: "ladybug", color: "#ef5f66" },
  { name: "Biene", article: "Die", kind: "bee", color: "#ffd45e" },
  { name: "Schnecke", article: "Die", kind: "snail", color: "#8bc76b" },
  { name: "Pinguin", article: "Der", kind: "penguin", color: "#34405f" },
];

const generatedRelations = [
  {
    answer: "unter",
    end: "dem Tisch.",
    anchor: "Tisch",
    choices: ["unter", "auf", "neben", "vor"],
  },
  {
    answer: "über",
    end: "dem Teppich.",
    anchor: "Teppich",
    choices: ["über", "unter", "hinter", "zwischen"],
  },
  {
    answer: "im",
    end: "Korb.",
    anchor: "Korb",
    choices: ["im", "auf", "vor", "neben"],
  },
  {
    answer: "zwischen",
    end: "den Bäumen.",
    anchor: "Bäume",
    choices: ["zwischen", "hinter", "neben", "auf"],
  },
  {
    answer: "auf",
    end: "dem Tisch.",
    anchor: "Tisch",
    choices: ["auf", "unter", "im", "hinter"],
  },
  {
    answer: "neben",
    end: "der Kiste.",
    anchor: "Kiste",
    choices: ["neben", "zwischen", "über", "im"],
  },
  {
    answer: "vor",
    end: "dem Haus.",
    anchor: "Haus",
    choices: ["vor", "hinter", "unter", "auf"],
  },
  {
    answer: "hinter",
    end: "dem Baum.",
    anchor: "Baum",
    choices: ["hinter", "vor", "neben", "über"],
  },
];

function subjectArt(subject, x, y, scale = 1) {
  const transform = `translate(${x} ${y}) scale(${scale})`;
  if (subject.kind === "ball") return `<g transform="${transform}">${ball(0, 0, subject.color)}</g>`;
  if (subject.kind === "teddy") return `<g transform="${transform}">${teddy(0, 0)}</g>`;
  if (subject.kind === "cat") return `<g transform="${transform}">${cat(0, 0, subject.color)}</g>`;
  if (subject.kind === "dog") return `<g transform="${transform}">${dog(0, 0)}</g>`;

  const art = {
    duck: `
      <ellipse cy="18" rx="52" ry="36" fill="${subject.color}"/>
      <circle cx="35" cy="-23" r="31" fill="${subject.color}"/>
      <path d="M64-18l38 14-38 16z" fill="#ef9145"/>
      <circle cx="44" cy="-30" r="5" fill="${palette.dark}"/>`,
    rabbit: `
      <ellipse cy="20" rx="42" ry="49" fill="${subject.color}"/>
      <circle cy="-28" r="34" fill="${subject.color}"/>
      <ellipse cx="-15" cy="-78" rx="12" ry="40" fill="${subject.color}" transform="rotate(-8 -15 -78)"/>
      <ellipse cx="15" cy="-78" rx="12" ry="40" fill="${subject.color}" transform="rotate(8 15 -78)"/>
      <circle cx="-11" cy="-32" r="4" fill="${palette.dark}"/><circle cx="11" cy="-32" r="4" fill="${palette.dark}"/>
      <circle cy="-18" r="5" fill="#ef8798"/>`,
    fox: `
      <ellipse cy="18" rx="49" ry="40" fill="${subject.color}"/>
      <path d="M-39-23L-30-70-5-40M39-23L30-70 5-40" fill="${subject.color}"/>
      <circle cy="-22" r="35" fill="${subject.color}"/>
      <path d="M-28-5Q0 35 28-5Q0 12-28-5" fill="${palette.cream}"/>
      <circle cx="-12" cy="-27" r="4" fill="${palette.dark}"/><circle cx="12" cy="-27" r="4" fill="${palette.dark}"/>
      <circle cy="-10" r="5" fill="${palette.dark}"/>`,
    robot: `
      <rect x="-43" y="-55" width="86" height="70" rx="14" fill="${subject.color}"/>
      <rect x="-52" y="15" width="104" height="66" rx="15" fill="${subject.color}"/>
      <path d="M0-55v-22" stroke="${palette.dark}" stroke-width="6"/><circle cy="-83" r="8" fill="${palette.red}"/>
      <circle cx="-18" cy="-25" r="7" fill="#fff"/><circle cx="18" cy="-25" r="7" fill="#fff"/>
      <path d="M-20-3h40" stroke="${palette.dark}" stroke-width="5"/>
      <path d="M-52 30h-28M52 30h28M-25 81v24M25 81v24" stroke="${palette.dark}" stroke-width="12" stroke-linecap="round"/>`,
    mouse: `
      <ellipse cy="20" rx="51" ry="37" fill="${subject.color}"/>
      <circle cx="33" cy="-12" r="30" fill="${subject.color}"/>
      <circle cx="17" cy="-36" r="18" fill="#d6aebd"/>
      <circle cx="43" cy="-16" r="4" fill="${palette.dark}"/>
      <circle cx="62" cy="-4" r="5" fill="#ef8798"/>
      <path d="M-48 20Q-91-8-105 18" fill="none" stroke="${subject.color}" stroke-width="8" stroke-linecap="round"/>`,
    ladybug: `
      <ellipse cy="8" rx="48" ry="53" fill="${subject.color}"/>
      <circle cy="-41" r="27" fill="${palette.dark}"/>
      <path d="M0-38v96" stroke="${palette.dark}" stroke-width="5"/>
      <g fill="${palette.dark}"><circle cx="-21" cy="-7" r="8"/><circle cx="22" cy="-7" r="8"/><circle cx="-20" cy="25" r="8"/><circle cx="21" cy="25" r="8"/></g>
      <path d="M-12-61Q-30-87-37-69M12-61Q30-87 37-69" fill="none" stroke="${palette.dark}" stroke-width="4"/>`,
    bee: `
      <ellipse cy="5" rx="51" ry="35" fill="${subject.color}"/>
      <path d="M-25-24v58M3-29v68" stroke="${palette.dark}" stroke-width="13"/>
      <ellipse cx="-13" cy="-35" rx="28" ry="20" fill="#c9f2ff" opacity=".9" transform="rotate(-25 -13 -35)"/>
      <ellipse cx="17" cy="-36" rx="28" ry="20" fill="#c9f2ff" opacity=".9" transform="rotate(25 17 -36)"/>
      <circle cx="35" cy="-4" r="4" fill="${palette.dark}"/>
      <path d="M50 3l20 8-20 8" fill="${palette.dark}"/>`,
    snail: `
      <path d="M-55 36Q-12 6 64 28Q83 34 70 51H-61Q-79 48-55 36" fill="${subject.color}"/>
      <circle cx="-15" cy="-3" r="42" fill="#d59758"/>
      <path d="M-15-25Q15-20 6 10Q-3 30-25 14Q-38 3-25-6" fill="none" stroke="#a76342" stroke-width="7"/>
      <path d="M53 31v-52M69 34v-50" stroke="${subject.color}" stroke-width="8"/>
      <circle cx="53" cy="-25" r="6" fill="${palette.dark}"/><circle cx="69" cy="-21" r="6" fill="${palette.dark}"/>`,
    penguin: `
      <ellipse cy="5" rx="43" ry="66" fill="${subject.color}"/>
      <ellipse cy="14" rx="29" ry="47" fill="#fff"/>
      <circle cx="-13" cy="-30" r="5" fill="#fff"/><circle cx="13" cy="-30" r="5" fill="#fff"/>
      <path d="M0-20l20 12-20 10z" fill="#ef9145"/>
      <path d="M-22 67l-26 13M22 67l26 13" stroke="#ef9145" stroke-width="10" stroke-linecap="round"/>`,
  }[subject.kind];

  return `<g transform="${transform}" stroke="${palette.dark}" stroke-width="4" stroke-linejoin="round">${art}</g>`;
}

const subjectBottom = {
  ball: 31,
  teddy: 78,
  cat: 59,
  dog: 77,
  duck: 54,
  rabbit: 69,
  fox: 58,
  robot: 105,
  mouse: 57,
  ladybug: 61,
  bee: 40,
  snail: 51,
  penguin: 80,
};

function subjectOnBaseline(subject, x, baseline, scale) {
  const y = baseline - subjectBottom[subject.kind] * scale;
  return subjectArt(subject, x, y, scale);
}

function tableArt() {
  return `
    <g>
      <rect x="205" y="190" width="390" height="38" rx="12" fill="#d8985c" stroke="${palette.dark}" stroke-width="5"/>
      <path d="M245 225v140M555 225v140" stroke="#815332" stroke-width="25" stroke-linecap="round"/>
    </g>`;
}

function boxArt() {
  return `
    <g>
      <rect x="420" y="205" width="205" height="155" rx="8" fill="${palette.yellow}" stroke="${palette.dark}" stroke-width="5"/>
      <path d="M420 205l100-54 198 52-93 2M625 205l93-2v157l-93 0M520 151v54" fill="#ffe28c" stroke="${palette.dark}" stroke-width="5"/>
    </g>`;
}

function houseArt() {
  return `<g transform="translate(400 185) scale(1.13)">${house(0, 0)}</g>`;
}

function basketBack() {
  return `
    <g>
      <path d="M278 190Q400 125 522 190L490 355H310Z" fill="#d9a357" stroke="${palette.dark}" stroke-width="6"/>
      <path d="M315 195Q325 95 400 95Q475 95 485 195" fill="none" stroke="#9b6a35" stroke-width="18"/>
    </g>`;
}

function basketFront() {
  return `
    <g fill="none" stroke="#9b6a35" stroke-width="6">
      <path d="M304 248h192M300 296h200M350 180v175M400 170v185M450 180v175"/>
    </g>`;
}

function generatedScene(subject, relation, variantIndex) {
  const groundColors = ["#bde89d", "#d8ed9f", "#a9dfb1", "#f2dba9"];
  const backgroundColors = ["#dff4ff", "#e9e4ff", "#fff2cf", "#dff8ed"];
  const ground = groundColors[variantIndex % groundColors.length];
  const background = backgroundColors[variantIndex % backgroundColors.length];
  let content = `<rect y="320" width="800" height="90" fill="${ground}"/>`;

  if (relation.answer === "unter") {
    content += `${tableArt()}${subjectOnBaseline(subject, 400, 320, 0.62)}`;
  } else if (relation.answer === "über") {
    content += `
      <ellipse cx="400" cy="310" rx="190" ry="52" fill="${palette.purple}" stroke="${palette.dark}" stroke-width="5"/>
      <ellipse cx="400" cy="310" rx="150" ry="32" fill="#a997ef" opacity=".75"/>
      ${subjectOnBaseline(subject, 400, 222, 0.68)}`;
  } else if (relation.answer === "im") {
    content += `${basketBack()}${subjectOnBaseline(subject, 400, 325, 0.62)}${basketFront()}`;
  } else if (relation.answer === "zwischen") {
    content += `${tree(175, 205, 0.93)}${tree(625, 205, 0.93)}${subjectOnBaseline(subject, 400, 320, 0.68)}`;
  } else if (relation.answer === "auf") {
    content += `${tableArt()}${subjectOnBaseline(subject, 400, 191, 0.62)}`;
  } else if (relation.answer === "neben") {
    content += `${boxArt()}${subjectOnBaseline(subject, 285, 320, 0.68)}`;
  } else if (relation.answer === "vor") {
    const frontScale = subject.kind === "ball" ? 0.68 : 0.48;
    content += `
      ${houseArt()}
      <path d="M365 314H435L545 410H255Z" fill="#e6cf9d" opacity=".9"/>
      <ellipse cx="285" cy="351" rx="48" ry="11" fill="${palette.dark}" opacity=".18"/>
      ${subjectOnBaseline(subject, 285, 348, frontScale)}`;
  } else {
    const behindScale = subject.kind === "ball" ? 1.25 : 0.85;
    content += `
      ${subjectOnBaseline(subject, 400, 320, behindScale)}
      ${tree(400, 190, 1.05)}`;
  }

  const sentence = `${subject.article} ${subject.name} ist ${relation.answer} ${relation.end}`;
  return sceneSvg(
    `${subject.name} ${relation.answer} ${relation.anchor}`,
    sentence,
    content,
    background
  );
}

const generatedExercises = generatedRelations.flatMap((relation) =>
  generatedSubjects.map((subject, variantIndex) => ({
    id: `${relation.answer}-${subject.kind}`,
    answer: relation.answer,
    choices: relation.choices,
    start: `${subject.article} ${subject.name} ist`,
    end: relation.end,
    spoken: `${subject.article} ${subject.name} ist ${relation.answer} ${relation.end}`,
    scene: () => generatedScene(subject, relation, variantIndex),
  }))
);

const exercises = [...handcraftedExercises, ...generatedExercises];

function flowerPetals() {
  return `
    <circle cy="-25" r="18"/><circle cx="24" r="18"/><circle cy="25" r="18"/>
    <circle cx="-24" r="18"/><circle r="14" fill="${palette.yellow}"/>`;
}

const elements = {
  gameCard: document.querySelector("#gameCard"),
  finishCard: document.querySelector("#finishCard"),
  sceneFrame: document.querySelector("#sceneFrame"),
  sentenceStart: document.querySelector("#sentenceStart"),
  sentenceEnd: document.querySelector("#sentenceEnd"),
  choices: document.querySelector("#choices"),
  feedback: document.querySelector("#feedback"),
  nextButton: document.querySelector("#nextButton"),
  playAgainButton: document.querySelector("#playAgainButton"),
  progressFill: document.querySelector("#progressFill"),
  progressTrack: document.querySelector(".progress-track"),
  progressStars: document.querySelector("#progressStars"),
  roundText: document.querySelector("#roundText"),
  libraryCount: document.querySelector("#libraryCount"),
  starCount: document.querySelector("#starCount"),
  soundButton: document.querySelector("#soundButton"),
  soundToggleButton: document.querySelector("#soundToggleButton"),
  soundToggleIcon: document.querySelector("#soundToggleIcon"),
  confettiLayer: document.querySelector("#confettiLayer"),
  bigStars: document.querySelector("#bigStars"),
  finishScore: document.querySelector("#finishScore"),
  finishMessage: document.querySelector("#finishMessage"),
};

let roundExercises = [];
let roundIndex = 0;
let score = 0;
let answered = false;
let currentExercise = null;
let soundEnabled = true;
let audioContext = null;
let cueRequest = 0;
let activeCueNodes = [];

function getAudioContext() {
  if (audioContext) return audioContext;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  audioContext = new AudioContextClass();
  return audioContext;
}

function silenceActiveCue() {
  if (!audioContext) return;
  const now = audioContext.currentTime;
  activeCueNodes.forEach((record) => {
    if (record.ended) return;
    record.gain.gain.cancelScheduledValues(now);
    record.gain.gain.setValueAtTime(0, now);
    record.oscillator.stop(now + 0.01);
    record.ended = true;
  });
  activeCueNodes = [];
}

function cancelFeedbackCue() {
  cueRequest += 1;
  silenceActiveCue();
}

function scheduleFeedbackCue(context, kind, request) {
  if (!soundEnabled || request !== cueRequest) return;
  silenceActiveCue();

  const gentleVolume = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? 0.032
    : 0.05;
  const notes =
    kind === "correct"
      ? [
          { frequency: 523.25, offset: 0, duration: 0.2 },
          { frequency: 659.25, offset: 0.1, duration: 0.2 },
          { frequency: 783.99, offset: 0.2, duration: 0.24 },
        ]
      : [
          { frequency: 246.94, offset: 0, duration: 0.18 },
          { frequency: 220, offset: 0.13, duration: 0.2 },
        ];
  const startTime = context.currentTime + 0.015;

  activeCueNodes = notes.map((note) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const noteStart = startTime + note.offset;
    const noteEnd = noteStart + note.duration;
    const record = { oscillator, gain, ended: false };

    oscillator.type = kind === "correct" ? "sine" : "triangle";
    oscillator.frequency.setValueAtTime(note.frequency, noteStart);
    gain.gain.setValueAtTime(0.0001, noteStart);
    gain.gain.exponentialRampToValueAtTime(
      kind === "correct" ? gentleVolume : gentleVolume * 0.7,
      noteStart + 0.025
    );
    gain.gain.exponentialRampToValueAtTime(0.0001, noteEnd);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.addEventListener("ended", () => {
      record.ended = true;
      oscillator.disconnect();
      gain.disconnect();
    });
    oscillator.start(noteStart);
    oscillator.stop(noteEnd + 0.01);
    return record;
  });
}

function playFeedbackCue(kind) {
  if (!soundEnabled) return;
  window.speechSynthesis?.cancel();
  const context = getAudioContext();
  if (!context) return;

  const request = ++cueRequest;
  if (context.state === "suspended") {
    context
      .resume()
      .then(() => scheduleFeedbackCue(context, kind, request))
      .catch(() => {
        if (!soundEnabled) return;
        elements.feedback.textContent = "Der Ton konnte nicht gestartet werden.";
        elements.feedback.className = "feedback retry";
      });
    return;
  }
  scheduleFeedbackCue(context, kind, request);
}

function setSoundEnabled(enabled) {
  soundEnabled = enabled;
  elements.soundToggleButton.setAttribute("aria-pressed", String(!enabled));
  elements.soundToggleButton.setAttribute(
    "aria-label",
    enabled ? "Ton ausschalten" : "Ton einschalten"
  );
  elements.soundToggleIcon.textContent = enabled ? "🔉" : "🔇";

  if (!enabled) {
    window.speechSynthesis?.cancel();
    cancelFeedbackCue();
  } else {
    const context = getAudioContext();
    if (context?.state === "suspended") {
      context.resume().catch(() => {
        elements.feedback.textContent = "Der Ton konnte nicht gestartet werden.";
        elements.feedback.className = "feedback retry";
      });
    }
  }

  elements.feedback.textContent = enabled ? "Ton an 🔉" : "Ton aus 🔇";
  elements.feedback.className = "feedback";
}

function shuffled(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
  }
  return result;
}

function buildRound() {
  const pools = new Map();
  exercises.forEach((exercise) => {
    const pool = pools.get(exercise.answer) ?? [];
    pool.push(exercise);
    pools.set(exercise.answer, pool);
  });
  pools.forEach((pool, answer) => pools.set(answer, shuffled(pool)));

  const answers = [...pools.keys()];
  const round = [];
  while (round.length < TOTAL_ROUNDS) {
    const cycle = shuffled(answers);
    if (round.length && cycle[0] === round.at(-1).answer) {
      [cycle[0], cycle[1]] = [cycle[1], cycle[0]];
    }
    for (const answer of cycle) {
      if (round.length === TOTAL_ROUNDS) break;
      const exercise = pools.get(answer).pop();
      round.push(exercise);
    }
  }
  return round;
}

function startGame() {
  window.speechSynthesis?.cancel();
  cancelFeedbackCue();
  roundExercises = buildRound();
  roundIndex = 0;
  score = 0;
  answered = false;
  elements.starCount.textContent = "0";
  elements.gameCard.hidden = false;
  elements.finishCard.hidden = true;
  createProgressStars();
  showExercise();
}

function createProgressStars() {
  elements.progressStars.replaceChildren();
  for (let index = 0; index < TOTAL_ROUNDS; index += 1) {
    const star = document.createElement("span");
    star.textContent = "★";
    elements.progressStars.append(star);
  }
}

function showExercise() {
  answered = false;
  currentExercise = roundExercises[roundIndex];
  elements.feedback.textContent = "";
  elements.feedback.className = "feedback";
  elements.nextButton.hidden = true;
  elements.roundText.textContent = `Bild ${roundIndex + 1} von ${TOTAL_ROUNDS}`;
  elements.sentenceStart.textContent = currentExercise.start;
  elements.sentenceEnd.textContent = currentExercise.end;
  elements.sceneFrame.innerHTML = currentExercise.scene();
  elements.sceneFrame.classList.remove("scene-enter");
  requestAnimationFrame(() => elements.sceneFrame.classList.add("scene-enter"));

  const completed = roundIndex;
  elements.progressFill.style.width = `${(completed / TOTAL_ROUNDS) * 100}%`;
  elements.progressTrack.setAttribute("aria-valuenow", String(completed));

  elements.choices.replaceChildren();
  shuffled(currentExercise.choices).forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button";
    button.textContent = choice;
    button.dataset.answer = choice;
    button.addEventListener("click", () => chooseAnswer(button, choice));
    elements.choices.append(button);
  });
}

function chooseAnswer(button, choice) {
  if (answered) return;

  if (choice === currentExercise.answer) {
    answered = true;
    score += 1;
    button.classList.add("correct");
    button.setAttribute("aria-label", `${choice}, richtig`);
    [...elements.choices.children].forEach((choiceButton) => {
      choiceButton.disabled = true;
    });
    elements.feedback.textContent = randomItem([
      "Richtig! Toll gemacht! ⭐",
      "Super! Das stimmt! 🌟",
      "Klasse! Du kannst das! 🎉",
      "Prima! Genau richtig! ✨",
    ]);
    elements.feedback.className = "feedback success";
    elements.nextButton.hidden = false;
    elements.starCount.textContent = String(score);
    elements.progressStars.children[roundIndex].classList.add("earned");
    playFeedbackCue("correct");
    celebrate();
    setTimeout(() => elements.nextButton.focus(), 350);
  } else {
    button.classList.remove("wrong");
    requestAnimationFrame(() => button.classList.add("wrong"));
    elements.feedback.textContent = randomItem([
      "Fast! Versuch es noch einmal. 💛",
      "Noch nicht. Schau noch mal! 👀",
      "Guter Versuch! Du schaffst das! 💪",
    ]);
    elements.feedback.className = "feedback retry";
    playFeedbackCue("retry");
    setTimeout(() => button.classList.remove("wrong"), 500);
  }
}

function nextExercise() {
  roundIndex += 1;
  if (roundIndex >= TOTAL_ROUNDS) {
    finishGame();
    return;
  }
  showExercise();
  document.querySelector(".choice-button")?.focus();
}

function finishGame() {
  elements.progressFill.style.width = "100%";
  elements.progressTrack.setAttribute("aria-valuenow", String(TOTAL_ROUNDS));
  elements.gameCard.hidden = true;
  elements.finishCard.hidden = false;
  const displayStars = score >= 9 ? 3 : score >= 7 ? 2 : 1;
  elements.bigStars.textContent = "★".repeat(displayStars) + "☆".repeat(3 - displayStars);
  elements.bigStars.setAttribute("aria-label", `${displayStars} von 3 Ergebnissternen`);
  elements.finishScore.textContent = `${score} von ${TOTAL_ROUNDS} Sternen gesammelt`;
  elements.finishMessage.textContent =
    score >= 9
      ? "Wow, du bist ein Präpositionen-Profi!"
      : score >= 7
        ? "Richtig stark! Flitzi ist stolz auf dich."
        : "Gut geübt! Beim nächsten Mal kennst du noch mehr.";
  celebrate(60);
  elements.playAgainButton.focus();
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function celebrate(amount = 28) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const colors = ["#7657e8", "#ffd45e", "#35b879", "#ef6d70", "#65a9ef", "#ff8eb4"];
  for (let index = 0; index < amount; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = randomItem(colors);
    piece.style.setProperty("--fall-time", `${1.8 + Math.random() * 1.8}s`);
    piece.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    piece.style.setProperty("--spin", `${360 + Math.random() * 720}deg`);
    piece.style.animationDelay = `${Math.random() * 0.22}s`;
    elements.confettiLayer.append(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

function speakSentence() {
  if (!soundEnabled) {
    elements.feedback.textContent = "Der Ton ist aus. 🔇";
    elements.feedback.className = "feedback retry";
    return;
  }

  if (!("speechSynthesis" in window)) {
    elements.feedback.textContent = "Vorlesen ist hier leider nicht verfügbar.";
    elements.feedback.className = "feedback retry";
    return;
  }

  cancelFeedbackCue();
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(currentExercise.spoken);
  utterance.lang = "de-DE";
  utterance.rate = 0.78;
  utterance.pitch = 1.1;
  window.speechSynthesis.speak(utterance);
}

elements.nextButton.addEventListener("click", nextExercise);
elements.playAgainButton.addEventListener("click", startGame);
elements.soundButton.addEventListener("click", speakSentence);
elements.soundToggleButton.addEventListener("click", () => setSoundEnabled(!soundEnabled));

elements.libraryCount.textContent = String(exercises.length);
startGame();
