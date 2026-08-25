// ==========================================
// 1. DỮ LIỆU SẢN PHẨM: 12 BÁNH & 12 THỨC UỐNG
// ==========================================
const PRODUCTS = [
  // --- 12 LOẠI BÁNH ---
  {
    id: 1, type: "bakery", name: "Bánh Kem Dâu Chocolate", category: "Bánh Kem", price: 120000,
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    description: "Cốt bánh cacao xốp mềm phủ lớp ganache chocolate Bỉ 70% và dâu tươi Đà Lạt.",
    ingredients: "Bột mì hữu cơ, Cacao nguyên chất, Bơ Pháp Anchor, Dâu tây tươi."
  },
  {
    id: 2, type: "bakery", name: "Croissant Bơ Pháp", category: "Bánh Mì", price: 45000,
    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
    description: "Bánh sừng bò ngàn lớp nướng chuẩn phong cách Pháp giòn rụm bên ngoài, thơm bơ bên trong.",
    ingredients: "Bột lúa mì T55, Bơ Elle & Vire, Men tươi, Sữa tươi."
  },
  {
    id: 3, type: "bakery", name: "Macaron Pháp Đủ Vị", category: "Tráng Miệng", price: 85000,
    img: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=600&q=80",
    description: "Set 5 bánh Macaron đầy màu sắc với nhân kem phô mai và trái cây thơm dịu.",
    ingredients: "Bột hạnh nhân cao cấp, Đường tuyết, Lòng trắng trứng, Mứt hoa quả."
  },
  {
    id: 4, type: "bakery", name: "Bánh Tiramisu Ý", category: "Tráng Miệng", price: 95000,
    img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80",
    description: "Hương vị chuẩn Ý ngấm cà phê Espresso đậm đà và phô mai Mascarpone béo mịn.",
    ingredients: "Mascarpone, Cà phê Espresso, Bánh Ladyfinger, Bột Cacao."
  },
  {
    id: 5, type: "bakery", name: "Bánh Red Velvet Nhung Đỏ", category: "Bánh Kem", price: 110000,
    img: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=600&q=80",
    description: "Sắc đỏ nhung hòa cùng kem cheese chua ngọt hài hòa, thanh mát.",
    ingredients: "Cốt bánh nhung đỏ, Kem phô mai Cream Cheese, Bơ lạt, Vanilla."
  },
  {
    id: 6, type: "bakery", name: "Basque Burnt Cheesecake", category: "Bánh Kem", price: 135000,
    img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80",
    description: "Bánh phô mai nướng cháy xém phong cách Tây Ban Nha béo ngậy lòng đào.",
    ingredients: "Cream Cheese Philadelphia, Kem béo Whipping Cream, Trứng gà."
  },
  {
    id: 7, type: "bakery", name: "Mousse Trà Xanh Matcha", category: "Tráng Miệng", price: 90000,
    img: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80",
    description: "Matcha Uji Nhật Bản nguyên chất phối cùng lớp mousse sữa béo ngậy ngọt thanh.",
    ingredients: "Bột Matcha Uji, Sữa tươi tiệt trùng, Gelatin thực vật, Kem tươi."
  },
  {
    id: 8, type: "bakery", name: "Cinnamon Roll Cuộn Quế", category: "Bánh Mì", price: 55000,
    img: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=600&q=80",
    description: "Bánh mì cuộn bột quế nướng nóng hổi phủ sốt phô mai kem béo dịu.",
    ingredients: "Bột quế Ceylon, Bột mì nguyên cám, Đường nâu, Lớp sốt kem sữa."
  },
  {
    id: 9, type: "bakery", name: "Baguette Truyền Thống Pháp", category: "Bánh Mì", price: 35000,
    img: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=600&q=80",
    description: "Ổ bánh mì dài kiểu Pháp ruột mềm xốp nở đều và vỏ giòn tan thơm lừng.",
    ingredients: "Bột mì hữu cơ T65, Men tự nhiên Sourdough, Muối biển."
  },
  {
    id: 10, type: "bakery", name: "Tart Trứng Pastel de Nata", category: "Tráng Miệng", price: 40000,
    img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    description: "Vỏ ngàn lớp giòn rụm bọc lấy nhân trứng sữa béo thơm nướng caramen cháy cạnh.",
    ingredients: "Bột ngàn lớp bơ Pháp, Lòng đỏ trứng gà, Kem tươi, Đường cát."
  },
  {
    id: 11, type: "bakery", name: "Bánh Opera Sô-cô-la Pháp", category: "Bánh Kem", price: 115000,
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    description: "Tuyệt tác bánh 6 tầng vị hạnh nhân ngâm cà phê và sốt ganache sô-cô-la đen.",
    ingredients: "Bột hạnh nhân, Cà phê đen, Ganache Chocolate 70%, Bơ Pháp."
  },
  {
    id: 12, type: "bakery", name: "Bagel Hạt Vừng & Phô Mai", category: "Bánh Mì", price: 65000,
    img: "https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?auto=format&fit=crop&w=600&q=80",
    description: "Bánh vòng luộc nước sôi nướng dai giòn phủ hạt mè thơm kèm kem phô mai.",
    ingredients: "Bột mì nguyên cám, Mè rang, Hạt chia hữu cơ, Cream Cheese."
  },

  // --- 12 LOẠI THỨC UỐNG ---
  {
    id: 13, type: "drink", name: "Cà Phê Sữa Đá Truyền Thống", category: "Cà Phê", price: 35000,
    img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80",
    description: "Cà phê Robusta Đắk Lắk nguyên chất pha phin hòa quyện cùng sữa đặc béo ngọt.",
    ingredients: "Hạt Robusta mộc, Sữa đặc Ngôi Sao Phương Nam, Đá viên sạch."
  },
  {
    id: 14, type: "drink", name: "Cà Phê Đen Đá Pha Phin", category: "Cà Phê", price: 30000,
    img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
    description: "Hương vị cà phê đen đậm đà, vị đắng mạnh mẽ đặc trưng đánh thức ngày mới.",
    ingredients: "Hạt Robusta tuyển chọn, Nước tinh khiết đun sôi, Đá viên."
  },
  {
    id: 15, type: "drink", name: "Cà Phê Muối Xứ Huế", category: "Cà Phê", price: 42000,
    img: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80",
    description: "Sự kết hợp giữa vị đắng của cà phê và lớp kem mặn béo ngậy đặc trưng xứ Huế.",
    ingredients: "Cà phê phin, Kem béo mặn, Muối hồng Himalaya, Sữa tươi."
  },
  {
    id: 16, type: "drink", name: "Latte Nóng Nghệ Thuật (Hot Latte)", category: "Cà Phê Ý", price: 55000,
    img: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80",
    description: "Shot Espresso Arabica thơm lừng cùng sữa tươi đánh nóng tạo bọt vẽ hình điêu luyện.",
    ingredients: "Hạt Arabica Cầu Đất, Sữa tươi thanh trùng tiệt trùng."
  },
  {
    id: 17, type: "drink", name: "Cappuccino Ý Bọt Mịn", category: "Cà Phê Ý", price: 55000,
    img: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80",
    description: "Tỉ lệ hoàn hảo giữa espresso, sữa nóng và lớp bọt sữa dày rắc bột ca cao nồng nàn.",
    ingredients: "Espresso shot, Lớp foam sữa bồng bềnh, Bột cacao Bỉ rắc mặt."
  },
  {
    id: 18, type: "drink", name: "Cà Phê Caramel Macchiato", category: "Cà Phê Ý", price: 60000,
    img: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80",
    description: "Sự kết hợp 3 tầng đẹp mắt giữa sữa tươi vani ngọt dịu, espresso và sốt caramel vàng óng.",
    ingredients: "Espresso, Syrup Vani Pháp, Sữa tươi nóng, Sốt Caramel cao cấp."
  },
  {
    id: 19, type: "drink", name: "Nước Khoáng Tự Nhiên San Pellegrino (500ml)", category: "Nước Khoáng", price: 48000,
    img: "https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&w=600&q=80",
    description: "Nước khoáng thiên nhiên có ga cao cấp nhập khẩu từ nguồn suối khoáng Ý trứ danh.",
    ingredients: "Nước khoáng có ga tự nhiên nguyên chai."
  },
  {
    id: 20, type: "drink", name: "Nước Khoáng Thiên Nhiên Evian (500ml)", category: "Nước Khoáng", price: 45000,
    img: "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=80",
    description: "Nước khoáng không ga thuần khiết từ dãy Alps nước Pháp giàu khoáng chất tự nhiên.",
    ingredients: "Nước khoáng tinh khiết tự nhiên 100%."
  },
  {
    id: 21, type: "drink", name: "Nước Khoáng Đóng Chai La Vie (500ml)", category: "Nước Khoáng", price: 15000,
    img: "https://images.unsplash.com/photo-1559839914-17aae19cec71?auto=format&fit=crop&w=600&q=80",
    description: "Nước khoáng thiên nhiên đóng chai tiện lợi, thanh mát giải tỏa cơn khát.",
    ingredients: "Nước khoáng thiên nhiên giàu vi khoáng."
  },
  {
    id: 22, type: "drink", name: "Trà Đào Cam Sả Tươi", category: "Trà & Nước Ép", price: 45000,
    img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
    description: "Hương vị trà thanh mát kết hợp cùng sả thơm nồng, cam vàng và miếng đào giòn ngọt.",
    ingredients: "Cốt trà đen hảo hạng, Cam tươi, Sả tươi, Đào ngâm giòn."
  },
  {
    id: 23, type: "drink", name: "Nước Ép Cam Tươi Nguyên Chất", category: "Trà & Nước Ép", price: 40000,
    img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80",
    description: "Cam sành tươi ép trực tiếp giàu Vitamin C, bổ sung năng lượng tươi mới.",
    ingredients: "100% Nước cam vắt tươi, Đá viên (không chất bảo quản)."
  },
  {
    id: 24, type: "drink", name: "Matcha Latte Đá Nhật Bản", category: "Trà & Nước Ép", price: 58000,
    img: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80",
    description: "Trà xanh Matcha Uji cao cấp đánh sánh mịn cùng sữa tươi béo ngọt thanh mát.",
    ingredients: "Bột Matcha Uji Nhật Bản, Sữa tươi thanh trùng, Đá viên."
  }
];

