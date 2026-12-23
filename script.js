/* =====================================================
   1. 데이터
   나중에 데이터베이스로 옮길 때 이 배열들이 그대로 표(table)가 됩니다.
   ===================================================== */

// 가게 기본 설정
const SHOP = {
  name: "초록안부",
  joinPoint: 3000,      // 가입 축하 포인트
  slideSeconds: 6       // 첫 화면 사진이 바뀌는 간격(초)
};

// 상품 분류
const CATEGORIES = ["관엽식물", "다육·선인장", "화분", "가드닝 도구"];

// 상품 (featured: true 인 상품은 첫 화면에 나옵니다)
const PRODUCTS = [
  { id: 1, name: "몬스테라", category: "관엽식물", price: 39000, stock: 12, image: "img/product-1.svg", giftFor: "집들이하는 분께", featured: true,
    description: "갈라진 큰 잎이 거실 한쪽을 채워 주는 식물입니다. 새잎이 말린 채로 올라와 천천히 펴지는 모습을 볼 수 있습니다.",
    specs: [["햇빛", "커튼을 통과한 밝은 빛"], ["물 주기", "겉흙이 마르면 듬뿍"], ["주의", "반려동물이나 아이가 잎을 먹지 않게 해 주세요"]] },
  { id: 2, name: "스투키", category: "관엽식물", price: 28000, stock: 20, image: "img/product-2.svg", giftFor: "개업하는 분께", featured: true,
    description: "곧게 뻗은 잎이 깔끔해서 매장이나 사무실에 잘 어울립니다. 물을 자주 주지 않아도 되어 바쁜 분께 알맞습니다.",
    specs: [["햇빛", "밝은 실내"], ["물 주기", "흙이 속까지 마른 뒤에"], ["주의", "반려동물이 잎을 먹지 않게 해 주세요"]] },
  { id: 3, name: "금호선인장", category: "다육·선인장", price: 15000, stock: 30, image: "img/product-3.svg", giftFor: "회사 동료에게", featured: true,
    description: "동그란 몸에 노란 가시가 촘촘한 선인장입니다. 한 손에 올라오는 크기라 책상 위에 두기 좋습니다.",
    specs: [["햇빛", "햇볕이 잘 드는 창가"], ["물 주기", "흙이 속까지 마른 뒤에"], ["주의", "가시가 있으니 손이 닿지 않는 곳에 두세요"]] },
  { id: 4, name: "에케베리아", category: "다육·선인장", price: 12000, stock: 30, image: "img/product-4.svg", giftFor: "생일인 친구에게", featured: true,
    description: "꽃처럼 겹겹이 핀 잎 끝에 붉은빛이 도는 다육식물입니다. 꽃다발 대신 오래 두고 볼 수 있는 선물입니다.",
    specs: [["햇빛", "햇볕이 잘 드는 창가"], ["물 주기", "잎이 말랑해지면"], ["주의", "잎 사이에 물이 고이지 않게 해 주세요"]] },
  { id: 5, name: "토분 3종 세트", category: "화분", price: 24000, stock: 15, image: "img/product-5.svg", giftFor: "식물이 많은 분께", featured: false,
    description: "물과 공기가 잘 통하는 흙 화분을 크기별로 하나씩 담았습니다. 분갈이를 앞둔 분께 요긴합니다.",
    specs: [["구성", "대 · 중 · 소 각 1개"], ["재질", "유약을 바르지 않은 토분"], ["배수 구멍", "있음"]] },
  { id: 6, name: "투톤 도자기 화분", category: "화분", price: 32000, stock: 3, image: "img/product-6.svg", giftFor: "결혼하는 부부에게", featured: false,
    description: "흰색과 네이비를 나눠 입힌 도자기 화분입니다. 코랄색 리본을 묶어 보내 드립니다.",
    specs: [["구성", "화분 1개, 리본 포장"], ["재질", "도자기"], ["배수 구멍", "있음"]] },
  { id: 7, name: "네이비 물뿌리개", category: "가드닝 도구", price: 27000, stock: 18, image: "img/product-7.svg", giftFor: "부모님께", featured: false,
    description: "물줄기가 고르게 퍼져 흙이 패지 않는 물뿌리개입니다. 꺼내 두어도 보기 좋은 색으로 골랐습니다.",
    specs: [["구성", "물뿌리개 1개"], ["재질", "도장한 철"], ["관리", "쓰고 나면 물을 비워 말려 주세요"]] },
  { id: 8, name: "모종삽·포크 세트", category: "가드닝 도구", price: 19000, stock: 25, image: "img/product-8.svg", giftFor: "식물 초보 친구에게", featured: false,
    description: "흙을 옮기는 삽과 굳은 흙을 푸는 포크 한 벌입니다. 분갈이를 처음 해 보는 분도 이 둘이면 시작할 수 있습니다.",
    specs: [["구성", "모종삽 1개, 포크 1개"], ["재질", "스테인리스, 나무 손잡이"], ["관리", "흙을 털고 물기를 닦아 주세요"]] }
];

