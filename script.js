
const WHATSAPP_NUMBER = "6281234567890";
// Ganti dengan nomor WhatsApp bisnis rental mobil.

const cars = [
  {
    id: 1,
    name: "Honda Brio",
    category: "city",
    categoryName: "City Car",
    transmission: "Automatic",
    seats: 5,
    luggage: 2,
    price: 250000,
    badge: "CITY FAVORITE",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85",
    description: "Mobil compact yang praktis untuk menjelajahi kota dan aktivitas harian."
  },
  {
    id: 2,
    name: "Toyota Avanza",
    category: "mpv",
    categoryName: "Family MPV",
    transmission: "Manual",
    seats: 7,
    luggage: 3,
    price: 350000,
    badge: "FAMILY CHOICE",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85",
    description: "Pilihan keluarga dengan kabin lega untuk perjalanan bersama."
  },
  {
    id: 3,
    name: "Mitsubishi Xpander",
    category: "mpv",
    categoryName: "Premium MPV",
    transmission: "Automatic",
    seats: 7,
    luggage: 3,
    price: 450000,
    badge: "POPULAR",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=85",
    description: "MPV modern dengan kenyamanan untuk perjalanan jarak dekat maupun jauh."
  },
  {
    id: 4,
    name: "Toyota Fortuner",
    category: "suv",
    categoryName: "Premium SUV",
    transmission: "Automatic",
    seats: 7,
    luggage: 4,
    price: 850000,
    badge: "PREMIUM",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85",
    description: "SUV tangguh dan elegan untuk perjalanan bisnis maupun liburan."
  },
  {
    id: 5,
    name: "Honda HR-V",
    category: "suv",
    categoryName: "Compact SUV",
    transmission: "Automatic",
    seats: 5,
    luggage: 3,
    price: 550000,
    badge: "URBAN STYLE",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=85",
    description: "SUV stylish yang cocok untuk menjelajahi kota dengan nyaman."
  },
  {
    id: 6,
    name: "Toyota Innova Zenix",
    category: "mpv",
    categoryName: "Premium Family",
    transmission: "Automatic",
    seats: 7,
    luggage: 4,
    price: 750000,
    badge: "BEST COMFORT",
    image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=900&q=85",
    description: "Kabin nyaman dan lega untuk keluarga atau perjalanan bisnis."
  }
];

const formatRupiah = amount =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(amount);

const carGrid = document.getElementById("carGrid");
const fleetFilters = document.getElementById("fleetFilters");
const sortCars = document.getElementById("sortCars");
const selectedCar = document.getElementById("selectedCar");
const startDate = document.getElementById("startDate");
const endDate = document.getElementById("endDate");
const rentalDuration = document.getElementById("rentalDuration");
const rentalTotal = document.getElementById("rentalTotal");
const bookingForm = document.getElementById("bookingForm");
const modal = document.getElementById("carModal");
const toast = document.getElementById("toast");

let activeCategory = "all";
let selectedModalCar = null;

function renderCars() {
  let filtered = cars.filter(car =>
    activeCategory === "all" || car.category === activeCategory
  );

  if (sortCars.value === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortCars.value === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  carGrid.innerHTML = filtered.map(car => `
    <article class="car-card">
      <div class="car-image">
        <img src="${car.image}" alt="${car.name}" loading="lazy">
        <span class="car-badge">${car.badge}</span>
      </div>

      <div class="car-info">
        <span class="car-category">${car.categoryName}</span>
        <h3>${car.name}</h3>

        <div class="car-specs">
          <span><i class="fa-solid fa-users"></i>${car.seats} Seats</span>
          <span><i class="fa-solid fa-gears"></i>${car.transmission}</span>
          <span><i class="fa-solid fa-suitcase"></i>${car.luggage} Bags</span>
        </div>

        <div class="car-bottom">
          <div class="car-price">
            <strong>${formatRupiah(car.price)}</strong>
            <span>per day</span>
          </div>
          <div class="car-actions">
            <button data-detail="${car.id}">Details</button>
            <button data-book="${car.id}">Book Now</button>
          </div>
        </div>
      </div>
    </article>
  `).join("");

  if (!filtered.length) {
    carGrid.innerHTML = "<p>Mobil tidak ditemukan.</p>";
  }
}

fleetFilters.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  activeCategory = button.dataset.filter;

  fleetFilters.querySelectorAll(".filter-btn").forEach(item => {
    item.classList.toggle("active", item === button);
  });

  renderCars();
});

sortCars.addEventListener("change", renderCars);

document.getElementById("findCar").addEventListener("click", () => {
  activeCategory = document.getElementById("quickCategory").value;
  const transmission = document.getElementById("quickTransmission").value;

  fleetFilters.querySelectorAll(".filter-btn").forEach(button => {
    button.classList.toggle("active", button.dataset.filter === activeCategory);
  });

  renderCars();

  if (transmission !== "all") {
    const filtered = cars.filter(car =>
      (activeCategory === "all" || car.category === activeCategory) &&
      car.transmission === transmission
    );

    carGrid.innerHTML = filtered.map(car => `
      <article class="car-card">
        <div class="car-image">
          <img src="${car.image}" alt="${car.name}" loading="lazy">
          <span class="car-badge">${car.badge}</span>
        </div>
        <div class="car-info">
          <span class="car-category">${car.categoryName}</span>
          <h3>${car.name}</h3>
          <div class="car-specs">
            <span>${car.seats} Seats</span>
            <span>${car.transmission}</span>
          </div>
          <div class="car-bottom">
            <div class="car-price"><strong>${formatRupiah(car.price)}</strong><span>per day</span></div>
            <div class="car-actions">
              <button data-detail="${car.id}">Details</button>
              <button data-book="${car.id}">Book Now</button>
            </div>
          </div>
        </div>
      </article>
    `).join("");
  }

  document.getElementById("fleet").scrollIntoView({ behavior: "smooth" });
});

