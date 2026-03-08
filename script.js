// ═══════════════════════════════
//  DATA
// ═══════════════════════════════
const MOVIES = [
    {
        id: 1, title: "Oppenheimer", year: 2023, rating: "R", dur: "3h 0m", match: 97, genre: ["Drama", "History", "Thriller"], type: "movie", cats: ["trending", "movies", "awards"],
        bg: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80",
        overview: "The story of J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II. A masterpiece of tension and moral complexity.",
        cast: "Cillian Murphy, Emily Blunt, Matt Damon, Robert Downey Jr.", director: "Christopher Nolan", lang: "English", badge: "#1 in Movies Today"
    },

    {
        id: 2, title: "Dune: Part Two", year: 2024, rating: "PG-13", dur: "2h 46m", match: 94, genre: ["Sci-Fi", "Adventure", "Drama"], type: "movie", cats: ["trending", "movies", "scifi"],
        bg: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80",
        overview: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family, and fights to prevent a terrible future.",
        cast: "Timothée Chalamet, Zendaya, Rebecca Ferguson", director: "Denis Villeneuve", lang: "English", badge: "#2 Trending"
    },

    {
        id: 3, title: "The Batman", year: 2022, rating: "PG-13", dur: "2h 56m", match: 91, genre: ["Action", "Crime", "Drama"], type: "movie", cats: ["trending", "movies", "action"],
        bg: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&q=80",
        overview: "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption.",
        cast: "Robert Pattinson, Zoë Kravitz, Paul Dano", director: "Matt Reeves", lang: "English", badge: "Fan Favourite"
    },

    {
        id: 4, title: "Avatar: The Way of Water", year: 2022, rating: "PG-13", dur: "3h 12m", match: 88, genre: ["Sci-Fi", "Adventure", "Action"], type: "movie", cats: ["trending", "movies", "scifi", "action"],
        bg: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80",
        overview: "Jake Sully and his family must leave their home, explore the oceans of Pandora, and fight to stay together as an ancient threat resurfaces.",
        cast: "Sam Worthington, Zoe Saldana, Sigourney Weaver", director: "James Cameron", lang: "English", badge: ""
    },

    {
        id: 5, title: "John Wick: Chapter 4", year: 2023, rating: "R", dur: "2h 49m", match: 93, genre: ["Action", "Thriller"], type: "movie", cats: ["trending", "movies", "action"],
        bg: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&q=80",
        overview: "John Wick uncovers a path to defeating the High Table. But before he can earn his freedom, he must face a new enemy with powerful alliances across the globe.",
        cast: "Keanu Reeves, Donnie Yen, Bill Skarsgård", director: "Chad Stahelski", lang: "English", badge: ""
    },

    {
        id: 6, title: "Guardians Vol. 3", year: 2023, rating: "PG-13", dur: "2h 30m", match: 90, genre: ["Action", "Comedy", "Sci-Fi"], type: "movie", cats: ["trending", "movies", "action", "scifi"],
        bg: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&q=80",
        overview: "Still reeling from the loss of Gamora, Peter Quill rallies his team to defend the universe and protect one of their own on a dangerous mission.",
        cast: "Chris Pratt, Zoe Saldana, Bradley Cooper, Vin Diesel", director: "James Gunn", lang: "English", badge: ""
    },

    {
        id: 7, title: "Interstellar", year: 2014, rating: "PG-13", dur: "2h 49m", match: 98, genre: ["Sci-Fi", "Drama", "Adventure"], type: "movie", cats: ["movies", "scifi", "awards"],
        bg: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=400&q=80",
        overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival, pushing the boundaries of human endurance.",
        cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain", director: "Christopher Nolan", lang: "English", badge: ""
    },

    {
        id: 8, title: "The Dark Knight", year: 2008, rating: "PG-13", dur: "2h 32m", match: 99, genre: ["Action", "Crime", "Drama"], type: "movie", cats: ["movies", "action", "awards"],
        bg: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&q=80",
        overview: "When the Joker unleashes chaos on Gotham, Batman must accept the greatest psychological and physical test of his ability to fight injustice.",
        cast: "Christian Bale, Heath Ledger, Aaron Eckhart, Michael Caine", director: "Christopher Nolan", lang: "English", badge: ""
    },

    {
        id: 9, title: "Inception", year: 2010, rating: "PG-13", dur: "2h 28m", match: 96, genre: ["Sci-Fi", "Action", "Thriller"], type: "movie", cats: ["movies", "scifi", "action"],
        bg: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&q=80",
        overview: "A skilled thief who steals secrets through dream-sharing tech is given the task of planting an idea into the mind of a C.E.O.",
        cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Ellen Page", director: "Christopher Nolan", lang: "English", badge: ""
    },

    {
        id: 10, title: "Parasite", year: 2019, rating: "R", dur: "2h 12m", match: 97, genre: ["Drama", "Thriller", "Comedy"], type: "movie", cats: ["movies", "awards"],
        bg: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80",
        overview: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
        cast: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong", director: "Bong Joon-ho", lang: "Korean", badge: ""
    },

    {
        id: 11, title: "Mad Max: Fury Road", year: 2015, rating: "R", dur: "2h 0m", match: 94, genre: ["Action", "Sci-Fi", "Adventure"], type: "movie", cats: ["movies", "action", "scifi"],
        bg: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&q=80",
        overview: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland, aided by a group of female prisoners.",
        cast: "Tom Hardy, Charlize Theron, Nicholas Hoult", director: "George Miller", lang: "English", badge: ""
    },

    {
        id: 12, title: "Top Gun: Maverick", year: 2022, rating: "PG-13", dur: "2h 10m", match: 95, genre: ["Action", "Drama"], type: "movie", cats: ["movies", "action"],
        bg: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&q=80",
        overview: "After 30+ years of service as one of the Navy's top aviators, Pete Mitchell is back training a new generation of pilots for a daring mission.",
        cast: "Tom Cruise, Jennifer Connelly, Miles Teller", director: "Joseph Kosinski", lang: "English", badge: ""
    },

    {
        id: 13, title: "Breaking Bad", year: 2008, rating: "TV-MA", dur: "5 Seasons", match: 99, genre: ["Crime", "Drama", "Thriller"], type: "series", cats: ["series", "awards"],
        bg: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400&q=80",
        overview: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing methamphetamine with a former student to secure his family's future.",
        cast: "Bryan Cranston, Aaron Paul, Anna Gunn", director: "Vince Gilligan", lang: "English", badge: ""
    },

    {
        id: 14, title: "Game of Thrones", year: 2011, rating: "TV-MA", dur: "8 Seasons", match: 95, genre: ["Fantasy", "Drama", "Action"], type: "series", cats: ["series", "action", "scifi"],
        bg: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&q=80",
        overview: "Nine noble families fight for control over the lands of Westeros, while an ancient evil returns after being dormant for a millennia.",
        cast: "Emilia Clarke, Kit Harington, Peter Dinklage", director: "David Benioff, D.B. Weiss", lang: "English", badge: ""
    },

    {
        id: 15, title: "Stranger Things", year: 2016, rating: "TV-14", dur: "4 Seasons", match: 92, genre: ["Sci-Fi", "Horror", "Drama"], type: "series", cats: ["trending", "series", "scifi"],
        bg: "https://images.unsplash.com/photo-1519608425089-7f3bfa6f6bb8?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1519608425089-7f3bfa6f6bb8?w=400&q=80",
        overview: "When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces to find him.",
        cast: "Millie Bobby Brown, Finn Wolfhard, Winona Ryder", director: "Duffer Brothers", lang: "English", badge: ""
    },

    {
        id: 16, title: "Money Heist", year: 2017, rating: "TV-MA", dur: "5 Seasons", match: 93, genre: ["Crime", "Drama", "Thriller"], type: "series", cats: ["series", "action"],
        bg: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=400&q=80",
        overview: "A criminal mastermind known as 'The Professor' plans the biggest heist in history — printing billions of euros inside the Royal Mint of Spain.",
        cast: "Úrsula Corberó, Álvaro Morte, Itziar Ituño", director: "Álex Pina", lang: "Spanish", badge: ""
    },

    {
        id: 17, title: "Squid Game", year: 2021, rating: "TV-MA", dur: "2 Seasons", match: 96, genre: ["Drama", "Thriller", "Action"], type: "series", cats: ["trending", "series", "action"],
        bg: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400&q=80",
        overview: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside a deadly survival competition with deadly consequences.",
        cast: "Lee Jung-jae, Park Hae-soo, Wi Ha-jun", director: "Hwang Dong-hyuk", lang: "Korean", badge: ""
    },

    {
        id: 18, title: "Wednesday", year: 2022, rating: "TV-14", dur: "2 Seasons", match: 89, genre: ["Horror", "Comedy", "Mystery"], type: "series", cats: ["trending", "series"],
        bg: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=400&q=80",
        overview: "Follows Wednesday Addams' years as a student at Nevermore Academy, where she attempts to master her psychic powers while solving a supernatural murder mystery.",
        cast: "Jenna Ortega, Gwendoline Christie, Riki Lindhome", director: "Tim Burton", lang: "English", badge: ""
    },

    {
        id: 19, title: "Arrival", year: 2016, rating: "PG-13", dur: "1h 56m", match: 93, genre: ["Sci-Fi", "Drama", "Mystery"], type: "movie", cats: ["movies", "scifi", "awards"],
        bg: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&q=80",
        overview: "A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.",
        cast: "Amy Adams, Jeremy Renner, Forest Whitaker", director: "Denis Villeneuve", lang: "English", badge: ""
    },

    {
        id: 20, title: "Blade Runner 2049", year: 2017, rating: "R", dur: "2h 44m", match: 90, genre: ["Sci-Fi", "Drama", "Mystery"], type: "movie", cats: ["movies", "scifi"],
        bg: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&q=80",
        overview: "A young blade runner discovers a long-buried secret that leads him to track down former blade runner Rick Deckard, who's been missing for 30 years.",
        cast: "Ryan Gosling, Harrison Ford, Ana de Armas", director: "Denis Villeneuve", lang: "English", badge: ""
    },

    {
        id: 21, title: "The Crown", year: 2016, rating: "TV-MA", dur: "6 Seasons", match: 88, genre: ["Drama", "History", "Biography"], type: "series", cats: ["series", "awards"],
        bg: "https://images.unsplash.com/photo-1513759565286-20e9c5fad06b?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1513759565286-20e9c5fad06b?w=400&q=80",
        overview: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the 20th century.",
        cast: "Claire Foy, Olivia Colman, Imelda Staunton", director: "Peter Morgan", lang: "English", badge: ""
    },

    {
        id: 22, title: "The Witcher", year: 2019, rating: "TV-MA", dur: "3 Seasons", match: 87, genre: ["Fantasy", "Action", "Adventure"], type: "series", cats: ["series", "action", "scifi"],
        bg: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80",
        overview: "Geralt of Rivia, a mutated monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
        cast: "Henry Cavill, Anya Chalotra, Freya Allan", director: "Lauren Schmidt Hissrich", lang: "English", badge: ""
    },

    {
        id: 23, title: "Black Panther", year: 2018, rating: "PG-13", dur: "2h 14m", match: 89, genre: ["Action", "Sci-Fi", "Drama"], type: "movie", cats: ["movies", "action", "scifi"],
        bg: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&q=80",
        overview: "T'Challa, heir to the hidden but advanced kingdom of Wakanda, must step forward to lead his people into a new future and defend his nation.",
        cast: "Chadwick Boseman, Michael B. Jordan, Lupita Nyong'o", director: "Ryan Coogler", lang: "English", badge: ""
    },

    {
        id: 24, title: "The Revenant", year: 2015, rating: "R", dur: "2h 36m", match: 89, genre: ["Drama", "Adventure", "Thriller"], type: "movie", cats: ["movies", "awards"],
        bg: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1400&q=80",
        thumb: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&q=80",
        overview: "A frontiersman on a fur trading expedition in the 1820s fights for survival after being mauled by a bear and left for dead by members of his team.",
        cast: "Leonardo DiCaprio, Tom Hardy, Will Poulter", director: "Alejandro González Iñárritu", lang: "English", badge: ""
    },
];

