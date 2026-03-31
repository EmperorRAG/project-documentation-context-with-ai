export const log = (message: string): void => {
    console.log(`[LOG] ${message}`);
};

export const error = (message: string): void => {
    console.error(`[ERROR] ${message}`);
};

export const warn = (message: string): void => {
    console.warn(`[WARN] ${message}`);
};

export const info = (message: string): void => {
    console.info(`[INFO] ${message}`);
};