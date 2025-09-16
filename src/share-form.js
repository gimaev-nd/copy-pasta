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

document.addEventListener("DOMContentLoaded", function () {
  let params = parseQueryString(location.search, {
    id: "123",
    name: "John Doe",
  });
  console.log(params);
  let tbody = [];
  for (const key in params) {
    const tr = `<tr><th>${key}</th><td>${params[key]}</td></tr>`;
    tbody.push(tr);
    console.log(`${key}: ${params[key]}`);
  }
  table.innerHTML = tbody.join("\n");
  table.addEventListener("click", (event) => {
    console.log(event);
    const target = event.target;
    if (target.tagName === "TD") {
      const text = target.textContent;
      navigator.clipboard.writeText(text);
      container.innerHTML = `Текст <span class="text">${text}</span> скопирован в буфер обмена. Можете вставить его в любое текстовое поле`;
    }
  });
});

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