const COUPONS = {
  "BANHMOI": { type: "percent", value: 0.10, label: "Giảm 10%" },
  "SWEET20": { type: "percent", value: 0.20, label: "Giảm 20%" },
  "GIAM50K": { type: "fixed", value: 50000, label: "Giảm 50.000đ" }
};

let appliedCoupon = null;
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// ==========================================
// 2. CHẾ ĐỘ DARK / LIGHT MODE
// ==========================================
function initTheme() {
  const currentTheme = localStorage.getItem("theme") || "light";
  const toggleBtn = document.getElementById("theme-toggle-btn");

  if (currentTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (toggleBtn) toggleBtn.innerText = "☀️";
  } else {
    document.body.classList.remove("dark-mode");
    if (toggleBtn) toggleBtn.innerText = "🌙";
  }
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark-mode");
  const toggleBtn = document.getElementById("theme-toggle-btn");

  if (isDark) {
    localStorage.setItem("theme", "dark");
    if (toggleBtn) toggleBtn.innerText = "☀️";
    showToast("Đã chuyển sang giao diện Tối 🌙", "info");
  } else {
    localStorage.setItem("theme", "light");
    if (toggleBtn) toggleBtn.innerText = "🌙";
    showToast("Đã chuyển sang giao diện Sáng ☀️", "info");
  }
}