// ═══════════════════════════════
//  STATE
// ═══════════════════════════════
let myList = JSON.parse(localStorage.getItem('sf_list') || '[]');
let currentMovie = null;
let heroMovies = [];
let heroIdx = 0;
let heroTimer = null;
let plyProgress = 22;
let plyPlaying = true;
let plyTimer = null;
let catData = [];
let searchOpen = false;

// ═══════════════════════════════
//  INIT
// ═══════════════════════════════
window.addEventListener('DOMContentLoaded', () => {
    buildRows();
    initHero();
    window.addEventListener('scroll', () => {
        document.getElementById('nav').classList.toggle('solid', window.scrollY > 50);
    });
});

// ═══════════════════════════════
//  VIEWS
// ═══════════════════════════════
function showView(name) {
    document.getElementById('homePage').style.display = name === 'home' ? 'block' : 'none';
    document.getElementById('catPage').style.display = name === 'cat' ? 'block' : 'none';
    document.getElementById('mylistPage').style.display = name === 'mylist' ? 'block' : 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (name === 'home') startHeroTimer(); else stopHeroTimer();
    // Nav active
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
}

function goHome() {
    showView('home');
    document.querySelectorAll('.nav-links a')[0].classList.add('active');
}

function scrollToRow(rowId, label) {
    goHome();
    setTimeout(() => {
        const el = document.getElementById(rowId);
        if (el) {
            const top = el.closest('.row-sec').getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    }, 80);
}

// ═══════════════════════════════
//  HERO
// ═══════════════════════════════
function initHero() {
    heroMovies = MOVIES.filter(m => m.cats.includes('trending'));
    if (!heroMovies.length) heroMovies = MOVIES.slice(0, 6);

    // Dots
    const dotsEl = document.getElementById('heroDots');
    dotsEl.innerHTML = '';
    heroMovies.forEach((_, i) => {
        const d = document.createElement('div');
        d.className = 'hdot' + (i === 0 ? ' on' : '');
        d.onclick = () => setHero(i);
        dotsEl.appendChild(d);
    });

    document.getElementById('hPrev').onclick = () => setHero((heroIdx - 1 + heroMovies.length) % heroMovies.length);
    document.getElementById('hNext').onclick = () => setHero((heroIdx + 1) % heroMovies.length);
    document.getElementById('hInfoBtn').onclick = () => openModal(heroMovies[heroIdx]);
    document.getElementById('hPlayBtn').onclick = () => openPlayer(heroMovies[heroIdx]);
    document.getElementById('hAddBtn').onclick = () => { toggleList(heroMovies[heroIdx].id); refreshHeroAdd(); };

    setHero(0);
    startHeroTimer();
}

function setHero(idx) {
    heroIdx = idx;
    const m = heroMovies[idx];
    document.getElementById('heroBg').style.backgroundImage = `url('${m.bg}')`;

    const badge = document.getElementById('heroBadge');
    if (m.badge) { badge.innerHTML = `<i class='fas fa-fire'></i> ${m.badge}`; badge.style.display = 'inline-flex'; }
    else badge.style.display = 'none';

    document.getElementById('heroTitle').textContent = m.title;
    document.getElementById('heroMeta').innerHTML = `
    <span class="match">${m.match}% Match</span>
    <span class="year">${m.year}</span>
    <span class="dur">${m.dur}</span>
    <span class="rat">${m.rating}</span>
    <span class="hd">HD</span>
  `;
    document.getElementById('heroDesc').textContent = m.overview;
    refreshHeroAdd();

    document.querySelectorAll('.hdot').forEach((d, i) => d.classList.toggle('on', i === idx));
}

function refreshHeroAdd() {
    const m = heroMovies[heroIdx];
    if (!m) return;
    const btn = document.getElementById('hAddBtn');
    const added = myList.includes(m.id);
    btn.innerHTML = added ? '<i class="fas fa-check"></i>' : '<i class="fas fa-plus"></i>';
    btn.classList.toggle('added', added);
}

function startHeroTimer() {
    stopHeroTimer();
    heroTimer = setInterval(() => setHero((heroIdx + 1) % heroMovies.length), 6000);
}
function stopHeroTimer() { clearInterval(heroTimer); heroTimer = null; }

// ═══════════════════════════════
//  ROWS
// ═══════════════════════════════
function buildRows() {
    const rowMap = {
        trendingRow: m => m.cats.includes('trending'),
        moviesRow: m => m.cats.includes('movies'),
        seriesRow: m => m.cats.includes('series'),
        actionRow: m => m.cats.includes('action'),
        scifiRow: m => m.cats.includes('scifi'),
        awardsRow: m => m.cats.includes('awards'),
    };
    Object.entries(rowMap).forEach(([id, fn]) => {
        const row = document.getElementById(id);
        if (!row) return;
        MOVIES.filter(fn).forEach(m => row.appendChild(buildCard(m)));
    });
}

function slideRow(rowId, dir) {
    const row = document.getElementById(rowId);
    if (!row) return;
    const w = (row.querySelector('.card')?.offsetWidth || 220) + 5;
    row.scrollBy({ left: dir * w * 3, behavior: 'smooth' });
}

// ═══════════════════════════════
//  CARD
// ═══════════════════════════════
function buildCard(m, fullWidth) {
    const card = document.createElement('div');
    card.className = 'card';
    if (fullWidth) card.style.cssText = 'width:100%;height:120px;';

    const added = myList.includes(m.id);

    // Fallback content first
    card.innerHTML = `
    <div class="card-fb">
      <i class="fas fa-${m.type === 'series' ? 'tv' : 'film'}"></i>
      <span>${m.title}</span>
      <small>${m.year} • ${m.type}</small>
    </div>
    <div class="card-hov">
      <div class="chov-title">${m.title}</div>
      <div class="chov-btns">
        <button class="chov-btn play" onclick="event.stopPropagation();openPlayer(MOVIES.find(x=>x.id===${m.id}))" title="Play"><i class="fas fa-play"></i></button>
        <button class="chov-btn ${added ? 'added' : ''}" id="cadd${m.id}" onclick="event.stopPropagation();toggleList(${m.id})" title="My List"><i class="fas fa-${added ? 'check' : 'plus'}"></i></button>
        <button class="chov-btn" onclick="event.stopPropagation();openModal(MOVIES.find(x=>x.id===${m.id}))" title="More info"><i class="fas fa-chevron-down"></i></button>
      </div>
      <div class="chov-meta">
        <span class="m">${m.match}%</span>
        <span>${m.year}</span>
        <span>${m.dur}</span>
      </div>
    </div>`;

    // Try image load
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
        const fb = card.querySelector('.card-fb');
        if (!fb) return;
        const i = document.createElement('img');
        i.src = m.thumb; i.alt = m.title;
        fb.replaceWith(i);
    };
    img.onerror = () => {/* keep fallback */ };
    img.src = m.thumb;

    card.addEventListener('click', e => {
        if (!e.target.closest('button')) openModal(m);
    });
    return card;
}

