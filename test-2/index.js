let usersBlock = document.getElementById('users');

function getUsers() {
    const url = 'https://jsonplaceholder.typicode.com/users';
    fetch(url).then(res => res.json()).then(users => {
        usersBlock.innerHTML = '';
        users.forEach(user => {
            let divElement = document.createElement('div');
            divElement.classList.add('user');
            let pElement = document.createElement('p');
            let spanIdElement = document.createElement('span');
            spanIdElement.textContent = user.id;
            let spanNameElement = document.createElement('span');
            spanNameElement.textContent = user.name;
            pElement.append(spanIdElement, spanNameElement);
            let linkElement = document.createElement('a');
            linkElement.classList.add('link');
            linkElement.textContent = "detail";
            linkElement.href = 'details/user-details.html?id=' + user.id;
            divElement.append(pElement, linkElement);
            usersBlock.appendChild(divElement);
        })
        console.log(users);
    });
}

getUsers();