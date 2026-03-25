import { loadData, buildSidebar, initScrollProgress, getColor, getBg, initial, fmtNum } from './common.js';

var data = loadData();

buildSidebar('tracks');
initScrollProgress();

// ─── ALBUMS ───────────────────────────────────

var albumsGrid = document.getElementById('albumsGrid');
var bgEmojis = ['💿','📀','🎼'];
var aHtml = '';
for (var i = 0; i < data.albums.length; i++) {
  var a = data.albums[i];
  aHtml += '<div class="album-card" onclick="filterByAlbum(\'' + a.title + '\')">' +
    // Anti-pattern : image sans width/height ni loading=lazy
    '<img src="' + a.cover + '" alt="' + a.title + '">' +
    '<div class="album-info">' +
      '<div class="album-title">' + a.title + '</div>' +
      '<div class="album-meta">' + a.year + ' · ' + a.tracks + ' titres</div>' +
    '</div>' +
  '</div>';
}
albumsGrid.innerHTML = aHtml;

// ─── TRACKS ───────────────────────────────────

var emojis = ['🎵','🎶','🎸','🥁','🎹','🎤','🔊','🎧','🎙️','🎛️'];
var currentFilter = null;

function renderTracks(filter) {
  var list = document.getElementById('tracksList');
  var tracks = filter
    ? data.tracks.filter(function(t) { return t.album === filter; })
    : data.tracks;

  var html = '';
  for (var i = 0; i < tracks.length; i++) {
    var t = tracks[i];
    html += '<div class="track-item" id="track-' + t.id + '">' +
      // Anti-pattern : image sans width/height ni loading=lazy
      '<img class="track-cover-img" src="images/track' + t.id + '.jpg" alt="' + t.title + '" onerror="this.style.display=\'none\';this.nextSibling.style.display=\'flex\'">' +
      '<div class="track-cover-placeholder" style="background:' + getColor(i) + ';display:none">' + emojis[i % emojis.length] + '</div>' +
      '<div class="track-info">' +
        '<div class="track-title">' + t.title + '</div>' +
        '<div class="track-meta">' + t.album + ' · ' + t.year + ' · ' + fmtNum(t.plays) + ' écoutes</div>' +
      '</div>' +
      '<span class="track-duration">' + t.duration + '</span>' +
      '<button class="play-btn" onclick="playTrack(' + t.id + ')">▶</button>' +
    '</div>';
  }
  list.innerHTML = html;

  // Anti-pattern : sélecteur DOM dans une boucle + forced reflow
  for (var k = 0; k < tracks.length; k++) {
    var items = document.querySelectorAll('.track-item');
    var h = items[k].offsetHeight;
    if (tracks[k].plays > 40000) {
      items[k].style.borderLeft = '3px solid #a78bfa';
      items[k].style.paddingLeft = (h > 60 ? '10px' : '9px');
    }
  }
}

renderTracks(null);

window.filterByAlbum = function(album) {
  currentFilter = currentFilter === album ? null : album;
  renderTracks(currentFilter);
  document.querySelectorAll('.album-card').forEach(function(card) {
    card.style.opacity = '1';
  });
  if (currentFilter) {
    document.querySelectorAll('.album-card').forEach(function(card) {
      var title = card.querySelector('.album-title').textContent;
      card.style.opacity = title === currentFilter ? '1' : '0.4';
    });
  }
};

window.playTrack = function(id) {
  document.querySelectorAll('.track-item').forEach(function(el) { el.classList.remove('playing'); });
  var el = document.getElementById('track-' + id);
  if (el) el.classList.add('playing');
};
