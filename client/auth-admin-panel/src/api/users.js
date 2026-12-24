import { config } from "../config/config";

export const usersAPI = {
    async login(email, password) {
        const resp = await fetch(config.VITE_SERVER_URL + "/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email: email,
                password: password,
            })
        })

        if (!resp.ok) throw new Error(`login: ${resp.statusText}`);

        return await resp.json()
    },
};
