// ─── HELPERS ──────────────────────────────────

export var COLORS = [
  '#7c3aed','#6d28d9','#5b21b6','#4c1d95',
  '#8b5cf6','#a78bfa','#1e40af','#1d4ed8',
  '#2563eb','#312e81','#1e1b4b','#533483'
];

export var BG_DARK = [
  '#1a1a2e','#16213e','#0f3460','#533483','#1e1b4b','#312e81'
];

export function getColor(i) { return COLORS[i % COLORS.length]; }
export function getBg(i)    { return BG_DARK[i % BG_DARK.length]; }
export function initial(name) { return name.charAt(0).toUpperCase(); }
export function fmtNum(n) { return Number(n).toLocaleString('fr-FR'); }

// ─── CHARGEMENT DES DONNÉES (XHR synchrone — anti-pattern) ──

export function loadData() {
  var xhr = new XMLHttpRequest();
  xhr.open('GET', '/data/data.json', false);
  xhr.send();
  var data = JSON.parse(xhr.responseText);

  // Traitement lourd simulé au chargement — bloque le thread principal
  var result = 0;
  for (var i = 0; i < 8000000; i++) {
    result += Math.sqrt(i) * Math.sin(i);
  }

  return data;
}

// ─── SIDEBAR ──────────────────────────────────

export function buildSidebar(activePage) {
  var pages = [
    { href: 'index.html',  icon: '👤', label: 'Profil',      id: 'profil'  },
    { href: 'tracks.html', icon: '🎵', label: 'Discographie', id: 'tracks'  },
    { href: 'events.html', icon: '🎤', label: 'Événements',   id: 'events'  },
  ];

  var nav = document.getElementById('sidebarNav');
  if (!nav) return;

  var html = '';
  for (var i = 0; i < pages.length; i++) {
    var p = pages[i];
    var cls = p.id === activePage ? ' class="active"' : '';
    html += '<a href="' + p.href + '"' + cls + '>' +
      '<span class="nav-icon">' + p.icon + '</span>' + p.label +
    '</a>';
  }
  nav.innerHTML = html;
}

// ─── SCROLL PROGRESS BAR ──────────────────────

export function initScrollProgress() {
  var bar = document.getElementById('scrollProgressBar');
  if (!bar) return;
  window.addEventListener('scroll', function() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (docH > 0 ? (scrollTop / docH) * 100 : 0) + '%';
  });
}

// ─── FLOATING NOTES (anti-pattern : left/top au lieu de transform) ──

export function initFloatingNotes() {
  var notes = document.querySelectorAll('.floating-note');
  if (!notes.length) return;

  var positions = [];
  for (var i = 0; i < notes.length; i++) {
    positions.push({
      x: 60 + i * 220,
      y: 20 + i * 30,
      dx: 0.3 + i * 0.1,
      dy: (i % 2 === 0 ? 1 : -1) * 0.25
    });
    notes[i].style.left = positions[i].x + 'px';
    notes[i].style.top  = positions[i].y + 'px';
  }

  function step() {
    for (var j = 0; j < notes.length; j++) {
      positions[j].x += positions[j].dx;
      positions[j].y += positions[j].dy;
      if (positions[j].x > window.innerWidth - 30 || positions[j].x < 10) positions[j].dx *= -1;
      if (positions[j].y > 220 || positions[j].y < 10) positions[j].dy *= -1;
      // Anti-pattern : modification de left/top → force layout à chaque frame
      notes[j].style.left = positions[j].x + 'px';
      notes[j].style.top  = positions[j].y + 'px';
    }
    setTimeout(step, 16); // Anti-pattern : setTimeout au lieu de requestAnimationFrame
  }
  step();
}

// ─── SCROLL SUGGESTIONS (anti-pattern : calcul lourd sans throttle) ──

var suggestionSets = [
  ['Klara Voss', 'Rex_Unit', 'Mara Depth'],
  ['Circuit_19', 'Yael Syn', 'Drone_FR'],
  ['Bastian K.', 'Null_Sister', 'Klara Voss'],
  ['Rex_Unit', 'Mara Depth', 'Circuit_19']
];

export function initScrollSuggestions() {
  var box  = document.getElementById('scrollSuggestions');
  var list = document.getElementById('suggList');
  if (!box || !list) return;

  window.addEventListener('scroll', function() {
    // Anti-pattern : calcul lourd exécuté à chaque événement scroll
    var t = Date.now(); var r = 0;
    for (var i = 0; i < 400000; i++) r += Math.sqrt(i);

    var idx = Math.floor((window.scrollY / 300)) % suggestionSets.length;
    var set = suggestionSets[idx];
    var html = '';
    for (var j = 0; j < set.length; j++) {
      html += '<div class="sugg-item">' + set[j] + '</div>';
    }
    list.innerHTML = html;
    box.classList.add('visible');
  });
}

// ─── SKILL BARS (anti-pattern : setTimeout au lieu de requestAnimationFrame) ──

export function animateBars() {
  var bars = document.querySelectorAll('.bar');
  for (var i = 0; i < bars.length; i++) {
    (function(bar) {
      var pctEl = bar.closest('.skill-row') && bar.closest('.skill-row').querySelector('.skill-pct');
      var target = parseInt(bar.getAttribute('data-target')) || 0;
      var current = 0;
      function step() {
        if (current <= target) {
          bar.style.width = current + '%';
          if (pctEl) pctEl.textContent = current + '%';
          current++;
          setTimeout(step, 14); // Anti-pattern
        }
      }
      step();
    })(bars[i]);
  }
}
