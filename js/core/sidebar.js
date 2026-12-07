// مدیریت وضعیت فعال لینک‌های سایدبار
export const setupSidebar = () => {
  const sidebar = document.getElementById("dashboard-sidebar");
  const toggleButton = document.getElementById("sidebar-toggle");
  const closeButton = document.getElementById("sidebar-close");

  if (!sidebar || !toggleButton) return;

  const navLinks = document.querySelectorAll(
    "#dashboard-sidebar .nav a[href^='#']"
  );

  // بستن منو و تنظیم دکمه اصلی
  const closeSidebar = () => {
    sidebar.classList.remove("is-open");

    toggleButton.setAttribute("aria-expanded", "false");
    toggleButton.setAttribute("aria-label", "باز کردن منو");
    toggleButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
  };

  // مدیریت لینک‌های سایدبار
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");

      closeSidebar();
    });
  });

  // باز و بسته کردن منو با دکمه اصلی
  toggleButton.addEventListener("click", (event) => {
    event.stopPropagation();

    const isOpen = sidebar.classList.toggle("is-open");

    toggleButton.setAttribute("aria-expanded", isOpen);
    toggleButton.setAttribute(
      "aria-label",
      isOpen ? "بستن منو" : "باز کردن منو"
    );

    toggleButton.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  // بستن منو با ضربدر داخل سایدبار
  if (closeButton) {
    closeButton.addEventListener("click", (event) => {
      event.stopPropagation();
      closeSidebar();
    });
  }

  // بستن منو با کلیک بیرون از سایدبار
  document.addEventListener("click", (event) => {
    const isOpen = sidebar.classList.contains("is-open");

    if (
      isOpen &&
      !sidebar.contains(event.target) &&
      !toggleButton.contains(event.target)
    ) {
      closeSidebar();
    }
  });
};