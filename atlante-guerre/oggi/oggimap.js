var map = L.map('map').setView([30, 20], 2.5);

// 🟤 BASE MAP
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '© OpenStreetMap © CARTO'
}).addTo(map);


// =======================
// ⚔️ CONFLITTI CONTEMPORANEI
// =======================

var luoghi = [

  // Iraq / Medio Oriente (inizio 2000s)
  { nome:"Baghdad", stato:"Iraq", coord:[33.3152,44.3661], anno:2000, impact:3 },

  // Iraq guerra e instabilità
  { nome:"Fallujah", stato:"Iraq", coord:[33.3538,43.7795], anno:2005, impact:5 },

  // Afghanistan
  { nome:"Kabul", stato:"Afghanistan", coord:[34.5553,69.2075], anno:2010, impact:6 },

  // Primavera araba / Siria
  { nome:"Aleppo", stato:"Siria", coord:[36.2021,37.1343], anno:2015, impact:7 },

  // Ucraina (inizio crisi Crimea + Donbass)
  { nome:"Donetsk", stato:"Ucraina", coord:[48.0159,37.8028], anno:2015, impact:7 },

  // Siria / Idlib / conflitto continuo
  { nome:"Idlib", stato:"Siria", coord:[35.9306,36.6339], anno:2020, impact:7 },

  // Ucraina invasione 2022
  { nome:"Kyiv", stato:"Ucraina", coord:[50.4501,30.5234], anno:2020, impact:7 },

  // Gaza / Medio Oriente recente
  { nome:"Gaza", stato:"Palestina", coord:[31.5,34.4668], anno:2025, impact:6 }
];


// =======================
// 🎨 ICONE
// =======================

function dot(color){
  return L.divIcon({
    html:'<div style="width:12px;height:12px;background:'+color+';border-radius:50%;border:2px solid white;"></div>',
    iconSize:[12,12],
    className:''
  });
}

var startIcon = dot("#b5b5b5");
var endIcon   = dot("#000000");
var battleIcon= dot("#800020");


// ✝ MORTE
var deathIcon = L.divIcon({
  html:`
    <div style="
      color:#5a0000;
      font-size:22px;
      font-weight:bold;
      text-shadow:0 0 3px white, 0 0 5px white;
    ">✝</div>
  `,
  iconSize:[22,22],
  className:''
});


// =======================
// 🟤 LINEA EVENTI
// =======================

L.polyline(luoghi.map(l => l.coord), {
  color:'darkred',
  weight:2,
  dashArray:'8,8'
}).addTo(map);


// =======================
// ⚪ INIZIO
// =======================

L.marker(luoghi[0].coord, {
  icon:startIcon,
  zIndexOffset:2000
})
.addTo(map)
.bindTooltip(
  "Baghdad (Iraq)<br><span style='font-size:11px;'>Anno - 2000</span>",
  { permanent:true }
);


// =======================
// 🔴 EVENTI
// =======================

luoghi.forEach(l => {

  L.circle(l.coord, {
    radius: l.impact * 120000,
    stroke:false,
    fillColor:'#800020',
    fillOpacity:0.25
  }).addTo(map);

  L.marker(l.coord, {
    icon:battleIcon,
    zIndexOffset:1000
  })
  .addTo(map)
  .bindTooltip(
    l.nome + " (" + l.stato + ")" +
    "<br><span style='font-size:11px;'>Anno - " + l.anno + "</span>",
    { permanent:true }
  );

});


// =======================
// ⚫ FINE (simbolica globale)
// =======================

L.marker(luoghi[7].coord, {
  icon:endIcon,
  zIndexOffset:3000
})
.addTo(map)
.bindTooltip(
  "Gaza (Palestina)<br><span style='font-size:11px;'>Anno - 2025</span>",
  { permanent:true }
);


// =======================
// ✝ MORTI IMPORTANTI (SIMBOLICI E MODERNI)
// =======================

// Civili Iraq
L.marker([33.3152,44.3661], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Iraq<br><span style='font-size:11px;'>vittime civili conflitto post-2003</span>",
  { permanent:true }
);


// Civili Siria
L.marker([36.2021,37.1343], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Aleppo (Siria)<br><span style='font-size:11px;'>Anno - 2015, vittime della guerra civile siriana</span>",
  { permanent:true }
);

// Ucraina
L.marker([48.3794,31.1656], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Ucraina<br><span style='font-size:11px;'>vittime conflitto 2014–oggi</span>",
  { permanent:true }
);


// Gaza
L.marker([31.5,34.4668], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Gaza (Palestina)<br><span style='font-size:11px;'>Anno - 2025, vittime del conflitto israelo-palestinese contemporaneo</span>",
  { permanent:true }
);