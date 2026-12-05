/**
 * توابع اعتبارسنجی اطلاعات ورود
 */

// بررسی خالی نبودن مقدار
export const isRequired = (value) => {
    return value.trim().length > 0;
};

// بررسی حداقل طول مقدار
export const hasMinLength = (value, minLength) => {
    return value.trim().length >= minLength;
};

// اعتبارسنجی اطلاعات فرم ورود
export const validateLogin = (username, password) => {
    const errors = {};

    if (!isRequired(username)) {
        errors.username = "نام کاربری الزامی است.";
    }

    if (!isRequired(password)) {
        errors.password = "رمز عبور الزامی است.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};