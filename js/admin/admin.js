/**
 * ماژول اختصاصی بخش مدیریت دانش نوین
 */

import { getElement } from "../core/dom.js";
import { handleLogin } from "../auth/login.js";
import { protectRoute, setupLogout } from "../auth/session.js";
import { showToast } from "../core/toast.js";
window.testToast = () => {
  console.log("1. Function started");
  console.log("2. Body:", document.body);

  showToast("پیام آزمایشی", "success");

  console.log("3. Toast:", document.querySelector(".toast"));
};
import { setupSidebar } from "../core/sidebar.js";

const initStudentForm = () => {
  const studentForm = getElement("#add-student-form");

  if (!studentForm) return;

  studentForm.addEventListener(
    "invalid",
    () => {
      showToast("لطفاً فیلدهای ضروری را تکمیل کنید.", "error");
    },
    true,
  );

  studentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    showToast("دانش‌آموز جدید با موفقیت ثبت شد.", "success");

    studentForm.reset();
  });
};
// راه‌اندازی فرم ثبت معلم
const initTeacherForm = () => {
  const teacherForm = getElement("#add-teacher-form");

  if (!teacherForm) return;
  teacherForm.addEventListener(
    "invalid",
    () => {
      showToast("لطفاً فیلدهای ضروری را تکمیل کنید.", "error");
    },
    true,
  );
  teacherForm.addEventListener("submit", (event) => {
    event.preventDefault();

    showToast(".اطلاعات معلم جدید با موفقیت ثبت شد");

    teacherForm.reset();
  });
};
// راه‌اندازی فرم ایجاد کلاس
const initClassForm = () => {
  const classForm = getElement("#add-class-form");

  if (!classForm) return;

  classForm.addEventListener("submit", (event) => {
    event.preventDefault();

    showToast("کلاس با موفقیت افزوده شد.");

    classForm.reset();
  });
};

// راه‌اندازی فرم ثبت اطلاعیه
const initAnnouncementForm = () => {
  const announcementForm = getElement("#add-announcement-form");

  if (!announcementForm) return;

  announcementForm.addEventListener("submit", (event) => {
    event.preventDefault();

    showToast("اطلاعیه با موفقیت ثبت و ارسال شد!");
    announcementForm.reset();
  });
}; // راه‌اندازی فرم ورود مدیر
const initAdminLogin = () => {
  const loginForm = getElement("form");

  if (loginForm) {
    handleLogin(loginForm, "../pages/admin-panel.html", "admin");
  }
};

// راه‌اندازی پنل مدیر
const initAdminPanel = () => {
  const hasAccess = protectRoute("admin", "admin-login.html");

  if (!hasAccess) return;

  console.log("Admin Panel Initialized");
  console.log("Student actions initialized");
  // مدیریت خروج از حساب
  setupLogout();
  setupSidebar();
  setupStudentSearch();
  setupStudentView();
  setupStudentEdit();
  setupStudentDelete();
  setupStudentModals();
  initReportExport();
};

