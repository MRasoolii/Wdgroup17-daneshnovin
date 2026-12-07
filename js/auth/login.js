/**
 * ماژول مدیریت فرم‌های ورود دانش نوین
 */

import { getElement } from "../core/dom.js";
import { validateLogin } from "./validation.js";
import { createSession } from "./session.js";
import { addEvent, onSubmit } from "../core/events.js";

// مدیریت فرم ورود
export const handleLogin = (form, panelUrl, role) => {
    if (!form) return;

    // دریافت فیلدها و محل نمایش خطا
    const usernameInput = getElement("#username", form);
    const passwordInput = getElement("#password", form);

    const usernameError = getElement("#username-error", form);
    const passwordError = getElement("#password-error", form);

    // پاک کردن خطای نام کاربری هنگام تایپ
    addEvent(usernameInput, "input", () => {
        if (usernameError) {
            usernameError.textContent = "";
            usernameError.classList.add("hidden");
        }
    });

    // پاک کردن خطای رمز عبور هنگام تایپ
    addEvent(passwordInput, "input", () => {
        if (passwordError) {
            passwordError.textContent = "";
            passwordError.classList.add("hidden");
        }
    });

    // مدیریت ارسال فرم
    onSubmit(form, () => {
        const username = usernameInput?.value || "";
        const password = passwordInput?.value || "";

        // پاک کردن خطاهای قبلی
        if (usernameError) {
            usernameError.textContent = "";
            usernameError.classList.add("hidden");
        }

        if (passwordError) {
            passwordError.textContent = "";
            passwordError.classList.add("hidden");
        }

        // اعتبارسنجی اطلاعات
        const result = validateLogin(username, password);

        // نمایش خطاها
        if (!result.isValid) {
            if (result.errors.username && usernameError) {
                usernameError.textContent = result.errors.username;
                usernameError.classList.remove("hidden");
            }

            if (result.errors.password && passwordError) {
                passwordError.textContent = result.errors.password;
                passwordError.classList.remove("hidden");
            }

            return;
        }

        // ایجاد نشست نمایشی کاربر
        createSession(username, role);

        // انتقال به پنل مربوطه
        window.location.href = panelUrl;
    });
};