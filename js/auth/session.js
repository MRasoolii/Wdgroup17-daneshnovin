/**
 * ماژول مدیریت وضعیت ورود کاربران دانش‌نوین
 */

// ذخیره اطلاعات نشست کاربر
export const createSession = (username, role) => {
    const session = {
        username,
        role,
        isLoggedIn: true
    };

    sessionStorage.setItem("daneshNovinSession", JSON.stringify(session));
};

// دریافت اطلاعات نشست
export const getSession = () => {
    const session = sessionStorage.getItem("daneshNovinSession");

    return session ? JSON.parse(session) : null;
};

// بررسی وضعیت ورود
export const isLoggedIn = () => {
    const session = getSession();

    return session?.isLoggedIn === true;
};

// خروج کاربر
export const clearSession = () => {
    sessionStorage.removeItem("daneshNovinSession");
};

// مدیریت خروج از حساب کاربر
export const setupLogout = (buttonSelector = "#logout-button") => {
    const logoutButton = document.querySelector(buttonSelector);

    logoutButton?.addEventListener("click", (event) => {
        event.preventDefault();
        clearSession();
        window.location.href = "../index.html";
    });
};

// بررسی دسترسی کاربر به پنل اختصاصی
export const protectRoute = (requiredRole, loginUrl) => {
    const session = getSession();

    // بررسی وضعیت ورود و نقش کاربر
    if (
        !session ||
        session.isLoggedIn !== true ||
        session.role !== requiredRole
    ) {
        window.location.replace(loginUrl);
        return false;
    }

    return true;
};