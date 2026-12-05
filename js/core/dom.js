/**
 * ابزارهای مشترک برای دسترسی به عناصر DOM
 */

// انتخاب اولین عنصر مطابق سلکتور
export const getElement = (selector, parent = document) => {
    return parent.querySelector(selector);
};

// انتخاب تمام عناصر مطابق سلکتور
export const getAllElements = (selector, parent = document) => {
    return [...parent.querySelectorAll(selector)];
};