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

function showButton(){
    if (window.self == window.top) {
      createButton.classList.remove('hidden');
  }
}

function initApp(){
  showButton();
  const default_row = {"ФИО": "Иванов Иван Иванович" }
  let params = parseQueryString(location.search, default_row);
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
}

document.addEventListener("DOMContentLoaded", initApp);
