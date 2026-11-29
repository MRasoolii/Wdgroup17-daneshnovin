document.addEventListener("DOMContentLoaded", () => {
  // ۱. بستن خودکار منوی موبایل هنگام کلیک روی لینک‌ها
  const mobileToggle = document.getElementById("mobile-nav-toggle");
  const mobileLinks = document.querySelectorAll(".mobile-menu a");
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileToggle) mobileToggle.checked = false;
    });
  });

  // ۲. دکمه چاپ کارنامه
  const printBtn = document.getElementById("print-grades-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  // ۳. فیلتر جستجوی زنده دروس در کارنامه
  const gradeSearch = document.getElementById("grade-search");
  const gradeRows = document.querySelectorAll("#grades-tbody tr");
  if (gradeSearch) {
    gradeSearch.addEventListener("input", (e) => {
      const term = e.target.value.trim();
      gradeRows.forEach((row) => {
        const text = row.textContent;
        row.style.display = text.includes(term) ? "" : "none";
      });
    });
  }

  // ۴. پنجره (Modal) مشاهده رسید پرداخت شهریه
  const modal = document.getElementById("receipt-modal");
  const closeModalBtn = document.getElementById("close-receipt-modal");
  const receiptTitle = document.getElementById("receipt-title");
  const receiptDate = document.getElementById("receipt-date");
  const receiptAmount = document.getElementById("receipt-amount");
  const receiptCode = document.getElementById("receipt-code");

  document.querySelectorAll(".view-receipt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!modal) return;
      receiptTitle.textContent = btn.dataset.title || "";
      receiptDate.textContent = btn.dataset.date || "";
      receiptAmount.textContent = btn.dataset.amount || "";
      receiptCode.textContent = btn.dataset.code || "";
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    });
  });

  const hideModal = () => {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  };

  if (closeModalBtn) closeModalBtn.addEventListener("click", hideModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) hideModal();
    });
  }

  // ۵. فرم ارسال پیام به مشاور و دبیران با ثبت زنده در لیست پیام‌ها
  const contactForm = document.getElementById("parent-contact-form");
  const feedbackBox = document.getElementById("form-feedback");
  const sentMessagesContainer = document.getElementById("sent-messages-box");
  const sentMessagesList = document.getElementById("sent-messages-list");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const recipient = document.getElementById("teacher-select").value;
      const subject = document.getElementById("msg-subject").value.trim();
      const body = document.getElementById("msg-body").value.trim();

      if (!subject || !body) return;

      if (feedbackBox) {
        feedbackBox.textContent = `پیام شما با موضوع «${subject}» با موفقیت برای ${recipient} ثبت شد.`;
        feedbackBox.classList.remove("hidden");
      }

      if (sentMessagesContainer && sentMessagesList) {
        sentMessagesContainer.classList.remove("hidden");
        const li = document.createElement("li");
        li.className = "bg-ice-white/70 border border-light-cyan rounded-2xl p-3.5 text-xs flex flex-col gap-1";
        li.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <strong class="text-dark-teal">${subject}</strong>
            <span class="bg-light-cyan text-dark-teal px-2.5 py-0.5 rounded-full text-[11px] font-bold">ثبت شد</span>
          </div>
          <span class="text-gray-500">گیرنده: ${recipient}</span>
        `;
        sentMessagesList.prepend(li);
      }

      contactForm.reset();
    });
  }
});