// ═══════════════════════════════
//  MY LIST
// ═══════════════════════════════
function toggleList(id) {
    const m = MOVIES.find(x => x.id === id);
    if (!m) return;
    const idx = myList.indexOf(id);
    if (idx === -1) { myList.push(id); toast(`Added "${m.title}" to My List`); }
    else { myList.splice(idx, 1); toast(`Removed "${m.title}" from My List`); }
    localStorage.setItem('sf_list', JSON.stringify(myList));

    // Update ALL add buttons for this id
    document.querySelectorAll(`#cadd${id}`).forEach(btn => {
        const added = myList.includes(id);
        btn.innerHTML = `<i class="fas fa-${added ? 'check' : 'plus'}"></i>`;
        btn.classList.toggle('added', added);
    });

    // Update modal btn if open
    if (currentMovie?.id === id) refreshModalListBtn();
    refreshHeroAdd();
}

function openMyList() {
    showView('mylist');
    const grid = document.getElementById('mylistGrid');
    const empty = document.getElementById('mylistEmpty');
    grid.innerHTML = '';
    const items = MOVIES.filter(m => myList.includes(m.id));
    if (!items.length) { empty.style.display = 'flex'; }
    else { empty.style.display = 'none'; items.forEach(m => grid.appendChild(buildCard(m, true))); }
}