// 회원 등급 (minTotal: 누적 구매 금액 기준, rate: 적립률 %)
const MEMBER_GRADES = [
  { id: 1, name: "씨앗", minTotal: 0, rate: 1 },
  { id: 2, name: "새싹", minTotal: 50000, rate: 3 },
  { id: 3, name: "줄기", minTotal: 150000, rate: 5 },
  { id: 4, name: "열매", minTotal: 300000, rate: 7 }
];

/* =====================================================
   2. 저장소
   지금은 브라우저(localStorage)에 저장합니다.
   데이터베이스를 연결할 때는 이 부분의 load, save 를 바꾸면 됩니다.

   members       회원        { id, name, email, passwordSalt, passwordHash, points, totalSpent, joinedAt }
   orders        주문        { id, memberId, items, subtotal, usedPoints, paid, earnedPoints, receiver, message, createdAt }
   pointHistory  포인트 내역 { id, memberId, amount, reason, createdAt }
   carts         장바구니    { "guest": [{ productId, qty }], "회원번호": [...] }
   sold          팔린 수량   { 상품번호: 수량 }
   session       로그인 회원 번호
   ===================================================== */
const STORE_PREFIX = "chorokanbu:";
const memoryStore = {};   // 브라우저 저장이 막혀 있을 때만 쓰는 임시 공간

function load(key, fallback) {
  if (key in memoryStore) return JSON.parse(memoryStore[key]);
  try {
    const saved = localStorage.getItem(STORE_PREFIX + key);
    if (saved !== null) return JSON.parse(saved);
  } catch (error) { /* 저장이 막힌 브라우저에서는 기본값으로 시작합니다 */ }
  return fallback;
}

function save(key, value) {
  const text = JSON.stringify(value);
  try {
    localStorage.setItem(STORE_PREFIX + key, text);
    delete memoryStore[key];
  } catch (error) {
    memoryStore[key] = text;
  }
}

/* =====================================================
   3. 공통 도구
   ===================================================== */
const $ = (selector, parent = document) => parent.querySelector(selector);
const view = (name) => $(`[data-view="${name}"]`);
const won = (number) => number.toLocaleString("ko-KR") + "원";
const point = (number) => number.toLocaleString("ko-KR") + "P";
const dateText = (iso) => new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });
const nextId = (list) => list.reduce((max, item) => Math.max(max, item.id), 0) + 1;

// 사용자가 입력한 글자를 화면에 안전하게 보여 주기 위한 처리
const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (c) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
));

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2600);
}

/* =====================================================
   4. 상품 · 재고
   ===================================================== */
const findProduct = (id) => PRODUCTS.find((product) => product.id === Number(id));

function stockOf(product) {
  return Math.max(0, product.stock - (load("sold", {})[product.id] || 0));
}

