const express = require('express');
const app = express();

app.use(express.json());

// 100% Pure JavaScript In-Memory Mock Database (Bypasses compilation crashes)
const db = {
  users: [
    { username: 'intern', password: 'codealpha' }
  ],
  products: [
    { id: 1, name: 'Horizon Cyber-Glass Monitor', price: 649.99, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80', description: '34-inch ultra-wide curved OLED panel with a 240Hz refresh rate and ambient rear-glow projection.', category: 'Displays', rating: '4.9 ★' },
    { id: 2, name: 'Stratus Mechanical Core', price: 159.00, image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&q=80', description: 'Gasket-mounted hot-swappable deck fitted with custom silent linear switches and custom PBT keycaps.', category: 'Peripherals', rating: '4.8 ★' },
    { id: 3, name: 'Nova Audio Pods Pro', price: 199.50, image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&q=80', description: 'Studio-grade spatial wireless audio engine built with adaptive active hybrid noise cancellation.', category: 'Audio', rating: '4.7 ★' },
    { id: 4, name: 'Apex Lumina Desktop Studio', price: 1850.00, image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&q=80', description: 'Liquified-cooled performance machine running the latest high-octane computational architecture.', category: 'Desktops', rating: '5.0 ★' },
    { id: 5, name: 'Vapor Stream Broadcast Rig', price: 89.99, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80', description: 'Cardioid pattern dynamic broadcast microphone complete with integrated voice isolation engineering.', category: 'Audio', rating: '4.6 ★' }
  ]
};

// Authentication Endpoint Logic
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const user = db.users.find(u => u.username === username && u.password === password);
  if (user) {
    res.json({ success: true, message: "Authorized Access Granted." });
  } else {
    res.status(401).json({ success: false, message: "Invalid credentials. Hint: intern / codealpha" });
  }
});

// Products Fetch Endpoint Logic
app.get('/api/products', (req, res) => {
  res.json(db.products);
});

// Serving the Premium Frontend Interface Single-File
app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>HORIZON // Premium Hardware Labs</title>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  <style>
    body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #0b0f19; color: #f1f5f9; }
    .glass-panel { background: rgba(17, 24, 39, 0.75); backdrop-filter: blur(16px); border: 1px solid rgba(255, 255, 255, 0.05); }
    .neon-border-glow:hover { border-color: #6366f1; box-shadow: 0 0 15px rgba(99, 102, 241, 0.15); }
  </style>
</head>
<body class="min-h-screen flex flex-col">

  <!-- AUTH GATEWAY -->
  <div id="auth-screen" class="flex-1 flex items-center justify-center px-4 relative">
    <div class="absolute inset-0 bg-gradient-to-tr from-indigo-950/20 via-slate-950 to-emerald-950/10 pointer-events-none"></div>
    <div class="glass-panel w-full max-w-md p-8 rounded-3xl shadow-2xl relative z-10">
      <div class="text-center mb-6">
        <div class="inline-flex px-3 py-1 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 rounded-full text-xs font-mono mb-4 tracking-wider uppercase">Secure Gateway Login</div>
        <h2 class="text-3xl font-extrabold tracking-tight text-white">HORIZON LABS</h2>
        <p class="text-slate-400 mt-2 text-sm">Access the computational retail showcase interface</p>
      </div>
      
      <div class="bg-slate-900/80 border border-slate-800 rounded-xl p-3 mb-6 text-xs text-slate-400 text-center">
        💡 <span class="text-indigo-400 font-semibold">Credentials:</span> User: <span class="font-mono text-white">intern</span> | Pass: <span class="font-mono text-white">codealpha</span>
      </div>

      <div class="space-y-4">
        <div>
          <label class="block text-xs font-medium tracking-wider text-slate-400 mb-2 uppercase">User Identifier</label>
          <input type="text" id="username" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors" placeholder="e.g. intern">
        </div>
        <div>
          <label class="block text-xs font-medium tracking-wider text-slate-400 mb-2 uppercase">Access Token / Password</label>
          <input type="password" id="password" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors" placeholder="••••••••">
        </div>
        <button onclick="handleLogin()" class="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-xl shadow-lg transition-all active:scale-[0.99] mt-2">
          Initialize Hub Authorization
        </button>
      </div>
    </div>
  </div>

  <!-- MAIN CORE PLATFORM -->
  <div id="app-screen" class="hidden flex-1 flex flex-col">
    <nav class="glass-panel sticky top-0 z-50 px-8 py-4 flex justify-between items-center border-b border-slate-900">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white text-sm">H</div>
        <span class="text-lg font-extrabold tracking-widest text-white">HORIZON<span class="text-indigo-400 font-light">//LABS</span></span>
      </div>
      
      <div class="hidden md:block w-80">
        <input type="text" id="search-bar" oninput="filterCatalog()" placeholder="Search experimental hardware..." class="w-full bg-slate-900 border border-slate-800 text-xs px-4 py-2.5 rounded-xl text-slate-300 focus:outline-none focus:border-indigo-500">
      </div>

      <div class="flex items-center gap-6">
        <div class="relative cursor-pointer group">
          <span class="text-slate-300 group-hover:text-white font-medium text-sm transition-colors">Bag Tally</span>
          <span id="cart-count" class="ml-1.5 bg-indigo-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-full">0</span>
        </div>
        <button onclick="location.reload()" class="text-xs font-medium text-slate-400 hover:text-rose-400 transition-colors">Terminate Session</button>
      </div>
    </nav>

    <section class="bg-slate-950/40 border-b border-slate-900/60 px-8 py-3 flex gap-2 overflow-x-auto">
      <button onclick="setCategoryFilter('All')" class="cat-btn px-4 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white transition-all">All Collections</button>
      <button onclick="setCategoryFilter('Displays')" class="cat-btn px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-slate-400 hover:text-white transition-all">Displays</button>
      <button onclick="setCategoryFilter('Peripherals')" class="cat-btn px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-slate-400 hover:text-white transition-all">Peripherals</button>
      <button onclick="setCategoryFilter('Audio')" class="cat-btn px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-slate-400 hover:text-white transition-all">Audio</button>
      <button onclick="setCategoryFilter('Desktops')" class="cat-btn px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-slate-400 hover:text-white transition-all">Desktops</button>
    </section>

    <main class="flex-1 max-w-7xl w-full mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2 space-y-4">
        <div class="flex justify-between items-center mb-2">
          <h3 class="text-lg font-bold tracking-tight text-white">Available Inventories</h3>
          <span class="text-xs font-mono text-slate-500" id="item-counter">Showing all assets</span>
        </div>
        <div id="product-container" class="grid grid-cols-1 md:grid-cols-2 gap-6"></div>
      </div>

      <div class="space-y-6">
        <h3 class="text-lg font-bold tracking-tight text-white">Transaction Module</h3>
        <div class="glass-panel p-6 rounded-2xl sticky top-28 space-y-4 shadow-xl">
          <div id="cart-items" class="text-xs text-slate-400 space-y-3 divide-y divide-slate-800/40 max-h-60 overflow-y-auto pr-1">
            <p class="text-center py-6 text-slate-500 italic">No hardware assets loaded inside processing bag.</p>
          </div>
          
          <div class="pt-4 border-t border-slate-900 flex gap-2">
            <input type="text" id="promo-box" placeholder="PROMO CODE (ALPHA10)" class="flex-1 bg-slate-950 border border-slate-800 text-[11px] px-3 py-2 rounded-lg text-slate-300 uppercase focus:outline-none">
            <button onclick="applyPromoDiscount()" class="bg-slate-800 hover:bg-slate-700 text-white text-[11px] font-semibold px-3 py-2 rounded-lg transition-colors">Apply</button>
          </div>

          <div class="border-t border-slate-900 pt-4 space-y-2">
            <div class="flex justify-between items-center text-xs text-slate-400">
              <span>Standard Markup</span>
              <span id="sub-total">$0.00</span>
            </div>
            <div class="flex justify-between items-center text-xs text-emerald-400 font-medium">
              <span>Campaign Deduction</span>
              <span id="discount-total">-$0.00</span>
            </div>
            <div class="flex justify-between items-center pt-2 border-t border-slate-900/40">
              <span class="text-slate-300 font-semibold text-sm">Aggregated Capital Cost</span>
              <span id="cart-total" class="text-xl font-black text-white">$0.00</span>
            </div>
          </div>

          <button onclick="processCheckout()" class="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold py-3 rounded-xl transition-all shadow-md active:scale-[0.98] text-xs uppercase tracking-wider">
            Execute Checkout
          </button>
        </div>
      </div>
    </main>
  </div>

  <script>
    let currentCart = [];
    let completeProducts = [];
    let activeCategory = 'All';
    let systemDiscount = 0;

    async function handleLogin() {
      const u = document.getElementById('username').value;
      const p = document.getElementById('password').value;
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: u, password: p })
      });
      
      const data = await res.json();
      if(data.success) {
        document.getElementById('auth-screen').classList.add('hidden');
        document.getElementById('app-screen').classList.remove('hidden');
        loadMarketplaceCatalog();
      } else {
        alert(data.message);
      }
    }

    async function loadMarketplaceCatalog() {
      const res = await fetch('/api/products');
      completeProducts = await res.json();
      renderCatalogView(completeProducts);
    }

    function renderCatalogView(items) {
      const container = document.getElementById('product-container');
      container.innerHTML = '';
      document.getElementById('item-counter').innerText = 'Showing ' + items.length + ' systems';

      if(items.length === 0) {
        container.innerHTML = '<div class="col-span-2 text-center text-slate-500 py-12 italic text-sm">No premium inventory matched parameters.</div>';
        return;
      }

      items.forEach(prod => {
        container.innerHTML += \`
          <div class="glass-panel rounded-2xl overflow-hidden group shadow-md neon-border-glow border border-transparent transition-all duration-300 flex flex-col">
            <div class="h-48 overflow-hidden relative bg-slate-950">
              <span class="absolute top-3 left-3 z-10 text-[9px] font-bold uppercase tracking-widest bg-slate-900/90 border border-slate-700 text-indigo-300 px-2 py-0.5 rounded-md">\${prod.category}</span>
              <span class="absolute top-3 right-3 z-10 text-[10px] font-bold bg-amber-500/10 border border-amber-500/30 text-amber-400 px-2 py-0.5 rounded-md">\text{\${prod.rating}}</span>
              <img src="\${prod.image}" alt="\${prod.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100">
            </div>
            <div class="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h4 class="font-bold text-base text-white group-hover:text-indigo-400 transition-colors">\${prod.name}</h4>
                <p class="text-xs text-slate-400 leading-relaxed font-light mt-1.5 line-clamp-2">\text{\${prod.description}}</p>
              </div>
              <div class="pt-2 flex justify-between items-center">
                <span class="font-extrabold text-white text-lg">\$\${prod.price.toFixed(2)}</span>
                <button onclick="addToBag(\${prod.id})" class="bg-indigo-600/10 hover:bg-indigo-600 text-indigo-400 hover:text-white text-xs font-semibold px-3 py-2 rounded-xl transition-all border border-indigo-500/20">
                  Deploy to Cart
                </button>
              </div>
            </div>
          </div>
        \`;
      });
    }

    function setCategoryFilter(cat) {
      activeCategory = cat;
      const buttons = document.querySelectorAll('.cat-btn');
      buttons.forEach(btn => {
        if(btn.innerText.includes(cat)) {
          btn.className = "cat-btn px-4 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white transition-all";
        } else {
          btn.className = "cat-btn px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-slate-400 hover:text-white transition-all";
        }
      });
      filterCatalog();
    }

    function filterCatalog() {
      const searchStr = document.getElementById('search-bar').value.toLowerCase();
      let filtered = completeProducts;

      if(activeCategory !== 'All') {
        filtered = filtered.filter(p => p.category === activeCategory);
      }

      if(searchStr.trim() !== '') {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(searchStr) || p.description.toLowerCase().includes(searchStr));
      }

      renderCatalogView(filtered);
    }

    function addToBag(id) {
      const targetItem = completeProducts.find(p => p.id === id);
      currentCart.push(targetItem);
      refreshCartInterface();
    }

    function applyPromoDiscount() {
      const code = document.getElementById('promo-box').value.trim().toUpperCase();
      if(code === 'ALPHA10') {
        systemDiscount = 0.10;
        alert('🎉 Promo Applied: 10% Deducted from total purchase cost.');
      } else {
        alert('❌ Invalid promo code.');
        systemDiscount = 0;
      }
      refreshCartInterface();
    }

    function refreshCartInterface() {
      document.getElementById('cart-count').innerText = currentCart.length;
      const list = document.getElementById('cart-items');
      
      if(currentCart.length === 0) {
        list.innerHTML = '<p class="text-center py-6 text-slate-500 italic">No hardware assets loaded inside processing bag.</p>';
        document.getElementById('sub-total').innerText = '$0.00';
        document.getElementById('discount-total').innerText = '-$0.00';
        document.getElementById('cart-total').innerText = '$0.00';
        return;
      }

      list.innerHTML = '';
      let subTotal = 0;
      currentCart.forEach((item, index) => {
        subTotal += item.price;
        list.innerHTML += \`
          <div class="flex justify-between items-center pt-2 first:pt-0">
            <div>
              <p class="text-white font-medium text-xs">\${item.name}</p>
              <p class="text-[10px] text-slate-500">\$\${item.price.toFixed(2)}</p>
            </div>
            <button onclick="currentCart.splice(\${index}, 1); refreshCartInterface();" class="text-[10px] text-rose-500 hover:text-rose-400 font-semibold px-1 uppercase">Drop</button>
          </div>
        \`;
      });
      
      let discountAmt = subTotal * systemDiscount;
      let netTotal = subTotal - discountAmt;

      document.getElementById('sub-total').innerText = '$' + subTotal.toFixed(2);
      document.getElementById('discount-total').innerText = '-$' + discountAmt.toFixed(2);
      document.getElementById('cart-total').innerText = '$' + netTotal.toFixed(2);
    }

    function processCheckout() {
      if(currentCart.length === 0) {
        alert('Transaction registry empty.');
        return;
      }
      alert('🚀 Checkout Successful! Order simulated successfully.');
      currentCart = [];
      systemDiscount = 0;
      document.getElementById('promo-box').value = '';
      refreshCartInterface();
    }
  </script>
</body>
</html>
  `);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`⚡ Store active at http://localhost:${PORT}`));