// ═══════════════════════════════
//  CATEGORY PAGE
// ═══════════════════════════════
function openCatPage(cat, label) {
    showView('cat');
    document.getElementById('catTitle').textContent = label;
    catData = MOVIES.filter(m => m.cats.includes(cat));
    document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('on'));
    document.querySelector('.f-btn').classList.add('on');
    renderCatGrid(catData);
}

function renderCatGrid(list) {
    const grid = document.getElementById('catGrid');
    grid.innerHTML = '';
    list.forEach(m => grid.appendChild(buildCard(m, true)));
}

function filterCat(btn, type) {
    document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    if (type === 'all') { renderCatGrid(catData); return; }
    const filtered = catData.filter(m =>
        m.type === type ||
        m.genre.some(g => g.toLowerCase().includes(type))
    );
    renderCatGrid(filtered);
}

// ═══════════════════════════════
//  MODAL
// ═══════════════════════════════
function openModal(m) {
    if (!m) return;
    currentMovie = m;

    document.getElementById('modalBanner').style.backgroundImage = `url('${m.bg}')`;
    document.getElementById('mTitle').textContent = m.title;

    document.getElementById('mStats').innerHTML = `
    <span class="m">${m.match}% Match</span>
    <span class="yr">${m.year}</span>
    <span class="du">${m.dur}</span>
    <span class="rat-p">${m.rating}</span>
    <span class="hd-p">HD</span>
  `;
    document.getElementById('mDesc').textContent = m.overview;
    document.getElementById('mGenre').innerHTML = `<strong>Genres:</strong> ${m.genre.join(', ')}`;
    document.getElementById('mCast').innerHTML = `<strong>Cast:</strong> ${m.cast}`;
    document.getElementById('mDir').innerHTML = `<strong>Director:</strong> ${m.director}`;
    document.getElementById('mLang').innerHTML = `<strong>Language:</strong> ${m.lang}`;

    refreshModalListBtn();

    // Similar
    const simGrid = document.getElementById('simGrid');
    simGrid.innerHTML = '';
    const similar = MOVIES.filter(x => x.id !== m.id && x.genre.some(g => m.genre.includes(g))).slice(0, 6);
    similar.forEach(s => {
        const sc = document.createElement('div');
        sc.className = 'sim-card';
        sc.innerHTML = `<div class="sim-fb"><i class="fas fa-film"></i><span>${s.title}</span></div><div class="sim-label">${s.title}</div>`;
        const img = new Image(); img.crossOrigin = 'anonymous';
        img.onload = () => {
            const fb = sc.querySelector('.sim-fb');
            if (fb) { const i = document.createElement('img'); i.src = s.thumb; i.alt = s.title; fb.replaceWith(i); }
        };
        img.src = s.thumb;
        sc.onclick = () => openModal(s);
        simGrid.appendChild(sc);
    });

    document.getElementById('modalBg').classList.add('on');
    document.getElementById('modal').classList.add('on');
    document.body.style.overflow = 'hidden';
}

