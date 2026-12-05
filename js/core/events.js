/**
 * ابزارهای مشترک برای مدیریت رویدادها
 */

// اضافه کردن رویداد به یک عنصر
export const addEvent = (element, event, callback, options = {}) => {
    if (!element) return;

    element.addEventListener(event, callback, options);
};

// مدیریت رویداد ارسال فرم
export const onSubmit = (form, callback) => {
    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        callback(event);
    });
};

// مدیریت رویداد کلیک
export const onClick = (element, callback) => {
    addEvent(element, "click", callback);
};