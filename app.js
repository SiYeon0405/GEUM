const PRODUCTS = [
  {
    id: "persimmon-leaf",
    type: "single",
    category: "SINGLE ORIGIN",
    name: "산들 감잎",
    english: "PERSIMMON LEAF",
    price: 16000,
    flavor: "담백한 풀 향, 가벼운 끝맛",
    tags: ["담백한", "초록향"],
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=84",
    alt: "투명한 잔에 담긴 따뜻한 차",
    contents: "감잎 단일 원료 예시",
    origin: "금산 원료 예시 · 산지 확인 중",
    harvest: "수확 시기 확인 후 공개",
    brew: "물 200ml · 90°C · 2분부터 취향에 맞게",
    description: "맑고 담백한 잎차를 떠올리며 기획한 싱글 오리진 시안입니다. 실제 원료와 산지 정보는 확인 후 안내합니다.",
    badge: "SINGLE ORIGIN",
  },
  {
    id: "evening-warmth",
    type: "blend",
    category: "SIGNATURE BLEND",
    name: "저녁의 온기",
    english: "EVENING WARMTH",
    price: 18000,
    flavor: "포근한 단맛, 은은한 향신료",
    tags: ["포근한", "달큰한"],
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=84",
    alt: "차와 찻잎을 차분하게 담은 정물 사진",
    contents: "대추 · 생강 블렌드 예시",
    origin: "금산 원료 예시 · 산지 확인 중",
    harvest: "수확 시기 확인 후 공개",
    brew: "물 200ml · 95°C · 3분부터 취향에 맞게",
    description: "익숙한 과일의 편안한 인상을 담아 기획한 블렌딩 시안입니다. 원료 배합과 실제 풍미는 개발 과정에서 검토합니다.",
    badge: "HOUSE BLEND",
  },
  {
    id: "red-season",
    type: "seasonal",
    category: "SEASONAL EDITION",
    name: "붉은 계절",
    english: "RED SEASON",
    price: 21000,
    flavor: "산뜻한 과실 향, 또렷한 여운",
    tags: ["산뜻한", "새콤한"],
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=84",
    alt: "붉은빛 차가 담긴 유리잔",
    contents: "오미자 · 사과 블렌드 예시",
    origin: "금산 원료 예시 · 산지 확인 중",
    harvest: "수확 시기 확인 후 공개",
    brew: "물 200ml · 90°C · 2분부터 취향에 맞게",
    description: "새콤한 과실 향의 계절감을 상상해 만든 시즌 에디션 시안입니다. 상품 정보는 검증된 원료로 확정한 뒤 공개합니다.",
    badge: "SEASONAL",
  },
  {
    id: "season-drawer",
    type: "set",
    category: "TASTING SET",
    name: "계절의 서랍",
    english: "A LITTLE OF EVERYTHING",
    price: 29000,
    flavor: "세 가지 잎을 조금씩, 나의 취향 찾기",
    tags: ["처음 만나는", "3종 구성"],
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=84",
    alt: "나무 테이블 위 차 도구와 찻잔",
    contents: "싱글 오리진 · 블렌드 · 시즌 차 시음 구성 예시",
    origin: "각 구성의 원산지 확인 후 공개",
    harvest: "구성별 수확 시기 확인 후 공개",
    brew: "각 잎차 카드의 추천 우리는 법을 참고해 주세요.",
    description: "한 가지를 고르기 어려운 날을 위한 3종 샘플러 기획안입니다. 실제 구성은 계절과 원료 수급에 따라 달라질 수 있습니다.",
    badge: "TASTING SET",
  },
];

const EVENTS = [
  {
    id: "geumsan-first-impression",
    title: "금산, 한 잔의 첫인상",
    date: "2027. 01. 16",
    day: "SAT",
    time: "14:00",
    place: "금산 · 장소 안내 예정",
    duration: "90분",
    fee: 15000,
    capacity: 8,
  },
];

const STORAGE = {
  cart: "tea-cart-v1",
  orders: "tea-orders-v1",
  bookings: "tea-bookings-v1",
  recipes: "tea-recipes-v1",
  reviews: "tea-lab-reviews-v1",
  saved: "tea-saved-v1",
};

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const saveStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast("브라우저에 기록을 저장하지 못했어요.");
  }
};

const state = {
  cart: readStorage(STORAGE.cart, []),
  orders: readStorage(STORAGE.orders, []),
  bookings: readStorage(STORAGE.bookings, []),
  recipes: readStorage(STORAGE.recipes, []),
  reviews: readStorage(STORAGE.reviews, []),
  saved: readStorage(STORAGE.saved, []),
};

const productGrid = document.querySelector("#productGrid");
const modalBackdrop = document.querySelector("#modalBackdrop");
const modalPanel = document.querySelector("#modalPanel");
const modalContent = document.querySelector("#modalContent");
const toastRegion = document.querySelector("#toastRegion");
let activeFilter = "all";
let activePackage = "FOR ME";
let selectedMood = "soft";
let recommendedProduct = null;
let activeProfileTab = "orders";
let previousFocus = null;
let toastTimer;

