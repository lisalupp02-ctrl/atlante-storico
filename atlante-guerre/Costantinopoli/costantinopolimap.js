
var map = L.map('map').setView([41.01, 28.97], 6);

// 🟤 MAPPA BASE
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '© OpenStreetMap © CARTO'
}).addTo(map);


// =======================
// ⚔️ FASI ASSEDIO
// =======================

var luoghi = [
  { nome:"Costantinopoli", stato:"Impero Bizantino", coord:[41.0082,28.9784], anno:1451, impact:2 },
  { nome:"Mura terrestri", stato:"Difesa bizantina", coord:[41.015,28.955], anno:1452, impact:3 },
  { nome:"Campo ottomano", stato:"Impero Ottomano", coord:[41.02,28.99], anno:1453, impact:4 },
  { nome:"Corno d'Oro", stato:"Blocco navale", coord:[41.025,28.975], anno:1454, impact:3 },
  { nome:"Caduta di Costantinopoli", stato:"Evento finale", coord:[41.0082,28.9784], anno:1455, impact:2 }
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


// =======================
// 🟤 LINEA ASSEDIO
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
  "Costantinopoli (Impero Bizantino - 1451)",
  { permanent:true }
);


// =======================
// 🔴 CERCHI + TAPPE
// =======================

luoghi.forEach(l => {

  L.circle(l.coord, {
    radius: l.impact * 350,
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
    l.nome + "<br><span style='font-size:11px;'>Anno " + l.anno + "</span>",
    { permanent:true }
  );

});


// =======================
// ⚫ FINE + BOX UNIFICATO
// =======================

L.marker(luoghi[4].coord, {
  icon:endIcon,
  zIndexOffset:3000
})
.addTo(map)
.bindTooltip(
`
<div style="min-width:260px; line-height:1.4;">

  <b>Impero Bizantino</b><br>
  Costantinopoli<br>
  Anno 1453, morte di Costantino XI Paleologo

  <br><br>

  <b>Impero Ottomano</b><br>
  Maometto II<br>
  Anno 1453, conquista di Costantinopoli

</div>
`,
  { permanent:true }
);


// =======================
// ✝ MORTE FUORI BOX (FIX VISIBILE)
// =======================

L.marker([41.0092, 28.9792], {
  icon: L.divIcon({
    html: `<div style="
      font-size:26px;
      color:#5a0000;
      font-weight:bold;
      text-shadow:0 0 3px white;
    ">✝</div>`,
    iconSize:[26,26],
    className:''
  }),
  zIndexOffset:9999
})
.addTo(map);