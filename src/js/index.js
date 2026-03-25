import { loadData, buildSidebar, initScrollProgress, initFloatingNotes, initScrollSuggestions, animateBars, getColor, initial, fmtNum } from './common.js';

var data = loadData();

buildSidebar('profil');
initScrollProgress();
initFloatingNotes();
initScrollSuggestions();

// ─── HEADER ───────────────────────────────────

document.querySelector('.profile-name').textContent  = data.profile.name;
document.querySelector('.profile-genre').textContent = data.profile.genre;

var stats = document.querySelectorAll('.stat-num');
stats[0].textContent = fmtNum(data.profile.followers);
stats[1].textContent = fmtNum(data.profile.following);
stats[2].textContent = data.profile.tracks;

// ─── PROFIL INFO ──────────────────────────────

document.querySelector('.profile-location').textContent = data.profile.location;
document.querySelector('.profile-bio-text').textContent = data.profile.bio;

// ─── FRIENDS ──────────────────────────────────

var friendsGrid = document.getElementById('friendsGrid');
var fHtml = '';
for (var i = 0; i < data.friends.length; i++) {
  var f = data.friends[i];
  fHtml += '<div class="friend-card">' +
    '<div class="friend-av-placeholder" style="background:' + getColor(i) + '">' + initial(f.name) + '</div>' +
    '<span>' + f.name + '</span>' +
  '</div>';
}
friendsGrid.innerHTML = fHtml;

// ─── TRACKS RÉCENTES ──────────────────────────

var tracksList = document.getElementById('tracksList');
var tHtml = '';
var emojis = ['🎵','🎶','🎸','🥁','🎹','🎤'];
var recent = data.tracks.slice(0, 6);

for (var j = 0; j < recent.length; j++) {
  var t = recent[j];
  tHtml += '<div class="track-item" id="track-' + t.id + '">' +
    '<div class="track-cover-placeholder" style="background:' + getColor(j) + '">' + emojis[j % emojis.length] + '</div>' +
    '<div class="track-info">' +
      '<div class="track-title">' + t.title + '</div>' +
      '<div class="track-meta">' + fmtNum(t.plays) + ' écoutes</div>' +
    '</div>' +
    '<span class="track-duration">' + t.duration + '</span>' +
    '<button class="play-btn" onclick="playTrack(' + t.id + ')">▶</button>' +
  '</div>';
}
tracksList.innerHTML = tHtml;

// Anti-pattern : sélecteur DOM dans une boucle + forced reflow
for (var k = 0; k < recent.length; k++) {
  var items = document.querySelectorAll('.track-item');
  var h = items[k].offsetHeight;
  if (recent[k].plays > 50000) {
    items[k].style.borderLeft = '3px solid #a78bfa';
    items[k].style.paddingLeft = (h > 60 ? '10px' : '9px');
  }
}

window.playTrack = function(id) {
  document.querySelectorAll('.track-item').forEach(function(el) { el.classList.remove('playing'); });
  var el = document.getElementById('track-' + id);
  if (el) el.classList.add('playing');
};

// ─── SKILL BARS ───────────────────────────────

animateBars();

// ─── COMMENTS ─────────────────────────────────

var commentsList = document.getElementById('commentsList');
var cHtml = '';
for (var m = 0; m < data.comments.length; m++) {
  var c = data.comments[m];
  cHtml += '<div class="comment-card">' +
    '<div class="comment-av" style="background:' + getColor(m) + '">' + initial(c.author) + '</div>' +
    '<div class="comment-body">' +
      '<div class="comment-author">' + c.author + '</div>' +
      '<div class="comment-text">' + c.text + '</div>' +
      '<div class="comment-time">' + c.time + '</div>' +
    '</div>' +
  '</div>';
}
commentsList.innerHTML = cHtml;
