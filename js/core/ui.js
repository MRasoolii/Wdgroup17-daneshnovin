/**
 * ابزارهای مشترک رابط کاربری
 */

import { getElement } from "./dom.js";

// نمایش پیام در یک عنصر
export const showMessage = (element, message, type = "info") => {
    const target = typeof element === "string"
        ? getElement(element)
        : element;

    if (!target) return;

    target.textContent = message;
    target.dataset.type = type;
    target.hidden = false;
};

// مخفی کردن یک عنصر
export const hideElement = (element) => {
    const target = typeof element === "string"
        ? getElement(element)
        : element;

    if (!target) return;

    target.hidden = true;
};

// نمایش یک عنصر
export const showElement = (element) => {
    const target = typeof element === "string"
        ? getElement(element)
        : element;

    if (!target) return;

    target.hidden = false;
};