const defaultServices = [
  {
    id: 1,
    icon: "💻",
    title: "Website Development",
    category: "Web Development",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    description:
      "Responsive and professional websites for business, portfolio, ecommerce, and service companies.",
    price: "Rs. 15,000",
  },
  {
    id: 2,
    icon: "📱",
    title: "Mobile App Design",
    category: "App Development",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80",
    description:
      "Clean mobile app interfaces and practical business applications for better customer service.",
    price: "Rs. 35,000",
  },
  {
    id: 3,
    icon: "📊",
    title: "Management System",
    category: "Business Software",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    description:
      "Simple dashboards for managing customers, orders, staff, reports, and business operations.",
    price: "Rs. 45,000",
  },
  {
    id: 4,
    icon: "📢",
    title: "Digital Marketing",
    category: "Marketing",
    image:
      "https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&w=900&q=80",
    description:
      "Strategic digital promotion to improve visibility, customer engagement, and business growth.",
    price: "Rs. 12,000",
  },
  {
    id: 5,
    icon: "🛒",
    title: "Ecommerce Solution",
    category: "Web Development",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80",
    description:
      "Online shopping solutions with product management, customer orders, and payment support.",
    price: "Rs. 30,000",
  },
  {
    id: 6,
    icon: "🎨",
    title: "Brand Identity Design",
    category: "Design",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=80",
    description:
      "Professional visual identity design to help businesses build a clear and memorable brand.",
    price: "Rs. 10,000",
  },
];

const serviceCards = document.getElementById("serviceCards");
const adminServiceList = document.getElementById("adminServiceList");
const serviceForm = document.getElementById("serviceForm");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const resetBtn = document.getElementById("resetBtn");
const formTitle = document.getElementById("formTitle");
const saveBtn = document.getElementById("saveBtn");
const toast = document.getElementById("toast");

let services = JSON.parse(localStorage.getItem("novabiz-services")) || defaultServices;

function saveServices() {
  localStorage.setItem("novabiz-services", JSON.stringify(services));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

serviceCards.innerHTML = "";
adminServiceList.innerHTML = "";

  if (serviceCards) {
  serviceCards.innerHTML = "";
}

if (adminServiceList) {
  adminServiceList.innerHTML = "";
}

  services.forEach((service) => {
    const publicCard = document.createElement("article");
    publicCard.className = "card";
    publicCard.innerHTML = `
      <div class="icon">${service.icon}</div>
      <h3>${service.title}</h3>
      <p>${service.description}</p>
      <div class="card-footer">
        <span class="price">From ${service.price}</span>
        <a href="#contact" class="btn btn-light">Enquire</a>
      </div>
    `;
    serviceCards.appendChild(publicCard);

    const adminItem = document.createElement("div");
    adminItem.className = "admin-item";
    adminItem.innerHTML = `
      <div>
        <h4>${service.icon} ${service.title}</h4>
        <small>${service.price}</small>
      </div>
      <div class="admin-actions">
        <button class="edit-btn" onclick="editService(${service.id})">Edit</button>
        <button class="delete-btn" onclick="deleteService(${service.id})">Delete</button>
      </div>
    `;
    adminServiceList.appendChild(adminItem);
  });


serviceForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const id = document.getElementById("serviceId").value;
  const service = {
    id: id ? Number(id) : Date.now(),
    icon: document.getElementById("serviceIcon").value.trim(),
    title: document.getElementById("serviceTitle").value.trim(),
    price: document.getElementById("servicePrice").value.trim(),
    description: document.getElementById("serviceDescription").value.trim()
  };

  if (id) {
    services = services.map((item) => (item.id === Number(id) ? service : item));
    showToast("Service updated successfully.");
  } else {
    services.push(service);
    showToast("Service added successfully.");
  }

  saveServices();
  resetForm();
  renderServices();
});

function editService(id) {
  const service = services.find((item) => item.id === id);
  if (!service) return;

  document.getElementById("serviceId").value = service.id;
  document.getElementById("serviceIcon").value = service.icon;
  document.getElementById("serviceTitle").value = service.title;
  document.getElementById("servicePrice").value = service.price;
  document.getElementById("serviceDescription").value = service.description;

  formTitle.textContent = "Edit Service";
  saveBtn.textContent = "Save Changes";
  cancelEditBtn.classList.remove("hidden");

  serviceForm.scrollIntoView({ behavior: "smooth", block: "center" });
}

function deleteService(id) {
  const confirmed = confirm("Are you sure you want to delete this service?");
  if (!confirmed) return;

  services = services.filter((item) => item.id !== id);
  saveServices();
  renderServices();
  resetForm();
  showToast("Service deleted.");
}

function resetForm() {
  serviceForm.reset();
  document.getElementById("serviceId").value = "";
  formTitle.textContent = "Add New Service";
  saveBtn.textContent = "Add Service";
  cancelEditBtn.classList.add("hidden");
}

cancelEditBtn.addEventListener("click", resetForm);

resetBtn.addEventListener("click", () => {
  const confirmed = confirm("Reset services to the original demo data?");
  if (!confirmed) return;

  services = [...defaultServices];
  saveServices();
  resetForm();
  renderServices();
  showToast("Demo data restored.");
});

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  event.target.reset();
  showToast("Thank you! Your message has been submitted.");
});

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuBtn.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
renderServices();
