var map = L.map('map').setView([48, 12], 4);

// 🟤 MAPPA BASE
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '© OpenStreetMap © CARTO'
}).addTo(map);


// =======================
// ⚔️ SECONDA GUERRA MONDIALE (VERSIONE COMPLETA)
// =======================

var luoghi = [
  { nome:"Danzica", stato:"Polonia", coord:[54.3520,18.6466], anno:1939, impact:4 },

  { nome:"Parigi", stato:"Francia", coord:[48.8566,2.3522], anno:1940, impact:6 },

  { nome:"Pearl Harbor", stato:"Hawaii", coord:[21.3656,-157.9500], anno:1941, impact:8 },

  { nome:"El Alamein", stato:"Egitto", coord:[30.8300,28.9500], anno:1942, impact:9 },

  { nome:"Stalingrado", stato:"URSS", coord:[48.7080,44.5133], anno:1942, impact:10 },

  { nome:"Kursk", stato:"URSS", coord:[51.7304,36.1926], anno:1943, impact:10 },

  { nome:"Sicilia", stato:"Italia", coord:[37.5999,14.0154], anno:1943, impact:9 },

  { nome:"Normandia", stato:"Francia", coord:[49.3200,-0.6200], anno:1944, impact:9 },

  { nome:"Roma", stato:"Italia", coord:[41.9028,12.4964], anno:1944, impact:8 },

  { nome:"Berlino", stato:"Germania", coord:[52.5200,13.4050], anno:1945, impact:7 },

  { nome:"Hiroshima", stato:"Giappone", coord:[34.3853,132.4553], anno:1945, impact:7 },

  { nome:"Nagasaki", stato:"Giappone", coord:[32.7503,129.8777], anno:1945, impact:7 }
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
  "Danzica (Polonia)<br><span style='font-size:11px;'>Anno - 1939</span>",
  { permanent:true }
);


// =======================
// 🔴 CERCHI + EVENTI
// =======================

luoghi.forEach(l => {

  L.circle(l.coord, {
    radius: l.impact * 900,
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

L.marker(luoghi[10].coord, {
  icon:endIcon,
  zIndexOffset:3000
})
.addTo(map)
.bindTooltip(
  "Berlino (Germania)<br><span style='font-size:11px;'>Anno - 1945</span>",
  { permanent:true }
);


// =======================
// ✝ MORTI IMPORTANTI
// =======================

// Adolf Hitler
L.marker([52.5200,13.4050], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Berlino (Germania)<br><span style='font-size:11px;'>Anno - 1945, morte di Adolf Hitler</span>",
  { permanent:true }
);


// Franklin D. Roosevelt
L.marker([32.3770,-64.7830], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Warm Springs (USA)<br><span style='font-size:11px;'>Anno - 1945, morte di Franklin D. Roosevelt</span>",
  { permanent:true }
);


// Erwin Rommel
L.marker([48.7758,9.1829], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Germania<br><span style='font-size:11px;'>Anno - 1944, morte di Erwin Rommel</span>",
  { permanent:true }
);


// Isoroku Yamamoto
L.marker([-6.3149,155.7420], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Pacifico<br><span style='font-size:11px;'>Anno - 1943, morte di Isoroku Yamamoto</span>",
  { permanent:true }
);

L.marker([45.9830, 9.2160], {
  icon: deathIcon,
  zIndexOffset: 9999
})
.addTo(map)
.bindTooltip(
  "Giulino di Mezzegra (Italia)<br><span style='font-size:11px;'>Anno - 1945, morte di Benito Mussolini</span>",
  { permanent:true }
);