import { config } from "../config/config";

export const usersAPI = {
    async login(req) {
        return await fetch(config.VITE_SERVER_URL + "/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": config.VITE_CLIENT_URL,
                "Access-Control-Allow-Credentials": true,
            },
            credentials: "include",
            body: JSON.stringify(req),
        });
    },

    async logout(req) {
        return await fetch(config.VITE_SERVER_URL + "/logout", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": config.VITE_CLIENT_URL,
                "Access-Control-Allow-Credentials": true,
            },
            credentials: "include",
            body: JSON.stringify(req),
        });
    },

    async me() {
        return await fetch(config.VITE_SERVER_URL + "/me", {
            method: "GET",
            credentials: "include",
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

    async getUsersByFilter({ email, emailSort, status, lastLoginAt }) {
        const url = new URL(config.VITE_SERVER_URL + "/");
        url.searchParams.append("email", email);
        url.searchParams.append("emailSort", emailSort);
        url.searchParams.append("status", status);
        url.searchParams.append("lastLoginAt", lastLoginAt );

        return await fetch(url, {
            method: "GET",
            credentials: 'include',
        });
    },
};
