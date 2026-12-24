import { config } from "../config/config";

export const usersAPI = {
    async login(email, password) {
        return await fetch(config.VITE_SERVER_URL + "/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email: email,
                password: password,
            })
        });
    },
};
