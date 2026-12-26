import { config } from "../config/config";

export const usersAPI = {
    async login(req) {
        return await fetch(config.VITE_SERVER_URL + "/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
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

    async getUsersByFilter({ email, status, lastLoginAt }) {
        const url = new URL(config.VITE_SERVER_URL + "/");

        if (email) url.searchParams.append("email", email);
        if (status) url.searchParams.append("status", status);
        if (lastLoginAt) url.searchParams.append("lastLoginAt", lastLoginAt );

        return await fetch(url, {
            method: "GET",
            credentials: 'include',
        });
    },

    async approve(email) {
        return await fetch(
            config.VITE_SERVER_URL + `/approve/${encodeURIComponent(email)}`,
            {
                method: "GET",
                credentials: "include",
            }
        );
    },

    async block(emails) {
        return await fetch(config.VITE_SERVER_URL + "/block", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({ emails }),
        });
    },

    async unblock(emails) {
        return await fetch(config.VITE_SERVER_URL + "/unblock", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({ emails }),
        });
    },

    async delete(emails) {
        return await fetch(config.VITE_SERVER_URL + "/", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({ emails }),
        });
    },

    async deleteUnverified() {
        return await fetch(config.VITE_SERVER_URL + "/unverified", {
            method: "DELETE",
            credentials: "include",
        });
    },
};
