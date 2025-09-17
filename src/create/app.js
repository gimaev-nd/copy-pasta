function parseQueryString(queryString, defaultParams) {
    const params = new URLSearchParams(queryString);
    console.log(params);
    if (!params.size) {
        return defaultParams;
    }

    const result = {};
    for (const [key, value] of params.entries()) {
        result[key] = value;
    }
    return result;
}

function addKeyValue(event) {
    const newRow = row.content.cloneNode(true);
    table.appendChild(newRow);
}

function initApp() {
    addRowButton.addEventListener("click", addKeyValue);
    let params = parseQueryString(location.search, {'':''});
    let tbody = [];
    for (const key in params) {
        const tr = `<tr> <td><input type="text" value="${key}"></td> <td><input type="text" value="${params[key]}"></td></tr>`;
        tbody.push(tr);
    }
    table.innerHTML = tbody.join("\n");
}
document.addEventListener("DOMContentLoaded", () => {
    initApp()
})


/*
function hashPassword(password, salt) {
    return CryptoJS.PBKDF2(password, salt, {
        keySize: 256 / 32,
        iterations: 1000
    }).toString();
}

// Пример использования
const password = 'mySecurePassword';
const salt = 'randomSalt'; // используйте уникальную соль
const hashedPassword = hashPassword(password, salt);

console.log(`Hashed Password: ${hashedPassword}`);
*/
