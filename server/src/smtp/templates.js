const { config } = require("../config");

const getRegistrationTemplate = (email) => {
    return `Спасибо за регистрацию в нашем сервисе task5-itransition! Для подтверждения регистрации перейдите по ссылке: ${config.CLIENT_URL}/approve/${encodeURIComponent(email)}
    `;
}

const getForgotPasswordTemplate = (encryptedEmail) => {
    return `Для восстановления пароля перейдите по ссылке: ${config.CLIENT_URL}/change-password/${encryptedEmail}`;
}

const getChangedPasswordTemplate = () => {
    return "Ваш пароль был успешно изменён. Если это сделали не вы, немедленно обратитесь в техподдержку!"
}

module.exports = {
    getRegistrationTemplate: getRegistrationTemplate,
    getForgotPasswordTemplate: getForgotPasswordTemplate,
    getChangedPasswordTemplate: getChangedPasswordTemplate,
};
