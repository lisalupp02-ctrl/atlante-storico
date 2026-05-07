var map = L.map('map').setView([49, 10], 4);

// 🟤 MAPPA BASE
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '© OpenStreetMap © CARTO'
}).addTo(map);


// =======================
// ⚔️ PRIMA GUERRA MONDIALE
// =======================

var luoghi = [
  { nome:"Sarajevo", stato:"Bosnia", coord:[43.8563,18.4131], anno:1914, impact:4 },

  { nome:"Marna", stato:"Francia", coord:[48.95,3.4], anno:1914, impact:4 },

  { nome:"Gallipoli", stato:"Impero Ottomano", coord:[40.4138,26.6700], anno:1915, impact:6 },

  { nome:"Isonzo", stato:"Italia", coord:[45.95,13.62], anno:1915, impact:6 },

  { nome:"Verdun", stato:"Francia", coord:[49.1590,5.3840], anno:1916, impact:8 },

  { nome:"Somme", stato:"Francia", coord:[50.0200,2.6500], anno:1916, impact:8 },

  { nome:"Passchendaele", stato:"Belgio", coord:[50.8965,2.9875], anno:1917, impact:8 },

  { nome:"Caporetto", stato:"Slovenia", coord:[46.2476,13.5791], anno:1917, impact:8 },

  { nome:"San Pietroburgo", stato:"Russia", coord:[59.9311,30.3609], anno:1917, impact:8 },

  { nome:"Amiens", stato:"Francia", coord:[49.8941,2.2958], anno:1918, impact:6 },

  { nome:"Compiègne", stato:"Francia", coord:[49.4179,2.8261], anno:1918, impact:6 }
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
  "Sarajevo (Bosnia)<br><span style='font-size:11px;'>Anno - 1914</span>",
  { permanent:true }
);


// =======================
// 🔴 CERCHI + EVENTI
// =======================

luoghi.forEach(l => {

  L.circle(l.coord, {
    radius: l.impact * 700,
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
  "Compiègne (Francia)<br><span style='font-size:11px;'>Anno - 1918</span>",
  { permanent:true }
);


// =======================
// ✝ MORTI IMPORTANTI
// =======================

// Francesco Ferdinando
L.marker([43.8563,18.4131], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Sarajevo (Bosnia)<br><span style='font-size:11px;'>Anno - 1914, morte di Francesco Ferdinando</span>",
  { permanent:true }
);


// Manfred von Richthofen
L.marker([50.0900,2.5400], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Somme (Francia)<br><span style='font-size:11px;'>Anno - 1918, morte di Manfred von Richthofen</span>",
  { permanent:true }
);


// Lord Kitchener
L.marker([59.1160,-3.1000], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Orkney (Regno Unito)<br><span style='font-size:11px;'>Anno - 1916, morte di Lord Kitchener</span>",
  { permanent:true }
);


// Roland Garros
L.marker([49.5,3.3], {
  icon:deathIcon,
  zIndexOffset:9999
})
.addTo(map)
.bindTooltip(
  "Ardenne (Francia)<br><span style='font-size:11px;'>Anno - 1918, morte di Roland Garros</span>",
  { permanent:true }
);