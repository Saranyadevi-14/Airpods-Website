function getArr(name) {
  return JSON.parse(localStorage.getItem(name) || "[]");
}
function setArr(name, arr) {
  localStorage.setItem(name, JSON.stringify(arr));
}
function addToArr(name, id) {
  let arr = getArr(name);
  if (!arr.includes(id)) arr.push(id);
  setArr(name, arr);
}

// Handle Buy button
document.querySelectorAll('.buy-btn').forEach(btn => {
  btn.onclick = function() {
    const card = btn.closest('.pop-card');
    const pid = card.getAttribute('data-id');
    addToArr('cart', pid);
    window.location.href = 'cart.html';
  }
});

// Handle cart icon
document.querySelectorAll('.cart-btn').forEach(btn => {
  btn.onclick = function() {
    const card = btn.closest('.pop-card');
    const pid = card.getAttribute('data-id');
    addToArr('cart', pid);
    window.location.href = 'cart.html';
  }
});

// Handle wishlist/like icon
document.querySelectorAll('.wish-btn').forEach(btn => {
  btn.onclick = function() {
    const card = btn.closest('.pop-card');
    const pid = card.getAttribute('data-id');
    addToArr('wishlist', pid);
    btn.classList.add('liked');
    window.location.href = 'wishlist.html';
  }
});

// On page load, show liked state if in wishlist
document.querySelectorAll('.pop-card').forEach(card => {
  const pid = card.getAttribute('data-id');
  let wishArr = getArr('wishlist');
  if (wishArr.includes(pid)) {
    card.querySelector('.wish-btn').classList.add('liked');
  }
});

// Optional: Drag to scroll for desktop
const scrollContainer = document.getElementById('popCardsScroll');
let isDown = false, startX, scrollLeft;
scrollContainer.addEventListener('mousedown', (e) => {
  isDown = true;
  scrollContainer.classList.add('active');
  startX = e.pageX - scrollContainer.offsetLeft;
  scrollLeft = scrollContainer.scrollLeft;
});
scrollContainer.addEventListener('mouseleave', () => {
  isDown = false;
  scrollContainer.classList.remove('active');
});
scrollContainer.addEventListener('mouseup', () => {
  isDown = false;
  scrollContainer.classList.remove('active');
});
scrollContainer.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - scrollContainer.offsetLeft;
  const walk = (x - startX) * 1;
  scrollContainer.scrollLeft = scrollLeft - walk;
});
