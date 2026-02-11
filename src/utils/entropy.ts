export const calculateEntropy = (password: string): number => {
    if (!password) return 0;

    let poolSize = 0;

    if (/[a-z]/.test(password)) poolSize += 26;
    if (/[A-Z]/.test(password)) poolSize += 26;
    if (/[0-9]/.test(password)) poolSize += 10;
    if (/[^a-zA-Z0-9]/.test(password)) poolSize += 32; // Special characters (approximate)

    // If password contains extended ASCII or Unicode, we could increase pool size
    // For now, standard ASCII pool sizes

    if (poolSize === 0) return 0;

    const entropy = password.length * Math.log2(poolSize);
    return Number(entropy.toFixed(2));
};
