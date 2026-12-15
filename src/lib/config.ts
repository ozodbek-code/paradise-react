export const serverApi: string =
    process.env.REACT_APP_API_URL ?? "http://localhost:3003";

export const Messages = {
    error1: "Something went wrong. Try again.",
    error2: "Log in first, then try again.",
    error3: "Fill in every field.",
    error4: "Message is empty",
    error5: "Use a JPG or PNG image.",
};