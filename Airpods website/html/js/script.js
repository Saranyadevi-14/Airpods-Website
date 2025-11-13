const profileIcon = document.getElementById('profileIcon');
const bellIcon = document.getElementById('bellIcon');
const profileOverlay = document.getElementById('profileOverlay');
const bellOverlay = document.getElementById('bellOverlay');
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburgerBtn');

// Hamburger toggle
hamburger.onclick = () => {
  navbar.classList.toggle('active');
};

// Overlay toggle logic
profileIcon.onclick = (e) => {
  profileOverlay.style.display = profileOverlay.style.display === 'flex' ? 'none' : 'flex';
  bellOverlay.style.display = 'none';
  searchResults.style.display = 'none';
  e.stopPropagation();
};

bellIcon.onclick = (e) => {
  bellOverlay.style.display = bellOverlay.style.display === 'flex' ? 'none' : 'flex';
  profileOverlay.style.display = 'none';
  searchResults.style.display = 'none';
  e.stopPropagation();
};

document.body.addEventListener('click', () => {
  profileOverlay.style.display = 'none';
  bellOverlay.style.display = 'none';
  searchResults.style.display = 'none';
});

profileOverlay.onclick = bellOverlay.onclick = (e) => e.stopPropagation();

// Demo Search
const demoProducts = [
  { name: 'AirPad Pro', url: '/products/airpad-pro' },
  { name: 'AirPad Mini', url: '/products/airpad-mini' },
  { name: 'Charger Box', url: '/products/charger-box' },
  { name: 'EarCovers', url: '/products/earcovers' },
];

searchBtn.onclick = (e) => {
  e.preventDefault();
  const val = searchInput.value.toLowerCase();
  const filtered = demoProducts.filter(p => p.name.toLowerCase().includes(val));
  if (val && filtered.length) {
    searchResults.innerHTML = `<ul>${filtered.map(p=>`<li><a href="${p.url}">${p.name}</a></li>`).join('')}</ul>`;
    searchResults.style.display = 'block';
  } else {
    searchResults.innerHTML = '<span>No results found.</span>';
    searchResults.style.display = val ? 'block' : 'none';
  }
};
searchInput.oninput = () => searchBtn.onclick(new Event('click'));