// Builds the genre cards, the filterable top-5 grid, and the game detail modal.
(function () {
  const genreCards = document.getElementById("genreCards");
  const filter = document.getElementById("genreFilter");
  const grid = document.getElementById("gameGrid");
  const title = document.getElementById("genreTitle");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  GENRES.forEach(g => {
    const col = document.createElement("div");
    col.className = "col-sm-6 col-lg-4";
    col.innerHTML =
      '<a class="genre-card text-center" href="#portfolio" data-genre="' + g.id + '">' +
      '<i class="fas ' + g.icon + '"></i><h4 class="text-uppercase">' + esc(g.name) + '</h4><p>' + esc(g.blurb) + '</p></a>';
    genreCards.appendChild(col);

    const b = document.createElement("button");
    b.type = "button"; b.className = "btn"; b.dataset.genre = g.id; b.textContent = g.name;
    filter.appendChild(b);
  });

  function show(genreId) {
    const g = GENRES.find(x => x.id === genreId) || GENRES[0];
    [...filter.children].forEach(b => b.classList.toggle("active", b.dataset.genre === g.id));
    title.textContent = "Top 5 " + g.name;
    grid.innerHTML = "";
    GAMES.filter(x => x.genre === g.id).sort((a, b) => a.rank - b.rank).forEach(game => {
      const col = document.createElement("div");
      col.className = "col-md-6 col-lg-4";
      col.innerHTML =
        '<div class="portfolio-item">' +
          '<a class="portfolio-link" href="#gameModal" data-bs-toggle="modal" data-title="' + esc(game.title) + '">' +
            '<span class="rank-badge">#' + game.rank + '</span>' +
            '<span class="ms-badge" title="Metascore">' + game.metascore + '</span>' +
            '<div class="portfolio-hover"><div class="portfolio-hover-content"><i class="fas fa-play fa-3x"></i></div></div>' +
            '<img class="img-fluid" loading="lazy" src="https://i.ytimg.com/vi/' + game.yt + '/hqdefault.jpg" alt="' + esc(game.title) + ' trailer thumbnail">' +
          '</a>' +
          '<div class="portfolio-caption">' +
            '<div class="portfolio-caption-heading">' + esc(game.title) + '</div>' +
            '<div class="portfolio-caption-subheading">' + esc(game.studio) + ' &middot; ' + game.year + '</div>' +
          '</div>' +
        '</div>';
      grid.appendChild(col);
    });
  }

  filter.addEventListener("click", e => { if (e.target.dataset.genre) show(e.target.dataset.genre); });
  genreCards.addEventListener("click", e => { const c = e.target.closest("[data-genre]"); if (c) show(c.dataset.genre); });

  const modal = document.getElementById("gameModal");
  const video = document.getElementById("mVideo");
  modal.addEventListener("show.bs.modal", e => {
    const t = e.relatedTarget && e.relatedTarget.dataset.title;
    const game = GAMES.find(x => x.title === t);
    if (!game) return;
    const g = GENRES.find(x => x.id === game.genre);
    document.getElementById("mTitle").textContent = game.title;
    document.getElementById("mMeta").textContent = "#" + game.rank + " in " + g.name;
    document.getElementById("mScore").textContent = game.metascore;
    document.getElementById("mSummary").textContent = game.summary;
    document.getElementById("mFacts").innerHTML =
      '<div><span>Studio</span>' + esc(game.studio) + '</div>' +
      '<div><span>Released</span>' + game.year + '</div>' +
      '<div><span>Platforms</span>' + esc(game.platforms) + '</div>' +
      '<div><span>Modes</span>' + game.modes.map(esc).join(" &middot; ") + '</div>' +
      '<div><span>Metascore</span>' + game.metascore + ' / 100</div>';
    document.getElementById("mReviews").innerHTML = game.reviews.map(r =>
      '<div class="col-md-4"><div class="review-card">' +
        '<div class="d-flex justify-content-between align-items-center mb-2"><strong>' + esc(r.outlet) + '</strong><span class="review-score">' + r.score + '</span></div>' +
        '<p>&ldquo;' + esc(r.quote) + '&rdquo;</p>' +
        '<a href="' + esc(r.url) + '" target="_blank" rel="noopener">Read the full review <i class="fas fa-arrow-up-right-from-square ms-1"></i></a>' +
      '</div></div>').join("");
    document.getElementById("mTips").innerHTML = game.tips.map(t => "<li>" + esc(t) + "</li>").join("");
    document.getElementById("mVerdict").textContent = game.verdict;
    document.getElementById("mMetacritic").href = "https://www.metacritic.com/search/" + encodeURIComponent(game.title) + "/";
    video.src = "https://www.youtube.com/embed/" + game.yt;
  });
  modal.addEventListener("hidden.bs.modal", () => { video.src = ""; });

  const fromHash = location.hash.replace("#", "");
  show(GENRES.some(g => g.id === fromHash) ? fromHash : "shooter");
})();