// ==========================================
// 3. TOAST NOTIFICATION
// ==========================================
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// ==========================================
// 4. LOGIC AUTH (ĐĂNG NHẬP / ĐĂNG KÝ)
// ==========================================
function switchAuthTab(tab) {
  const loginForm = document.getElementById("form-login");
  const regForm = document.getElementById("form-register");
  const tabLogin = document.getElementById("tab-login");
  const tabReg = document.getElementById("tab-register");

  if (!loginForm || !regForm || !tabLogin || !tabReg) return;

  if (tab === 'login') {
    loginForm.classList.remove("hidden");
    regForm.classList.add("hidden");
    tabLogin.classList.add("active");
    tabReg.classList.remove("active");
  } else {
    loginForm.classList.add("hidden");
    regForm.classList.remove("hidden");
    tabLogin.classList.remove("active");
    tabReg.classList.add("active");
  }
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const phone = document.getElementById("reg-phone").value.trim();
  const password = document.getElementById("reg-password").value;

  const users = JSON.parse(localStorage.getItem("users_db")) || [];

  if (users.some(u => u.email === email || u.phone === phone)) {
    return alert("Email hoặc Số điện thoại này đã được đăng ký!");
  }

  const newUser = { name, email, phone, password };
  users.push(newUser);
  localStorage.setItem("users_db", JSON.stringify(users));
  localStorage.setItem("current_user", JSON.stringify(newUser));

  alert(`🎉 Chúc mừng ${name} đã đăng ký tài khoản thành công! Tặng bạn mã SWEET20 (giảm 20%).`);
  window.location.href = "index.html";
}

function handleLogin(e) {
  e.preventDefault();
  const account = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;

  const users = JSON.parse(localStorage.getItem("users_db")) || [];
  const foundUser = users.find(u => (u.email === account || u.phone === account) && u.password === password);

  if (foundUser) {
    localStorage.setItem("current_user", JSON.stringify(foundUser));
    alert(`Chào mừng ${foundUser.name} quay trở lại!`);
    window.location.href = "index.html";
  } else {
    alert("Sai email/số điện thoại hoặc mật khẩu! Vui lòng thử lại.");
  }
}

function handleLogout() {
  localStorage.removeItem("current_user");
  window.location.reload();
}

