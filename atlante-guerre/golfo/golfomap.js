var map = L.map('map').setView([29, 45], 4);

// 🟤 MAPPA BASE
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '© OpenStreetMap © CARTO'
}).addTo(map);


// =======================
// ⚔️ GUERRA DEL GOLFO
// =======================

var luoghi = [
  { nome:"Kuwait City", stato:"Kuwait", coord:[29.3759,47.9774], anno:1990, impact:6 },

  { nome:"Operazione Desert Storm", stato:"Iraq / USA", coord:[33.3152,44.3661], anno:1991, impact:9 },

  { nome:"Bassora", stato:"Iraq", coord:[30.5085,47.7835], anno:1992, impact:5 }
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
  "Kuwait City (Kuwait)<br><span style='font-size:11px;'>Anno - 1990</span>",
  { permanent:true }
);


// =======================
// 🔴 CERCHI + EVENTI
// =======================

luoghi.forEach(l => {

  L.circle(l.coord, {
    radius: l.impact * 800,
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
// ⚫ FINE
// =======================

L.marker(luoghi[2].coord, {
  icon:endIcon,
  zIndexOffset:3000
})
.addTo(map)
.bindTooltip(
  "Bassora (Iraq)<br><span style='font-size:11px;'>Anno - 1992</span>",
  { permanent:true }
);


// =======================
// ✝ MORTI IMPORTANTI
// =======================

// Civili guerra del Golfo
L.marker([33.3152,44.3661], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Iraq<br><span style='font-size:11px;'>1991, vittime civili della Guerra del Golfo</span>",
  { permanent:true }
);


// Soldati coalizione
L.marker([29.0,48.0], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Kuwait / Iraq<br><span style='font-size:11px;'>1991, vittime militari coalizione</span>",
  { permanent:true }
);


// Attacchi su infrastrutture
L.marker([30.5,47.5], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Iraq<br><span style='font-size:11px;'>1991, vittime bombardamenti e infrastrutture</span>",
  { permanent:true }
);