// تشخیص صفحه و اجرای ماژول مربوطه
document.addEventListener("DOMContentLoaded", () => {
  if (getElement("#username") && getElement("#password")) {
    initAdminLogin();
  } else {
    initStudentForm();
    initTeacherForm();
    initClassForm();
    initAnnouncementForm();
    initAdminPanel();
  }
});
// جست‌وجو و فیلتر دانش‌آموزان
const setupStudentSearch = () => {
  const searchInput = document.getElementById("student-search");
  const gradeFilter = document.getElementById("student-grade-filter");
  const classFilter = document.getElementById("student-class-filter");
  const resetButton = document.getElementById("student-reset-filters");
  const tableBody = document.getElementById("student-table-body");
  const emptyState = document.getElementById("student-empty-state");

  if (
    !searchInput ||
    !gradeFilter ||
    !classFilter ||
    !resetButton ||
    !tableBody ||
    !emptyState
  )
    return;

  const filterStudents = () => {
    const searchValue = searchInput.value.trim().toLowerCase();
    const selectedGrade = gradeFilter.value;
    const selectedClass = classFilter.value;

    const rows = tableBody.querySelectorAll("tr:not(#student-empty-state)");

    let visibleCount = 0;

    rows.forEach((row) => {
      const nameElement = row.cells[0].querySelector(
  ".student-name-cell span:not(.student-avatar)"
);

const studentName = nameElement?.textContent.trim().toLowerCase() ?? "";
      const studentGrade = row.cells[1].textContent.trim();
      const studentClass = row.cells[2].textContent.trim();

      const matchesName = studentName.includes(searchValue);
      const matchesGrade = !selectedGrade || studentGrade === selectedGrade;
      const matchesClass = !selectedClass || studentClass === selectedClass;

      const isVisible = matchesName && matchesGrade && matchesClass;

      row.style.display = isVisible ? "" : "none";

      if (isVisible) visibleCount++;
    });

    emptyState.hidden = visibleCount > 0;
  };

  searchInput.addEventListener("input", filterStudents);
  gradeFilter.addEventListener("change", filterStudents);
  classFilter.addEventListener("change", filterStudents);

  resetButton.addEventListener("click", () => {
    searchInput.value = "";
    gradeFilter.value = "";
    classFilter.value = "";
    filterStudents();
  });
};
// نمایش اطلاعات دانش‌آموز
const setupStudentView = () => {
  const viewModal = document.getElementById("student-view-modal");
  const tableBody = document.getElementById("student-table-body");

  if (!viewModal || !tableBody) return;

  const nameElement = document.getElementById("student-modal-name");
  const gradeElement = document.getElementById("student-modal-grade");
  const classElement = document.getElementById("student-modal-class");
  const statusElement = document.getElementById("student-modal-status");

  tableBody.addEventListener("click", (event) => {
    const viewButton = event.target.closest(
      ".student-actions button[aria-label='مشاهده']",
    );

    if (!viewButton) return;
    console.log("View button clicked");

    const row = viewButton.closest("tr");
    if (!row) return;

    const nameElementInRow = row.cells[0].querySelector(
  ".student-name-cell span:not(.student-avatar)"
);

nameElement.textContent = nameElementInRow?.textContent.trim() ?? "";
    gradeElement.textContent = row.cells[1].textContent.trim();
    classElement.textContent = row.cells[2].textContent.trim();
    statusElement.textContent = row.cells[3].textContent.trim();

    viewModal.hidden = false;
  });
};
// ویرایش اطلاعات دانش‌آموز
const setupStudentEdit = () => {
  const tableBody = document.getElementById("student-table-body");
  const editModal = document.getElementById("student-edit-modal");
  const editForm = document.getElementById("student-edit-form");

  if (!tableBody || !editModal || !editForm) return;

  const nameInput = document.getElementById("edit-student-name");
  const gradeInput = document.getElementById("edit-student-grade");
  const classInput = document.getElementById("edit-student-class");

  let selectedRow = null;

  tableBody.addEventListener("click", (event) => {
    const editButton = event.target.closest(
      ".student-actions button[aria-label='ویرایش']",
    );

    if (!editButton) return;

    selectedRow = editButton.closest("tr");
    if (!selectedRow) return;

    const nameElement = selectedRow.cells[0].querySelector(
  ".student-name-cell span:not(.student-avatar)"
);

nameInput.value = nameElement?.textContent.trim() ?? "";
    gradeInput.value = selectedRow.cells[1].textContent.trim();
    classInput.value = selectedRow.cells[2].textContent.trim();

    editModal.hidden = false;
  });
editForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!editForm.reportValidity() || !selectedRow) return;

  const nameCell = selectedRow.cells[0].querySelector(".student-name-cell");
  const avatar = nameCell.querySelector(".student-avatar");
  const nameText = nameCell.querySelector("span:not(.student-avatar)");
  const newName = nameInput.value.trim();

  nameText.textContent = newName;
  avatar.textContent = newName.charAt(0);

  selectedRow.cells[1].textContent = gradeInput.value;
  selectedRow.cells[2].textContent = classInput.value;

  editModal.hidden = true;
  editForm.reset();

  selectedRow = null;
  showToast("اطلاعات دانش‌آموز با موفقیت ویرایش شد.", "success");
});
}

// حذف نمایشی دانش‌آموز
const setupStudentDelete = () => {
  const tableBody = document.getElementById("student-table-body");
  const deleteModal = document.getElementById("student-delete-modal");
  const confirmButton = document.getElementById("confirm-student-delete");

  if (!tableBody || !deleteModal || !confirmButton) return;

  let selectedRow = null;

  tableBody.addEventListener("click", (event) => {
    const deleteButton = event.target.closest(
      ".student-actions button[aria-label='حذف']",
    );

    if (!deleteButton) return;

    selectedRow = deleteButton.closest("tr");
    if (!selectedRow) return;

    deleteModal.hidden = false;
  });

  confirmButton.addEventListener("click", () => {
    if (!selectedRow) return;

    selectedRow.remove();
    selectedRow = null;
    deleteModal.hidden = true;

    showToast("دانش‌آموز از فهرست نمایشی حذف شد.", "success");
  });
};
// مدیریت بستن مودال‌های دانش‌آموزان
const setupStudentModals = () => {
  const modals = document.querySelectorAll(
    "#student-view-modal, #student-edit-modal, #student-delete-modal",
  );

  modals.forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (
        event.target === modal ||
        event.target.closest(".student-modal-close") ||
        event.target.closest(".student-modal-cancel")
      ) {
        modal.hidden = true;
        // خروجی گرفتن از گزارش پنل مدیریت
const initReportExport = () => {
  const exportButton = getElement("#export-report");

  if (!exportButton) return;

  exportButton.addEventListener("click", () => {
    showToast("گزارش برای چاپ آماده شد.", "success");

    window.print();
  });
};
      }
    });
  });
};
