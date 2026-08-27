document.addEventListener('DOMContentLoaded', () => {
  renderHistory();
});

function renderHistory() {
  const container = document.getElementById('historyList');
  const history = getFromStorage('bookingHistory') || [];
  
  if (history.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 3rem; color: var(--text-secondary);">
        <p>Belum ada transaksi</p>
        <a href="index.html" style="color: var(--accent);">Pesan tiket sekarang</a>
      </div>
    `;
    return;
  }
  
  container.innerHTML = '';
  
  history.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  
  history.forEach((booking, index) => {
    const card = document.createElement('div');
    card.className = 'history-card';
    
    card.innerHTML = `
      <img src="${booking.filmPoster}" alt="${booking.filmTitle}" class="history-poster" onerror="this.src='https://via.placeholder.com/80x120?text=No+Image'">
      <div class="history-info">
        <h3>${booking.filmTitle}</h3>
        <div class="history-meta">
          <p>Studio ${booking.studio} | ${booking.time}</p>
          <p>Kursi: ${booking.seats.join(', ')} | ${booking.seatType.toUpperCase()}</p>
          <p>${new Date(booking.createdAt).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </div>
      <div>
        <span class="history-status ${booking.status}">${booking.status === 'active' ? 'Aktif' : 'Dibatalkan'}</span>
        ${booking.status === 'active' ? `<button class="btn-cancel" onclick="cancelBooking(${index})">Batalkan</button>` : ''}
      </div>
    `;
    
    container.appendChild(card);
  });
}

function cancelBooking(index) {
  if (!confirm('Yakin ingin membatalkan booking ini?')) return;
  
  const history = getFromStorage('bookingHistory');
  history[index].status = 'cancelled';
  saveToStorage('bookingHistory', history);
  
  renderHistory();
}
