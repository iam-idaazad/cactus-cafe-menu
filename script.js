// کنترل اسکرول افقی کارت‌های محصولات
document.querySelectorAll(".carousel-arrow").forEach((button) => {
  button.addEventListener("click", () => {
    const track = document.getElementById(button.dataset.target);
    if (!track) return;
    const direction = button.classList.contains("prev") ? 1 : -1;
    const card = track.querySelector(".product-card");
    const distance = card ? card.getBoundingClientRect().width + 12 : 220;
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  });
});

// فیلتر دسته‌بندی‌ها و جست‌وجوی محصولات
const tabs = document.querySelectorAll(".category-tab");
const sections = document.querySelectorAll(".product-section");
const searchInput = document.getElementById("searchInput");
const filterButton = document.getElementById("filterButton");
let activeCategory = "all";

function updateProducts() {
  const query = (searchInput?.value || "").trim().toLocaleLowerCase("fa");

  sections.forEach((section) => {
    const cards = section.querySelectorAll(".product-card");
    let visibleCount = 0;

    cards.forEach((card) => {
      const cardCategory = card.dataset.category || section.dataset.section || "";
      const cardName = card.dataset.name || "";
      const heading = card.querySelector("h4")?.textContent || "";
      const searchableText = `${cardName} ${heading}`.toLocaleLowerCase("fa");
      const categoryMatch = activeCategory === "all" || cardCategory === activeCategory;
      const nameMatch = !query || searchableText.includes(query);
      const visible = categoryMatch && nameMatch;

      card.style.display = visible ? "" : "none";
      card.classList.toggle("is-hidden", !visible);
      if (visible) visibleCount++;
    });

    const sectionVisible = visibleCount > 0;
    section.style.display = sectionVisible ? "" : "none";
    section.classList.toggle("is-filtered-out", !sectionVisible);
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activeCategory = tab.dataset.category || "all";
    tabs.forEach((item) => item.classList.toggle("active", item === tab));
    updateProducts();
  });
});

searchInput?.addEventListener("input", updateProducts);

filterButton?.addEventListener("click", () => {
  activeCategory = "all";
  tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.category === "all"));
  if (searchInput) searchInput.value = "";
  updateProducts();
});

// پیام نمایشی انتخاب محصول
const toast = document.getElementById("toast");
let toastTimer;
document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    const name = card?.dataset.name || card?.querySelector("h4")?.textContent || "محصول";
    if (!toast) return;
    toast.textContent = `${name} انتخاب شد`;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  });
});

// نمایش همه محصولات در شروع صفحه
updateProducts();
