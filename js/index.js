document.addEventListener('DOMContentLoaded', async () => {
  const data = await loadFilms();
  const films = data.films;
  const genres = new Set();

  films.forEach(film => {
    film.genre.forEach(g => genres.add(g));
  });

  const genreFilter = document.getElementById('genreFilter');
  genres.forEach(genre => {
    const option = document.createElement('option');
    option.value = genre;
    option.textContent = genre;
    genreFilter.appendChild(option);
  });

  renderFilms(films);

  document.getElementById('searchInput').addEventListener('input', filterFilms);
  document.getElementById('genreFilter').addEventListener('change', filterFilms);

  function filterFilms() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const genre = document.getElementById('genreFilter').value;

    let filtered = films;

    if (search) {
      filtered = filtered.filter(f => 
        f.title.toLowerCase().includes(search)
      );
    }

    if (genre) {
      filtered = filtered.filter(f => f.genre.includes(genre));
    }

    renderFilms(filtered);
  }
});

function renderFilms(films) {
  const grid = document.getElementById('filmsGrid');
  grid.innerHTML = '';

  films.forEach(film => {
    const card = document.createElement('div');
    card.className = 'film-card';
    card.onclick = () => window.location.href = `detail.html?id=${film.id}`;
    
    const statusTag = film.status || 'Sedang Tayang';
    
    card.innerHTML = `
      <div style="position: relative;">
        <img src="${film.poster}" alt="${film.title}" class="film-poster" onerror="this.src='https://via.placeholder.com/200x300?text=No+Image'">
        <span class="status-badge" style="position: absolute; top: 10px; right: 10px; z-index: 2;">${statusTag}</span>
      </div>
      <div class="film-info">
        <h3 class="film-title">${film.title}</h3>
        <div class="film-genre">${film.genre.join(', ')}</div>
        <div class="film-meta">
          <span class="film-rating">⭐ ${film.rating}</span>
          <span>${film.duration}</span>
        </div>
      </div>
    `;
    
    grid.appendChild(card);
  });
}
