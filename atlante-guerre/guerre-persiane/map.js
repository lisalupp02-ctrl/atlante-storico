
var map = L.map('map').setView([38, 23], 5);

// 🟤 MAPPA BASE
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '© OpenStreetMap © CARTO'
}).addTo(map);


// =======================
// ⚔️ LUOGHI + IMPATTI
// =======================

var luoghi = [
  { nome:"Sardi", stato:"Turchia", coord:[38.4762,28.0282], anno:-490, impact:1 },
  { nome:"Maratona", stato:"Grecia", coord:[38.153,23.962], anno:-470, impact:1.2 },
  { nome:"Termopili", stato:"Grecia", coord:[38.797,22.536], anno:-450, impact:1.5 },
  { nome:"Salamina", stato:"Grecia", coord:[37.938,23.515], anno:-430, impact:1.8 },
  { nome:"Plateia", stato:"Grecia", coord:[38.2278,23.3164], anno:-410, impact:2 }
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

var startIcon = dot("#b5b5b5");   // inizio
var endIcon   = dot("#000000");   // fine
var battleIcon= dot("#800020");   // battaglie


// ✝ ICONA MORTE (PULITA E COERENTE)
var deathIcon = L.divIcon({
  className: '',
  html: `
    <div style="
      font-size:24px;
      color:#5a0000;
      font-weight:bold;
      text-shadow:0 0 3px white;
    ">✝</div>
  `,
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});


// =======================
// 🟤 LINEA GUERRA
// =======================

L.polyline(luoghi.map(l => l.coord), {
  color:'darkred',
  weight:3,
  dashArray:'10,10'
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
  "Sardi (Turchia)<br><span style='font-size:11px;'>Anno -490</span>",
  { permanent:true }
);


// =======================
// ⚫ FINE
// =======================

L.marker(luoghi[4].coord, {
  icon:endIcon,
  zIndexOffset:2000
})
.addTo(map)
.bindTooltip(
  "Plateia (Grecia)<br><span style='font-size:11px;'>Anno -410</span>",
  { permanent:true }
);


// =======================
// 🔴 CERCHI + EVENTI
// =======================

luoghi.forEach(l => {

  L.circle(l.coord, {
    radius: l.impact * 500,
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
    l.nome + " (" + l.stato + ")<br><span style='font-size:11px;'>Anno " + l.anno + "</span>",
    { permanent:true }
  );

});


// =======================
// ✝ MORTE TERMOPILI (LEONIDA I)
// =======================

L.marker([38.797,22.536], {
  icon: deathIcon,
  zIndexOffset:5000
})
.addTo(map)
.bindTooltip(
  "Termopili (Grecia)<br><span style='font-size:11px;'>Leonida I – caduto nel 480 a.C.</span>",
  { permanent:true }
);


// =======================
// ✝ MORTE PLATEA (MARDONIO)
// =======================

L.marker([38.2278,23.3164], {
  icon: deathIcon,
  zIndexOffset:5000
})
.addTo(map)
.bindTooltip(
  "Platea (Grecia)<br><span style='font-size:11px;'>Mardonio – caduto nel 479 a.C.</span>",
  { permanent:true }
);