function checkUserLogin() {
  const userBox = document.getElementById("user-info-box");
  if (!userBox) return;

  const currentUser = JSON.parse(localStorage.getItem("current_user"));
  if (currentUser) {
    userBox.innerHTML = `
      <div class="user-badge">
        <span>👋 Chào, <strong>${currentUser.name}</strong></span>
        <button onclick="handleLogout()" class="btn-logout">Đăng xuất</button>
      </div>
    `;
    const custName = document.getElementById("cust-name");
    const custPhone = document.getElementById("cust-phone");
    if (custName) custName.value = currentUser.name;
    if (custPhone) custPhone.value = currentUser.phone;
  } else {
    userBox.innerHTML = `<a href="auth.html" class="btn-auth-link">Đăng Nhập / Đăng Ký</a>`;
  }
}

// ==========================================
// 5. CHATBOX HỖ TRỢ KHÁCH HÀNG
// ==========================================
function toggleChatBox() {
  const box = document.getElementById("chat-box");
  if (box) box.classList.toggle("active");
}

function handleUserChat(e) {
  e.preventDefault();
  const input = document.getElementById("chat-input");
  if (!input) return;
  const message = input.value.trim();
  if (!message) return;

  appendChatMessage(message, "user");
  input.value = "";

  setTimeout(() => {
    const botReply = generateBotResponse(message);
    appendChatMessage(botReply, "bot");
  }, 600);
}

function sendQuickMessage(text) {
  appendChatMessage(text, "user");
  setTimeout(() => {
    const botReply = generateBotResponse(text);
    appendChatMessage(botReply, "bot");
  }, 500);
}

function appendChatMessage(text, sender) {
  const messagesContainer = document.getElementById("chat-messages");
  if (!messagesContainer) return;

  const msgElem = document.createElement("div");
  msgElem.className = `chat-msg ${sender}`;
  msgElem.innerHTML = `<p>${text}</p>`;
  messagesContainer.appendChild(msgElem);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateBotResponse(query) {
  const q = query.toLowerCase();

  if (q.includes("bán chạy") || q.includes("ngon") || q.includes("gợi ý") || q.includes("hot")) {
    return "🔥 Top món được yêu thích nhất: <strong>Bánh Kem Dâu Chocolate</strong>, <strong>Croissant Bơ Pháp</strong> và <strong>Cà Phê Muối Xứ Huế</strong>. Bạn rất nên thử qua nhé!";
  } else if (q.includes("mã") || q.includes("giảm giá") || q.includes("voucher") || q.includes("khuyến mãi")) {
    return "🎁 Bạn có thể nhập mã <strong>SWEET20</strong> (giảm 20%), <strong>BANHMOI</strong> (giảm 10%), hoặc <strong>GIAM50K</strong> (giảm 50.000đ) tại khung giỏ hàng nhé!";
  } else if (q.includes("ship") || q.includes("giao hàng") || q.includes("phí")) {
    return "🚚 Tiệm hỗ trợ <strong>Miễn phí giao hàng</strong> cho đơn từ 200.000đ nội thành. Thời gian giao từ 30 - 45 phút bánh còn tươi nóng!";
  } else if (q.includes("giờ") || q.includes("mở cửa") || q.includes("địa chỉ")) {
    return "⏰ Tiệm mở cửa phục vụ từ <strong>07:00 sáng đến 22:00 tối</strong> hằng ngày tại địa chỉ: 123 Đường Bánh Ngọt, Quận 1, TP.HCM.";
  } else if (q.includes("chào") || q.includes("hello") || q.includes("hi")) {
    return "Dạ chào bạn! Tiệm bánh Sweet Bakery có thể hỗ trợ gì cho bạn hôm nay ạ?";
  } else {
    return "Dạ tiệm đã ghi nhận thắc mắc của bạn: <em>\"" + query + "\"</em>. Nhân viên tư vấn sẽ hỗ trợ bạn ngay qua hotline 0901234567 nhé!";
  }
}

// ==========================================
// 6. YÊU THÍCH (WISHLIST) & MENU
// ==========================================
function toggleWishlist(id) {
  const index = wishlist.indexOf(id);
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast("Đã bỏ khỏi danh sách yêu thích", "info");
  } else {
    wishlist.push(id);
    showToast("Đã thêm vào danh sách yêu thích ❤️", "success");
  }
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  renderMenu(PRODUCTS);
}

