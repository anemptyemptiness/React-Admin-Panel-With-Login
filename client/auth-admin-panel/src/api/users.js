import { config } from "../config/config";

export const usersAPI = {
    async login(req) {
        return await fetch(config.VITE_SERVER_URL + "/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(req),
        });
    },

    async register(req) {
        return await fetch(config.VITE_SERVER_URL + "/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(req),
        });
    },

    async forgotPassword(req) {
        return await fetch(config.VITE_SERVER_URL + "/forgot-password", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(req),
        })
    },

    async changePassword(req) {
        return await fetch(config.VITE_SERVER_URL + "/change-password", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(req),
        })
    },

    async getUserByCryptToken(token) {
        return await fetch(config.VITE_SERVER_URL + `/email-by-crypt-token/${token}`, {
            method: "GET",
        })
    },
};
