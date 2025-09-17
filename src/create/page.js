function parseQueryString(queryString, defaultParams) {
    const params = new URLSearchParams(queryString);
    // console.log(params);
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
    console.log(row.content);
    const newRow = row.content.cloneNode(true);
    const tbody = table.tBodies.item(0);
    tbody.appendChild(newRow);
}

function getViewUrl(){
    params = []
    for (tr of table.getElementsByTagName('tr')) {
        let inputs = tr.getElementsByTagName('input')
        // console.log(inputs.item(0).value, inputs.item(1).value)
        let key = inputs.item(0).value;
        let value = inputs.item(1).value;
        if (key && value) {
            params.push(`${key}=${value}`)
        }
    }
    const url = params.join("&");
    return `/view?${url}`;
}

function updatePreview() {
    const url = getViewUrl();
    if (url != lastViewURL) {
        iframe.src = url;
        lastViewURL = url;
        messageEl.innerHTML = ''
    }
}

function copyViewLink(event){
      const text = getViewUrl();
      const fullUrl = `${location.origin}${text}`;
      navigator.clipboard.writeText(fullUrl);
      messageEl.innerHTML = `Ссылка на <a target ="view-page" href="${fullUrl}">копи-пасту</a> скопирована. Можете её вставить и сохранить`;
}

function initApp() {
    window.lastViewURL = '';
    addRowButton.addEventListener("click", addKeyValue);
    let params = parseQueryString(location.search, { '': '' });
    let rows = [];
    for (const key in params) {
        const tr = `<tr><td><input type="text" value="${key}"></td> <td><input type="text" value="${params[key]}"></td></tr>`;
        rows.push(tr);
    }
    const tbody = table.tBodies.item(0);
    tbody.innerHTML = rows.join("\n");
    copyLink.addEventListener('click', copyViewLink);
    setInterval(updatePreview, 1000);
}

document.addEventListener("DOMContentLoaded", initApp)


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
