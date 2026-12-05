/**
 * ماژول اختصاصی بخش مدیریت دانش نوین
 */

import { getElement } from "../core/dom.js";
import { handleLogin } from "../auth/login.js";
import { protectRoute, setupLogout } from "../auth/session.js";
// راه‌اندازی فرم ورود مدیر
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

    // مدیریت خروج از حساب
    setupLogout();
};

// تشخیص صفحه و اجرای ماژول مربوطه
document.addEventListener("DOMContentLoaded", () => {
    if (getElement("#username") && getElement("#password")) {
        initAdminLogin();
    } else {
        initAdminPanel();
    }
});