export const checkPwned = async (password: string): Promise<number> => {
    if (!password) return 0;

    try {
        const buffer = new TextEncoder().encode(password);
        const hashBuffer = await crypto.subtle.digest('SHA-1', buffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();

        const prefix = hashHex.substring(0, 5);
        const suffix = hashHex.substring(5);

        const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
        if (!response.ok) {
            console.error('HIBP API Error:', response.status);
            return 0; // Fail safe
        }

        const text = await response.text();
        const lines = text.split('\n');

        for (const line of lines) {
            const [lineSuffix, count] = line.split(':');
            if (lineSuffix.trim() === suffix) {
                return parseInt(count, 10);
            }
        }

        return 0; // Not found
    } catch (error) {
        console.error('HIBP Check Failed:', error);
        return 0;
    }
};
