# Site A — DJ Shadowbyte

Site utilisé pendant les cours d'optimisation des performances web (3INFO Dev).  
Réseau social pour un artiste musical, 3 pages, stack Vite + nginx.

---

## Lancer le site

```bash
docker compose up --build
```

Accès : **http://localhost:8080**

Pour arrêter :
```bash
docker compose down
```

---

## Pages

| URL | Contenu |
|---|---|
| `/` | Profil, tracks récentes, skill bars, comments |
| `/tracks.html` | Discographie complète, albums, filtres |
| `/events.html` | Agenda, galerie photos |