function renderMenu(items) {
  const bakeryContainer = document.getElementById("bakery-list");
  const drinksContainer = document.getElementById("drinks-list");
  if (!bakeryContainer || !drinksContainer) return;

  const bakeryItems = items.filter(p => p.type === "bakery");
  const drinksItems = items.filter(p => p.type === "drink");

  const createCardHTML = (p) => {
    const isFav = wishlist.includes(p.id);
    return `
      <div class="card">
        <button class="btn-wishlist ${isFav ? 'active' : ''}" onclick="toggleWishlist(${p.id})">
          ${isFav ? '❤️' : '🤍'}
        </button>
        <a href="product-detail.html?id=${p.id}" class="card-img-link">
          <img src="${p.img}" alt="${p.name}">
        </a>
        <div class="card-body">
          <a href="product-detail.html?id=${p.id}" class="product-title-link">
            <h3>${p.name}</h3>
          </a>
          <p class="price">${p.price.toLocaleString('vi-VN')}đ</p>
          <button class="btn-add" onclick="openOptionModal(${p.id})">Chọn Món & Tùy Biến</button>
        </div>
      </div>
    `;
  };

  bakeryContainer.innerHTML = bakeryItems.map(createCardHTML).join("") || `<p style="grid-column: 1/-1; text-align:center; color:#888;">Không tìm thấy bánh phù hợp</p>`;
  drinksContainer.innerHTML = drinksItems.map(createCardHTML).join("") || `<p style="grid-column: 1/-1; text-align:center; color:#888;">Không tìm thấy thức uống phù hợp</p>`;
}

function filterProducts() {
  const searchBox = document.getElementById("search-box");
  if (!searchBox) return;
  const keyword = searchBox.value.toLowerCase();
  const filtered = PRODUCTS.filter(p => p.name.toLowerCase().includes(keyword));
  renderMenu(filtered);
}

// ==========================================
// 7. TÙY CHỌN SIZE & OPTIONS (MODAL)
// ==========================================
function openOptionModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById("option-modal");
  const content = document.getElementById("modal-content");
  if (!modal || !content) return;

  const isDrink = product.type === "drink";

  content.innerHTML = `
    <div class="modal-product-header">
      <img src="${product.img}" alt="${product.name}">
      <div>
        <h3>${product.name}</h3>
        <p style="color:var(--accent-color);font-weight:700;">${product.price.toLocaleString('vi-VN')}đ</p>
      </div>
    </div>

    <div class="modal-opt-group">
      <label>Chọn Kích Thước (Size):</label>
      <select id="opt-size">
        <option value="Size Vừa (M)">Size Vừa (M) - Mặc định</option>
        <option value="Size Lớn (L)">Size Lớn (+10.000đ)</option>
      </select>
    </div>

    ${isDrink ? `
      <div class="modal-opt-group">
        <label>Mức Độ Ngọt (Đường):</label>
        <select id="opt-sugar">
          <option value="100% Đường">100% Đường (Chuẩn)</option>
          <option value="70% Đường">70% Đường</option>
          <option value="50% Đường">50% Đường (Ít ngọt)</option>
          <option value="Không đường">Không đường</option>
        </select>
      </div>

      <div class="modal-opt-group">
        <label>Lượng Đá:</label>
        <select id="opt-ice">
          <option value="100% Đá">100% Đá (Chuẩn)</option>
          <option value="50% Đá">50% Đá (Ít đá)</option>
          <option value="Không đá">Không đá</option>
        </select>
      </div>
    ` : `
      <div class="modal-opt-group">
        <label>Ghi chú bánh (Nến/Dao/Lời chúc):</label>
        <input type="text" id="opt-note" placeholder="VD: Ghi lời chúc Happy Birthday..." style="width:100%;padding:8px 10px;border:1px solid var(--border-color);border-radius:6px;background:var(--input-bg);color:var(--text-main);">
      </div>
    `}

    <button class="btn-primary" style="width:100%;margin-top:10px;" onclick="confirmAddToCart(${product.id})">
      Thêm Vào Giỏ Hàng
    </button>
  `;

  modal.classList.add("active");
}

function closeOptionModal() {
  const modal = document.getElementById("option-modal");
  if (modal) modal.classList.remove("active");
}

function confirmAddToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  const sizeElem = document.getElementById("opt-size");
  const size = sizeElem ? sizeElem.value : "Mặc định";
  
  let extraPrice = size.includes("Size Lớn") ? 10000 : 0;
  let optionText = size;

  if (product.type === "drink") {
    const sugar = document.getElementById("opt-sugar").value;
    const ice = document.getElementById("opt-ice").value;
    optionText = `${size} | ${sugar} | ${ice}`;
  } else {
    const note = document.getElementById("opt-note")?.value;
    if (note) optionText += ` (Ghi chú: ${note})`;
  }

  const finalPrice = product.price + extraPrice;
  const cartKey = `${product.id}-${optionText}`;

  const found = cart.find(item => item.cartKey === cartKey);
  if (found) {
    found.qty += 1;
  } else {
    cart.push({
      ...product,
      cartKey: cartKey,
      price: finalPrice,
      optionText: optionText,
      qty: 1
    });
  }

  updateCart();
  closeOptionModal();
  showToast(`Đã thêm ${product.name} vào giỏ hàng!`, "success");
}

