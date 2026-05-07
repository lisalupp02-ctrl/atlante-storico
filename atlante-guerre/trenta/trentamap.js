var map = L.map('map').setView([50, 10], 4);

// 🟤 MAPPA BASE
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '© OpenStreetMap © CARTO'
}).addTo(map);


// =======================
// ⚔️ GUERRA DEI TRENT'ANNI
// =======================

var luoghi = [
  { nome:"Praga", stato:"Boemia", coord:[50.0755,14.4378], anno:1618, impact:2 },

  { nome:"Montagna Bianca", stato:"Boemia", coord:[50.086,14.322], anno:1620, impact:3 },

  { nome:"Wimpfen", stato:"Germania", coord:[49.229,9.158], anno:1622, impact:4 },

  { nome:"Danimarca", stato:"Europa del Nord", coord:[56.2639,9.5018], anno:1624, impact:5 },

  { nome:"Dessau", stato:"Germania", coord:[51.8386,12.2455], anno:1626, impact:5 },

  { nome:"Stralsund", stato:"Germania", coord:[54.3091,13.0818], anno:1628, impact:5 },

  { nome:"Pomerania", stato:"Germania", coord:[53.8333,15.4167], anno:1630, impact:5 },

  { nome:"Lützen", stato:"Germania", coord:[51.2563,12.1416], anno:1632, impact:5 },

  { nome:"Nördlingen", stato:"Germania", coord:[48.8512,10.4887], anno:1634, impact:4.5 },

  { nome:"Wittstock", stato:"Germania", coord:[53.1612,12.4823], anno:1636, impact:4 },

  { nome:"Breisach", stato:"Germania", coord:[48.0306,7.5828], anno:1638, impact:3.5 },

  { nome:"Catalogna", stato:"Spagna", coord:[41.5912,1.5209], anno:1640, impact:3 },

  { nome:"Lipsia", stato:"Germania", coord:[51.3397,12.3731], anno:1642, impact:2.5 },

  { nome:"Jankov", stato:"Boemia", coord:[49.656,14.73], anno:1644, impact:2 },

  { nome:"Baviera", stato:"Germania", coord:[48.7904,11.4979], anno:1646, impact:2 },

  { nome:"Westfalia", stato:"Germania", coord:[51.4332,7.6616], anno:1648, impact:2 }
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
  "Praga (Boemia)<br><span style='font-size:11px;'>Anno - 1618</span>",
  { permanent:true }
);


// =======================
// 🔴 CERCHI + EVENTI
// =======================

luoghi.forEach(l => {

  L.circle(l.coord, {
    radius: l.impact * 450,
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

L.marker(luoghi[15].coord, {
  icon:endIcon,
  zIndexOffset:3000
})
.addTo(map)
.bindTooltip(
  "Westfalia (Germania)<br><span style='font-size:11px;'>Anno - 1648</span>",
  { permanent:true }
);


// =======================
// ✝ MORTI IMPORTANTI
// =======================

// Gustavo II Adolfo
L.marker([51.2575,12.1425], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Lützen (Germania)<br><span style='font-size:11px;'>Anno - 1632, morte di Gustavo II Adolfo</span>",
  { permanent:true }
);


// Wallenstein
L.marker([49.5938,17.2509], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Cheb (Boemia)<br><span style='font-size:11px;'>Anno - 1634, morte di Wallenstein</span>",
  { permanent:true }
);


// Tilly
L.marker([48.3705,10.8978], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Ingolstadt (Germania)<br><span style='font-size:11px;'>Anno - 1632, morte di Johann Tserclaes von Tilly</span>",
  { permanent:true }
);