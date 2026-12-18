const sectors = [...document.querySelectorAll(".sector")];
const filters = [...document.querySelectorAll(".filter-chip")];
const ticketCount = document.querySelector("#ticket-count");
const sectorName = document.querySelector("#selected-sector");
const sectorVibe = document.querySelector("#selected-vibe");
const totalPrice = document.querySelector("#ticket-total");
const pointsEarned = document.querySelector("#points-earned");
const reserveButton = document.querySelector("#reserve-button");
const toast = document.querySelector("#toast");
const ticketDialog = document.querySelector("#ticket-dialog");
let selectedSector = null;
let quantity = 1;
let toastTimer;

const vibeNames = {
  active: "Active · chants & atmosphere",
  social: "Social · bring your crew",
  family: "Family · room for everyone",
  vip: "Premium · the best of the best",
};

function updateSelection() {
  ticketCount.textContent = quantity;
  if (!selectedSector) {
    totalPrice.textContent = "—";
    pointsEarned.textContent = `+${40 * quantity} points`;
    return;
  }
  const price = Number(selectedSector.dataset.price);
  totalPrice.textContent = `₾${price * quantity}`;
  pointsEarned.textContent = `+${40 * quantity} points`;
  reserveButton.disabled = false;
  reserveButton.innerHTML = `Reserve ${quantity === 1 ? "seat" : "seats"} <span aria-hidden="true">→</span>`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2800);
}

sectors.forEach((sector) => {
  sector.addEventListener("click", () => {
    selectedSector = sector;
    sectors.forEach((item) => item.classList.toggle("selected", item === sector));
    sectorName.textContent = sector.dataset.sector;
    sectorVibe.textContent = vibeNames[sector.dataset.vibe];
    updateSelection();
  });
});

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const activeFilter = filter.dataset.filter;
    filters.forEach((item) => {
      const isSelected = item === filter;
      item.classList.toggle("selected", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });
    sectors.forEach((sector) => {
      sector.classList.toggle("dimmed", activeFilter !== "all" && sector.dataset.vibe !== activeFilter);
    });
  });
});

document.querySelector("#increase-tickets").addEventListener("click", () => {
  if (quantity < 6) {
    quantity += 1;
    updateSelection();
  } else {
    showToast("Groups are limited to 6 seats per booking.");
  }
});

document.querySelector("#decrease-tickets").addEventListener("click", () => {
  if (quantity > 1) {
    quantity -= 1;
    updateSelection();
  }
});

reserveButton.addEventListener("click", () => {
  if (!selectedSector) return;
  document.querySelector("#dialog-section").textContent = selectedSector.dataset.sector;
  document.querySelector("#dialog-seats").textContent = `${quantity} ${quantity === 1 ? "ticket" : "tickets"}`;
  document.querySelector("#ticket-code").textContent = selectedSector.dataset.sector.slice(0, 4).toUpperCase();
  ticketDialog.showModal();
});

document.querySelector(".dialog-close").addEventListener("click", () => ticketDialog.close());
document.querySelector(".dialog-done").addEventListener("click", () => ticketDialog.close());
ticketDialog.addEventListener("click", (event) => {
  if (event.target === ticketDialog) ticketDialog.close();
});

document.querySelector("#invite-button").addEventListener("click", async () => {
  const inviteUrl = `${window.location.origin}${window.location.pathname}#seat-finder`;
  try {
    await navigator.clipboard.writeText(inviteUrl);
    showToast("Invite link copied. Send it to your crew!");
  } catch {
    showToast("Pick your seats together and share this page with your crew.");
  }
});

document.querySelectorAll(".mini-match").forEach((button) => {
  button.addEventListener("click", () => showToast(`${button.dataset.match} tickets are coming soon.`));
});

document.querySelector(".map-help").addEventListener("click", () => {
  showToast("Select a colored section to see the vibe and ticket price.");
});

document.querySelectorAll(".toggle-button").forEach((button) => {
  button.addEventListener("click", () => {
    const mapView = button.textContent.includes("Map view");
    if (!mapView) {
      showToast("3D seat previews are coming soon.");
      return;
    }
    document.querySelectorAll(".toggle-button").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
  });
});

const menuButton = document.querySelector(".menu-button");
menuButton.addEventListener("click", () => {
  const nav = document.querySelector(".main-nav");
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".main-nav").classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});
