export const serverApi: string =
    process.env.REACT_APP_API_URL ?? "http://localhost:3003";

/**
 * Translation keys, not text: sweetErrorHandling translates them
 * when the alert is shown, so they follow the current language.
 */
export const Messages = {
    error1: "messages.error1",
    error2: "messages.error2",
    error3: "messages.error3",
    error4: "messages.error4",
    error5: "messages.error5",
};
