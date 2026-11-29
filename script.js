// ---------- Switching between sections ----------
const views = document.querySelectorAll('.view');
const navButtons = document.querySelectorAll('nav button');
const quoteBtn = document.getElementById('quoteBtn');

function showView(name) {
  views.forEach((v) => v.classList.toggle('active', v.id === name));
  navButtons.forEach((b) => b.classList.toggle('active', b.dataset.view === name));
  quoteBtn.hidden = name !== 'home';   // header quote shows on Home only
  window.scrollTo(0, 0);
}
document.querySelectorAll('[data-view]').forEach((el) => {
  el.addEventListener('click', () => showView(el.dataset.view));
});

// ---------- Header quotes (click to change) ----------
const quotes = [
  { text: '\u201CI\u2019d put my money on the sun and solar energy.\u201D', by: '\u2014 Thomas Edison, 1931' },
  { text: '\u201CNature\u2019s inexhaustible sources of energy \u2014 sun, wind and tide.\u201D', by: '\u2014 Thomas Edison, 1931' }
];
let quoteIndex = 0;
function showQuote() {
  document.getElementById('quoteText').textContent = quotes[quoteIndex].text;
  document.getElementById('quoteBy').textContent = quotes[quoteIndex].by;
}
quoteBtn.addEventListener('click', () => {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  showQuote();
});
showQuote();

// ---------- PowerTrade simulator (CalculateTrade algorithm) ----------
let extra = 5;      // kWh sold per day (1 to 50)
let price = 10;     // price per kWh (1 to 100)
let neighbors = 2;  // buyers (1 to 4)

const fmt = (n) => String(Math.round(n * 10) / 10);

function render() {
  const each = extra / neighbors;
  document.getElementById('extra').textContent = extra;
  document.getElementById('price').textContent = price;
  document.getElementById('monthly').textContent = fmt(extra * price * 30);
  document.getElementById('each').textContent = fmt(each);
  for (let i = 1; i <= 4; i++) {
    document.getElementById('l' + i).textContent = i <= neighbors
      ? 'Neighbor ' + i + ': ' + fmt(each) + ' kWh, pays ' + fmt(each * price)
      : 'Neighbor ' + i + ': no trade';
  }
  document.querySelectorAll('.pill').forEach((p) => {
    p.classList.toggle('active', Number(p.dataset.n) === neighbors);
  });
}

document.getElementById('extraDown').addEventListener('click', () => { extra = Math.max(1, extra - 1); render(); });
document.getElementById('extraUp').addEventListener('click', () => { extra = Math.min(50, extra + 1); render(); });
document.getElementById('priceDown').addEventListener('click', () => { price = Math.max(1, price - 1); render(); });
document.getElementById('priceUp').addEventListener('click', () => { price = Math.min(100, price + 1); render(); });
document.querySelectorAll('.pill').forEach((p) => {
  p.addEventListener('click', () => { neighbors = Number(p.dataset.n); render(); });
});
document.getElementById('reset').addEventListener('click', () => { extra = 5; price = 10; neighbors = 2; render(); });
render();