// ==========================================
// 8. ĐẶT BÁNH THEO YÊU CẦU (CUSTOM CAKE STUDIO)
// ==========================================
function calcCustomPrice() {
  const sizeInput = document.querySelector('input[name="cake-size"]:checked');
  const sponge = document.getElementById("cake-sponge")?.value || "";
  
  let basePrice = sizeInput ? parseInt(sizeInput.dataset.price) : 250000;
  if (sponge.includes("+20.000đ")) basePrice += 20000;
  if (sponge.includes("+25.000đ")) basePrice += 25000;
  if (sponge.includes("+30.000đ")) basePrice += 30000;

  const totalElem = document.getElementById("custom-total-price");
  if (totalElem) totalElem.innerText = basePrice.toLocaleString('vi-VN') + "đ";
  
  const prevSize = document.getElementById("prev-size");
  if (prevSize && sizeInput) prevSize.innerText = sizeInput.value;

  return basePrice;
}

function handleCustomCakeSubmit(e) {
  e.preventDefault();
  const size = document.querySelector('input[name="cake-size"]:checked').value;
  const sponge = document.getElementById("cake-sponge").value;
  const filling = document.getElementById("cake-filling").value;
  const message = document.getElementById("cake-message").value;
  const date = document.getElementById("cake-date").value;
  const time = document.getElementById("cake-time").value;
  const finalPrice = calcCustomPrice();

  const customCakeItem = {
    id: 999,
    name: "🎂 Bánh Sinh Nhật Tự Thiết Kế",
    category: "Custom Cake",
    price: finalPrice,
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    cartKey: `custom-cake-${Date.now()}`,
    optionText: `${size} | ${sponge} | ${filling} | Lời chúc: "${message}" | Nhận: ${date} ${time}`,
    qty: 1
  };

  cart.push(customCakeItem);
  updateCart();
  toggleCart();
  showToast("Đã thêm chiếc bánh tự thiết kế vào giỏ hàng!", "success");
}

// ==========================================
// 9. ĐÁNH GIÁ SẢN PHẨM (REVIEWS)
// ==========================================
function renderReviews(productId) {
  const list = document.getElementById("reviews-list");
  if (!list) return;

  const reviewsDb = JSON.parse(localStorage.getItem("reviews_db")) || {};
  const productReviews = reviewsDb[productId] || [
    { author: "Hoàng Yến", stars: 5, date: "15/08/2026", comment: "Bánh thơm bơ, không bị quá ngọt, giao tới còn giữ lạnh rất tốt!" },
    { author: "Minh Tuấn", stars: 4, date: "18/08/2026", comment: "Cốt bánh mềm xốp, ăn kèm sốt socola rất hợp miệng." }
  ];

  list.innerHTML = productReviews.map(r => `
    <div class="review-item">
      <div class="review-item-header">
        <span class="review-author">${r.author} - ${'⭐'.repeat(r.stars)}</span>
        <span class="review-date">${r.date}</span>
      </div>
      <p class="review-text">${r.comment}</p>
    </div>
  `).join("");
}

function handleReviewSubmit(e) {
  e.preventDefault();
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get("id")) || 1;

  const stars = parseInt(document.getElementById("review-stars").value);
  const comment = document.getElementById("review-comment").value.trim();
  const currentUser = JSON.parse(localStorage.getItem("current_user")) || { name: "Khách Ẩn Danh" };

  const reviewsDb = JSON.parse(localStorage.getItem("reviews_db")) || {};
  if (!reviewsDb[productId]) reviewsDb[productId] = [];

  reviewsDb[productId].unshift({
    author: currentUser.name,
    stars: stars,
    date: new Date().toLocaleDateString('vi-VN'),
    comment: comment
  });

  localStorage.setItem("reviews_db", JSON.stringify(reviewsDb));
  document.getElementById("review-comment").value = "";
  renderReviews(productId);
  showToast("Cảm ơn bạn đã gửi đánh giá!", "success");
}

// ==========================================
// 10. GIỎ HÀNG & MÃ GIẢM GIÁ
// ==========================================
function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  
  const countElem = document.getElementById("cart-count");
  if (countElem) {
    countElem.innerText = cart.reduce((sum, item) => sum + item.qty, 0);
  }

  const itemsElem = document.getElementById("cart-items");
  if (!itemsElem) return;

  itemsElem.innerHTML = cart.length === 0 
    ? `<p style="text-align:center;color:#888;padding:20px 0;">Giỏ hàng đang trống</p>`
    : cart.map((item, idx) => `
      <div class="cart-item">
        <div class="cart-item-details">
          <strong>${item.name}</strong>
          <span class="cart-item-opt">${item.optionText || 'Tiêu chuẩn'}</span>
          <span style="color:var(--accent-color);font-weight:600;margin-top:4px;">${item.price.toLocaleString('vi-VN')}đ x${item.qty}</span>
        </div>
        <button onclick="removeFromCart(${idx})" style="border:none;background:none;color:red;cursor:pointer;font-weight:bold;font-size:1.1rem;">&times;</button>
      </div>
    `).join("");

  calculateBill();
}

