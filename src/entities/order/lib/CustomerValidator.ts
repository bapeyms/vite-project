export default class CustomerValidator {
    static name(value: string): string | undefined {
        const v = value.trim();
        if (v.length === 0)
            return "Full name is required";
        if (v.split(/\s+/).length < 2)
            return "Enter at least first and last name";
        if (!/^[\p{L}'’\-\s]+$/u.test(v))
            return "Name may contain only letters, spaces, apostrophes and hyphens";
        return undefined;
    }

    static phone(value: string): string | undefined {
        if (value.trim().length === 0)
            return "Phone is required";
        if (!/^[+\d\s()\-]+$/.test(value))
            return "Phone may contain only digits, spaces, +, ( ), -";

        const digits = value.replace(/\D/g, "");
        const isValid = /^380\d{9}$/.test(digits) || /^0\d{9}$/.test(digits);
        return isValid ? undefined : "Use format +380 XX XXX XX XX";
    }

    static address(value: string): string | undefined {
        const v = value.trim();
        if (v.length === 0)
            return "Delivery address is required";
        if (v.length < 8)
            return "Address is too short";
        return undefined;
    }
}