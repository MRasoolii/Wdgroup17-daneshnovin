/**
 * ماژول اختصاصی بخش معلمان دانش نوین
 */

import { getElement } from "../core/dom.js";
import { handleLogin } from "../auth/login.js";
import { protectRoute, setupLogout } from "../auth/session.js";
import { setupSidebar } from "../core/sidebar.js";

import { showToast } from "../core/toast.js";

// راه‌اندازی فرم ورود معلم
const initTeacherLogin = () => {
    const loginForm = getElement("form");

    if (loginForm) {
        handleLogin(loginForm, "teacher-panel.html", "teacher");
    }
};

// راه‌اندازی پنل معلم
const initTeacherPanel = () => {
    const hasAccess = protectRoute("teacher", "teacher-login.html");

    if (!hasAccess) return;

    console.log("Teacher Panel Initialized");
    // مدیریت خروج از حساب
    setupLogout();
    setupSidebar();
};

// تشخیص صفحه و اجرای ماژول مربوطه
document.addEventListener("DOMContentLoaded", () => {
    if (getElement("#username") && getElement("#password")) {
        initTeacherLogin();
    } else {
        initTeacherPanel();
        initAttendance();
        initGrades();
        initHomework();
        initStudentsList();
        initScheduleFilter();
    }
});
// مدیریت ثبت حضور و غیاب
const initAttendance = () => {
    const attendanceClass = getElement("#attendance-class");
    const studentList = getElement("#attendance-student-list");
    const attendanceForm = getElement("#attendance-form");

    if (!attendanceClass || !studentList || !attendanceForm) return;

    const students = {
        "هشتم": ["آرمان محمدی", "سارا احمدی", "علی رضایی", "نیلوفر کریمی"],
        "نهم": ["محمد امیری", "پارسا کریمی", "نگار احمدی", "مریم رضایی"],
        "هفتم": ["امیرحسین محمدی", "نازنین حسینی", "آوا کریمی"],
        "هشتم-تقویتی": ["سینا رضایی", "هستی محمدی", "رها احمدی"]
    };

    attendanceClass.addEventListener("change", () => {
        const selectedClass = attendanceClass.value;
        const classStudents = students[selectedClass];

        if (!classStudents) {
            studentList.innerHTML = `
                <p class="muted">ابتدا کلاس موردنظر را انتخاب کنید.</p>
            `;
            return;
        }

        studentList.innerHTML = classStudents.map((student, index) => `
            <div class="attendance-student-row">
                <strong>${student}</strong>

                <select name="attendance-${index}" required>
                    <option value="present">حاضر</option>
                    <option value="absent">غایب</option>
                    <option value="late">تأخیر</option>
                </select>
            </div>
        `).join("");
    });

    attendanceForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!attendanceClass.value) return;

        showToast("حضور و غیاب کلاس با موفقیت ثبت شد.", "success");

        attendanceForm.reset();

        studentList.innerHTML = `
            <p class="muted">ابتدا کلاس موردنظر را انتخاب کنید.</p>
        `;
    });
};
// مدیریت ثبت و ویرایش نمرات
const initGrades = () => {
    const gradesClass = getElement("#grades-class");
    const gradesType = getElement("#grades-type");
    const studentList = getElement("#grades-student-list");
    const gradesForm = getElement("#grades-form");

    if (!gradesClass || !gradesType || !studentList || !gradesForm) return;

    const students = {
        "هشتم": ["آرمان محمدی", "سارا احمدی", "علی رضایی", "نیلوفر کریمی"],
        "نهم": ["محمد امیری", "پارسا کریمی", "نگار احمدی", "مریم رضایی"],
        "هفتم": ["امیرحسین محمدی", "نازنین حسینی", "آوا کریمی"],
        "هشتم-تقویتی": ["سینا رضایی", "هستی محمدی", "رها احمدی"]
    };

    // نگهداری موقت نمرات ثبت‌شده
    const gradeRecords = {};

    // نمایش فهرست دانش‌آموزان
    const renderStudents = () => {
        const selectedClass = gradesClass.value;
        const selectedType = gradesType.value;

        if (!selectedClass || !selectedType) {
            studentList.innerHTML = `
                <p class="muted">
                    ابتدا کلاس و نوع ارزیابی را انتخاب کنید.
                </p>
            `;
            return;
        }

        const classStudents = students[selectedClass];

        const recordKey = `${selectedClass}-${selectedType}`;
        const savedGrades = gradeRecords[recordKey] || {};

        studentList.innerHTML = classStudents.map((student, index) => `
            <div class="attendance-student-row">
                <strong>${student}</strong>

                <input
                    type="number"
                    class="grade-input"
                    name="grade-${index}"
                    min="0"
                    max="20"
                    step="0.25"
                    value="${savedGrades[student] ?? ""}"
                    placeholder="از ۲۰"
                    required
                >
            </div>
        `).join("");
    };

    gradesClass.addEventListener("change", renderStudents);
    gradesType.addEventListener("change", renderStudents);

    // ثبت و ویرایش نمرات
    gradesForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const selectedClass = gradesClass.value;
        const selectedType = gradesType.value;

        if (!selectedClass || !selectedType) return;

        const recordKey = `${selectedClass}-${selectedType}`;
        const isEditing = Boolean(gradeRecords[recordKey]);

        const inputs = studentList.querySelectorAll(".grade-input");

        const newGrades = {};

        inputs.forEach((input) => {
            const studentIndex = Number(input.name.split("-")[1]);
            const studentName = students[selectedClass][studentIndex];

            newGrades[studentName] = Number(input.value);
        });

        gradeRecords[recordKey] = newGrades;

        showToast(
            isEditing
                ? "نمرات با موفقیت ویرایش شدند."
                : "نمرات با موفقیت ثبت شدند.",
            "success"
        );
    });

    // پاک کردن فرم
    gradesForm.addEventListener("reset", () => {
        setTimeout(() => {
            studentList.innerHTML = `
                <p class="muted">
                    ابتدا کلاس و نوع ارزیابی را انتخاب کنید.
                </p>
            `;
        }, 0);
    });
};
// مدیریت تعریف تکلیف جدید
const initHomework = () => {
    const homeworkForm = getElement("#homework-form");
    const homeworkClass = getElement("#homework-class");
    const homeworkTitle = getElement("#homework-title");
    const homeworkDescription = getElement("#homework-description");
    const homeworkDeadline = getElement("#homework-deadline");

    if (
        !homeworkForm ||
        !homeworkClass ||
        !homeworkTitle ||
        !homeworkDescription ||
        !homeworkDeadline
    ) return;

    // جلوگیری از انتخاب تاریخ گذشته
    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    homeworkDeadline.min = localDate;

    // ثبت نمایشی تکالیف
    const homeworkRecords = [];

    homeworkForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!homeworkForm.checkValidity()) {
            homeworkForm.reportValidity();
            return;
        }

        const homework = {
            className: homeworkClass.value,
            title: homeworkTitle.value.trim(),
            description: homeworkDescription.value.trim(),
            deadline: homeworkDeadline.value
        };

        if (
            !homework.title ||
            !homework.description ||
            homework.deadline < localDate
        ) {
            showToast("لطفاً اطلاعات تکلیف را بررسی کنید.", "error");
            return;
        }

        homeworkRecords.push(homework);

        showToast("تکلیف جدید با موفقیت ثبت شد.", "success");

        console.log("Homework Records:", homeworkRecords);

        homeworkForm.reset();
    });

    // پاک کردن فرم
    homeworkForm.addEventListener("reset", () => {
        setTimeout(() => {
            homeworkDeadline.min = localDate;
        }, 0);
    });
};
// مدیریت مشاهده فهرست دانش‌آموزان
const initStudentsList = () => {
    const studentsClass = getElement("#students-class");
    const studentsList = getElement("#students-list");
    const studentsCount = getElement("#students-count");
    const studentsReset = getElement("#students-reset");

    if (!studentsClass || !studentsList || !studentsCount || !studentsReset) return;

    const students = {
        "هشتم": ["آرمان محمدی", "سارا احمدی", "علی رضایی", "نیلوفر کریمی"],
        "نهم": ["محمد امیری", "پارسا کریمی", "نگار احمدی", "مریم رضایی"],
        "هفتم": ["امیرحسین محمدی", "نازنین حسینی", "آوا کریمی"],
        "هشتم-تقویتی": ["سینا رضایی", "هستی محمدی", "رها احمدی"]
    };

    // نمایش فهرست دانش‌آموزان کلاس انتخاب‌شده
    const renderStudents = () => {
        const selectedClass = studentsClass.value;
        const classStudents = students[selectedClass];

        if (!classStudents) {
            studentsList.innerHTML = `
                <p class="muted">ابتدا کلاس موردنظر را انتخاب کنید.</p>
            `;
            studentsCount.textContent = "";
            return;
        }

        studentsCount.textContent = `(${classStudents.length} دانش‌آموز)`;

        studentsList.innerHTML = classStudents.map((student, index) => `
            <div class="attendance-student-row">
                <span>${index + 1}.</span>
                <strong>${student}</strong>
            </div>
        `).join("");
    };

    studentsClass.addEventListener("change", renderStudents);

    // پاک کردن انتخاب کلاس
    studentsReset.addEventListener("click", () => {
        studentsClass.value = "";
        renderStudents();
    });
};
// مدیریت فیلتر روزهای برنامه هفتگی
const initScheduleFilter = () => {
    const scheduleDay = getElement("#schedule-day");
    const scheduleTable = getElement(".teacher-schedule-table");

    if (!scheduleDay || !scheduleTable) return;

    const scheduleRows = scheduleTable.querySelectorAll("tbody tr");

    scheduleDay.addEventListener("change", () => {
        const selectedDay = scheduleDay.value;

        scheduleRows.forEach((row) => {
            const rowDay = row.querySelector("td:first-child").textContent.trim();

            row.style.display =
                selectedDay === "all" || rowDay === selectedDay
                    ? ""
                    : "none";
        });
    });
};