function searchProducts(category, keyword) {
  const words = keyword.toLowerCase().split(/\s+/).filter(Boolean);
  return PRODUCTS.filter((product) => {
    if (category && product.category !== category) return false;
    const text = `${product.name} ${product.category} ${product.giftFor} ${product.description}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

/* =====================================================
   5. 회원 · 등급 · 포인트
   ===================================================== */
function currentMember() {
  const id = load("session", null);
  return load("members", []).find((member) => member.id === id) || null;
}

function updateMember(changed) {
  save("members", load("members", []).map((member) => (member.id === changed.id ? changed : member)));
}

function gradeOf(member) {
  return MEMBER_GRADES.filter((grade) => member.totalSpent >= grade.minTotal).pop();
}

function addPointHistory(memberId, amount, reason) {
  const history = load("pointHistory", []);
  history.push({ id: nextId(history), memberId, amount, reason, createdAt: new Date().toISOString() });
  save("pointHistory", history);
}

const earnPoints = (paid, grade) => Math.floor((paid * grade.rate) / 100);

const toHex = (bytes) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");

// 비밀번호는 원래 글자를 알아볼 수 없게 바꿔서 저장합니다
async function hashPassword(password, salt) {
  if (!window.crypto || !crypto.subtle) {
    throw new Error("이 주소에서는 가입과 로그인을 할 수 없습니다. https:// 로 시작하는 주소로 열어 주세요.");
  }
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(salt), iterations: 100000 }, key, 256
  );
  return toHex(new Uint8Array(bits));
}

async function join({ name, email, password }) {
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
  const passwordHash = await hashPassword(password, salt);
  const members = load("members", []);
  if (members.some((member) => member.email === email)) {
    throw new Error("이미 가입한 이메일입니다. 로그인해 주세요.");
  }
  const member = {
    id: nextId(members), name, email, passwordSalt: salt, passwordHash,
    points: SHOP.joinPoint, totalSpent: 0, joinedAt: new Date().toISOString()
  };
  save("members", [...members, member]);
  addPointHistory(member.id, SHOP.joinPoint, "가입 축하");
  startSession(member);
}

async function login({ email, password }) {
  const member = load("members", []).find((item) => item.email === email);
  if (!member || (await hashPassword(password, member.passwordSalt)) !== member.passwordHash) {
    throw new Error("이메일 또는 비밀번호가 맞지 않습니다.");
  }
  startSession(member);
}

// 로그인하면 비회원일 때 담은 상품을 회원 장바구니에 합칩니다
function startSession(member) {
  const guestItems = getCart();
  save("session", member.id);
  guestItems.forEach((item) => addToCart(item.productId, item.qty));
  const carts = load("carts", {});
  delete carts.guest;
  save("carts", carts);
}

function logout() {
  save("session", null);
  location.hash = "#/";
  renderHeader();
  showToast("로그아웃했습니다.");
}

/* =====================================================
   6. 장바구니
   ===================================================== */
const cartKey = () => load("session", null) || "guest";

function getCart() {
  return (load("carts", {})[cartKey()] || []).filter((item) => findProduct(item.productId));
}

function setCart(items) {
  const carts = load("carts", {});
  carts[cartKey()] = items;
  save("carts", carts);
  renderHeader();
}

// 재고를 넘지 않게 담고, 실제로 담긴 뒤의 수량이 늘었는지 알려 줍니다
function addToCart(productId, qty) {
  const items = getCart();
  const limit = stockOf(findProduct(productId));
  const found = items.find((item) => item.productId === productId);
  const before = found ? found.qty : 0;
  const after = Math.min(limit, before + qty);
  if (after <= before) return 0;
  if (found) found.qty = after;
  else items.push({ productId, qty: after });
  setCart(items);
  return after - before;
}

function changeCartQty(productId, qty) {
  const limit = stockOf(findProduct(productId));
  setCart(getCart().map((item) => (
    item.productId === productId ? { ...item, qty: Math.max(1, Math.min(limit, qty)) } : item
  )));
}

const removeFromCart = (productId) => setCart(getCart().filter((item) => item.productId !== productId));
const sumOf = (items) => items.reduce((sum, item) => sum + findProduct(item.productId).price * item.qty, 0);

/* =====================================================
   7. 주문 (체험 결제: 돈은 오가지 않고 주문 내역만 남깁니다)
   ===================================================== */
function shortage(items) {
  const item = items.find((one) => one.qty > stockOf(findProduct(one.productId)));
  if (!item) return "";
  const product = findProduct(item.productId);
  const left = stockOf(product);
  return left === 0
    ? `${product.name} 상품이 품절되었습니다. 장바구니에서 빼 주세요.`
    : `${product.name} 재고가 ${left}개 남았습니다. 수량을 줄여 주세요.`;
}

function placeOrder({ items, usedPoints, receiver, message, fromCart }) {
  const member = currentMember();
  if (!member) throw new Error("로그인이 풀렸습니다. 다시 로그인해 주세요.");
  const problem = shortage(items);
  if (problem) throw new Error(problem);

  const subtotal = sumOf(items);
  const used = Math.max(0, Math.min(usedPoints, member.points, subtotal));
  const paid = subtotal - used;
  const gradeBefore = gradeOf(member);
  const earned = earnPoints(paid, gradeBefore);
  const orders = load("orders", []);

  const order = {
    id: nextId(orders), memberId: member.id,
    items: items.map((item) => {
      const product = findProduct(item.productId);
      return { productId: product.id, name: product.name, price: product.price, qty: item.qty };
    }),
    subtotal, usedPoints: used, paid, earnedPoints: earned,
    receiver, message, createdAt: new Date().toISOString()
  };
  save("orders", [...orders, order]);

  const sold = load("sold", {});
  items.forEach((item) => { sold[item.productId] = (sold[item.productId] || 0) + item.qty; });
  save("sold", sold);

  const updated = { ...member, points: member.points - used + earned, totalSpent: member.totalSpent + paid };
  updateMember(updated);
  if (used) addPointHistory(member.id, -used, `주문 ${orderNumber(order)}에 사용`);
  if (earned) addPointHistory(member.id, earned, `주문 ${orderNumber(order)} 적립 (${gradeBefore.name} ${gradeBefore.rate}%)`);

  if (fromCart) setCart([]);
  const gradeAfter = gradeOf(updated);
  if (gradeAfter.id !== gradeBefore.id) showToast(`${gradeAfter.name} 등급이 되었습니다. 다음 주문부터 ${gradeAfter.rate}% 적립됩니다.`);
  return order;
}

const orderNumber = (order) => String(order.id).padStart(5, "0");

/* =====================================================
   8. 화면 그리기
   ===================================================== */
const productsUrl = (category, keyword) => {
  const params = new URLSearchParams();
  if (category) params.set("cat", category);
  if (keyword) params.set("q", keyword);
  const query = params.toString();
  return "#/products" + (query ? "?" + query : "");
};

function renderHeader() {
  $("#account-links").innerHTML = currentMember()
    ? `<a href="#/mypage">마이페이지</a>`
    : `<a href="#/login">로그인</a><a href="#/join">회원가입</a>`;
  $("#cart-count").textContent = getCart().reduce((sum, item) => sum + item.qty, 0);
}

function renderCategoryNav(isList, active) {
  const links = ["", ...CATEGORIES].map((category) => {
    const current = isList && active === category ? ' aria-current="page"' : "";
    return `<li><a href="${productsUrl(category)}"${current}>${category || "전체 상품"}</a></li>`;
  });
  $("#category-nav").innerHTML = links.join("");
}

function productCard(product) {
  const stock = stockOf(product);
  const note = stock === 0 ? "품절" : stock <= 5 ? `${stock}개 남음` : "";
  return `
    <li class="product-card${stock === 0 ? " is-soldout" : ""}">
      <a href="#/product/${product.id}">
        <img src="${product.image}" alt="" width="800" height="800">
        <h3>${product.name}</h3>
        <p class="price">${won(product.price)}</p>
        ${note ? `<p class="stock-note">${note}</p>` : ""}
        <span class="gift-tag">${product.giftFor}</span>
      </a>
    </li>`;
}

function qtyControl(qty, max, attributes, label) {
  return `
    <span class="qty" ${attributes}>
      <button type="button" data-step="-1" aria-label="${label} 수량 줄이기"${qty <= 1 ? " disabled" : ""}>−</button>
      <input type="number" inputmode="numeric" min="1" max="${max}" value="${qty}" aria-label="${label} 수량">
      <button type="button" data-step="1" aria-label="${label} 수량 늘리기"${qty >= max ? " disabled" : ""}>+</button>
    </span>`;
}

const screens = {
  home() {
    $("#home-products").innerHTML = PRODUCTS.filter((product) => product.featured).map(productCard).join("");
    $("#join-point-text").textContent = point(SHOP.joinPoint);
    $("#grade-list").innerHTML = MEMBER_GRADES.map((grade) => `
      <li>
        <span class="grade-name">${grade.name}</span>
        <span class="grade-cond">${grade.minTotal ? `누적 ${won(grade.minTotal)} 이상` : "가입하면 바로"}</span>
        <span class="grade-rate">${grade.rate}% 적립</span>
      </li>`).join("");
    return SHOP.name + " | 식물 선물 가게";
  },

  products(_, params) {
    const category = CATEGORIES.includes(params.get("cat")) ? params.get("cat") : "";
    const keyword = (params.get("q") || "").trim();
    const found = searchProducts(category, keyword);
    const title = keyword ? `‘${keyword}’ 검색 결과` : category || "전체 상품";

    $("#products-title").textContent = title;
    $("#products-count").textContent = `상품 ${found.length}개`;
    $("#products-filters").innerHTML = ["", ...CATEGORIES].map((item) => (
      `<li><a href="${productsUrl(item, keyword)}"${item === category ? ' aria-current="true"' : ""}>${item || "전체"}</a></li>`
    )).join("");
    $("#products-list").innerHTML = found.map(productCard).join("");
    const empty = $("#products-empty");
    empty.hidden = found.length > 0;
    empty.innerHTML = `<p>조건에 맞는 상품이 없습니다. 다른 말로 검색하거나 분류를 ‘전체’로 바꿔 보세요.</p>
      <a class="btn btn-navy" href="#/products">전체 상품 보기</a>`;
    return title;
  },

  product(id) {
    const product = findProduct(id);
    if (!product) return null;
    const stock = stockOf(product);
    const member = currentMember();
    const grade = member ? gradeOf(member) : MEMBER_GRADES[0];
    const buyArea = stock === 0
      ? `<p class="notice">지금은 품절입니다.</p>`
      : `<div class="buy-row">
           ${qtyControl(1, stock, 'id="detail-qty"', product.name)}
           <span class="buy-total" id="detail-total">${won(product.price)}</span>
         </div>
         <div class="buy-buttons">
           <button type="button" class="btn btn-line" data-action="add-cart" data-id="${product.id}">장바구니 담기</button>
           <button type="button" class="btn btn-coral" data-action="buy-now" data-id="${product.id}">바로 주문하기</button>
         </div>`;
    view("product").innerHTML = `
      <div class="detail">
        <img class="detail-img" src="${product.image}" alt="${product.name} 그림" width="800" height="800">
        <div>
          <a class="cat-link" href="${productsUrl(product.category)}">${product.category}</a>
          <h1 tabindex="-1">${product.name}</h1>
          <p class="price">${won(product.price)}</p>
          <p class="desc">${product.description}</p>
          <dl class="specs">
            <div><dt>추천 선물</dt><dd>${product.giftFor}</dd></div>
            ${product.specs.map(([label, text]) => `<div><dt>${label}</dt><dd>${text}</dd></div>`).join("")}
            <div><dt>적립</dt><dd><span id="detail-point">${point(earnPoints(product.price, grade))}</span> (${member ? "내 등급 " : "가입 직후 "}${grade.name} ${grade.rate}%)</dd></div>
            <div><dt>재고</dt><dd>${stock}개</dd></div>
          </dl>
          ${buyArea}
        </div>
      </div>`;
    return product.name;
  },

  cart() {
    const items = getCart();
    const subtotal = sumOf(items);
    const problem = shortage(items);
    view("cart").innerHTML = `<h1 tabindex="-1">장바구니</h1>` + (items.length === 0
      ? `<div class="empty"><p>장바구니가 비어 있습니다.</p><a class="btn btn-navy" href="#/products">선물 고르러 가기</a></div>`
      : `<div class="two-col">
          <ul class="cart-list">
            ${items.map((item) => {
              const product = findProduct(item.productId);
              return `
              <li class="cart-item">
                <a href="#/product/${product.id}" tabindex="-1" aria-hidden="true"><img src="${product.image}" alt="" width="104" height="104"></a>
                <div>
                  <a class="name" href="#/product/${product.id}">${product.name}</a>
                  <p class="unit">${won(product.price)}</p>
                  <div class="controls">
                    ${qtyControl(item.qty, stockOf(product), `data-cart-qty="${product.id}"`, product.name)}
                    <button type="button" class="link-btn" data-action="remove-cart" data-id="${product.id}" aria-label="${product.name} 삭제">삭제</button>
                  </div>
                </div>
                <p class="line-total">${won(product.price * item.qty)}</p>
              </li>`;
            }).join("")}
          </ul>
          <aside class="summary">
            <h2>합계</h2>
            <dl>
              <div><dt>상품 수량</dt><dd>${items.reduce((sum, item) => sum + item.qty, 0)}개</dd></div>
              <div class="grand"><dt>합계 금액</dt><dd id="cart-total">${won(subtotal)}</dd></div>
            </dl>
            ${problem ? `<p class="form-error" role="alert">${problem}</p>` : `<a class="btn btn-coral btn-wide" href="#/checkout">주문하기</a>`}
          </aside>
        </div>`);
    return "장바구니";
  },

  checkout(_, params) {
    const member = currentMember();
    const items = checkoutItems(params);
    if (items.length === 0) return redirect("#/cart");
    if (!member) {
      showToast("주문하려면 로그인해 주세요.");
      return redirect("#/login?next=" + encodeURIComponent(location.hash));
    }
    const subtotal = sumOf(items);
    const grade = gradeOf(member);
    const maxPoint = Math.min(member.points, subtotal);
    view("checkout").innerHTML = `
      <h1 tabindex="-1">주문하기</h1>
      <p class="notice">체험 결제입니다. 실제로 돈이 나가지 않고 주문 내역만 남습니다. 주소와 연락처는 예시로 적어도 됩니다.</p>
      <form id="checkout-form" class="two-col" novalidate>
        <div class="form" style="margin-top:0">
          <h2>선물 받는 분</h2>
          <label>이름<input name="receiverName" type="text" maxlength="20" autocomplete="off"></label>
          <label>연락처<input name="phone" type="tel" maxlength="20" autocomplete="off" placeholder="010-0000-0000"></label>
          <label>주소<input name="address" type="text" maxlength="100" autocomplete="off"></label>
          <label>카드에 적을 말 (선택)<textarea name="message" maxlength="200" placeholder="함께 보낼 짧은 인사를 적어 주세요"></textarea></label>
          <h2>포인트</h2>
          <div>
            <label for="use-points">사용할 포인트</label>
            <div class="point-row">
              <input id="use-points" name="usedPoints" type="number" inputmode="numeric" min="0" max="${maxPoint}" value="0">
              <button type="button" class="btn btn-line" data-action="use-all-points" data-max="${maxPoint}">모두 사용</button>
            </div>
            <p class="hint">가진 포인트 ${point(member.points)}</p>
          </div>
        </div>
        <aside class="summary">
          <h2>주문 상품</h2>
          <ul class="summary-items">
            ${items.map((item) => {
              const product = findProduct(item.productId);
              return `<li><span>${product.name} ${item.qty}개</span><span>${won(product.price * item.qty)}</span></li>`;
            }).join("")}
          </ul>
          <dl data-subtotal="${subtotal}" data-max="${maxPoint}" id="checkout-summary">
            <div><dt>상품 금액</dt><dd>${won(subtotal)}</dd></div>
            <div><dt>포인트 사용</dt><dd id="sum-used">0원</dd></div>
            <div class="grand"><dt>결제 금액</dt><dd id="sum-paid">${won(subtotal)}</dd></div>
            <div><dt>적립 예정 (${grade.name} ${grade.rate}%)</dt><dd id="sum-earn">${point(earnPoints(subtotal, grade))}</dd></div>
          </dl>
          <p class="form-error" role="alert"></p>
          <button type="submit" class="btn btn-coral btn-wide">체험 결제하기</button>
        </aside>
      </form>`;
    return "주문하기";
  },

  order(id, params) {
    const member = currentMember();
    if (!member) return redirect("#/login?next=" + encodeURIComponent(location.hash));
    const order = load("orders", []).find((item) => item.id === Number(id) && item.memberId === member.id);
    if (!order) return null;
    const isNew = params.get("new") === "1";
    const title = isNew ? "주문이 완료되었습니다" : "주문 내역";
    view("order").innerHTML = `
      <h1 tabindex="-1">${title}</h1>
      <p class="result-count">주문번호 ${orderNumber(order)}, ${dateText(order.createdAt)}</p>
      <div class="two-col">
        <dl class="info-list">
          <div><dt>받는 분</dt><dd>${escapeHtml(order.receiver.name)}</dd></div>
          <div><dt>연락처</dt><dd>${escapeHtml(order.receiver.phone)}</dd></div>
          <div><dt>주소</dt><dd>${escapeHtml(order.receiver.address)}</dd></div>
          <div><dt>카드 문구</dt><dd>${order.message ? escapeHtml(order.message) : "없음"}</dd></div>
        </dl>
        <aside class="summary">
          <h2>주문 상품</h2>
          <ul class="summary-items">
            ${order.items.map((item) => `<li><span>${escapeHtml(item.name)} ${item.qty}개</span><span>${won(item.price * item.qty)}</span></li>`).join("")}
          </ul>
          <dl>
            <div><dt>상품 금액</dt><dd>${won(order.subtotal)}</dd></div>
            <div><dt>포인트 사용</dt><dd>${order.usedPoints ? "−" : ""}${won(order.usedPoints)}</dd></div>
            <div class="grand"><dt>결제 금액</dt><dd>${won(order.paid)}</dd></div>
            <div><dt>적립 포인트</dt><dd>${point(order.earnedPoints)}</dd></div>
          </dl>
          <small>체험 결제로 남긴 주문이라 실제로 청구되지 않습니다.</small>
        </aside>
      </div>
      <div class="order-actions">
        <a class="btn btn-navy" href="#/mypage">마이페이지로 가기</a>
        <a class="btn btn-line" href="#/products">쇼핑 계속하기</a>
      </div>`;
    return title;
  },

  login(_, params) {
    if (currentMember()) return redirect("#/mypage");
    $("#to-join").href = "#/join" + nextQuery(params);
    resetForm($("#login-form"));
    return "로그인";
  },

  join(_, params) {
    if (currentMember()) return redirect("#/mypage");
    $("#to-login").href = "#/login" + nextQuery(params);
    resetForm($("#join-form"));
    return "회원가입";
  },

  mypage() {
    const member = currentMember();
    if (!member) return redirect("#/login?next=" + encodeURIComponent("#/mypage"));
    const grade = gradeOf(member);
    const next = MEMBER_GRADES.find((item) => item.minTotal > member.totalSpent);
    const percent = next ? Math.floor(((member.totalSpent - grade.minTotal) / (next.minTotal - grade.minTotal)) * 100) : 100;
    const mine = (item) => item.memberId === member.id;
    const orders = load("orders", []).filter(mine).reverse();
    const history = load("pointHistory", []).filter(mine).reverse();
    const orderTitle = (order) => escapeHtml(order.items[0].name) + (order.items.length > 1 ? ` 외 ${order.items.length - 1}건` : "");

    view("mypage").innerHTML = `
      <div class="page-head">
        <h1 tabindex="-1">${escapeHtml(member.name)}님의 마이페이지</h1>
        <button type="button" class="link-btn" data-action="logout">로그아웃</button>
      </div>
      <div class="member-panel">
        <div>
          <p>회원 등급</p>
          <p class="big">${grade.name}, ${grade.rate}% 적립</p>
          <div class="progress"><span style="width:${percent}%"></span></div>
          <p>${next ? `${won(next.minTotal - member.totalSpent)} 더 구매하면 ${next.name} 등급 (${next.rate}% 적립)` : "가장 높은 등급입니다."}</p>
        </div>
        <div>
          <p>쓸 수 있는 포인트</p>
          <p class="big" id="my-points">${point(member.points)}</p>
          <p>누적 구매 금액 ${won(member.totalSpent)}</p>
        </div>
      </div>
      <div class="my-block">
        <h2>주문 내역</h2>
        ${orders.length ? `<ul class="row-list">${orders.map((order) => `
          <li>
            <div><a href="#/order/${order.id}"><strong>${orderTitle(order)}</strong></a>
              <p class="sub">주문번호 ${orderNumber(order)}, ${dateText(order.createdAt)}, ${escapeHtml(order.receiver.name)}님께</p></div>
            <p class="amount">${won(order.paid)}</p>
          </li>`).join("")}</ul>` : `<p class="row-empty">아직 주문이 없습니다. <a href="#/products">선물 고르러 가기</a></p>`}
      </div>
      <div class="my-block">
        <h2>포인트 내역</h2>
        <ul class="row-list">${history.map((item) => `
          <li>
            <div>${item.reason}<p class="sub">${dateText(item.createdAt)}</p></div>
            <p class="amount${item.amount < 0 ? " minus" : ""}">${item.amount < 0 ? "−" : "+"}${point(Math.abs(item.amount))}</p>
          </li>`).join("")}</ul>
      </div>
      <div class="my-block">
        <h2>회원 정보</h2>
        <dl class="info-list">
          <div><dt>이름</dt><dd>${escapeHtml(member.name)}</dd></div>
          <div><dt>이메일</dt><dd>${escapeHtml(member.email)}</dd></div>
          <div><dt>가입일</dt><dd>${dateText(member.joinedAt)}</dd></div>
        </dl>
      </div>`;
    return "마이페이지";
  },

  notfound() { return "페이지를 찾을 수 없습니다"; }
};

/* =====================================================
   9. 화면 이동 (주소의 # 뒤를 보고 알맞은 화면을 보여 줍니다)
   ===================================================== */
const REDIRECTED = Symbol("redirected");

function redirect(hash) {
  location.replace(hash);
  return REDIRECTED;
}

function readRoute() {
  const [path, query = ""] = location.hash.replace(/^#\/?/, "").split("?");
  const [name, id] = path.split("/");
  return { name: name || "home", id, params: new URLSearchParams(query) };
}

let lastView = "";
function route() {
  const { name, id, params } = readRoute();
  let shown = Object.hasOwn(screens, name) ? name : "notfound";
  let title = screens[shown](id, params);
  if (title === REDIRECTED) return;
  if (title === null) {
    shown = "notfound";
    title = screens.notfound();
  }

  document.querySelectorAll(".view").forEach((section) => { section.hidden = section.dataset.view !== shown; });
  document.title = shown === "home" ? title : `${title} | ${SHOP.name}`;
  renderHeader();
  renderCategoryNav(shown === "products" && !params.get("q"), params.get("cat") || "");
  $("#search-input").value = shown === "products" ? params.get("q") || "" : "";

  slider.setVisible(shown === "home");
  window.scrollTo(0, 0);
  if (lastView) $("h1", view(shown)).focus({ preventScroll: true });   // 화면 읽기 프로그램에 새 화면을 알립니다
  lastView = shown;
}

// 로그인 뒤 돌아갈 화면
const nextQuery = (params) => (params.get("next") ? "?next=" + encodeURIComponent(params.get("next")) : "");
function goNext() {
  const next = readRoute().params.get("next") || "";
  location.replace(next.startsWith("#/") ? next : "#/mypage");
}

// 주문할 상품: 바로 주문이면 그 상품 하나, 아니면 장바구니 전체
function checkoutItems(params) {
  const product = findProduct(params.get("buy"));
  if (!product) return getCart();
  const qty = Math.max(1, Math.min(stockOf(product), parseInt(params.get("qty"), 10) || 1));
  return [{ productId: product.id, qty }];
}

/* =====================================================
   10. 첫 화면 슬라이드
   ===================================================== */
const slider = (() => {
  const slides = [...document.querySelectorAll("#slider .slide")];
  const dots = $("#slider-dots");
  const toggle = $("#slider-toggle");
  let index = 0, timer = null, visible = false, paused = false;

  dots.innerHTML = slides.map((_, i) => `<button type="button" data-slide="${i}" aria-label="${i + 1}번째 사진 보기"></button>`).join("");

  function show(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === index));
    [...dots.children].forEach((dot, i) => (i === index ? dot.setAttribute("aria-current", "true") : dot.removeAttribute("aria-current")));
  }
  function restart() {
    clearInterval(timer);
    if (visible && !paused) timer = setInterval(() => show(index + 1), SHOP.slideSeconds * 1000);
  }

  dots.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-slide]");
    if (dot) { show(Number(dot.dataset.slide)); restart(); }
  });
  toggle.addEventListener("click", () => {
    paused = !paused;
    toggle.textContent = paused ? "슬라이드 다시 재생" : "슬라이드 멈추기";
    restart();
  });

  show(0);
  return { setVisible(value) { visible = value; restart(); } };
})();

/* =====================================================
   11. 입력 폼
   ===================================================== */
function resetForm(form) {
  form.reset();
  showFormError(form, "");
}

function showFormError(form, message, fieldName) {
  $(".form-error", form).textContent = message;
  form.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
  if (fieldName) {
    const field = form.elements[fieldName];
    field.setAttribute("aria-invalid", "true");
    field.focus();
  }
}

// 규칙을 차례로 확인해 처음 걸린 것을 알려 주고, 모두 통과하면 true
function checkForm(form, rules) {
  const failed = rules.find(([, ok]) => !ok);
  showFormError(form, failed ? failed[2] : "", failed && failed[0]);
  return !failed;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const valuesOf = (form) => Object.fromEntries(new FormData(form));

async function submitAccount(form, action, doneMessage) {
  const button = $("button[type=submit]", form);
  button.disabled = true;
  try {
    await action();
    goNext();
    showToast(doneMessage());
  } catch (error) {
    showFormError(form, error.message);
  } finally {
    button.disabled = false;
  }
}

$("#join-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const data = valuesOf(form);
  const name = data.name.trim();
  const email = data.email.trim().toLowerCase();
  if (!checkForm(form, [
    ["name", name, "이름을 입력해 주세요."],
    ["email", EMAIL_PATTERN.test(email), "이메일을 name@example.com 형태로 입력해 주세요."],
    ["password", data.password.length >= 8, "비밀번호를 8자 이상 입력해 주세요."],
    ["password2", data.password === data.password2, "비밀번호 확인이 비밀번호와 다릅니다."]
  ])) return;
  submitAccount(form, () => join({ name, email, password: data.password }),
    () => `가입했습니다. ${point(SHOP.joinPoint)}를 드렸습니다.`);
});

$("#login-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const data = valuesOf(form);
  const email = data.email.trim().toLowerCase();
  if (!checkForm(form, [
    ["email", email, "이메일을 입력해 주세요."],
    ["password", data.password, "비밀번호를 입력해 주세요."]
  ])) return;
  submitAccount(form, () => login({ email, password: data.password }), () => `${currentMember().name}님, 로그인했습니다.`);
});

$("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  location.hash = productsUrl("", $("#search-input").value.trim());
});

function submitCheckout(form) {
  const data = valuesOf(form);
  const receiver = { name: data.receiverName.trim(), phone: data.phone.trim(), address: data.address.trim() };
  if (!checkForm(form, [
    ["receiverName", receiver.name, "받는 분 이름을 입력해 주세요."],
    ["phone", /^\d{9,11}$/.test(receiver.phone.replace(/[\s-]/g, "")), "연락처를 숫자 9~11자리로 입력해 주세요."],
    ["address", receiver.address, "주소를 입력해 주세요."]
  ])) return;
  const { params } = readRoute();
  try {
    const order = placeOrder({
      items: checkoutItems(params), usedPoints: readUsedPoints(), receiver,
      message: data.message.trim(), fromCart: !findProduct(params.get("buy"))
    });
    location.replace(`#/order/${order.id}?new=1`);
  } catch (error) {
    showFormError(form, error.message);
  }
}

function readUsedPoints() {
  const max = Number($("#checkout-summary").dataset.max);
  return Math.max(0, Math.min(max, parseInt($("#use-points").value, 10) || 0));
}

function updateCheckoutSummary() {
  const used = readUsedPoints();
  const paid = Number($("#checkout-summary").dataset.subtotal) - used;
  $("#sum-used").textContent = (used ? "−" : "") + won(used);
  $("#sum-paid").textContent = won(paid);
  $("#sum-earn").textContent = point(earnPoints(paid, gradeOf(currentMember())));
}

/* =====================================================
   12. 버튼과 수량 조절
   ===================================================== */
const actions = {
  "add-cart"(button) {
    const product = findProduct(button.dataset.id);
    const added = addToCart(product.id, detailQty());
    showToast(added ? `${product.name} ${added}개를 장바구니에 담았습니다.` : "재고만큼 이미 장바구니에 담겨 있습니다.");
  },
  "buy-now"(button) { location.hash = `#/checkout?buy=${button.dataset.id}&qty=${detailQty()}`; },
  "remove-cart"(button) {
    const product = findProduct(button.dataset.id);
    removeFromCart(product.id);
    screens.cart();
    $("h1", view("cart")).focus({ preventScroll: true });
    showToast(`${product.name} 상품을 장바구니에서 삭제했습니다.`);
  },
  "use-all-points"(button) {
    $("#use-points").value = button.dataset.max;
    updateCheckoutSummary();
  },
  logout
};

const detailQty = () => Number($("#detail-qty input").value);

function setQty(box, wanted, pressedStep) {
  const input = $("input", box);
  const max = Number(input.max);
  const qty = Math.max(1, Math.min(max, parseInt(wanted, 10) || 1));
  if (wanted > max) showToast(`재고가 ${max}개라 ${max}개까지 고를 수 있습니다.`);

  if (box.dataset.cartQty) {
    const id = Number(box.dataset.cartQty);
    changeCartQty(id, qty);
    screens.cart();
    const button = pressedStep && $(`[data-cart-qty="${id}"] [data-step="${pressedStep}"]`);
    if (button) (button.disabled ? $(`[data-cart-qty="${id}"] input`) : button).focus();
    return;
  }
  input.value = qty;
  $('[data-step="-1"]', box).disabled = qty <= 1;
  $('[data-step="1"]', box).disabled = qty >= max;
  const product = findProduct(readRoute().id);
  const member = currentMember();
  $("#detail-total").textContent = won(product.price * qty);
  $("#detail-point").textContent = point(earnPoints(product.price * qty, member ? gradeOf(member) : MEMBER_GRADES[0]));
}

document.addEventListener("click", (event) => {
  const step = event.target.closest("[data-step]");
  if (step) {
    const box = step.closest(".qty");
    setQty(box, Number($("input", box).value) + Number(step.dataset.step), step.dataset.step);
    return;
  }
  const button = event.target.closest("[data-action]");
  if (button) actions[button.dataset.action](button);
});

document.addEventListener("change", (event) => {
  const box = event.target.closest(".qty");
  if (box) setQty(box, Number(event.target.value));
  if (event.target.id === "use-points") event.target.value = readUsedPoints();
});

document.addEventListener("input", (event) => {
  if (event.target.id === "use-points") updateCheckoutSummary();
});

document.addEventListener("submit", (event) => {
  if (event.target.id !== "checkout-form") return;
  event.preventDefault();
  submitCheckout(event.target);
});

// 다른 탭에서 로그인하거나 장바구니를 바꾸면 이 탭의 머리글도 맞춥니다
window.addEventListener("storage", renderHeader);
window.addEventListener("hashchange", route);
route();