function calculateBill() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  let discount = 0;

  if (appliedCoupon && subtotal > 0) {
    if (appliedCoupon.type === "percent") {
      discount = subtotal * appliedCoupon.value;
    } else if (appliedCoupon.type === "fixed") {
      discount = appliedCoupon.value;
    }
  }

  if (discount > subtotal) discount = subtotal;
  const finalTotal = subtotal - discount;

  const subtotalElem = document.getElementById("cart-subtotal");
  const discountElem = document.getElementById("cart-discount");
  const totalElem = document.getElementById("cart-total");

  if (subtotalElem) subtotalElem.innerText = subtotal.toLocaleString('vi-VN') + "đ";
  if (discountElem) discountElem.innerText = "-" + discount.toLocaleString('vi-VN') + "đ";
  if (totalElem) totalElem.innerText = finalTotal.toLocaleString('vi-VN') + "đ";

  return { subtotal, discount, finalTotal };
}

function applyCoupon() {
  const input = document.getElementById("coupon-input");
  const msg = document.getElementById("coupon-msg");
  if (!input || !msg) return;

  const code = input.value.trim().toUpperCase();
  if (!code) return showToast("Vui lòng nhập mã giảm giá!", "error");

  if (COUPONS[code]) {
    appliedCoupon = { code: code, ...COUPONS[code] };
    msg.innerText = `Áp dụng thành công mã ${code} (${appliedCoupon.label})!`;
    msg.className = "coupon-msg success";
    showToast(`Áp dụng mã ${code} thành công!`, "success");
    calculateBill();
  } else {
    appliedCoupon = null;
    msg.innerText = "Mã không hợp lệ hoặc đã hết hạn!";
    msg.className = "coupon-msg error";
    showToast("Mã voucher không đúng!", "error");
    calculateBill();
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
  showToast("Đã xóa món khỏi giỏ hàng", "info");
}

function toggleCart() {
  const drawer = document.getElementById("cart-drawer");
  if (drawer) drawer.classList.toggle("open");
}

// ==========================================
// 11. ĐẶT HÀNG & ADMIN DASHBOARD
// ==========================================
function handleCheckout(e) {
  e.preventDefault();
  if (cart.length === 0) return showToast("Giỏ hàng đang trống!", "error");

  const { subtotal, discount, finalTotal } = calculateBill();
  const orders = JSON.parse(localStorage.getItem("orders_db")) || [];
  
  const order = {
    id: "DH" + Math.floor(1000 + Math.random() * 9000),
    name: document.getElementById("cust-name").value,
    phone: document.getElementById("cust-phone").value,
    address: document.getElementById("cust-address").value,
    items: cart.map(i => `${i.name} [${i.optionText}] (x${i.qty})`).join("<br>"),
    subtotal: subtotal,
    discount: discount,
    voucherCode: appliedCoupon ? appliedCoupon.code : "Không có",
    total: finalTotal,
    status: "Chờ xác nhận",
    date: new Date().toLocaleString('vi-VN')
  };

  orders.push(order);
  localStorage.setItem("orders_db", JSON.stringify(orders));

  cart = [];
  appliedCoupon = null;
  updateCart();
  toggleCart();
  showToast(`Đặt hàng thành công! Mã đơn: ${order.id}`, "success");
}

function changeOrderStatus(orderId, newStatus) {
  const orders = JSON.parse(localStorage.getItem("orders_db")) || [];
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    localStorage.setItem("orders_db", JSON.stringify(orders));
    renderAdminOrders();
    showToast(`Đã cập nhật đơn #${orderId} sang "${newStatus}"`, "info");
  }
}

