const { createApp } = Vue;

createApp({
  data() {
    return {
      storageKey: "ccj-cart-state-v1",
      currentPageKey: "home",
      query: "",
      activeCategory: "所有类别",
      activeSort: "畅销",
      filters: {
        faction: "全部",
        price: "全部",
        craft: "全部"
      },
      page: 1,
      pageSize: 8,
      currentSlide: 0,
      autoTimer: null,
      cart: [],
      paying: false,
      showWechatQr: false,
      showPayResult: false,
      payResultStatus: "success",
      payResultMessage: "",
      latestOrder: null,
      paymentMethod: "wechat",
      profileTab: "orders",
      categories: ["所有类别", "学院派", "工艺大师", "创客"],
      heroImages: [
        { id: "h1", name: "轮播图1", image: "./assets/images/hero-1.png" },
        { id: "h2", name: "轮播图2", image: "./assets/images/hero-2.png" },
        { id: "h3", name: "轮播图3", image: "./assets/images/hero-3.png" }
      ],
      factions: ["全部", "学院派", "工艺大师", "工作室", "景漂", "创客"],
      prices: ["全部", "0-100", "100-300", "300-600", "600-1000", "1000-2000", "2000+"],
      crafts: ["全部", "釉上彩", "釉下彩", "青花瓷", "玲珑瓷", "粉彩瓷", "斗彩瓷", "珐琅彩"],
      items: [
        { id: 1, zone: "service", name: "合器系列《兰》", category: "工艺大师", faction: "工艺大师", craft: "釉上彩", type: "文房", price: 60, license: 5000, author: "李伟教授", image: "./assets/images/service/product-1.png", sold: 980 },
        { id: 2, zone: "service", name: "合器系列《荷》", category: "工艺大师", faction: "工艺大师", craft: "粉彩瓷", type: "文房", price: 60, license: 5000, author: "李伟教授", image: "./assets/images/service/product-2.png", sold: 1021 },
        { id: 3, zone: "service", name: "合器系列《莲》", category: "工艺大师", faction: "工艺大师", craft: "斗彩瓷", type: "文房", price: 60, license: 2400, author: "李伟教授", image: "./assets/images/service/product-3.png", sold: 887 },
        { id: 4, zone: "service", name: "合器系列《牡丹》", category: "工艺大师", faction: "工艺大师", craft: "粉彩瓷", type: "文房", price: 60, license: 400, author: "李伟教授", image: "./assets/images/service/product-4.png", sold: 760 },
        { id: 5, zone: "service", name: "青花缠枝牡丹纹胆瓶", category: "工艺大师", faction: "工艺大师", craft: "釉上彩", type: "茶杯、盖碗", price: 30, license: 4, author: "纪然", image: "./assets/images/service/product-5.png", sold: 213 },
        { id: 6, zone: "service", name: "青澜花影", category: "工艺大师", faction: "工艺大师", craft: "粉彩瓷", type: "可乐杯", price: 19, license: 400, author: "沈知微", image: "./assets/images/service/product-6.png", sold: 698 },
        { id: 7, zone: "service", name: "空山新雨", category: "工艺大师", faction: "工艺大师", craft: "釉下彩", type: "瓷瓶", price: 49, license: 200, author: "李陶", image: "./assets/images/service/product-7.png", sold: 1220 },
        { id: 8, zone: "service", name: "万花锦萃杯", category: "工艺大师", faction: "工艺大师", craft: "玲珑瓷", type: "茶杯、盖碗", price: 50, license: 221, author: "纪然", image: "./assets/images/service/product-8.png", sold: 565 },
        { id: 9, zone: "market", name: "青花瓷杯", category: "创客", faction: "创客", craft: "青花瓷", type: "瓷杯", price: 368, license: 100, author: "..", image: "./assets/images/market/product-1.png", sold: 490 },
        { id: 10, zone: "market", name: "绣球花手压杯", category: "创客", faction: "创客", craft: "青花瓷", type: "盖碗", price: 368, license: 80, author: "..", image: "./assets/images/market/product-2.png", sold: 476 },
        { id: 11, zone: "market", name: "渊", category: "创客", faction: "创客", craft: "珐琅彩", type: "瓷瓶", price: 368, license: 20, author: "..", image: "./assets/images/market/product-3.png", sold: 99 },
        { id: 12, zone: "market", name: "手压杯", category: "工艺大师", faction: "工艺大师", craft: "釉下彩", type: "瓷杯", price: 266, license: 120, author: "..", image: "./assets/images/market/product-4.png", sold: 535 },
        { id: 13, zone: "market", name: "雪松杯", category: "学院派", faction: "学院派", craft: "粉彩瓷", type: "瓷杯", price: 300, license: 300, author: "..", image: "./assets/images/market/product-5.png", sold: 610 },
        { id: 14, zone: "market", name: "粉彩绿地缠枝莲纹花口盘", category: "工艺大师", faction: "工艺大师", craft: "粉彩瓷", type: "瓷碗", price: 966, license: 35, author: "..", image: "./assets/images/market/product-6.png", sold: 305 },
        { id: 15, zone: "market", name: "粉彩缠枝莲纹盖碗", category: "学院派", faction: "学院派", craft: "釉上彩", type: "瓷瓶", price: 800, license: 60, author: "..", image: "./assets/images/market/product-7.png", sold: 401 },
        { id: 16, zone: "market", name: "蓝釉繁花", category: "创客", faction: "创客", craft: "青花瓷", type: "盖碗", price: 688, license: 108, author: "..", image: "./assets/images/market/product-8.png", sold: 288 },
        { id: 17, zone: "market", name: "素影", category: "工作室", faction: "工作室", craft: "...", type: "...", price: 400, license: 20, author: "..", image: "./assets/images/market/product-9.png", sold: 99 },
        { id: 18, zone: "market", name: "青蔓高足", category: "工作室", faction: "工作室", craft: "...", type: "...", price: 268, license: 20, author: "..", image: "./assets/images/market/product-10.png", sold: 99 },
        { id: 19, zone: "market", name: "岩韵", category: "工作室", faction: "工作室", craft: "...", type: "...", price: 1108, license: 20, author: "..", image: "./assets/images/market/product-11.png", sold: 99 },
        { id: 19, zone: "market", name: "手工粗陶杯", category: "景漂", faction: "景漂", craft: "...", type: "...", price: 298, license: 20, author: "..", image: "./assets/images/market/product-12.png", sold: 99 },
        { id: 19, zone: "market", name: "马克杯", category: "景漂", faction: "景漂", craft: "...", type: "...", price: 425, license: 20, author: "..", image: "./assets/images/market/product-13.png", sold: 99 },
        { id: 19, zone: "market", name: "新中式千里江山主题提梁壶茶具套装", category: "景漂", faction: "景漂", craft: "...", type: "...", price: 1600, license: 20, author: "..", image: "./assets/images/market/product-14.png", sold: 99 }
      ]
    };
  },
  computed: {
    currentView() {
      const hash = window.location.hash.replace("#/", "");
      if (hash === "service" || hash === "market-only" || hash === "cart" || hash === "pay" || hash === "success" || hash === "profile") return hash;
      return "market";
    },
    filteredItems() {
      const list = this.items.filter((item) => {
        if (item.zone !== "market") return false;
        const categoryHit = this.activeCategory === "所有类别" || item.category === this.activeCategory;
        const queryHit = !this.query || item.name.includes(this.query) || item.author.includes(this.query);
        const factionHit = this.filters.faction === "全部" || item.faction === this.filters.faction;
        const craftHit = this.filters.craft === "全部" || item.craft === this.filters.craft;
        const priceHit = this.hitPrice(item.price, this.filters.price);
        return categoryHit && queryHit && factionHit && craftHit && priceHit;
      });

      if (this.activeSort === "价格↑") {
        return list.sort((a, b) => a.price - b.price);
      }
      if (this.activeSort === "价格↓") {
        return list.sort((a, b) => b.price - a.price);
      }
      return list.sort((a, b) => b.sold - a.sold);
    },
    serviceItems() {
      return this.items
        .filter((item) => item.zone === "service")
        .sort((a, b) => b.sold - a.sold);
    },
    pageCount() {
      return Math.max(1, Math.ceil(this.filteredItems.length / this.pageSize));
    },
    pagedItems() {
      const start = (this.page - 1) * this.pageSize;
      return this.filteredItems.slice(start, start + this.pageSize);
    },
    cartCount() {
      return this.cart.reduce((sum, row) => sum + row.qty, 0);
    },
    cartTotal() {
      return this.cart.reduce((sum, row) => sum + row.qty * row.price, 0).toFixed(2);
    },
    heroSlides() {
      return this.heroImages;
    },
    activeHero() {
      if (!this.heroSlides.length) return null;
      return this.heroSlides[this.currentSlide % this.heroSlides.length];
    },
    sideHero() {
      if (!this.heroSlides.length) return null;
      return this.heroSlides[(this.currentSlide + 1) % this.heroSlides.length];
    },
    cartTotalNum() {
      return Number(this.cartTotal);
    },
  },
  methods: {
    detectCurrentPage() {
      const file = window.location.pathname.split("/").pop().toLowerCase();
      if (file === "cart.html") return "cart";
      if (file === "profile.html") return "profile";
      if (file === "market.html") return "market";
      if (file === "copyright-service.html") return "service";
      return "home";
    },
    loadState() {
      try {
        const raw = localStorage.getItem(this.storageKey);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        this.cart = Array.isArray(parsed.cart) ? parsed.cart : [];
        this.latestOrder = parsed.latestOrder || null;
      } catch (err) {
        this.cart = [];
        this.latestOrder = null;
      }
    },
    saveState() {
      const payload = {
        cart: this.cart,
        latestOrder: this.latestOrder
      };
      localStorage.setItem(this.storageKey, JSON.stringify(payload));
    },
    formatPrice(value) {
      return "¥ " + Number(value).toLocaleString("zh-CN");
    },
    hitPrice(price, segment) {
      if (segment === "全部") return true;
      if (segment === "0-100") return price >= 0 && price <= 100;
      if (segment === "100-300") return price > 100 && price <= 300;
      if (segment === "300-600") return price > 300 && price <= 600;
      if (segment === "600-1000") return price > 600 && price <= 1000;
      if (segment === "1000-2000") return price > 1000 && price <= 2000;
      if (segment === "2000+") return price > 2000;
      return true;
    },
    go(view) {
      window.location.hash = view === "market" ? "#/" : "#/" + view;
    },
    addToCart(item) {
      const row = this.cart.find((v) => v.id === item.id);
      if (row) {
        row.qty += 1;
      } else {
        this.cart.push({ id: item.id, name: item.name, price: item.price, image: item.image, qty: 1 });
      }
      this.saveState();
    },
    setPage(page) {
      this.page = page;
    },
    changeQty(id, diff) {
      const row = this.cart.find((v) => v.id === id);
      if (!row) return;
      row.qty += diff;
      if (row.qty <= 0) this.cart = this.cart.filter((v) => v.id !== id);
      this.saveState();
    },
    checkout() {
      if (!this.cart.length) return;
      window.location.href = "./pay.html";
    },
    openPayDialog() {
      if (!this.cart.length || this.paying) return;
      if (this.paymentMethod !== "wechat") {
        this.confirmPay();
        return;
      }
      this.showWechatQr = true;
    },
    closePayDialog() {
      this.showWechatQr = false;
    },
    async confirmPay() {
      if (!this.cart.length || this.paying) return;
      this.showWechatQr = false;
      this.paying = true;
      await new Promise((resolve) => setTimeout(resolve, 1200));
      const isSuccess = Math.random() > 0.25;
      if (!isSuccess) {
        this.paying = false;
        this.payResultStatus = "fail";
        this.payResultMessage = "支付失败，请检查网络或更换支付方式后重试。";
        this.showPayResult = true;
        return;
      }
      const now = new Date();
      this.latestOrder = {
        id: "CCJ" + now.getTime(),
        amount: this.cartTotal,
        time: now.toLocaleString("zh-CN", { hour12: false })
      };
      this.cart = [];
      this.paying = false;
      this.saveState();
      this.payResultStatus = "success";
      this.payResultMessage = "支付成功，订单已完成。";
      this.showPayResult = true;
    },
    closePayResult() {
      this.showPayResult = false;
      if (this.payResultStatus === "success") {
        this.go("success");
      }
    },
    startAutoplay() {
      this.stopAutoplay();
      this.autoTimer = setInterval(() => {
        if (!this.heroSlides.length) return;
        this.currentSlide = (this.currentSlide + 1) % this.heroSlides.length;
      }, 3200);
    },
    stopAutoplay() {
      if (this.autoTimer) {
        clearInterval(this.autoTimer);
        this.autoTimer = null;
      }
    },
    setSlide(index) {
      this.currentSlide = index;
    }
  },
  watch: {
    activeCategory() { this.page = 1; },
    query() { this.page = 1; },
    activeSort() { this.page = 1; },
    filters: {
      deep: true,
      handler() {
        this.page = 1;
      }
    },
    page() {
      if (this.page > this.pageCount) this.page = this.pageCount;
      if (this.page < 1) this.page = 1;
    }
  },
  mounted() {
    this.loadState();
    this.currentPageKey = this.detectCurrentPage();
    window.addEventListener("hashchange", () => this.$forceUpdate());
    if (!window.location.hash) this.go("market");
    this.startAutoplay();
  },
  beforeUnmount() {
    this.stopAutoplay();
  },
  template: `
    <div>
      <header class="top-header">
        <div class="top-bg"></div>
        <div class="top-row">
          <div class="logo-wrap" @click="go('market')">
            <img src="./assets/logo-site.png" alt="瓷创集图标" class="logo-image" />
            <div class="logo">瓷创集</div>
          </div>
          <nav class="top-nav">
            <a
              v-for="category in categories"
              :key="category"
              href="#"
              :class="{ active: activeCategory === category }"
              @click.prevent="activeCategory = category; go('market')"
            >{{ category }}</a>
          </nav>
          <div class="search-box">
            <input v-model.trim="query" type="text" placeholder="搜索你想要的陶瓷！" />
          </div>
          <nav class="top-quick-nav">
            <a href="./index.html" :class="{ active: currentPageKey === 'home' }">主页</a>
            <a href="./copyright-service.html" :class="{ active: currentPageKey === 'service' }">颗粒化版权服务</a>
            <a href="./market.html" :class="{ active: currentPageKey === 'market' }">好物市集</a>
            <a href="./cart.html" :class="{ active: currentPageKey === 'cart' }">购物车 <span class="badge">{{ cartCount }}</span></a>
            <a href="./profile.html" :class="{ active: currentPageKey === 'profile' }">个人中心</a>
          </nav>
        </div>
        <div class="sub-row">
          <nav class="sub-nav">
            <a
              v-for="category in categories"
              :key="'sub-' + category"
              href="#"
              :class="{ active: activeCategory === category }"
              @click.prevent="activeCategory = category"
            >{{ category }}</a>
          </nav>
          <div class="sub-right">
            <span class="chain-entry">
              <a href="./blockchain.html" class="chain-link">
                <svg viewBox="0 0 24 24" class="inline-icon"><path d="M10 7H6a4 4 0 0 0 0 8h4M14 7h4a4 4 0 0 1 0 8h-4M8 12h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
                陶瓷区块链
              </a>
            </span>
          </div>
        </div>
      </header>

      <main v-if="currentView === 'service'" class="layout">
        <section class="service-head">
          <h2>颗粒化版权服务</h2>
          <a href="#">查看全部 ></a>
        </section>

        <section class="market-main service-main">
          <div class="content market-content">
            <div class="content-head">
              <div></div>
              <div class="sort">
                <span>排序依据:</span>
                <button class="active">畅销</button>
                <span>{{ serviceItems.length }} 件商品</span>
              </div>
            </div>
            <div class="card-grid">
              <article class="product-card" v-for="item in serviceItems" :key="'service-page-' + item.id">
                <img :src="item.image" :alt="item.name" />
                <h4>{{ item.name }}</h4>
                <p>授权类别：{{ item.type }} {{ item.faction }}｜{{ item.author }}</p>
                <div class="card-bottom">
                  <strong>{{ formatPrice(item.price) }}</strong>
                  <button @click="addToCart(item)">加入购物车</button>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <main v-else-if="currentView === 'market-only'" class="layout">
        <section class="service-head market-title-second">
          <h2>好物市集</h2>
          <a href="#">查看全部 ></a>
        </section>

        <section class="market-main">
          <div class="content market-content">
            <div class="content-head">
              <div class="filter-inline-title">
                <svg viewBox="0 0 24 24" class="inline-icon"><path d="M4 6h16M6 12h12M10 18h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
                <span>筛选条件</span>
              </div>
              <div class="sort">
                <svg viewBox="0 0 24 24" class="inline-icon"><path d="M7 6h10M9 12h8M11 18h6M6 6l-2 2 2 2M4 8h8M4 14h12M4 20h16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
                <span>排序依据:</span>
                <button :class="{ active: activeSort === '畅销' }" @click="activeSort = '畅销'">畅销</button>
                <button :class="{ active: activeSort === '价格↑' }" @click="activeSort = '价格↑'">价格↑</button>
                <button :class="{ active: activeSort === '价格↓' }" @click="activeSort = '价格↓'">价格↓</button>
                <span>{{ filteredItems.length }} 件商品</span>
              </div>
            </div>

            <div class="filter-inline-block">
              <label>派系</label>
              <div class="chips">
                <button v-for="f in factions" :key="'only-f-' + f" :class="{ active: filters.faction === f }" @click="filters.faction = f">{{ f }}</button>
              </div>
            </div>
            <div class="filter-inline-block">
              <label>价格</label>
              <div class="chips">
                <button v-for="p in prices" :key="'only-p-' + p" :class="{ active: filters.price === p }" @click="filters.price = p">{{ p }}</button>
              </div>
            </div>
            <div class="filter-inline-block">
              <label>工艺</label>
              <div class="chips">
                <button v-for="c in crafts" :key="'only-c-' + c" :class="{ active: filters.craft === c }" @click="filters.craft = c">{{ c }}</button>
              </div>
            </div>

            <div class="card-grid">
              <article class="product-card" v-for="item in pagedItems" :key="'only-' + item.id">
                <img :src="item.image" :alt="item.name" />
                <h4>{{ item.name }}</h4>
                <p>授权类别：{{ item.type }} {{ item.faction }}｜{{ item.author }}</p>
                <div class="card-bottom">
                  <strong>{{ formatPrice(item.price) }}</strong>
                  <button @click="addToCart(item)">加入购物车</button>
                </div>
              </article>
            </div>

            <div class="pagination">
              <button @click="setPage(page - 1)" :disabled="page === 1">上一页</button>
              <button v-for="n in pageCount" :key="'only-page-' + n" :class="{ active: page === n }" @click="setPage(n)">{{ n }}</button>
              <button @click="setPage(page + 1)" :disabled="page === pageCount">下一页</button>
            </div>
          </div>
        </section>
      </main>

      <main v-else-if="currentView === 'market'" class="layout">
        <section class="hero-board" @mouseenter="stopAutoplay" @mouseleave="startAutoplay">
          <article class="hero-card main" v-if="activeHero">
            <img :src="activeHero.image" :alt="activeHero.name" />
          </article>
          <article class="hero-card side" v-if="sideHero">
            <img :src="sideHero.image" :alt="sideHero.name" />
          </article>
          <div class="hero-dots">
            <span
              v-for="(it, idx) in heroSlides"
              :key="'dot-' + it.id"
              :class="{ active: idx === currentSlide }"
              @click="setSlide(idx)"
            ></span>
          </div>
        </section>

        <section class="service-head">
          <h2>颗粒化版权服务</h2>
          <a href="#">查看全部 ></a>
        </section>

        <section class="market-main service-main">
          <div class="content market-content">
            <div class="content-head">
              <div class="sort">
                <span>排序依据:</span>
                <button class="active">畅销</button>
                <span>{{ serviceItems.length }} 件商品</span>
              </div>
            </div>
            <div class="card-grid">
              <article class="product-card" v-for="item in serviceItems" :key="'service-' + item.id">
                <img :src="item.image" :alt="item.name" />
                <h4>{{ item.name }}</h4>
                <p>授权类别：{{ item.type }} {{ item.faction }}｜{{ item.author }}</p>
                <div class="card-bottom">
                  <strong>{{ formatPrice(item.price) }}</strong>
                  <button @click="addToCart(item)">加入购物车</button>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section class="service-head market-title-second">
          <h2>好物市集</h2>
          <a href="#">查看全部 ></a>
        </section>

        <section class="market-main">
          <div class="content market-content">
            <div class="content-head">
              <div class="filter-inline-title">
                <svg viewBox="0 0 24 24" class="inline-icon"><path d="M4 6h16M6 12h12M10 18h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
                <span>筛选条件</span>
              </div>
              <div class="sort">
                <svg viewBox="0 0 24 24" class="inline-icon"><path d="M7 6h10M9 12h8M11 18h6M6 6l-2 2 2 2M4 8h8M4 14h12M4 20h16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
                <span>排序依据:</span>
                <button :class="{ active: activeSort === '畅销' }" @click="activeSort = '畅销'">畅销</button>
                <button :class="{ active: activeSort === '价格↑' }" @click="activeSort = '价格↑'">价格↑</button>
                <button :class="{ active: activeSort === '价格↓' }" @click="activeSort = '价格↓'">价格↓</button>
                <span>{{ filteredItems.length }} 件商品</span>
              </div>
            </div>

            <div class="filter-inline-block">
              <label>派系</label>
              <div class="chips">
                <button v-for="f in factions" :key="'inline-f-' + f" :class="{ active: filters.faction === f }" @click="filters.faction = f">{{ f }}</button>
              </div>
            </div>
            <div class="filter-inline-block">
              <label>价格</label>
              <div class="chips">
                <button v-for="p in prices" :key="'inline-p-' + p" :class="{ active: filters.price === p }" @click="filters.price = p">{{ p }}</button>
              </div>
            </div>
            <div class="filter-inline-block">
              <label>工艺</label>
              <div class="chips">
                <button v-for="c in crafts" :key="'inline-c-' + c" :class="{ active: filters.craft === c }" @click="filters.craft = c">{{ c }}</button>
              </div>
            </div>

            <div class="card-grid">
              <article class="product-card" v-for="item in pagedItems" :key="item.id">
                <img :src="item.image" :alt="item.name" />
                <h4>{{ item.name }}</h4>
                <p>授权类别：{{ item.type }} {{ item.faction }}｜{{ item.author }}</p>
                <div class="card-bottom">
                  <strong>{{ formatPrice(item.price) }}</strong>
                  <button @click="addToCart(item)">加入购物车</button>
                </div>
              </article>
            </div>

            <div class="pagination">
              <button @click="setPage(page - 1)" :disabled="page === 1">上一页</button>
              <button v-for="n in pageCount" :key="n" :class="{ active: page === n }" @click="setPage(n)">{{ n }}</button>
              <button @click="setPage(page + 1)" :disabled="page === pageCount">下一页</button>
            </div>
          </div>
        </section>
      </main>

      <main v-else-if="currentView === 'cart'" class="cart-page">
        <h2>购物车</h2>
        <p v-if="!cart.length" class="empty">购物车为空，去市集挑选喜欢的陶瓷吧。</p>
        <div v-else class="cart-list">
          <article class="cart-item" v-for="row in cart" :key="row.id">
            <img :src="row.image" :alt="row.name" />
            <div class="meta">
              <h4>{{ row.name }}</h4>
              <p>{{ formatPrice(row.price) }}</p>
            </div>
            <div class="qty">
              <button @click="changeQty(row.id, -1)">-</button>
              <span>{{ row.qty }}</span>
              <button @click="changeQty(row.id, 1)">+</button>
            </div>
          </article>
        </div>
        <footer class="cart-footer">
          <div>合计：<strong>¥ {{ cartTotal }}</strong></div>
          <div class="actions">
            <button class="ghost" @click="go('market')">继续购物</button>
            <button @click="checkout">去支付</button>
          </div>
        </footer>
      </main>

      <main v-else-if="currentView === 'pay'" class="pay-page">
        <h2>订单支付</h2>
        <div class="pay-grid">
          <section class="pay-panel">
            <h3>支付方式</h3>
            <label class="pay-option">
              <input type="radio" value="wechat" v-model="paymentMethod" />
              <span>微信支付</span>
            </label>
            <label class="pay-option">
              <input type="radio" value="alipay" v-model="paymentMethod" />
              <span>支付宝</span>
            </label>
            <label class="pay-option">
              <input type="radio" value="bank" v-model="paymentMethod" />
              <span>银行卡支付</span>
            </label>
          </section>
          <section class="pay-panel">
            <h3>订单摘要</h3>
            <p>商品数量：{{ cartCount }} 件</p>
            <p>应付总额：<strong>¥ {{ cartTotal }}</strong></p>
            <div class="actions">
              <button class="ghost" @click="go('cart')">返回购物车</button>
              <button @click="openPayDialog">{{ paying ? '支付中...' : '确认支付' }}</button>
            </div>
          </section>
        </div>

        <div class="pay-modal-mask" v-if="showWechatQr">
          <div class="pay-modal">
            <h3>微信扫码支付</h3>
            <img class="qr-image" src="./assets/images/wechat-qr.png" alt="微信支付二维码" />
            <p>请使用微信扫描二维码完成支付</p>
            <div class="actions">
              <button class="ghost" @click="closePayDialog">取消</button>
              <button @click="confirmPay">我已支付</button>
            </div>
          </div>
        </div>

        <div class="pay-modal-mask" v-if="showPayResult">
          <div class="pay-modal">
            <h3>{{ payResultStatus === 'success' ? '支付成功' : '支付失败' }}</h3>
            <p>{{ payResultMessage }}</p>
            <div class="actions">
              <button @click="closePayResult">{{ payResultStatus === 'success' ? '查看结果' : '我知道了' }}</button>
            </div>
          </div>
        </div>
      </main>

      <main v-else-if="currentView === 'profile'" class="profile-page">
        <h2>个人中心</h2>
        <div class="profile-layout">
          <aside class="profile-menu">
            <button :class="{ active: profileTab === 'orders' }" @click="profileTab = 'orders'">我的订单</button>
            <button :class="{ active: profileTab === 'address' }" @click="profileTab = 'address'">收货地址</button>
            <button :class="{ active: profileTab === 'account' }" @click="profileTab = 'account'">账户设置</button>
            <a class="menu-link-btn" href="./contact-cooperation.html">联系合作</a>
          </aside>
          <section class="profile-content" v-if="profileTab === 'orders'">
            <h3>最近订单</h3>
            <p v-if="!latestOrder" class="empty">暂无订单记录，去市集挑选商品吧。</p>
            <div v-else class="order-box">
              <p>订单号：{{ latestOrder.id }}</p>
              <p>支付金额：¥ {{ latestOrder.amount }}</p>
              <p>支付时间：{{ latestOrder.time }}</p>
              <p>状态：已完成</p>
            </div>
          </section>
          <section class="profile-content" v-else-if="profileTab === 'address'">
            <h3>收货地址</h3>
            <div class="order-box">
              <p>江西省景德镇市珠山区莲花塘胜利路1号</p>
              <p>联系人：李文悦 13800001111</p>
            </div>
          </section>
          <section class="profile-content" v-else>
            <h3>账户设置</h3>
            <div class="order-box">
              <p>会员等级：银牌会员</p>
              <p>账户邮箱：jdzmtb@163.com</p>
              <p>积分：1280</p>
            </div>
          </section>
        </div>
      </main>

      <main v-else class="pay-success">
        <div class="icon">✓</div>
        <h2>支付成功</h2>
        <p>订单已完成，数字版权已进入你的账户。</p>
        <div class="order-box" v-if="latestOrder">
          <p>订单号：{{ latestOrder.id }}</p>
          <p>支付金额：¥ {{ latestOrder.amount }}</p>
          <p>支付时间：{{ latestOrder.time }}</p>
        </div>
        <button @click="go('market')">返回市集</button>
      </main>
    </div>
  `
}).mount("#app");