function populateCarSelect() {
  selectedCar.innerHTML = `
    <option value="">Choose a vehicle</option>
    ${cars.map(car => `
      <option value="${car.id}">${car.name} — ${formatRupiah(car.price)}/day</option>
    `).join("")}
  `;
}

function openModal(car) {
  selectedModalCar = car;

  document.getElementById("modalImage").src = car.image;
  document.getElementById("modalImage").alt = car.name;
  document.getElementById("modalCategory").textContent = car.categoryName;
  document.getElementById("modalName").textContent = car.name;
  document.getElementById("modalDescription").textContent = car.description;
  document.getElementById("modalSpecs").innerHTML = `
    <span><i class="fa-solid fa-users"></i> ${car.seats} Seats</span>
    <span><i class="fa-solid fa-gears"></i> ${car.transmission}</span>
    <span><i class="fa-solid fa-suitcase"></i> ${car.luggage} Bags</span>
  `;
  document.getElementById("modalPrice").textContent =
    `${formatRupiah(car.price)} / day`;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

carGrid.addEventListener("click", event => {
  const detailButton = event.target.closest("[data-detail]");
  const bookButton = event.target.closest("[data-book]");

  if (detailButton) {
    const car = cars.find(item => item.id === Number(detailButton.dataset.detail));
    if (car) openModal(car);
  }

  if (bookButton) {
    selectedCar.value = bookButton.dataset.book;
    updateBookingSummary();
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  }
});

document.querySelectorAll("[data-close-modal]").forEach(element => {
  element.addEventListener("click", closeModal);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

document.getElementById("modalBook").addEventListener("click", () => {
  if (!selectedModalCar) return;

  selectedCar.value = String(selectedModalCar.id);
  updateBookingSummary();
  closeModal();

  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
});

function getDuration() {
  if (!startDate.value || !endDate.value) return 0;

  const start = new Date(`${startDate.value}T00:00:00`);
  const end = new Date(`${endDate.value}T00:00:00`);

  return Math.ceil((end - start) / 86400000);
}

function updateBookingSummary() {
  const car = cars.find(item => item.id === Number(selectedCar.value));
  const days = getDuration();

  if (!car) {
    rentalTotal.textContent = "Select a vehicle";
    rentalDuration.textContent = "-";
    return;
  }

  if (days <= 0) {
    rentalTotal.textContent = "Select valid dates";
    rentalDuration.textContent = "-";
    return;
  }

  const rentalType = document.getElementById("rentalType").value;
  const driverFee = rentalType === "driver" ? 150000 * days : 0;
  const total = car.price * days + driverFee;

  rentalDuration.textContent = `${days} day${days > 1 ? "s" : ""}`;
  rentalTotal.textContent = formatRupiah(total);
}

[selectedCar, startDate, endDate, document.getElementById("rentalType")]
  .forEach(element => element.addEventListener("change", updateBookingSummary));

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

startDate.min = localToday;
endDate.min = localToday;

startDate.addEventListener("change", () => {
  endDate.min = startDate.value || localToday;

  if (endDate.value && endDate.value <= startDate.value) {
    endDate.value = "";
  }

  updateBookingSummary();
});

bookingForm.addEventListener("submit", event => {
  event.preventDefault();

  const car = cars.find(item => item.id === Number(selectedCar.value));
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const rentalType = document.getElementById("rentalType").value;
  const pickup = document.getElementById("pickupLocation").value.trim();
  const days = getDuration();

  if (!car || !name || !phone || !pickup || !startDate.value || !endDate.value) {
    showToast("Mohon lengkapi semua informasi booking.");
    return;
  }

  if (days <= 0) {
    showToast("Tanggal kembali harus setelah tanggal pickup.");
    return;
  }

  const digits = phone.replace(/\D/g, "");

  if (digits.length < 9 || digits.length > 15) {
    showToast("Nomor WhatsApp tidak valid.");
    return;
  }

  const driverFee = rentalType === "driver" ? 150000 * days : 0;
  const total = car.price * days + driverFee;

  const message = `
Halo Motion Rental! Saya ingin mengajukan pemesanan mobil.

*DATA PELANGGAN*
Nama: ${name}
WhatsApp: ${phone}

*DETAIL RENTAL*
Mobil: ${car.name}
Kategori: ${car.categoryName}
Transmisi: ${car.transmission}
Jenis rental: ${rentalType === "driver" ? "Dengan Driver" : "Self Drive"}
Tanggal pickup: ${startDate.value}
Tanggal kembali: ${endDate.value}
Durasi: ${days} hari
Lokasi pickup: ${pickup}

*ESTIMASI BIAYA*
Harga mobil: ${formatRupiah(car.price)} x ${days} hari
Biaya driver: ${formatRupiah(driverFee)}
Total estimasi: ${formatRupiah(total)}

Mohon informasi ketersediaan mobil dan konfirmasi booking. Terima kasih.
  `.trim();

  const WHATSAPP_NUMBER = window.MOTION_RENTAL_WHATSAPP || "6281234567890";

  if (WHATSAPP_NUMBER === "6281234567890") {
    showToast("Ganti nomor WhatsApp demo di script.js terlebih dahulu.");
    return;
  }

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer"
  );
});

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  const icon = menuToggle.querySelector("i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.querySelector("i").className = "fa-solid fa-bars";
  });
});

// Initial setup
renderCars();
populateCarSelect();
updateBookingSummary();
