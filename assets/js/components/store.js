// Modal helpers
const storeModal = document.getElementById("store-modal");
function openStoreModal(label) {
  document.getElementById("modal-title").textContent = label;
  document.getElementById("modal-sub").textContent = `Opening ${label} for Hex Rivals.`;
  storeModal.classList.remove("is-hidden");
}
function closeStoreModal() {
  storeModal.classList.add("is-hidden");
}
storeModal.addEventListener("click", (e) => {
  if (e.target === storeModal) closeStoreModal();
});

function getStore(name) {
  setTimeout(() => {
    if (STORE_URLS[name]) {
      window.location.href = STORE_URLS[name];
      return;
    }
    openStoreModal(name);
    document.getElementById("modal-sub").textContent = `Hex Rivals is coming soon to ${name}.`;
  }, OPEN_DELAY_MS);
}
