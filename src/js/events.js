import { loadData, buildSidebar, initScrollProgress, initScrollSuggestions, getColor, fmtNum } from './common.js';

var data = loadData();

buildSidebar('events');
initScrollProgress();
initScrollSuggestions();

// ─── FILTRES ──────────────────────────────────

var currentFilter = 'all';

document.querySelectorAll('.filter-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    currentFilter = btn.getAttribute('data-filter');
    renderEvents();
  });
});

// ─── EVENTS ───────────────────────────────────

var emojis = ['🎧','🎤','🌀','🔊','🎛️','🎼'];

function renderEvents() {
  var list = document.getElementById('eventsList');
  var events = data.events.filter(function(e) {
    if (currentFilter === 'upcoming') return !e.past;
    if (currentFilter === 'past')     return e.past;
    return true;
  });

  var html = '';
  for (var i = 0; i < events.length; i++) {
    var e = events[i];
    var pastClass = e.past ? ' past' : '';
    html += '<div class="event-card' + pastClass + '">' +
      // Anti-pattern : image sans width/height ni loading=lazy
      '<img src="' + e.cover + '" alt="' + e.title + '" onerror="this.style.display=\'none\';this.nextSibling.style.display=\'flex\'">' +
      '<div class="event-placeholder" style="background:' + getColor(i + 2) + ';display:none">' + emojis[i % emojis.length] + '</div>' +
      '<div class="event-date-badge">' + e.date + '</div>' +
      '<div class="event-info">' +
        '<h3>' + e.title + '</h3>' +
        '<div class="venue">' + e.venue + ' — ' + e.city + ', ' + e.country + '</div>' +
        '<div class="etime">' + e.time + '</div>' +
      '</div>' +
    '</div>';
  }
  list.innerHTML = html;
}

renderEvents();

// ─── GALERIE ──────────────────────────────────

var galleryGrid = document.getElementById('galleryGrid');
var bgColors = ['#1a1a2e','#16213e','#0f3460','#533483','#1e1b4b','#312e81'];
var galleryEmojis = ['📸','🎬','🎭','👥','🎛️','🤝'];
var gHtml = '';

for (var i = 0; i < data.gallery.length; i++) {
  var g = data.gallery[i];
  gHtml += '<div class="gallery-item">' +
    // Anti-pattern : image sans loading=lazy ni width/height
    '<img src="' + g.src + '" alt="' + g.caption + '" onerror="this.style.display=\'none\';this.nextSibling.style.display=\'flex\'">' +
    '<div class="gallery-placeholder" style="background:' + bgColors[i % bgColors.length] + ';display:none">' + galleryEmojis[i % galleryEmojis.length] + '</div>' +
    '<div class="gallery-caption">' + g.caption + '</div>' +
  '</div>';
}
galleryGrid.innerHTML = gHtml;
