export class DataCleaner {

    // cleaning the Phone no.
    static cleanPhone(phone: string): string {
        if (!phone) return "";
        return phone.toString().replace(/[\s\-\(\)\+]/g, "");
    }

    // Validates standard email patterns.
    static isValidEmail(email: string): boolean {
        if (!email) return false;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.trim());
    }

    // Normalise the currency to number
    static parseBudget(budget: string | number): number {
        if (typeof budget === "number") return budget;
        if (!budget) return 0;
        const cleanString = budget.replace(/[^0-9.]/g, "");
        const parsed = parseFloat(cleanString);
        return isNaN(parsed) ? 0 : parsed;
    }
}