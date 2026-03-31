export const getUserPrompt = (message: string): Promise<string> => {
    return new Promise((resolve) => {
        // Simulate user input for demonstration purposes
        setTimeout(() => {
            resolve(`User response to: ${message}`);
        }, 1000);
    });
};

export const displayPrompt = (message: string): void => {
    console.log(message);
};