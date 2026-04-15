function toSnakeCase(str) {
    if (typeof str !== 'string') return '';
    return str.trim().replace(/[\s]+/g, '_').toLowerCase();
}

module.exports = {
    toSnakeCase
};





