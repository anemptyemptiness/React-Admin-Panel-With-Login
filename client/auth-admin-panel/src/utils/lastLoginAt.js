export function prettifyLastLoginAt(lastLoginAt) {
    const now = new Date();
    const lastLoginAtDate = new Date(lastLoginAt);

    const diff = now - lastLoginAtDate;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    let end = `${days} day ago`;
    if (days > 1) end = `${days} days ago`;
    if (days === 0) {
        end = "today"
    }

    return `Last seen ${end}`;
};
