const symbols = [
  ["SPY", "S&P 500 ETF"], ["QQQ", "Nasdaq-100 ETF"], ["DIA", "Dow Jones ETF"], ["IWM", "Russell 2000 ETF"],
  ["AAPL", "Apple"], ["MSFT", "Microsoft"], ["NVDA", "NVIDIA"], ["AMZN", "Amazon"],
  ["GOOGL", "Alphabet"], ["META", "Meta"], ["TSLA", "Tesla"],
  ["XLK", "Technology sector"], ["XLF", "Financial sector"], ["XLE", "Energy sector"]
];
const storageKey = "finnhubApiKey";
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
let timer;

async function quote(symbol, key) {
  const url = `https://finnhub.io/api/v1/quote?symbol=${encodeURIComponent(symbol)}&token=${encodeURIComponent(key)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${symbol}: ${response.status}`);
  return response.json();
}

function card(symbol, name, q) {
  const change = Number(q.dp || 0);
  const cls = change >= 0 ? "up" : "down";
  return `<article class="card">
    <div class="symbol">${symbol}</div><div class="name">${name}</div>
    <div class="price">${money.format(Number(q.c || 0))}</div>
    <div class="${cls}">${change >= 0 ? "▲" : "▼"} ${Math.abs(change).toFixed(2)}% today</div>
    <div class="range">Open ${money.format(Number(q.o || 0))}<br>High ${money.format(Number(q.h || 0))} · Low ${money.format(Number(q.l || 0))}<br>Previous close ${money.format(Number(q.pc || 0))}</div>
  </article>`;
}

async function refresh() {
  const key = localStorage.getItem(storageKey);
  if (!key) return;
  const status = document.getElementById("updated");
  status.textContent = "Loading quotes…";
  try {
    const results = await Promise.all(symbols.map(async ([symbol, name]) => card(symbol, name, await quote(symbol, key))));
    document.getElementById("quotes").innerHTML = results.join("");
    status.textContent = `Updated ${new Date().toLocaleTimeString()} · refreshes every minute`;
  } catch (error) {
    status.textContent = "Could not load quotes. Check the key, plan limits, and network, then try again.";
    console.error(error);
  }
}

document.getElementById("key-form").addEventListener("submit", event => {
  event.preventDefault();
  const value = document.getElementById("api-key").value.trim();
  if (!value) return;
  localStorage.setItem(storageKey, value);
  document.getElementById("api-key").value = "";
  refresh();
});
document.getElementById("clear-key").addEventListener("click", () => {
  localStorage.removeItem(storageKey);
  document.getElementById("quotes").innerHTML = "";
  document.getElementById("updated").textContent = "Key cleared. Add a key to load quotes.";
});
if (localStorage.getItem(storageKey)) refresh();
timer = setInterval(refresh, 60_000);
