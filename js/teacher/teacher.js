/**
 * ماژول اختصاصی بخش معلمان دانش نوین
 */

import { getElement } from "../core/dom.js";
import { handleLogin } from "../auth/login.js";
import { protectRoute, setupLogout } from "../auth/session.js";
import { setupSidebar } from "../core/sidebar.js";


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
    }
});