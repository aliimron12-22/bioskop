let bookingData = null;
let filmData = null;

document.addEventListener('DOMContentLoaded', async () => {
  bookingData = getFromStorage('currentBooking');
  const data = await loadFilms();
  filmData = data;
  
  if (!bookingData) {
    window.location.href = 'index.html';
    return;
  }

  const film = data.films.find(f => f.id === bookingData.filmId);
  renderPaymentSummary(film);
});

function renderPaymentSummary(film) {
  const container = document.getElementById('paymentSummary');
  
  container.innerHTML = `
    <h2>Ringkasan Pesanan</h2>
    <div style="display: flex; gap: 1rem; margin: 1rem 0;">
      <img src="${film.poster}" alt="${film.title}" style="width: 100px; border-radius: 8px;" onerror="this.src='https://via.placeholder.com/100x150?text=No+Image'">
      <div>
        <h3>${film.title}</h3>
        <p style="color: var(--text-secondary);">Studio ${bookingData.studio} | ${bookingData.time}</p>
        <p style="color: var(--text-secondary);">Kursi: ${bookingData.seats.join(', ')}</p>
        <p style="color: var(--text-secondary);">Tipe: ${bookingData.seatType.toUpperCase()}</p>
      </div>
    </div>
    <div style="border-top: 1px solid var(--border); padding-top: 1rem; margin-top: 1rem;">
      <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
        <span>Tiket (${bookingData.seats.length}x)</span>
        <span>${formatCurrency(bookingData.totalPrice)}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 1.2rem; font-weight: bold; margin-top: 1rem;">
        <span>Total</span>
        <span style="color: var(--accent);">${formatCurrency(bookingData.totalPrice)}</span>
      </div>
    </div>
  `;
}

document.getElementById('paymentForm').onsubmit = (e) => {
  e.preventDefault();
  
  const booking = {
    ...bookingData,
    bookingCode: generateBookingCode(),
    customer: {
      name: document.getElementById('customerName').value,
      email: document.getElementById('customerEmail').value,
      phone: document.getElementById('customerPhone').value
    },
    paymentMethod: document.getElementById('paymentMethod').value,
    status: 'active',
    createdAt: new Date().toISOString()
  };
  
  const film = filmData.films.find(f => f.id === booking.filmId);
  booking.filmTitle = film.title;
  booking.filmPoster = film.poster;
  
  const history = getFromStorage('bookingHistory') || [];
  history.push(booking);
  saveToStorage('bookingHistory', history);
  
  saveToStorage('lastBooking', booking);
  localStorage.removeItem('tempBooking');
  localStorage.removeItem('currentBooking');
  
  window.location.href = 'struk.html';
};
