export const formatDuration = (seconds: number): string => {
    if (seconds < 1) return 'Instantly';
    if (seconds < 60) return `${Math.round(seconds)} seconds`;
    if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
    if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
    if (seconds < 31536000) return `${Math.round(seconds / 86400)} days`;
    if (seconds < 3153600000) return `${Math.round(seconds / 31536000)} years`;
    if (seconds < 315360000000) return `${Math.round(seconds / 315360000)} centuries`;
    return 'Forever';
};

export const calculateCrackTime = (entropy: number) => {
    const combinations = Math.pow(2, entropy);

    // Scenarios
    const onlineThrottled = 1000; // 1k/sec
    const offlineFast = 100_000_000_000; // 100B/sec (GPU)

    const onlineSeconds = combinations / onlineThrottled;
    const offlineSeconds = combinations / offlineFast; // Average case (50% search space) is often used, but worst case is safer to display

    return {
        online: formatDuration(onlineSeconds * 0.5), // Average time
        offline: formatDuration(offlineSeconds * 0.5) // Average time
    };
};
