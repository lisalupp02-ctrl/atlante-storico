
var map = L.map('map').setView([38, 20], 4);

// 🟤 MAPPA BASE
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '© OpenStreetMap © CARTO'
}).addTo(map);


// =======================
// ⚔️ LUOGHI + IMPATTI CROCIATE
// =======================

var luoghi = [
  { nome:"Clermont", stato:"Francia", coord:[45.7772,3.0870], anno:1096, impact:1 },

  { nome:"Costantinopoli", stato:"Impero Bizantino", coord:[41.0082,28.9784], anno:1120, impact:1.5 },

  { nome:"Nicea", stato:"Turchia", coord:[40.4283,29.7211], anno:1150, impact:2 },

  { nome:"Edessa", stato:"Turchia", coord:[37.15,38.8], anno:1180, impact:3 },

  { nome:"Antiochia", stato:"Siria", coord:[36.2021,36.1605], anno:1200, impact:3 },

  { nome:"Tripoli", stato:"Libano", coord:[34.4367,35.8497], anno:1230, impact:2.5 },

  { nome:"Gerusalemme", stato:"Terra Santa", coord:[31.7683,35.2137], anno:1260, impact:2 },

  { nome:"Acri", stato:"Terra Santa", coord:[32.9236,35.0818], anno:1291, impact:1.5 }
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
var battleIcon= dot("#800020");   // eventi

// ✝ morte
var deathIcon = L.divIcon({
  html: `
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
// 🟤 PERCORSO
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
.bindTooltip("Clermont (Francia)", { permanent:true });


// =======================
// ⚫ FINE
// =======================

L.marker(luoghi[7].coord, {
  icon:endIcon,
  zIndexOffset:2000
})
.addTo(map)
.bindTooltip("Acri (1291)", { permanent:true });


// =======================
// 🔴 CERCHI + TAPPE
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
// ✝ MORTI IMPORTANTI (CORRETTO)
// =======================

// Federico Barbarossa
L.marker([36.2, 36.1], { icon: deathIcon, zIndexOffset:3000 })
  .addTo(map)
  .bindTooltip("Antiochia<br><span style='font-size:11px;'>morte di Federico Barbarossa</span>", { permanent:true });

// Riccardo Cuor di Leone
L.marker([45.7772, 3.0870], { icon: deathIcon, zIndexOffset:3000 })
  .addTo(map)
  .bindTooltip("Clermont<br><span style='font-size:11px;'>Riccardo Cuor di Leone</span>", { permanent:true });

// SALADINO UNICO SU GERUSALEMME (NO DUPLICATI)
L.marker([31.7683, 35.2137], { icon: deathIcon, zIndexOffset:3000 })
  .addTo(map)
  .bindTooltip("Gerusalemme (Terra Santa)<br><span style='font-size:11px;'>Saladino – morte 1193</span>", { permanent:true });
