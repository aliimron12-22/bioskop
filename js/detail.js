document.addEventListener('DOMContentLoaded', async () => {
  const filmId = parseInt(getUrlParam('id'));
  const data = await loadFilms();
  const film = data.films.find(f => f.id === filmId);

  if (!film) {
    window.location.href = 'index.html';
    return;
  }

  renderFilmDetail(film);
});

// ponytail: extract youtube video id for iframe embed loop
function getYoutubeId(url) {
  const match = url.match(/\/embed\/([^?]+)/);
  return match ? match[1] : '';
}

function renderFilmDetail(film) {
  const container = document.getElementById('filmDetail');
  const statusTag = film.status || 'Sedang Tayang';
  const videoId = getYoutubeId(film.trailer);
  const trailerSrc = `${film.trailer}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&enablejsapi=1`;
  
  container.innerHTML = `
    <div class="film-trailer-box">
      <iframe class="backdrop-trailer" src="${trailerSrc}" allow="autoplay; encrypted-media" frameborder="0"></iframe>
      <div class="backdrop-overlay"></div>

      <div class="film-detail-header">
        <img src="${film.poster}" alt="${film.title}" class="film-detail-poster" onerror="this.src='https://via.placeholder.com/300x450?text=No+Image'">
        <div class="film-detail-info">
          <h1>${film.title}</h1>
          <div class="film-detail-meta">
            <span>⭐ ${film.rating}</span>
            <span>🕐 ${film.duration}</span>
            <span class="status-badge">${statusTag}</span>
          </div>
          <div class="film-detail-genre">
            ${film.genre.map(g => `<span class="genre-tag">${g}</span>`).join('')}
          </div>
          <p class="film-detail-synopsis">${film.synopsis}</p>
        </div>
      </div>
    </div>

    <div class="schedules-section text-center">
      <h3>Jadwal Tayang</h3>
      <div class="schedule-grid center-grid">
        ${(() => {
          const first = film.schedules[0] || { studio: 'A', type: 'regular', times: ['12:00', '16:00', '20:00'] };
          return `
            <div class="schedule-card">
              <div class="schedule-studio">Studio ${first.studio}</div>
              <span class="schedule-type ${first.type}">${first.type.toUpperCase()}</span>
              <div class="schedule-time">${first.times.join(' | ')}</div>
              <button class="btn btn-primary btn-book" onclick="selectSchedule(${film.id}, '${first.studio}', '${first.type}')">Lanjut Pesan</button>
            </div>
          `;
        })()}
      </div>
    </div>
  `;
}

function selectSchedule(filmId, studio, type) {
  const times = ['10:00', '12:00', '14:00', '16:00', '18:00', '20:00'];
  const randomTime = times[Math.floor(Math.random() * times.length)];
  
  const booking = {
    filmId,
    studio,
    type,
    time: randomTime
  };
  
  saveToStorage('tempBooking', booking);
  window.location.href = `kursi.html`;
}