function refreshModalListBtn() {
    if (!currentMovie) return;
    const added = myList.includes(currentMovie.id);
    const btn = document.getElementById('mListBtn');
    btn.innerHTML = `<i class="fas fa-${added ? 'check' : 'plus'}" id="mListIcon"></i> ${added ? 'In List' : 'My List'}`;
    btn.classList.toggle('added', added);
}

function closeModal() {
    document.getElementById('modalBg').classList.remove('on');
    document.getElementById('modal').classList.remove('on');
    document.body.style.overflow = '';
    currentMovie = null;
}

function toggleModalList() { if (currentMovie) toggleList(currentMovie.id); }

function likeModal() {
    const btn = document.getElementById('mLikeBtn');
    btn.classList.toggle('liked');
    toast(btn.classList.contains('liked') ? 'Added to Liked' : 'Removed like');
}

function shareModal() {
    toast('Link copied to clipboard!');
}

function playFromModal() {
    const m = currentMovie;
    closeModal();
    openPlayer(m);
}

// ═══════════════════════════════
//  PLAYER
// ═══════════════════════════════
function openPlayer(m) {
    if (!m) m = heroMovies[heroIdx];
    document.getElementById('plyName').textContent = m.title;
    document.getElementById('plyTitle').textContent = 'Now Playing';
    document.getElementById('player').classList.add('on');
    document.getElementById('player').style.display = 'flex';
    document.body.style.overflow = 'hidden';
    plyProgress = 0; plyPlaying = true;
    document.getElementById('plyPauseBtn').innerHTML = '<i class="fas fa-pause"></i>';
    startPlyTimer();
}

