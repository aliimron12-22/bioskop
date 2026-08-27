const FILMS_DATA = {
  "films": [
    {
      "id": 1,
      "title": "Avatar: The Way of Water",
      "poster": "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
      "genre": ["Action", "Adventure", "Sci-Fi"],
      "status": "Sedang Tayang",
      "rating": 7.8,
      "duration": "192 min",
      "synopsis": "Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the army of the Na'vi race to protect their planet.",
      "trailer": "https://www.youtube.com/embed/d9MyW72ELq0",
      "schedules": [
        { "studio": "A", "type": "regular", "times": ["10:00", "14:30", "19:00"] },
        { "studio": "B", "type": "vip", "times": ["12:00", "16:30", "21:00"] }
      ]
    },
    {
      "id": 2,
      "title": "Spider-Man: Across the Spider-Verse",
      "poster": "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
      "genre": ["Animation", "Action", "Adventure"],
      "rating": 8.7,
      "duration": "140 min",
      "synopsis": "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
      "trailer": "https://www.youtube.com/embed/shW9i6k8cB0",
      "schedules": [
        { "studio": "C", "type": "regular", "times": ["11:00", "15:30", "20:00"] },
        { "studio": "D", "type": "vip", "times": ["13:00", "17:30", "22:00"] }
      ]
    },
    {
      "id": 3,
      "title": "Oppenheimer",
      "poster": "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
      "genre": ["Biography", "Drama", "History"],
      "rating": 8.5,
      "duration": "180 min",
      "synopsis": "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
      "trailer": "https://www.youtube.com/embed/uYPbbksJxIg",
      "schedules": [
        { "studio": "E", "type": "regular", "times": ["10:30", "15:00", "19:30"] },
        { "studio": "F", "type": "vip", "times": ["13:30", "18:00", "22:30"] }
      ]
    },
    {
      "id": 4,
      "title": "Barbie",
      "poster": "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
      "genre": ["Comedy", "Fantasy", "Romance"],
      "rating": 7.0,
      "duration": "114 min",
      "synopsis": "Barbie and Ken are having the time of their lives in the colorful and seemingly perfect world of Barbie Land. However, when they get a chance to go to the real world, they soon discover the joys and perils of living among humans.",
      "trailer": "https://www.youtube.com/embed/pBk4NYhWNMM",
      "schedules": [
        { "studio": "G", "type": "regular", "times": ["09:00", "13:00", "17:00", "21:00"] },
        { "studio": "H", "type": "vip", "times": ["11:00", "15:00", "19:00", "23:00"] }
      ]
    },
    {
      "id": 5,
      "title": "John Wick: Chapter 4",
      "poster": "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
      "genre": ["Action", "Crime", "Thriller"],
      "rating": 7.7,
      "duration": "169 min",
      "synopsis": "John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe.",
      "trailer": "https://www.youtube.com/embed/qEVUtrk8_B4",
      "schedules": [
        { "studio": "A", "type": "regular", "times": ["12:00", "16:00", "20:00"] },
        { "studio": "B", "type": "vip", "times": ["14:00", "18:00", "22:00"] }
      ]
    },
    {
      "id": 6,
      "title": "The Batman",
      "poster": "https://m.media-amazon.com/images/M/MV5BMDdmMTBiNTYtMDIzNi00NGVlLWIzMDYtZTk3MTQ3NGQxZGEwXkEyXkFqcGdeQXVyMzMwOTU5MDk@._V1_.jpg",
      "genre": ["Action", "Crime", "Drama"],
      "rating": 7.8,
      "duration": "176 min",
      "synopsis": "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption and question his family's involvement.",
      "trailer": "https://www.youtube.com/embed/mqqft2x_Aa4",
      "schedules": [
        { "studio": "C", "type": "regular", "times": ["10:00", "14:00", "18:00", "22:00"] },
        { "studio": "D", "type": "vip", "times": ["12:00", "16:00", "20:00"] }
      ]
    },
    {
      "id": 7,
      "title": "Dune: Part Two",
      "poster": "https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg",
      "genre": ["Adventure", "Drama", "Sci-Fi"],
      "rating": 8.6,
      "duration": "166 min",
      "synopsis": "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he must prevent a terrible future only he can foresee.",
      "trailer": "https://www.youtube.com/embed/Way9Dexny3w",
      "schedules": [
        { "studio": "E", "type": "regular", "times": ["11:00", "15:00", "19:00"] },
        { "studio": "F", "type": "vip", "times": ["13:00", "17:00", "21:00"] }
      ]
    },
    {
      "id": 8,
      "title": "Godzilla x Kong: The New Empire",
      "poster": "https://image.tmdb.org/t/p/w500/z1p34vh7dEOnLDmyCrlUVLuoDzd.jpg",
      "genre": ["Action", "Adventure", "Sci-Fi"],
      "rating": 6.5,
      "duration": "115 min",
      "synopsis": "Two ancient titans, Godzilla and Kong, clash in an epic battle as humans unravel their intertwined origins and connection to Skull Island's mysteries.",
      "trailer": "https://www.youtube.com/embed/lV1OOlGwExM",
      "schedules": [
        { "studio": "A", "type": "regular", "times": ["10:00", "13:00", "16:00", "19:00", "22:00"] },
        { "studio": "B", "type": "vip", "times": ["12:00", "15:00", "18:00", "21:00"] }
      ]
    },
    {
      "id": 9,
      "title": "Kung Fu Panda 4",
      "poster": "https://image.tmdb.org/t/p/w500/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg",
      "genre": ["Animation", "Action", "Adventure"],
      "rating": 6.9,
      "duration": "94 min",
      "synopsis": "Po must train a new warrior when he's chosen to become the Spiritual Leader of the Valley of Peace. However, when a powerful shapeshifting sorceress sets her eyes on his Staff of Wisdom, he suddenly realizes he's going to need some help.",
      "trailer": "https://www.youtube.com/embed/P2-DAOQ62M4",
      "schedules": [
        { "studio": "G", "type": "regular", "times": ["09:00", "11:30", "14:00", "16:30"] },
        { "studio": "H", "type": "vip", "times": ["10:30", "13:00", "15:30", "18:00"] }
      ]
    },
    {
      "id": 10,
      "title": "A Quiet Place: Day One",
      "poster": "https://image.tmdb.org/t/p/w500/yrpPYKijwdMHyTGIOd1iK1h0Xno.jpg",
      "genre": ["Horror", "Sci-Fi", "Thriller"],
      "rating": 7.0,
      "duration": "99 min",
      "synopsis": "Experience the day the world went quiet. A prequel following the events of Day One of the alien invasion that forced humanity into silence.",
      "trailer": "https://www.youtube.com/embed/YPY7yPHEW40",
      "schedules": [
        { "studio": "C", "type": "regular", "times": ["20:00", "22:00", "00:00"] },
        { "studio": "D", "type": "vip", "times": ["21:00", "23:00"] }
      ]
    },
    {
      "id": 11,
      "title": "Inside Out 2",
      "poster": "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
      "genre": ["Animation", "Adventure", "Comedy"],
      "rating": 7.6,
      "duration": "96 min",
      "synopsis": "Follow Riley, now a teenager, as she navigates the challenges of growing up with new emotions joining the mix alongside Joy, Sadness, Anger, Fear and Disgust.",
      "trailer": "https://www.youtube.com/embed/LEjhY15eCx0",
      "schedules": [
        { "studio": "E", "type": "regular", "times": ["09:30", "12:00", "14:30", "17:00"] },
        { "studio": "F", "type": "vip", "times": ["11:00", "13:30", "16:00", "18:30"] }
      ]
    },
    {
      "id": 12,
      "title": "Deadpool & Wolverine",
      "poster": "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
      "genre": ["Action", "Comedy", "Sci-Fi"],
      "rating": 8.0,
      "duration": "128 min",
      "synopsis": "Wade Wilson, aka Deadpool, teams up with Wolverine in a multiverse-spanning adventure that will change the MCU forever.",
      "trailer": "https://www.youtube.com/embed/uJMCNJP2ipI",
      "schedules": [
        { "studio": "A", "type": "regular", "times": ["11:00", "14:00", "17:00", "20:00", "23:00"] },
        { "studio": "B", "type": "vip", "times": ["13:00", "16:00", "19:00", "22:00"] }
      ]
    },
    {
      "id": 13,
      "title": "Furiosa: A Mad Max Saga",
      "poster": "https://image.tmdb.org/t/p/w500/iADOJ8Zymht2JPMoy3R7xceZprc.jpg",
      "genre": ["Action", "Adventure", "Sci-Fi"],
      "rating": 7.6,
      "duration": "148 min",
      "synopsis": "The origin story of renegade warrior Furiosa before her encounter and target with Mad Max. Snatched from the Green Place of Many Mothers, young Furiosa falls into the hands of a great Biker Horde led by the Warlord Dementus.",
      "trailer": "https://www.youtube.com/embed/XJMuhwVlca4",
      "schedules": [
        { "studio": "C", "type": "regular", "times": ["12:00", "15:30", "19:00", "22:30"] },
        { "studio": "D", "type": "vip", "times": ["14:00", "17:30", "21:00"] }
      ]
    },
    {
      "id": 14,
      "title": "Despicable Me 4",
      "poster": "https://image.tmdb.org/t/p/w500/wWba3TaojhK7NdycRhoQpsG0FaH.jpg",
      "genre": ["Animation", "Comedy", "Family"],
      "rating": 6.4,
      "duration": "94 min",
      "synopsis": "Gru and Lucy and their girls welcome a new member to the Gru family, Gru Jr., who is intent on tormenting his dad. Meanwhile, a new supervillain, Maxime Le Mal, and his femme fatale girlfriend Valentina force the family to go on the run.",
      "trailer": "https://www.youtube.com/embed/qQWK0KfJwdI",
      "schedules": [
        { "studio": "G", "type": "regular", "times": ["09:00", "11:00", "13:00", "15:00"] },
        { "studio": "H", "type": "vip", "times": ["10:00", "12:00", "14:00", "16:00"] }
      ]
    },
    {
      "id": 15,
      "title": "Twisters",
      "poster": "https://image.tmdb.org/t/p/w500/h3EF4KRIQ0XQwLZ5U0TOk4SFYCz.jpg",
      "genre": ["Action", "Adventure", "Thriller"],
      "rating": 7.1,
      "duration": "122 min",
      "synopsis": "A storm chaser and a meteorologist team up to test a groundbreaking new tracking system in Oklahoma, putting them directly in the path of deadly tornadoes.",
      "trailer": "https://www.youtube.com/embed/B6xL1waO-0Q",
      "schedules": [
        { "studio": "E", "type": "regular", "times": ["16:00", "19:00", "22:00"] },
        { "studio": "F", "type": "vip", "times": ["18:00", "21:00"] }
      ]
    },
    {
      "id": 16,
      "title": "Suzume",
      "poster": "https://image.tmdb.org/t/p/w500/yStW1TXF5s7Tbtu9KjIZEaWl6HL.jpg",
      "genre": ["Animation", "Adventure", "Fantasy"],
      "rating": 8.0,
      "duration": "122 min",
      "synopsis": "A 17-year-old girl named Suzume embarks on a journey to close doors unleashing destruction across Japan, guided by a mysterious young man.",
      "trailer": "https://www.youtube.com/embed/NbU-charGdw",
      "schedules": [
        { "studio": "I", "type": "regular", "times": ["11:00", "15:00", "19:00"] },
        { "studio": "J", "type": "vip", "times": ["13:00", "17:00", "21:00"] }
      ]
    },
    {
      "id": 17,
      "title": "Jujutsu Kaisen 0",
      "poster": "https://image.tmdb.org/t/p/w500/23oJaeBh0FDk2mQ2P240PU9Xxfh.jpg",
      "genre": ["Animation", "Action", "Fantasy"],
      "rating": 7.9,
      "duration": "105 min",
      "synopsis": "Yuta Okkotsu, a high schooler haunted by his childhood friend's curse, enrolls in Jujutsu High to learn to control his abilities.",
      "trailer": "https://www.youtube.com/embed/TbTiiksiMfI",
      "schedules": [
        { "studio": "I", "type": "regular", "times": ["10:00", "14:00", "18:00", "22:00"] },
        { "studio": "J", "type": "vip", "times": ["12:00", "16:00", "20:00"] }
      ]
    },
    {
      "id": 18,
      "title": "Demon Slayer: Mugen Train",
      "poster": "https://image.tmdb.org/t/p/w500/h8Rb9gBr48ODIwYUttZNYeMWeUU.jpg",
      "genre": ["Animation", "Action", "Adventure"],
      "rating": 8.2,
      "duration": "117 min",
      "synopsis": "Tanjiro and his friends join the Flame Hashira Kyojuro Rengoku to investigate a mysterious string of disappearances on a train.",
      "trailer": "https://www.youtube.com/embed/tgN5i-KndhE",
      "schedules": [
        { "studio": "K", "type": "regular", "times": ["11:30", "15:30", "19:30"] },
        { "studio": "L", "type": "vip", "times": ["13:30", "17:30", "21:30"] }
      ]
    },
    {
      "id": 19,
      "title": "Your Name",
      "poster": "https://image.tmdb.org/t/p/w500/vfJFJPepRKapMd5G2ro7klIRysq.jpg",
      "genre": ["Animation", "Drama", "Fantasy"],
      "rating": 8.4,
      "duration": "106 min",
      "synopsis": "Two strangers find themselves linked in a bizarre way when they begin switching bodies. They must find each other before time runs out.",
      "trailer": "https://www.youtube.com/embed/xU47nhruN-Q",
      "schedules": [
        { "studio": "I", "type": "regular", "times": ["13:00", "17:00", "21:00"] },
        { "studio": "J", "type": "vip", "times": ["15:00", "19:00", "23:00"] }
      ]
    },
    {
      "id": 20,
      "title": "One Piece Film: Red",
      "poster": "https://image.tmdb.org/t/p/w500/8ibfhe4P7rhmn3lrPhOZzIJHA2B.jpg",
      "genre": ["Animation", "Action", "Adventure"],
      "rating": 7.6,
      "duration": "115 min",
      "synopsis": "The Straw Hat Pirates attend a concert by the world's most beloved singer, Uta, who reveals a shocking truth about her connection to Shanks.",
      "trailer": "https://www.youtube.com/embed/JknDVCrcygQ",
      "schedules": [
        { "studio": "K", "type": "regular", "times": ["10:00", "14:00", "18:00"] },
        { "studio": "L", "type": "vip", "times": ["12:00", "16:00", "20:00"] }
      ]
    }
  ],
  "pricing": {
    "regular": 50000,
    "vip": 100000
  }
};

let filmsData = null;

function loadFilms() {
  if (filmsData) return filmsData;
  filmsData = FILMS_DATA;
  return filmsData;
}

function saveToStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function getFromStorage(key) {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
}

function generateBookingCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
}

function getUrlParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

// Auto setup mode malam toggle
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'night') {
    document.body.classList.add('night-mode');
  }

  const navLinks = document.querySelector('.nav-links');
  if (navLinks) {
    const btn = document.createElement('button');
    btn.className = 'theme-toggle-btn';
    btn.id = 'themeToggle';
    btn.textContent = document.body.classList.contains('night-mode') ? 'Mode Pagi' : 'Mode Malam';
    btn.onclick = () => {
      document.body.classList.toggle('night-mode');
      const isNight = document.body.classList.contains('night-mode');
      localStorage.setItem('theme', isNight ? 'night' : 'day');
      btn.textContent = isNight ? 'Mode Pagi' : 'Mode Malam';
    };
    navLinks.appendChild(btn);
  }
});
