const argon2 = require("argon2");
const { config } = require("../config");

export async function hashPassword(password) {
    return await argon2.hash(password, {
        parallelism: 1,
        memoryCost: 64000, // 64 mb
        timeCost: 3, // number of itetations
        salt: config.PASSWORD_SALT,
    })
}
