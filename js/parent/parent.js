/**
 * ماژول اختصاصی بخش اولیای دانش‌آموزان دانش نوین
 */

import { getElement } from "../core/dom.js";
import { handleLogin } from "../auth/login.js";
import { protectRoute, setupLogout } from "../auth/session.js";
import { setupSidebar } from "../core/sidebar.js";

// راه‌اندازی فرم ورود اولیا
const initParentLogin = () => {
    const loginForm = getElement("form");

    if (loginForm) {
        handleLogin(loginForm, "parent-panel.html", "parent");
    }
};

// راه‌اندازی پنل اولیا
const initParentPanel = () => {
    const hasAccess = protectRoute("parent", "parent-login.html");

    if (!hasAccess) return;

    console.log("Parent Panel Initialized");
    // مدیریت خروج از حساب
    setupLogout();
    setupSidebar();
};

// تشخیص صفحه و اجرای ماژول مربوطه
document.addEventListener("DOMContentLoaded", () => {
    if (getElement("#username") && getElement("#password")) {
        initParentLogin();
    } else {
        initParentPanel();
    }
});