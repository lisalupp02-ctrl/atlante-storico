
var map = L.map('map').setView([38, 23], 5);

// 🟤 MAPPA BASE
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '© OpenStreetMap © CARTO'
}).addTo(map);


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


// ✝ ICONA MORTE (ALESSANDRO MAGNO)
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
// ⚔️ LUOGHI
// =======================

var luoghi = [
  { nome:"Pella", stato:"Macedonia", coord:[40.77,22.52], anno:"-336 a.C." },
  { nome:"Tiro", stato:"Fenicia", coord:[33.27,35.20], anno:"-332 a.C." },
  { nome:"Gaugamela", stato:"Mesopotamia", coord:[36.36,43.15], anno:"-331 a.C." },
  { nome:"Persepoli", stato:"Persia", coord:[29.94,52.89], anno:"-330 a.C." },
  { nome:"Babilonia", stato:"Impero Persiano", coord:[32.54,44.42], anno:"323 a.C." }
];


// =======================
// 🟤 LINEA CONQUISTE
// =======================

L.polyline(luoghi.map(l => l.coord), {
  color:'darkred',
  weight:3,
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
  "Pella (Macedonia)<br>Anno -336 a.C.",
  { permanent:true }
);


// =======================
// ⚔️ TAPPE INTERMEDIE
// =======================

luoghi.slice(1,4).forEach(l => {

  L.circle(l.coord, {
    radius: 80000,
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
    l.nome + " (" + l.stato + ")<br>Anno - " + l.anno,
    { permanent:true }
  );

});


// =======================
// ⚫ FINE + MORTE
// =======================

L.marker(luoghi[4].coord, {
  icon:endIcon,
  zIndexOffset:3000
})
.addTo(map)
.bindTooltip(
  "Babilonia (Impero Persiano)<br>Anno 323 a.C., morte di Alessandro Magno",
  { permanent:true }
);


// =======================
// ✝ MORTE ALESSANDRO MAGNO
// =======================

L.marker(luoghi[4].coord, {
  icon: deathIcon,
  zIndexOffset:5000
})
.addTo(map);