var map = L.map('map').setView([49, 10], 4);

// 🟤 MAPPA BASE
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '© OpenStreetMap © CARTO'
}).addTo(map);


// =======================
// ⚔️ GUERRE NAPOLEONICHE
// =======================

var luoghi = [
  { nome:"Parigi", stato:"Francia", coord:[48.8566,2.3522], anno:1803, impact:2 },

  { nome:"Austerlitz", stato:"Impero Austriaco", coord:[49.1413,16.7627], anno:1805, impact:5 },

  { nome:"Jena", stato:"Prussia", coord:[50.9271,11.5892], anno:1806, impact:6 },

  { nome:"Friedland", stato:"Prussia Orientale", coord:[54.4409,20.6629], anno:1807, impact:6 },

  { nome:"Madrid", stato:"Spagna", coord:[40.4168,-3.7038], anno:1808, impact:6 },

  { nome:"Wagram", stato:"Impero Austriaco", coord:[48.3029,16.5561], anno:1809, impact:6 },

  { nome:"Parigi", stato:"Impero Francese", coord:[48.8566,2.3522], anno:1810, impact:5.5 },

  { nome:"Amburgo", stato:"Germania", coord:[53.5511,9.9937], anno:1811, impact:5 },

  { nome:"Mosca", stato:"Impero Russo", coord:[55.7558,37.6176], anno:1812, impact:6 },

  { nome:"Lipsia", stato:"Germania", coord:[51.3397,12.3731], anno:1813, impact:5 },

  { nome:"Parigi", stato:"Francia", coord:[48.8566,2.3522], anno:1814, impact:4 },

  { nome:"Waterloo", stato:"Belgio", coord:[50.6806,4.4124], anno:1815, impact:3 }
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
  "Parigi (Francia)<br><span style='font-size:11px;'>Anno - 1803</span>",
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
    l.nome + " (" + l.stato + ")" +
    "<br><span style='font-size:11px;'>Anno - " + l.anno + "</span>",
    { permanent:true }
  );

});


// =======================
// ⚫ FINE
// =======================

L.marker(luoghi[11].coord, {
  icon:endIcon,
  zIndexOffset:3000
})
.addTo(map)
.bindTooltip(
  "Waterloo (Belgio)<br><span style='font-size:11px;'>Anno - 1815</span>",
  { permanent:true }
);


// =======================
// ✝ MORTI IMPORTANTI
// =======================

// Horatio Nelson
L.marker([36.0,-5.6], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Trafalgar (Spagna)<br><span style='font-size:11px;'>Anno - 1805, morte di Horatio Nelson</span>",
  { permanent:true }
);


// Jean Lannes
L.marker([48.3029,16.5561], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Wagram (Impero Austriaco)<br><span style='font-size:11px;'>Anno - 1809, morte di Jean Lannes</span>",
  { permanent:true }
);


// Michel Ney
L.marker([48.8566,2.3522], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Parigi (Francia)<br><span style='font-size:11px;'>Anno - 1815, morte di Michel Ney</span>",
  { permanent:true }
);