function printInvoice(orderId) {
  const orders = JSON.parse(localStorage.getItem("orders_db")) || [];
  const order = orders.find(o => o.id === orderId);
  if (!order) return;

  const printWindow = window.open('', '', 'width=650,height=700');
  printWindow.document.write(`
    <html>
      <head>
        <title>Hóa Đơn - ${order.id}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 25px; line-height: 1.5; }
          .header { text-align: center; border-bottom: 2px dashed #333; padding-bottom: 12px; margin-bottom: 15px; }
          .items { margin: 15px 0; border-bottom: 1px solid #ddd; padding-bottom: 15px; }
          .total { font-size: 1.2rem; font-weight: bold; text-align: right; margin-top: 15px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h2>🍰 SWEET BAKERY & CAFÉ</h2>
          <p>Phiếu Thanh Toán & Giao Hàng</p>
          <p><strong>Mã Đơn: #${order.id}</strong> | Ngày: ${order.date}</p>
        </div>
        <p><strong>Khách hàng:</strong> ${order.name}</p>
        <p><strong>Số điện thoại:</strong> ${order.phone}</p>
        <p><strong>Địa chỉ:</strong> ${order.address}</p>
        <div class="items">
          <h4>Chi tiết món:</h4>
          <p>${order.items}</p>
        </div>
        <p><strong>Voucher:</strong> ${order.voucherCode}</p>
        <p class="total">TỔNG TIỀN: ${order.total.toLocaleString('vi-VN')}đ</p>
        <p style="text-align:center;margin-top:30px;font-style:italic;">Cảm ơn quý khách và hẹn gặp lại!</p>
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
}

function renderAdminOrders() {
  const tbody = document.getElementById("orders-tbody");
  if (!tbody) return;
  const orders = JSON.parse(localStorage.getItem("orders_db")) || [];

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingCount = orders.filter(o => o.status === "Chờ xác nhận").length;

  const statOrders = document.getElementById("stat-total-orders");
  const statRev = document.getElementById("stat-total-revenue");
  const statPend = document.getElementById("stat-pending-orders");

  if (statOrders) statOrders.innerText = orders.length;
  if (statRev) statRev.innerText = totalRevenue.toLocaleString('vi-VN') + "đ";
  if (statPend) statPend.innerText = pendingCount;

  tbody.innerHTML = orders.length === 0 
    ? `<tr><td colspan="7" style="text-align:center;color:#888;">Chưa có đơn hàng nào</td></tr>`
    : orders.map(o => `
      <tr>
        <td><strong>#${o.id}</strong><br><small style="color:#777;">${o.date}</small></td>
        <td><strong>${o.name}</strong><br>${o.phone}</td>
        <td>${o.address}</td>
        <td>${o.items}</td>
        <td style="color:var(--accent-color);font-weight:700;">${o.total.toLocaleString('vi-VN')}đ</td>
        <td>
          <select class="status-select" onchange="changeOrderStatus('${o.id}', this.value)">
            <option value="Chờ xác nhận" ${o.status === "Chờ xác nhận" ? "selected" : ""}>Chờ xác nhận</option>
            <option value="Đang làm bánh" ${o.status === "Đang làm bánh" ? "selected" : ""}>Đang làm bánh</option>
            <option value="Đang giao hàng" ${o.status === "Đang giao hàng" ? "selected" : ""}>Đang giao hàng</option>
            <option value="Hoàn thành" ${o.status === "Hoàn thành" ? "selected" : ""}>Hoàn thành</option>
          </select>
        </td>
        <td>
          <button class="btn-print" onclick="printInvoice('${o.id}')">🖨️ In Bill</button>
        </td>
      </tr>
    `).join("");
}

function clearOrders() {
  if (confirm("Bạn có chắc muốn xóa tất cả đơn hàng?")) {
    localStorage.removeItem("orders_db");
    renderAdminOrders();
    showToast("Đã xóa toàn bộ đơn hàng trong Database", "info");
  }
}

// ==========================================
// 12. TRANG CHI TIẾT SẢN PHẨM
// ==========================================
function renderProductDetail() {
  const container = document.getElementById("product-detail-container");
  if (!container) return;

  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get("id")) || 1;
  const product = PRODUCTS.find(p => p.id === productId);

  if (!product) return;

  container.innerHTML = `
    <div class="detail-grid">
      <div class="detail-image-box">
        <img src="${product.img}" alt="${product.name}">
      </div>
      <div class="detail-info">
        <span class="category-tag">${product.category.toUpperCase()}</span>
        <h1>${product.name}</h1>
        <p class="detail-price">${product.price.toLocaleString('vi-VN')}đ</p>
        
        <div class="detail-block">
          <h3>Mô tả sản phẩm</h3>
          <p>${product.description}</p>
        </div>

        <div class="detail-block">
          <h3>Thành phần</h3>
          <p class="ingredients">${product.ingredients}</p>
        </div>

        <div class="quantity-add-group">
          <button class="btn-primary" onclick="openOptionModal(${product.id})">
            🛒 Tùy Chọn & Thêm Vào Giỏ Hàng
          </button>
        </div>
      </div>
    </div>
  `;

  renderReviews(productId);
}

// ==========================================
// 13. KHỞI CHẠY HỆ THỐNG
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  checkUserLogin();
  renderMenu(PRODUCTS);
  renderProductDetail();
  renderAdminOrders();
  updateCart();
});