let filmData = null;
let bookingData = null;
let selectedSeats = [];
let seatType = 'regular';
let occupiedSeats = [];

const ROWS = 8;
const COLS = 12;
const ROW_LABELS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

document.addEventListener('DOMContentLoaded', () => {
  filmData = loadFilms();
  bookingData = getFromStorage('tempBooking');
  
  if (!bookingData) {
    window.location.href = 'index.html';
    return;
  }

  seatType = bookingData.type || 'regular';
  const film = filmData.films.find(f => f.id === bookingData.filmId);
  occupiedSeats = generateOccupiedSeats();
  
  renderBookingInfo(film);
  renderSeats();
  setupSeatTypeSelector();
});

function generateOccupiedSeats() {
  const occupied = [];
  const count = Math.floor(Math.random() * 15) + 5;
  
  for (let i = 0; i < count; i++) {
    const row = Math.floor(Math.random() * ROWS);
    const col = Math.floor(Math.random() * COLS);
    occupied.push(`${row}-${col}`);
  }
  
  return occupied;
}

function renderBookingInfo(film) {
  const container = document.getElementById('bookingInfo');
  container.innerHTML = `
    <img src="${film.poster}" alt="${film.title}" onerror="this.src='https://via.placeholder.com/80x120?text=No+Image'">
    <div>
      <h2>${film.title}</h2>
      <p>STUDIO ${bookingData.studio} &nbsp;·&nbsp; ${bookingData.time} &nbsp;·&nbsp; ${bookingData.type.toUpperCase()}</p>
    </div>
  `;
}

function renderSeats() {
  const container = document.getElementById('seatsContainer');
  container.innerHTML = '';

  for (let row = 0; row < ROWS; row++) {
    const rowEl = document.createElement('div');
    rowEl.className = 'seat-row';
    
    const labelLeft = document.createElement('span');
    labelLeft.className = 'row-label';
    labelLeft.textContent = ROW_LABELS[row];
    rowEl.appendChild(labelLeft);
    
    for (let col = 0; col < COLS; col++) {
      const seatId = `${row}-${col}`;
      const isOccupied = occupiedSeats.includes(seatId);
      const isSelected = selectedSeats.includes(seatId);
      const isVipRow = row >= ROWS - 2;
      
      const seat = document.createElement('div');
      seat.className = 'seat';
      seat.dataset.id = seatId;
      
      if (isOccupied) {
        seat.classList.add('occupied');
      } else if (isSelected) {
        seat.classList.add('selected');
      } else {
        seat.classList.add('available');
      }
      
      if (bookingData.type === 'vip' || isVipRow) {
        seat.classList.add('vip');
      }
      
      if (!isOccupied) {
        seat.onclick = () => toggleSeat(seatId);
      }
      
      rowEl.appendChild(seat);
    }
    
    const labelRight = document.createElement('span');
    labelRight.className = 'row-label';
    labelRight.textContent = ROW_LABELS[row];
    rowEl.appendChild(labelRight);

    container.appendChild(rowEl);
  }
}

function toggleSeat(seatId) {
  const index = selectedSeats.indexOf(seatId);
  
  if (index > -1) {
    selectedSeats.splice(index, 1);
  } else {
    if (selectedSeats.length >= 6) {
      alert('Maksimal 6 kursi per transaksi');
      return;
    }
    selectedSeats.push(seatId);
  }
  
  renderSeats();
  updateSummary();
}

function setupSeatTypeSelector() {
  const buttons = document.querySelectorAll('.seat-type-btn');
  
  buttons.forEach(btn => {
    if (btn.dataset.type === seatType) {
      btn.classList.add(seatType === 'vip' ? 'vip-active' : 'active');
    } else {
      btn.classList.remove('active', 'vip-active');
    }

    btn.onclick = () => {
      buttons.forEach(b => b.classList.remove('active', 'vip-active'));
      seatType = btn.dataset.type;
      
      if (seatType === 'vip') {
        btn.classList.add('vip-active');
      } else {
        btn.classList.add('active');
      }
      
      updateSummary();
    };
  });
}

function updateSummary() {
  const summary = document.querySelector('.summary-details');
  const btnBook = document.getElementById('btnBook');
  
  if (selectedSeats.length === 0) {
    summary.innerHTML = '<p>Pilih kursi untuk melanjutkan</p>';
    btnBook.disabled = true;
    return;
  }
  
  const price = seatType === 'vip' ? filmData.pricing.vip : filmData.pricing.regular;
  const total = selectedSeats.length * price;
  
  const seatLabels = selectedSeats.map(s => {
    const [row, col] = s.split('-');
    return `${ROW_LABELS[row]}${parseInt(col) + 1}`;
  }).sort().join(', ');
  
  summary.innerHTML = `
    <p>${seatLabels} &nbsp;·&nbsp; ${selectedSeats.length} kursi &nbsp;·&nbsp; ${seatType.toUpperCase()}</p>
    <p class="total-price">${formatCurrency(total)}</p>
  `;
  
  btnBook.disabled = false;
}

document.getElementById('btnBook').onclick = () => {
  const booking = {
    ...bookingData,
    seats: selectedSeats.map(s => {
      const [row, col] = s.split('-');
      return `${ROW_LABELS[row]}${parseInt(col) + 1}`;
    }).sort(),
    seatType,
    totalPrice: selectedSeats.length * (seatType === 'vip' ? filmData.pricing.vip : filmData.pricing.regular)
  };
  
  saveToStorage('currentBooking', booking);
  window.location.href = 'pembayaran.html';
};