const formatPrice = (price) => `₩${new Intl.NumberFormat("ko-KR").format(price)}`;
const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#039;",
}[character]));
const getProduct = (id) => PRODUCTS.find((product) => product.id === id);
const getEvent = (id) => EVENTS.find((event) => event.id === id);

function showToast(message) {
  toastRegion.innerHTML = `<div class="toast">${escapeHTML(message)}</div>`;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastRegion.innerHTML = "";
  }, 2600);
}

function openModal(content, focusSelector) {
  previousFocus = document.activeElement;
  modalContent.innerHTML = content;
  modalBackdrop.classList.add("is-open");
  modalBackdrop.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => {
    const focusTarget = focusSelector ? modalContent.querySelector(focusSelector) : modalPanel;
    focusTarget?.focus?.();
  });
}

function closeModal() {
  modalBackdrop.classList.remove("is-open");
  modalBackdrop.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
}

function updateBagCount() {
  const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector("#bagCount").textContent = count;
  document.querySelector("#cartOpen").setAttribute("aria-label", `장바구니 열기, ${count}개 상품`);
}

function renderProducts(filter = activeFilter) {
  activeFilter = filter;
  const products = filter === "all" ? PRODUCTS : PRODUCTS.filter((product) => product.type === filter);
  productGrid.innerHTML = products.map((product, index) => `
    <article class="product-card" style="animation-delay:${index * 45}ms">
      <button class="product-photo-wrap" data-action="detail" data-id="${product.id}" aria-label="${product.name} 상세 보기">
        <img class="product-photo" src="${product.image}" alt="${product.alt}" loading="lazy" />
        <span class="product-badge">${product.badge}</span>
      </button>
      <button class="product-heart ${state.saved.includes(product.id) ? "is-saved" : ""}" data-action="save" data-id="${product.id}" aria-label="${product.name} ${state.saved.includes(product.id) ? "찜 해제" : "찜하기"}" aria-pressed="${state.saved.includes(product.id)}">${state.saved.includes(product.id) ? "♥" : "♡"}</button>
      <div class="product-info">
        <div class="product-topline"><span>${product.category}</span><span class="origin-mark">GEUMSAN EDITION</span></div>
        <div class="product-name-row"><h3 class="product-name" role="button" tabindex="0" data-action="detail" data-id="${product.id}">${product.name}</h3><span class="product-price">${formatPrice(product.price)}</span></div>
        <p class="product-flavor">${product.flavor}</p>
        <div class="product-card-bottom">
          <div class="taste-tags">${product.tags.map((tag) => `<span class="taste-tag">${tag}</span>`).join("")}</div>
          <button class="add-mini" data-action="add" data-id="${product.id}" aria-label="${product.name} 장바구니에 담기">담기 <svg><use href="#icon-arrow-up-right"></use></svg></button>
        </div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".filter-chip").forEach((button) => {
    const selected = button.dataset.filter === activeFilter;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function openProduct(productId) {
  const product = getProduct(productId);
  if (!product) return;
  activePackage = "FOR ME";
  openModal(`
    <div class="modal-product">
      <img class="modal-product-image" src="${product.image}" alt="${product.alt}" />
      <div class="modal-product-copy">
        <p class="modal-eyebrow">${product.category} · ${product.english}</p>
        <h2 class="modal-title" id="modalTitle">${product.name}</h2>
        <p class="modal-product-price">${formatPrice(product.price)}</p>
        <p class="modal-product-desc">${product.description}</p>
        <div class="modal-detail-list">
          <div class="modal-detail-row"><span>원료</span><span>${product.contents}</span></div>
          <div class="modal-detail-row"><span>산지</span><span>${product.origin}</span></div>
          <div class="modal-detail-row"><span>수확</span><span>${product.harvest}</span></div>
          <div class="modal-detail-row"><span>우리기</span><span>${product.brew}</span></div>
        </div>
        <span class="field-label">PACKAGE</span>
        <div class="package-picker" role="group" aria-label="패키지 선택">
          <button class="package-choice is-selected" data-action="package" data-package="FOR ME" aria-pressed="true">FOR ME</button>
          <button class="package-choice" data-action="package" data-package="FOR YOU" aria-pressed="false">FOR YOU</button>
          <button class="package-choice" data-action="package" data-package="FOR US" aria-pressed="false">FOR US</button>
        </div>
        <button class="modal-primary modal-product-add" data-action="modal-add" data-id="${product.id}">장바구니에 담기 <svg><use href="#icon-arrow"></use></svg></button>
      </div>
    </div>
    <p class="modal-note">* 상품·가격·원료·우리는 법은 화면 시연을 위한 예시입니다. 실제 판매 정보가 아닙니다.</p>
  `);
}

function addToCart(productId, packageType = "FOR ME") {
  const product = getProduct(productId);
  if (!product) return;
  const existing = state.cart.find((item) => item.productId === productId && item.packageType === packageType);
  if (existing) existing.quantity += 1;
  else state.cart.push({ productId, packageType, quantity: 1 });
  saveStorage(STORAGE.cart, state.cart);
  updateBagCount();
  showToast(`${product.name}을(를) 장바구니에 담았어요.`);
}

function renderCart() {
  if (!state.cart.length) {
    modalContent.innerHTML = `
      <p class="modal-eyebrow">YOUR BAG</p><h2 class="modal-title" id="modalTitle">아직 찻잎이 없어요.</h2>
      <div class="empty-state"><span class="empty-symbol"><svg><use href="#icon-bag"></use></svg></span><h3>첫 잔을 골라볼까요?</h3><p>나의 취향을 떠올리며 차를 둘러보세요.</p><a href="#shop" data-action="close-and-shop">차 구경하기 <svg><use href="#icon-arrow"></use></svg></a></div>
      <p class="modal-note">* 시연 주문은 실제 결제·배송으로 이어지지 않습니다.</p>
    `;
    return;
  }
  const total = state.cart.reduce((sum, item) => sum + (getProduct(item.productId)?.price || 0) * item.quantity, 0);
  modalContent.innerHTML = `
    <p class="modal-eyebrow">YOUR BAG · ${state.cart.reduce((sum, item) => sum + item.quantity, 0)} ITEMS</p>
    <h2 class="modal-title" id="modalTitle">오늘의 차를 담았어요.</h2>
    <div class="cart-list">${state.cart.map((item) => {
      const product = getProduct(item.productId);
      if (!product) return "";
      return `<div class="cart-row">
        <img src="${product.image}" alt="${product.alt}" />
        <div><p class="cart-row-title">${product.name}</p><p class="cart-row-meta">${item.packageType} · ${product.category}</p><p class="cart-row-price">${formatPrice(product.price)}</p></div>
        <div class="cart-row-actions"><div class="quantity-control"><button data-action="quantity" data-direction="down" data-id="${item.productId}" data-package="${item.packageType}" aria-label="수량 줄이기">−</button><span>${item.quantity}</span><button data-action="quantity" data-direction="up" data-id="${item.productId}" data-package="${item.packageType}" aria-label="수량 늘리기">+</button></div><button class="remove-link" data-action="remove" data-id="${item.productId}" data-package="${item.packageType}">삭제</button></div>
      </div>`;
    }).join("")}</div>
    <div class="cart-total"><span>시연 주문 합계</span><strong>${formatPrice(total)}</strong></div>
    <button class="modal-primary" data-action="checkout">주문 흐름 체험하기 <svg><use href="#icon-arrow"></use></svg></button>
    <p class="modal-note">실제 결제·배송은 진행되지 않아요. 시연을 위해 주문 내역만 이 브라우저에 저장합니다.</p>
  `;
}

function openCart() {
  openModal(`<div class="modal-content-placeholder"></div>`);
  renderCart();
}

function completeDemoOrder() {
  if (!state.cart.length) return;
  const items = state.cart.map((item) => {
    const product = getProduct(item.productId);
    return { productId: item.productId, name: product?.name || "상품", packageType: item.packageType, quantity: item.quantity, price: product?.price || 0 };
  });
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = {
    id: `TEA-${Date.now().toString().slice(-6)}`,
    createdAt: new Date().toISOString(),
    items,
    total,
  };
  state.orders.unshift(order);
  state.cart = [];
  saveStorage(STORAGE.orders, state.orders);
  saveStorage(STORAGE.cart, state.cart);
  updateBagCount();
  openModal(`
    <div class="order-success">
      <span class="success-icon"><svg><use href="#icon-check"></use></svg></span>
      <p class="modal-eyebrow">DEMO ORDER · ${escapeHTML(order.id)}</p>
      <h3 id="modalTitle">주문 흐름을 완료했어요.</h3>
      <p>${items.map((item) => `${escapeHTML(item.name)} ${item.quantity}개`).join(" · ")}<br />합계 ${formatPrice(total)} · 실제 결제나 배송은 진행되지 않았습니다.</p>
      <button class="modal-primary" data-action="open-account">MY PAGE에서 주문 확인하기 <svg><use href="#icon-arrow"></use></svg></button>
    </div>
  `);
}

function openSearch() {
  openModal(`
    <p class="modal-eyebrow">FIND YOUR TEA</p>
    <h2 class="modal-title" id="modalTitle">어떤 차를 찾으세요?</h2>
    <form class="search-form" id="searchForm" role="search"><label class="visually-hidden" for="searchInput">상품 검색어</label><input id="searchInput" type="search" placeholder="차 이름이나 풍미를 검색해 보세요" autocomplete="off" /><button aria-label="검색"><svg><use href="#icon-search"></use></svg></button></form>
    <div class="search-results" id="searchResults"></div>
    <p class="modal-note">상품 정보는 실제 판매 전 확인이 필요한 시연용 예시입니다.</p>
  `, "#searchInput");
  renderSearchResults("");
}

function renderSearchResults(query) {
  const target = document.querySelector("#searchResults");
  if (!target) return;
  const normalizedQuery = query.trim().toLowerCase();
  const found = PRODUCTS.filter((product) => [product.name, product.english, product.category, product.flavor, product.contents].join(" ").toLowerCase().includes(normalizedQuery));
  if (!found.length) {
    target.innerHTML = `<div class="empty-state"><h3>찾는 차가 아직 없어요.</h3><p>다른 이름이나 풍미로 검색해 주세요.</p></div>`;
    return;
  }
  target.innerHTML = found.map((product) => `<button class="search-result" data-action="search-product" data-id="${product.id}"><img src="${product.image}" alt="" /><span><strong>${product.name}</strong><small>${product.flavor}</small></span><span>${formatPrice(product.price)}</span></button>`).join("");
}

function getEventAvailability(event) {
  const booked = state.bookings.filter((booking) => booking.eventId === event.id).reduce((sum, booking) => sum + booking.seats, 0);
  return Math.max(0, event.capacity - booked);
}

function updateEventCapacity() {
  const event = EVENTS[0];
  const target = document.querySelector("#eventCapacity");
  if (!target || !event) return;
  const available = getEventAvailability(event);
  target.textContent = available > 0 ? `예약 가능 · ${available}석` : "모집 마감";
  target.classList.toggle("is-full", available === 0);
}

function openBooking(eventId = EVENTS[0].id) {
  const event = getEvent(eventId);
  if (!event) return;
  const existing = state.bookings.find((booking) => booking.eventId === event.id);
  const available = getEventAvailability(event);
  if (existing) {
    openModal(`
      <p class="modal-eyebrow">TEA CLUB · YOUR RESERVATION</p><h2 class="modal-title" id="modalTitle">이미 예약한 모임이에요.</h2>
      <p class="modal-subtitle">${escapeHTML(event.date)} · ${escapeHTML(event.time)} · ${escapeHTML(event.title)}</p>
      <div class="booking-summary">예약자 ${escapeHTML(existing.name)} · ${existing.seats}명<br />예약 상태: ${existing.attended ? "참여 완료" : "예약 완료"}</div>
      <button class="modal-primary" data-action="open-account" data-tab="bookings">MY PAGE에서 예약 확인하기 <svg><use href="#icon-arrow"></use></svg></button>
      <p class="modal-note">이 브라우저의 시연 예약입니다. 실제 다도회가 예약된 것은 아닙니다.</p>
    `);
    return;
  }
  if (available <= 0) {
    openModal(`<p class="modal-eyebrow">TEA CLUB</p><h2 class="modal-title" id="modalTitle">모집이 마감되었어요.</h2><p class="modal-subtitle">다음 티 테이블 소식을 기다려 주세요.</p><p class="modal-note">시연 예약은 이 브라우저 안에서만 집계됩니다.</p>`);
    return;
  }
  const options = Array.from({ length: Math.min(4, available) }, (_, index) => `<option value="${index + 1}">${index + 1}명</option>`).join("");
  openModal(`
    <p class="modal-eyebrow">TEA CLUB · RESERVATION</p>
    <h2 class="modal-title" id="modalTitle">차 한 잔, 함께 예약할까요?</h2>
    <p class="modal-subtitle">${escapeHTML(event.title)} · ${escapeHTML(event.date)} (${escapeHTML(event.day)}) ${escapeHTML(event.time)}</p>
    <form id="bookingForm">
      <div class="form-grid">
        <div class="field"><label for="bookingName">예약자 이름 또는 별명</label><input id="bookingName" name="name" maxlength="24" placeholder="예: 차를 좋아하는 사람" required /></div>
        <div class="field"><label for="bookingSeats">예약 인원</label><select id="bookingSeats" name="seats">${options}</select></div>
      </div>
      <div class="booking-summary">장소: ${escapeHTML(event.place)}<br />참가비: ${formatPrice(event.fee)} (시연용) · 남은 자리 ${available}석</div>
      <button class="modal-primary" type="submit">시연 예약 완료하기 <svg><use href="#icon-arrow"></use></svg></button>
    </form>
    <p class="modal-note">※ 실제 예약이나 결제가 아닙니다. 입력한 별명과 예약 내역은 현재 브라우저에만 저장됩니다.</p>
  `, "#bookingName");
}

function submitBooking(form) {
  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const seats = Number(formData.get("seats") || 1);
  const eventId = EVENTS[0].id;
  const event = getEvent(eventId);
  if (!name || !event) return;
  if (state.bookings.some((booking) => booking.eventId === eventId)) {
    showToast("이미 이 모임의 예약이 있어요.");
    openBooking(eventId);
    return;
  }
  if (seats > getEventAvailability(event)) {
    showToast("남은 자리 수를 확인하고 다시 선택해 주세요.");
    openBooking(eventId);
    return;
  }
  state.bookings.unshift({
    id: `BOOK-${Date.now().toString().slice(-6)}`,
    eventId,
    name,
    seats,
    createdAt: new Date().toISOString(),
    attended: false,
    reviewed: false,
  });
  saveStorage(STORAGE.bookings, state.bookings);
  updateEventCapacity();
  openModal(`
    <div class="order-success">
      <span class="success-icon"><svg><use href="#icon-check"></use></svg></span>
      <p class="modal-eyebrow">TEA CLUB · DEMO RESERVATION</p>
      <h3 id="modalTitle">티 테이블에 자리를 마련했어요.</h3>
      <p>${escapeHTML(name)}님, ${event.date} ${event.time} · ${seats}명<br />예약 흐름이 완료됐습니다. 실제 모임 예약은 아닙니다.</p>
      <button class="modal-primary" data-action="open-account" data-tab="bookings">MY PAGE에서 예약 확인하기 <svg><use href="#icon-arrow"></use></svg></button>
    </div>
  `);
}

function openAccount(tab = "orders") {
  activeProfileTab = tab;
  openModal(`<div class="modal-content-placeholder"></div>`);
  renderAccount(tab);
}

function renderAccount(tab = activeProfileTab) {
  activeProfileTab = tab;
  const tabs = [
    ["orders", "주문 내역"],
    ["bookings", "모임 예약"],
    ["recipes", "저장한 취향"],
  ];
  const body = tab === "orders" ? renderOrderList() : tab === "bookings" ? renderBookingList() : renderRecipeList();
  modalContent.innerHTML = `
    <p class="modal-eyebrow">YOUR TEA JOURNAL</p><h2 class="modal-title" id="modalTitle">마이 페이지</h2>
    <div class="profile-tabs" role="tablist" aria-label="마이 페이지 메뉴">${tabs.map(([id, title]) => `<button class="profile-tab ${tab === id ? "is-active" : ""}" role="tab" aria-selected="${tab === id}" data-action="profile-tab" data-tab="${id}">${title}</button>`).join("")}</div>
    <div class="profile-list">${body}</div>
    <p class="modal-note">기록은 이 브라우저에 저장된 시연용 데이터입니다. 실제 주문·예약 정보가 아닙니다.</p>
  `;
}

function renderOrderList() {
  if (!state.orders.length) return `<div class="empty-state"><span class="empty-symbol"><svg><use href="#icon-bag"></use></svg></span><h3>아직 주문 기록이 없어요.</h3><p>마음에 드는 차를 골라 주문 흐름을 체험해 보세요.</p><a href="#shop" data-action="close-and-shop">차 둘러보기 <svg><use href="#icon-arrow"></use></svg></a></div>`;
  return state.orders.map((order) => `
    <article class="profile-item"><div class="profile-item-main"><h3>${escapeHTML(order.id)} · ${new Date(order.createdAt).toLocaleDateString("ko-KR")}</h3><p>${order.items.map((item) => `${escapeHTML(item.name)} ${item.quantity}개 · ${escapeHTML(item.packageType)}`).join("<br />")}</p></div><div class="profile-item-actions"><span class="profile-badge">시연 주문</span><strong>${formatPrice(order.total)}</strong></div></article>
  `).join("");
}

function renderBookingList() {
  if (!state.bookings.length) return `<div class="empty-state"><span class="empty-symbol"><svg><use href="#icon-leaf"></use></svg></span><h3>아직 예약한 모임이 없어요.</h3><p>차 한 잔을 핑계로 새로운 사람들과 만나보세요.</p><a href="#tea-club" data-action="close-and-club">TEA CLUB 둘러보기 <svg><use href="#icon-arrow"></use></svg></a></div>`;
  return state.bookings.map((booking) => {
    const event = getEvent(booking.eventId);
    if (!event) return "";
    const review = state.reviews.find((item) => item.bookingId === booking.id);
    return `<article class="profile-item"><div class="profile-item-main"><h3>${escapeHTML(event.title)}</h3><p>${escapeHTML(event.date)} · ${escapeHTML(event.time)} · ${booking.seats}명<br />예약자 ${escapeHTML(booking.name)}</p></div><div class="profile-item-actions"><span class="profile-badge">${booking.attended ? "참여 완료" : "예약 완료"}</span>${!booking.attended ? `<button data-action="mark-attended" data-id="${booking.id}">참여 확인 (시연)</button>` : review ? `<button disabled>평가 제출 완료</button>` : `<button data-action="open-review" data-id="${booking.id}">TEA LAB 평가하기</button>`}</div></article>`;
  }).join("");
}

function renderRecipeList() {
  if (!state.recipes.length) return `<div class="empty-state"><span class="empty-symbol"><svg><use href="#icon-leaf"></use></svg></span><h3>아직 저장한 취향이 없어요.</h3><p>간단한 취향 질문으로 나에게 맞는 블렌드를 찾아보세요.</p><a href="#blend" data-action="close-and-blend">취향 찾기 <svg><use href="#icon-arrow"></use></svg></a></div>`;
  return state.recipes.map((recipe) => {
    const product = getProduct(recipe.productId);
    if (!product) return "";
    return `<article class="profile-item"><div class="profile-item-main"><h3>${escapeHTML(product.name)} · ${escapeHTML(recipe.label)}</h3><p>${new Date(recipe.createdAt).toLocaleDateString("ko-KR")} 저장 · ${escapeHTML(product.flavor)}</p></div><div class="profile-item-actions"><button data-action="recipe-product" data-id="${product.id}">차 보기</button></div></article>`;
  }).join("");
}

function setMood(mood) {
  selectedMood = mood;
  document.querySelectorAll(".mood-option").forEach((button) => {
    const selected = button.dataset.mood === mood;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function getMoodRecommendation(mood) {
  const recommendations = {
    soft: { productId: "evening-warmth", label: "포근한 한 잔" },
    bright: { productId: "red-season", label: "산뜻한 한 잔" },
    green: { productId: "persimmon-leaf", label: "싱그러운 한 잔" },
    curious: { productId: "season-drawer", label: "새로운 취향 찾기" },
  };
  return recommendations[mood] || recommendations.curious;
}

function showBlendResult() {
  const recommendation = getMoodRecommendation(selectedMood);
  recommendedProduct = getProduct(recommendation.productId);
  const blendQuestion = document.querySelector("#blendQuestion");
  const blendResult = document.querySelector("#blendResult");
  if (!blendQuestion || !blendResult || !recommendedProduct) return;
  blendQuestion.hidden = true;
  blendResult.hidden = false;
  blendResult.innerHTML = `
    <p class="blend-result-intro">오늘의 취향에 가까운 첫 번째 제안</p>
    <div class="blend-result-card"><img src="${recommendedProduct.image}" alt="${recommendedProduct.alt}" /><div><span>${recommendedProduct.category}</span><h3>${recommendedProduct.name}</h3><p>${recommendedProduct.flavor}</p></div></div>
    <div class="blend-result-actions"><button data-action="blend-add" data-id="${recommendedProduct.id}">이 차 장바구니에 담기</button><button data-action="blend-save" data-id="${recommendedProduct.id}">취향 기록 저장</button><button data-action="blend-reset">다시 고르기</button></div>
  `;
  document.querySelector(".step-indicator").innerHTML = "02 <i></i> 02";
}

function resetBlendTool() {
  const blendQuestion = document.querySelector("#blendQuestion");
  const blendResult = document.querySelector("#blendResult");
  if (!blendQuestion || !blendResult) return;
  blendQuestion.hidden = false;
  blendResult.hidden = true;
  document.querySelector(".step-indicator").innerHTML = "01 <i></i> 02";
}

function saveBlendRecipe(productId) {
  const recommendation = getMoodRecommendation(selectedMood);
  const duplicate = state.recipes.some((recipe) => recipe.productId === productId && recipe.mood === selectedMood);
  if (duplicate) {
    showToast("이미 저장한 취향이에요.");
    return;
  }
  state.recipes.unshift({ productId, mood: selectedMood, label: recommendation.label, createdAt: new Date().toISOString() });
  saveStorage(STORAGE.recipes, state.recipes);
  showToast("나의 취향 기록에 저장했어요.");
}

function toggleSaved(productId) {
  if (state.saved.includes(productId)) {
    state.saved = state.saved.filter((id) => id !== productId);
    showToast("찜 목록에서 뺐어요.");
  } else {
    state.saved.push(productId);
    showToast("마음에 든 차로 저장했어요.");
  }
  saveStorage(STORAGE.saved, state.saved);
  renderProducts();
}

function openReview(bookingId) {
  const booking = state.bookings.find((item) => item.id === bookingId);
  const event = booking && getEvent(booking.eventId);
  if (!booking || !event) {
    showToast("다도회 예약 내역을 먼저 확인해 주세요.");
    return;
  }
  if (!booking.attended) {
    openModal(`<p class="modal-eyebrow">TEA LAB · PARTICIPANT ONLY</p><h2 class="modal-title" id="modalTitle">참여 후 평가를 남길 수 있어요.</h2><p class="modal-subtitle">MY PAGE의 모임 예약에서 ‘참여 확인 (시연)’을 누른 뒤 평가를 시작해 주세요.</p><button class="modal-primary" data-action="open-account" data-tab="bookings">예약 내역으로 이동하기 <svg><use href="#icon-arrow"></use></svg></button>`);
    return;
  }
  if (state.reviews.some((review) => review.bookingId === booking.id)) {
    showToast("이 시제품 평가는 이미 제출했어요.");
    openAccount("bookings");
    return;
  }
  const ratingFields = [
    ["taste", "맛"],
    ["aroma", "향"],
    ["bitterness", "쓴맛"],
    ["acidity", "산미"],
    ["satisfaction", "전반 만족도"],
  ];
  openModal(`
    <p class="modal-eyebrow">TEA LAB · PROTOTYPE 02</p>
    <h2 class="modal-title" id="modalTitle">첫인상을 들려주세요.</h2>
    <p class="modal-subtitle">시제품 02 · ${escapeHTML(event.title)} 참여 기록과 연결됩니다.</p>
    <form id="reviewForm">
      <div class="rating-list">${ratingFields.map(([field, label]) => `<div class="rating-row"><span>${label}</span><div class="rating-buttons" role="group" aria-label="${label} 점수">${[1,2,3,4,5].map((score) => `<button type="button" data-action="rating" data-field="${field}" data-score="${score}" aria-label="${label} ${score}점" aria-pressed="false">${score}</button>`).join("")}</div></div>`).join("")}</div>
      <input type="hidden" name="taste" /><input type="hidden" name="aroma" /><input type="hidden" name="bitterness" /><input type="hidden" name="acidity" /><input type="hidden" name="satisfaction" />
      <div class="field full"><span class="field-label">가격은 적절하다고 느끼셨나요?</span><div class="radio-options"><label class="radio-pill"><input type="radio" name="priceFit" value="적절해요" required /><span>적절해요</span></label><label class="radio-pill"><input type="radio" name="priceFit" value="조금 높아요" /><span>조금 높아요</span></label><label class="radio-pill"><input type="radio" name="priceFit" value="높아요" /><span>높아요</span></label></div></div>
      <div class="field full" style="margin-top:14px"><span class="field-label">정식 출시되면 구매하고 싶으신가요?</span><div class="radio-options"><label class="radio-pill"><input type="radio" name="buyIntent" value="구매하고 싶어요" required /><span>구매하고 싶어요</span></label><label class="radio-pill"><input type="radio" name="buyIntent" value="더 고민해 볼래요" /><span>더 고민해 볼래요</span></label><label class="radio-pill"><input type="radio" name="buyIntent" value="아직은 아니에요" /><span>아직은 아니에요</span></label></div></div>
      <div class="field full" style="margin-top:14px"><label for="reviewComment">마음에 든 점 또는 바라는 점</label><textarea id="reviewComment" name="comment" maxlength="500" placeholder="맛, 향, 쓴맛이나 산미에 대한 느낌을 자유롭게 적어주세요."></textarea></div>
      <button class="modal-primary" type="submit">시음 평가 제출하기 <svg><use href="#icon-arrow"></use></svg></button>
    </form>
    <p class="modal-note">평가는 브라우저에만 저장되는 시연 데이터입니다. 원료 안전성이나 식품 적합성을 판단하는 기능은 아닙니다.</p>
  `);
}

function submitReview(form) {
  const formData = new FormData(form);
  const booking = state.bookings.find((item) => item.attended && !state.reviews.some((review) => review.bookingId === item.id));
  const ratingFields = ["taste", "aroma", "bitterness", "acidity", "satisfaction"];
  const ratings = Object.fromEntries(ratingFields.map((field) => [field, Number(formData.get(field))]));
  if (!booking || ratingFields.some((field) => !ratings[field])) {
    showToast("맛·향·쓴맛·산미·만족도 점수를 모두 골라주세요.");
    return;
  }
  const review = {
    id: `LAB-${Date.now().toString().slice(-6)}`,
    bookingId: booking.id,
    productVersion: "prototype-02",
    ratings,
    priceFit: String(formData.get("priceFit") || ""),
    buyIntent: String(formData.get("buyIntent") || ""),
    comment: String(formData.get("comment") || "").trim(),
    createdAt: new Date().toISOString(),
  };
  if (!review.priceFit || !review.buyIntent) {
    showToast("가격 적절성과 구매 의향을 선택해 주세요.");
    return;
  }
  state.reviews.unshift(review);
  booking.reviewed = true;
  saveStorage(STORAGE.reviews, state.reviews);
  saveStorage(STORAGE.bookings, state.bookings);
  openModal(`
    <div class="order-success"><span class="success-icon"><svg><use href="#icon-check"></use></svg></span><p class="modal-eyebrow">TEA LAB · THANK YOU</p><h3 id="modalTitle">다음 차에 취향을 보태주셨어요.</h3><p>시음 평가는 시제품 02의 개선 참고 데이터로 기록됐습니다. 실제 AI 분석이나 상품 변경은 진행되지 않습니다.</p><button class="modal-primary" data-action="open-account" data-tab="bookings">평가 기록 확인하기 <svg><use href="#icon-arrow"></use></svg></button></div>
  `);
}

productGrid.addEventListener("click", (event) => {
  const actionElement = event.target.closest("[data-action]");
  if (!actionElement) return;
  const { action, id } = actionElement.dataset;
  if (action === "detail") openProduct(id);
  if (action === "add") addToCart(id);
  if (action === "save") toggleSaved(id);
});

productGrid.addEventListener("keydown", (event) => {
  const target = event.target.closest('[data-action="detail"][role="button"]');
  if (target && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openProduct(target.dataset.id);
  }
});

document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => renderProducts(button.dataset.filter));
});

document.querySelector("#searchOpen").addEventListener("click", openSearch);
document.querySelector("#cartOpen").addEventListener("click", openCart);
document.querySelector("#mypageOpen").addEventListener("click", () => openAccount());
document.querySelector("#mobileMypageOpen").addEventListener("click", () => {
  document.querySelector("#mobileNav").hidden = true;
  document.querySelector("#mobileMenuToggle").setAttribute("aria-expanded", "false");
  openAccount();
});
document.querySelector("#eventBookOpen").addEventListener("click", () => openBooking());
document.querySelector("#blendSubmit").addEventListener("click", showBlendResult);
document.querySelector("#announcementClose").addEventListener("click", () => {
  document.querySelector("#announcement").remove();
});

document.querySelectorAll(".mood-option").forEach((button) => {
  button.addEventListener("click", () => setMood(button.dataset.mood));
});

document.querySelector("#mobileMenuToggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const nav = document.querySelector("#mobileNav");
  const isExpanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isExpanded));
  button.setAttribute("aria-label", isExpanded ? "메뉴 열기" : "메뉴 닫기");
  nav.hidden = isExpanded;
});

document.querySelectorAll("#mobileNav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#mobileNav").hidden = true;
    document.querySelector("#mobileMenuToggle").setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll("[data-ingredient-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    renderProducts(link.dataset.ingredientFilter);
  });
});

document.querySelector("#blendTool").addEventListener("click", (event) => {
  const actionElement = event.target.closest("[data-action]");
  if (!actionElement) return;
  const { action, id } = actionElement.dataset;
  if (action === "blend-add") addToCart(id);
  if (action === "blend-save") saveBlendRecipe(id);
  if (action === "blend-reset") resetBlendTool();
});

modalContent.addEventListener("click", (event) => {
  const actionElement = event.target.closest("[data-action]");
  if (!actionElement) return;
  const { action, id, direction, package: packageType, tab, field, score } = actionElement.dataset;
  if (action === "package") {
    activePackage = packageType;
    modalContent.querySelectorAll(".package-choice").forEach((button) => {
      const selected = button.dataset.package === activePackage;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }
  if (action === "modal-add") {
    addToCart(id, activePackage);
    closeModal();
  }
  if (action === "quantity") {
    const item = state.cart.find((cartItem) => cartItem.productId === id && cartItem.packageType === packageType);
    if (item) item.quantity += direction === "up" ? 1 : -1;
    state.cart = state.cart.filter((cartItem) => cartItem.quantity > 0);
    saveStorage(STORAGE.cart, state.cart);
    updateBagCount();
    renderCart();
  }
  if (action === "remove") {
    state.cart = state.cart.filter((cartItem) => !(cartItem.productId === id && cartItem.packageType === packageType));
    saveStorage(STORAGE.cart, state.cart);
    updateBagCount();
    renderCart();
  }
  if (action === "checkout") completeDemoOrder();
  if (action === "open-account") openAccount(tab || "orders");
  if (action === "profile-tab") renderAccount(tab);
  if (action === "search-product" || action === "recipe-product") openProduct(id);
  if (action === "mark-attended") {
    const booking = state.bookings.find((item) => item.id === id);
    if (booking) {
      booking.attended = true;
      saveStorage(STORAGE.bookings, state.bookings);
      renderAccount("bookings");
      showToast("시연 참여 확인을 기록했어요.");
    }
  }
  if (action === "open-review") openReview(id);
  if (action === "rating") {
    const hiddenInput = modalContent.querySelector(`input[name="${field}"]`);
    if (hiddenInput) hiddenInput.value = score;
    modalContent.querySelectorAll(`[data-action="rating"][data-field="${field}"]`).forEach((button) => {
      const selected = button.dataset.score === score;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }
  if (action === "close-and-shop" || action === "close-and-club" || action === "close-and-blend") closeModal();
});

modalContent.addEventListener("input", (event) => {
  if (event.target.id === "searchInput") renderSearchResults(event.target.value);
});

modalContent.addEventListener("submit", (event) => {
  event.preventDefault();
  if (event.target.id === "searchForm") {
    const input = event.target.querySelector("input");
    renderSearchResults(input.value);
  }
  if (event.target.id === "bookingForm") submitBooking(event.target);
  if (event.target.id === "reviewForm") submitReview(event.target);
});

modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop || event.target.closest("#modalClose")) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modalBackdrop.classList.contains("is-open")) closeModal();
});

document.querySelector("#newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#newsletterMessage").textContent = "시연용 구독 확인이에요. 실제 발송은 연결되지 않았습니다.";
  event.currentTarget.reset();
});

renderProducts();
updateBagCount();
updateEventCapacity();
