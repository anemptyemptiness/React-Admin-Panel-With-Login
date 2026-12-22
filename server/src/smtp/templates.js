const { config } = require("../config");

const getRegistrationTemplate = (email) => {
    return `Спасибо за регистрацию в нашем сервисе task5-itransition!
        Для подтверждения регистрации перейдите по ссылке: ${config.CLIENT_URL}/api/users/approve/${email}
    `;
}

module.exports = {
    getRegistrationTemplate: getRegistrationTemplate,
};
