document.addEventListener('DOMContentLoaded', () => {
  const booking = getFromStorage('lastBooking');
  
  if (!booking) {
    window.location.href = 'index.html';
    return;
  }

  renderTicket(booking);
});

function renderTicket(booking) {
  const container = document.getElementById('ticketContainer');
  
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=BIOSKOPKU-${booking.bookingCode}`;
  
  container.innerHTML = `
    <div class="ticket-header">
      <h1>✓ Pembayaran Berhasil</h1>
      <p>Tiket Anda sudah dikirim ke email</p>
      <div class="booking-code">${booking.bookingCode}</div>
      <p style="color: var(--text-secondary); font-size: 0.9rem;">Tunjukkan kode ini di loket</p>
    </div>
    
    <div class="qr-code">
      <img src="${qrUrl}" alt="QR Code" style="border-radius: 8px;">
    </div>
    
    <div class="ticket-details">
      <div class="detail-item">
        <div class="detail-label">Film</div>
        <div class="detail-value">${booking.filmTitle}</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">Studio</div>
        <div class="detail-value">${booking.studio}</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">Tanggal</div>
        <div class="detail-value">${new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">Jam</div>
        <div class="detail-value">${booking.time}</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">Kursi</div>
        <div class="detail-value">${booking.seats.join(', ')}</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">Tipe</div>
        <div class="detail-value">${booking.seatType.toUpperCase()}</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">Nama</div>
        <div class="detail-value">${booking.customer.name}</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">Total</div>
        <div class="detail-value" style="color: var(--accent);">${formatCurrency(booking.totalPrice)}</div>
      </div>
    </div>
  `;
}
