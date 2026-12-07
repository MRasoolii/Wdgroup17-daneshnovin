/**
 * ماژول اختصاصی بخش دانش‌آموزان دانش نوین
 */

import { getElement } from "../core/dom.js";
import { handleLogin } from "../auth/login.js";
import { protectRoute, setupLogout } from "../auth/session.js";
import { setupSidebar } from "../core/sidebar.js";


// راه‌اندازی فرم ورود دانش‌آموز
const initStudentLogin = () => {
    const loginForm = getElement("form");

    if (loginForm) {
        handleLogin(loginForm, "student-panel.html", 
        "student");
    }
};

// راه‌اندازی پنل دانش‌آموز
const initStudentPanel = () => {
    const hasAccess = protectRoute("student", "student-login.html");

    if (!hasAccess) return;

    console.log("Student Panel Initialized");
    // مدیریت خروج از حساب
    setupLogout();
    setupSidebar();
};
// تشخیص صفحه و اجرای ماژول مربوطه
document.addEventListener("DOMContentLoaded", () => {
    if (getElement("#username") && getElement("#password")) {
        initStudentLogin();
    } else {
        initStudentPanel();
    }
});