const url = new URL(window.location.href);
const id = url.searchParams.get("id");

let userName = document.getElementById("userName");
let idSpan = document.getElementById("id");
let nameSpan = document.getElementById("name");
let emailLink = document.getElementById("email");
let phoneLink = document.getElementById("phone");
let siteLink = document.getElementById("site");
let companyName = document.getElementById("companyName");
let catchPhrase = document.getElementById("catchPhrase");
let bs = document.getElementById("bs");
let street = document.getElementById("street");
let suite = document.getElementById("suite");
let city = document.getElementById("city");
let zipCode = document.getElementById("zipCode");
let postsButton = document.getElementById("posts");
let postsList = document.getElementById("postsList");
let lat;
let lng;
let map;

postsButton.addEventListener("click", function() {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}/posts`).
    then(res => res.json()).
        then(posts => {
            posts.forEach(post => {
                let postDiv = document.createElement("div");
                let titleEl = document.createElement("h4");
                titleEl.textContent = post.title;
                let link = document.createElement("a");
                link.textContent = "Detail";
                link.href = `../posts/post-details.html?postId=${post.id}&userId=${id}`;
                postDiv.append(titleEl, link);
                postsList.appendChild(postDiv);
            })
    })
})

function createLink(type, value, link) {
    if (type === "phone") link.href = `tel:${value}`;
    else if (type === "email") link.href = `mailto:${value}`;
    else if (type === "site") link.href = value;

    link.textContent = value;
}

function getUserById(id) {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`).
    then(res => res.json()).
    then((user) => {
        userName.innerText = user.username;
        idSpan.innerText = user.id;
        nameSpan.innerText = user.name;
        createLink("email", user.email, emailLink);
        createLink("phone", user.phone, phoneLink);
        createLink("site", user.website, siteLink);
        companyName.innerText = user.company.name;
        catchPhrase.innerText = user.company.catchPhrase;
        bs.innerText = user.company.bs;
        street.innerText = user.address.street;
        suite.innerText = user.address.suite;
        city.innerText = user.address.city;
        zipCode.innerText = user.address.zipcode;
        lat = user.address.geo.lat;
        lng = user.address.geo.lng;
        map = L.map('map').setView([Number(lat), Number(lng)], 2);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);
        L.marker([lat, lng]).addTo(map)
            .bindPopup(user.username)
            .openPopup();
    })
}

getUserById(id);
