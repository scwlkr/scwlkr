import { RACCOON_PATHS } from "./raccoon";

// The profile README's trash can. Each dig pulls one of these out.
// [glyph, name, weight]. Higher weight turns up more often.
export const JUNK: readonly (readonly [string, string, number])[] = [
  ["🍕", "a cold pizza crust", 10],
  ["💾", "a floppy disk", 10],
  [";", "a cursed semicolon", 10],
  ["🧦", "one sock", 10],
  ["🦴", "a suspicious bone", 10],
  ["🔑", "somebody's API key", 8],
  ["🐛", "a bug, still alive", 10],
  ["🩹", "a hotfix", 10],
  ["🧻", "the documentation", 8],
  ["🥫", "beans", 10],
  ["🧀", "dubious cheese", 10],
  ["🔋", "a dead battery", 10],
  ["🦆", "a rubber duck", 10],
  ["🍌", "a banana for scale", 10],
  ["☕", "yesterday's coffee", 10],
  ["🧃", "an empty juice box", 10],
  ["📟", "a pager, still on call", 8],
  ["🖱️", "a mouse (computer)", 8],
  ["🐀", "a mouse (not computer)", 8],
  ["🧅", "an onion with layers", 8],
  ["🕳️", "a hole, somehow", 6],
  ["🪨", "a rock", 10],
  ["🥄", "a spork", 10],
  ["📀", "a Linux install CD", 8],
  ["🧲", "a magnet. uh oh", 8],
  ["🪥", "a toothbrush. no", 8],
  ["🧨", "node_modules", 8],
  ["🗝️", "the prod password", 6],
  ["🥡", "leftover lo mein", 10],
  ["🧟", "a zombie process", 8],
  ["🪦", "a deprecated API", 8],
  ["🍪", "a third-party cookie", 8],
  ["🌮", "half a taco", 10],
  ["🛼", "one roller skate", 8],
  ["🧸", "a bear with secrets", 8],
  ["🗑️", "a smaller trash can", 6],
  ["🧊", "ice, for some reason", 8],
  ["📎", "a bent paperclip", 10],
  ["🪙", "exactly one coin", 6],
  ["💎", "an actual diamond", 1],
];

export interface BinState {
  count: number;
  item: number; // index into JUNK, -1 before the first dig
}

export function pickJunk(previous: number): number {
  const total = JUNK.reduce((sum, junk) => sum + junk[2], 0);
  for (;;) {
    const roll = crypto.getRandomValues(new Uint32Array(1))[0]! % total;
    let seen = 0;
    const index = JUNK.findIndex((junk) => (seen += junk[2]) > roll);
    if (index !== previous) return index;
  }
}

const escapeXml = (text: string): string =>
  text.replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");

const FIELD = "#181818";
const DUST = "#ffffff";
const SIGNAL = "#23ce6b";

export function renderBin(state: BinState): string {
  const junk = state.item >= 0 ? JUNK[state.item] : undefined;
  const raccoon = RACCOON_PATHS.map((path) => '<path d="' + path + '"/>').join("");
  const glyph = junk
    ? junk[0] === ";"
      ? '<text class="glyph" fill="' + SIGNAL + '" font-weight="800" font-size="84" y="18">;</text>'
      : '<text class="glyph" font-size="60" y="20">' + junk[0] + "</text>"
    : "";
  const found = junk
    ? '<g class="toss"><g class="spin">' + glyph + "</g></g>" +
      '<g class="found">' +
      '<text x="392" y="150" fill="' + DUST + '" font-size="29" font-weight="800">' + escapeXml(junk[1]) + "</text>" +
      '<text x="393" y="186" fill="#9a9a9a" font-size="18" font-weight="600"><tspan fill="' + DUST + '" font-weight="800">' + state.count.toLocaleString("en-US") + "</tspan> dug up so far</text>" +
      "</g>"
    : "";
  const label = junk ? "The raccoon dug up " + junk[1] + ". Find number " + state.count + "." : "A raccoon in a trash can.";

  return '<svg xmlns="http://www.w3.org/2000/svg" width="760" height="280" viewBox="0 0 760 280" role="img" aria-label="' + escapeXml(label) + '">' +
    "<style>" +
    "text{font-family:system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif}" +
    ".glyph{text-anchor:middle}" +
    ".rise{animation:rise .75s cubic-bezier(.3,1.5,.5,1) .15s both}" +
    ".bob{animation:bob 2.6s ease-in-out 1s infinite alternate}" +
    ".toss{animation:toss 1s .55s both}" +
    ".spin{transform-box:fill-box;transform-origin:center;animation:spin 1s .55s both}" +
    ".found{animation:found .5s 1.35s both}" +
    "@keyframes rise{from{transform:translateY(104px)}to{transform:translateY(0)}}" +
    "@keyframes bob{from{transform:translateY(0)}to{transform:translateY(4px)}}" +
    "@keyframes toss{0%{transform:translate(160px,120px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.2,.7,.4,1)}12%{opacity:1}" +
    "50%{transform:translate(255px,48px) scale(1);animation-timing-function:cubic-bezier(.6,0,.9,.5)}" +
    "82%{transform:translate(326px,150px) scale(1);animation-timing-function:ease-out}" +
    "91%{transform:translate(330px,138px) scale(1);animation-timing-function:ease-in}" +
    "100%{transform:translate(332px,150px) scale(1);opacity:1}}" +
    "@keyframes spin{from{transform:rotate(-300deg)}82%,to{transform:rotate(0)}}" +
    "@keyframes found{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:translateX(0)}}" +
    "@media (prefers-reduced-motion:reduce){.rise,.bob,.toss,.spin,.found{animation:none}.toss{transform:translate(332px,150px)}}" +
    "</style>" +
    '<rect width="760" height="280" rx="18" fill="' + FIELD + '"/>' +
    '<clipPath id="above"><rect width="760" height="151"/></clipPath>' +
    // the raccoon, wearing the lid
    '<g clip-path="url(#above)"><g class="rise"><g class="bob">' +
    '<g transform="translate(85.4 44) scale(.15)" fill="' + DUST + '">' + raccoon + "</g>" +
    '<g transform="rotate(-7 160 70)" fill="none" stroke="' + DUST + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M90 70h140"/><path d="M146 70v-9a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v9"/></g>' +
    "</g></g></g>" +
    // the bin
    '<g fill="' + FIELD + '" stroke="' + DUST + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M103 156h114l-10 90a8 8 0 0 1-8 7h-78a8 8 0 0 1-8-7z"/>' +
    '<rect x="92" y="146" width="136" height="12" rx="6"/>' +
    '<path d="M137 176l4 58M160 176v58M183 176l-4 58" fill="none"/>' +
    "</g>" +
    found +
    "</svg>";
}