function closePlayer() {
    document.getElementById('player').style.display = 'none';
    document.getElementById('player').classList.remove('on');
    document.body.style.overflow = '';
    stopPlyTimer();
}

function startPlyTimer() {
    stopPlyTimer();
    plyTimer = setInterval(() => {
        if (!plyPlaying) return;
        plyProgress = Math.min(plyProgress + 0.08, 100);
        document.getElementById('plyBar').style.width = plyProgress + '%';
        updatePlyTime();
    }, 300);
}
function stopPlyTimer() { clearInterval(plyTimer); plyTimer = null; }

function plyToggle(btn) {
    plyPlaying = !plyPlaying;
    btn.innerHTML = `<i class="fas fa-${plyPlaying ? 'pause' : 'play'}"></i>`;
}
function plyMute(btn) {
    const ico = document.getElementById('muteIco');
    const muted = ico.classList.contains('fa-volume-xmark');
    ico.className = muted ? 'fas fa-volume-high' : 'fas fa-volume-xmark';
}
function plySkip(sec) {
    const total = 7650;
    plyProgress = Math.max(0, Math.min(100, plyProgress + (sec / total) * 100));
    document.getElementById('plyBar').style.width = plyProgress + '%';
    updatePlyTime();
}
function seekPlayer(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    plyProgress = ((e.clientX - rect.left) / rect.width) * 100;
    document.getElementById('plyBar').style.width = plyProgress + '%';
    updatePlyTime();
}
function updatePlyTime() {
    const total = 7650, cur = Math.floor((plyProgress / 100) * total);
    const m = Math.floor(cur / 60), s = cur % 60;
    const el = document.getElementById('plyTime');
    if (el) el.textContent = `${m}:${String(s).padStart(2, '0')} / 2:07:30`;
}

