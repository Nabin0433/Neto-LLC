import fs from "node:fs";
fs.mkdirSync("public/images/universe", { recursive: true });
fs.mkdirSync("public/images/capabilities", { recursive: true });
let seed = 42;
const random = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};
const stars = Array.from(
  { length: 120 },
  () =>
    `<circle cx="${(random() * 1200).toFixed(1)}" cy="${(random() * 600).toFixed(1)}" r="${(random() * 0.9 + 0.2).toFixed(1)}" fill="#B8C0D9" opacity="${(random() * 0.6 + 0.12).toFixed(2)}"/>`,
).join("");
const sphere = (id, x, y, r, color) =>
  `<defs><radialGradient id="${id}" cx="30%" cy="24%" r="80%"><stop stop-color="${color}"/><stop offset=".35" stop-color="${color}" stop-opacity=".45"/><stop offset=".83" stop-color="#090b15"/><stop offset="1" stop-color="${color}" stop-opacity=".5"/></radialGradient><clipPath id="clip${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><radialGradient id="halo${id}"><stop stop-color="${color}" stop-opacity=".2"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="url(#halo${id})"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})" stroke="${color}" stroke-width=".7"/><g clip-path="url(#clip${id})" fill="none" stroke="${color}" opacity=".28">${Array.from({ length: 24 }, (_, i) => `<path d="M${x - r * 1.2} ${y - r + (i * r) / 12} Q ${x - r / 2} ${y + r * Math.sin(i) * 0.5} ${x + r * 1.2} ${y - r + (i * r) / 10}" stroke-width="${i % 3 === 0 ? 2 : 0.7}"/>`).join("")}</g>`;
fs.writeFileSync(
  "public/images/universe/universe.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600">${stars}<defs><radialGradient id="nebula"><stop stop-color="#8364FF" stop-opacity=".12"/><stop offset="1" stop-color="#05060A" stop-opacity="0"/></radialGradient></defs><ellipse cx="600" cy="300" rx="450" ry="260" fill="url(#nebula)"/><g fill="none" stroke-width=".7"><ellipse cx="600" cy="310" rx="465" ry="142" transform="rotate(-17 600 310)" stroke="#20D9AE" opacity=".46"/><ellipse cx="600" cy="310" rx="475" ry="145" transform="rotate(17 600 310)" stroke="#398EFF" opacity=".55"/><ellipse cx="600" cy="310" rx="470" ry="155" stroke="#8364FF" opacity=".55"/></g>${sphere("central", 600, 300, 116, "#ac94ff")}${sphere("technology", 208, 229, 48, "#398EFF")}${sphere("digital", 802, 440, 40, "#a57cff")}${sphere("app", 950, 180, 36, "#20D9AE")}</svg>`,
);
const arts = [
  `<g stroke="#398EFF" fill="#0e1730" stroke-width="1.5">${Array.from({ length: 5 }, (_, i) => `<path d="M${110 + i * 32} ${90 + i * 12} l70 -40 70 40 v80 l-70 40 -70 -40Z" opacity="${1 - i * 0.14}"/><path d="M${110 + i * 32} ${90 + i * 12} l70 40 70 -40 M${180 + i * 32} ${130 + i * 12} v80"/>`).join("")}</g>`,
  `<g stroke="#8364FF" fill="#0b1020">${Array.from({ length: 14 }, (_, i) => {
    const a = i * 2.4,
      x = 200 + Math.cos(a) * 110,
      y = 140 + Math.sin(a) * 85;
    return `<path d="M200 140 L${x} ${y}" opacity=".5"/><circle cx="${x}" cy="${y}" r="8"/><circle cx="200" cy="140" r="20"/>`;
  }).join("")}</g>`,
  `<g fill="none" stroke="#a58aff">${Array.from({ length: 18 }, (_, i) => `<path d="M45 ${220 - i * 6} C130 ${230 - i * 2} 190 ${20 + i * 3} 355 ${70 + i * 6}" opacity="${0.2 + i * 0.035}"/>`).join("")}</g>`,
  `<g transform="translate(200 140)" fill="#101323" stroke="#a58aff">${Array.from({ length: 8 }, (_, i) => `<path d="M0 -94 L65 -30 37 55 -45 80 -85 0Z" transform="rotate(${i * 45})" opacity=".45"/>`).join("")}<circle r="40" fill="#05060A"/><circle r="28" fill="#342560"/></g>`,
  `<g transform="translate(150 30) rotate(12 50 110)"><rect width="110" height="220" rx="22" fill="#101323" stroke="#20D9AE"/><rect x="6" y="6" width="98" height="208" rx="18" fill="#080e15"/><ellipse cx="55" cy="115" rx="60" ry="25" fill="none" stroke="#20D9AE"/><circle cx="55" cy="115" r="29" fill="#0d3e37" stroke="#20D9AE"/><rect x="37" y="12" width="36" height="9" rx="5" fill="#05060A"/></g>`,
  `<g fill="#0c2828" stroke="#20D9AE">${Array.from({ length: 7 }, (_, i) => {
    const a = (i * Math.PI) / 3,
      x = 200 + Math.cos(a) * 110,
      y = 140 + Math.sin(a) * 80;
    return `<path d="M200 140 L${x} ${y}" opacity=".5"/><circle cx="${x}" cy="${y}" r="18"/>`;
  }).join("")}<circle cx="200" cy="140" r="30"/></g>`,
];
[
  "software-engineering",
  "artificial-intelligence",
  "digital-growth",
  "creative-production",
  "mobile-products",
  "connected-services",
].forEach((name, i) =>
  fs.writeFileSync(
    `public/images/capabilities/${name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280"><defs><radialGradient id="g"><stop stop-color="${i < 2 ? "#398EFF" : i < 4 ? "#8364FF" : "#20D9AE"}" stop-opacity=".12"/><stop offset="1" stop-color="#05060A" stop-opacity="0"/></radialGradient></defs><ellipse cx="200" cy="140" rx="170" ry="130" fill="url(#g)"/>${arts[i]}</svg>`,
  ),
);
