let dictionary = JSON.parse(localStorage.getItem('dictionary')) || [];
let formEl = document.getElementById("form");
let inputEl = document.getElementById("pair");
let errorMsg = document.getElementById('errorMsg');
let listEl = document.getElementById('list');
let sortNameButton = document.getElementById('sortName');
let sortValueButton = document.getElementById('sortValue');
let deleteButton = document.getElementById('delete');
let emptyText = document.getElementById('empty');

formEl.addEventListener("submit", e => {
    e.preventDefault();
    const regex = /^[a-zA-Z0-9]+\s*=\s*[a-zA-Z0-9]+$/;
    if (!regex.test(inputEl.value)) {
        inputEl.classList.add("invalid");
        inputEl.classList.remove("valid");
        errorMsg.textContent = "Invalid format";
    } else {
        parseString(inputEl.value);
        makeList();
        inputEl.value = "";
        inputEl.classList.remove("valid");
        errorMsg.textContent = "";
    }
})

formEl.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        e.preventDefault();
        formEl.requestSubmit();
    }
})

inputEl.addEventListener('input', () => {
    if (inputEl.value.length === 0) {
        inputEl.classList.remove("valid");
    }
    const regex = /^[a-zA-Z0-9=\s]*$/;
    if (!regex.test(inputEl.value)) {
        inputEl.classList.add("invalid");
        inputEl.classList.remove("valid");
        errorMsg.textContent = "Names and Values can contain only \n" +
            "alpha-numeric characters.";
    } else {
        inputEl.classList.remove("invalid");
        inputEl.classList.add("valid");
        errorMsg.textContent = "";
    }
});

sortNameButton.addEventListener("click", e => {
    e.preventDefault();
    dictionary.sort((a, b) => a.name.localeCompare(b.name));
    makeList();
})

sortValueButton.addEventListener("click", e => {
    e.preventDefault();
    dictionary.sort((a, b) => {
        let aValue = /^\d+$/.test(a.value)
        let bValue = /^\d+$/.test(b.value)
        if (aValue && bValue) return parseInt(a.value) - parseInt(b.value)
        if (aValue && !bValue) return -1;
        if (!aValue && bValue) return 1;
        return a.value.localeCompare(b.value)
    });
    makeList();
})

deleteButton.addEventListener("click", e => {
    e.preventDefault();
    const checkedItems = Array.from(document.querySelectorAll('input[name="item"]:checked'))
        .map(el => el.nextSibling.innerText);
    checkedItems.forEach((checked, i) => {
        let name = checked.slice(0, checked.indexOf('='));
        let ind = dictionary.findIndex(el => el.name === name);
        if (ind !== -1) {
            dictionary.splice(ind, 1);
            localStorage.setItem("dictionary", JSON.stringify(dictionary));
        }
    })
    makeList();
})

function parseString(str) {
    let value = str.split("=");
    let temp = value.map(item => item.trim());
    dictionary.push({name: temp[0], value: temp[1]});
    localStorage.setItem("dictionary", JSON.stringify(dictionary));
}

function makeList() {
    listEl.innerHTML = "";
    if (dictionary.length !== 0) {
        dictionary.forEach((item) => {
            let li = document.createElement("li");
            li = makeListItem(item.name, item.value);
            listEl.appendChild(li);
        })
        emptyText.classList.remove("visible");
    } else emptyText.classList.add("visible");
}

function makeListItem(name, value) {
    let liEl = document.createElement("li");
    let labelEl = document.createElement("label");
    let inputEl = document.createElement("input");
    inputEl.setAttribute("type", "checkbox");
    inputEl.setAttribute("name", "item");
    inputEl.setAttribute("id", value);
    labelEl.setAttribute("for", value);
    labelEl.textContent = name + '=' + value;
    liEl.append(inputEl, labelEl);
    return liEl;
}

makeList();