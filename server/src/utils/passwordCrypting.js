const argon2 = require("argon2");

async function hashPassword(password) {
    return await argon2.hash(password, {
        parallelism: 1,
        memoryCost: 64000, // 64 mb
        timeCost: 3, // number of itetations
    })
}

async function verifyPassword(hashedPassword, password) {
    return await argon2.verify(hashedPassword, password);
}

module.exports = {
    hashPassword: hashPassword,
    verifyPassword: verifyPassword,
};