// ═══════════════════════════════
//  SEARCH
// ═══════════════════════════════
function toggleSearch() {
    const box = document.getElementById('srch');
    const input = document.getElementById('sInput');
    searchOpen = !searchOpen;
    box.classList.toggle('open', searchOpen);
    if (searchOpen) input.focus();
    else { input.value = ''; closeSearch(); }
}
function doSearch(val) {
    if (!val.trim()) { closeSearch(); return; }
    const res = MOVIES.filter(m =>
        m.title.toLowerCase().includes(val.toLowerCase()) ||
        m.genre.some(g => g.toLowerCase().includes(val.toLowerCase())) ||
        m.cast.toLowerCase().includes(val.toLowerCase())
    );
    const overlay = document.getElementById('searchOverlay');
    const grid = document.getElementById('soGrid');
    const count = document.getElementById('soCount');
    count.textContent = `${res.length} result${res.length !== 1 ? 's' : ''} for "${val}"`;
    grid.innerHTML = '';
    if (!res.length) {
        grid.innerHTML = '<p style="color:#777;grid-column:1/-1">No results found.</p>';
    } else {
        res.forEach(m => { const c = buildCard(m, true); c.style.height = '100px'; grid.appendChild(c); });
    }
    overlay.style.display = 'block';
}
function closeSearch() {
    document.getElementById('searchOverlay').style.display = 'none';
}

// ═══════════════════════════════
//  MOBILE MENU
// ═══════════════════════════════
function toggleMob() {
    document.getElementById('mobNav').classList.toggle('show');
}

// ═══════════════════════════════
//  TOAST
// ═══════════════════════════════
function toast(msg) {
    const el = document.getElementById('toast');
    document.getElementById('toastTxt').textContent = msg;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 2800);
}

// ESC key
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); closePlayer(); closeSearch(); }
});

// Close overlays on outside click
document.addEventListener('click', e => {
    if (!e.target.closest('.srch') && !e.target.closest('#searchOverlay')) closeSearch();
    if (!e.target.closest('.mob-nav') && !e.target.closest('.hamburger')) document.getElementById('mobNav').classList.remove('show');
});