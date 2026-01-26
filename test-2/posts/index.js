const url = new URL(window.location.href);
const id = url.searchParams.get("userId");
const postId = url.searchParams.get("postId");
let back = document.getElementById("backLink");
back.href = `../details/user-details.html?id=${id}`;

let userIdInfo = document.getElementById("userId");
let postIdInfo = document.getElementById("postId");
let titleInfo = document.getElementById("title");
let bodyInfo = document.getElementById("body");

let commentsBlock = document.getElementById("comments");

function makeComment({id,name,email,body}) {
   let container = document.createElement("div");
   container.classList.add('container');
   let spanId = document.createElement("span");
   spanId.textContent=id;
   let nameElement = document.createElement("h4");
   nameElement.textContent=name;
   let emailElement = document.createElement("a");
   emailElement.href = `mailto:${email}`;
   emailElement.textContent=email;
   let bodyElement = document.createElement("p");
   bodyElement.textContent=body;
   container.append(spanId, nameElement, emailElement, bodyElement);
   return container;
}

function getPostById(id) {
    fetch('https://jsonplaceholder.typicode.com/posts/'+id)
        .then(res => res.json())
        .then(post => {
            userIdInfo.innerText=post.userId;
            postIdInfo.innerText=post.id;
            titleInfo.innerText=post.title;
            bodyInfo.innerText=post.body;
            getComments(postId);
        })

}

function getComments(postId) {
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
    .then(res => res.json())
    .then(comments => {
        comments.forEach(comment => {
            let commentElement = document.createElement("div");
            commentElement = makeComment({id: comment.id, name: comment.name, email: comment.email, body: comment.body});
            commentsBlock.appendChild(commentElement);
            console.log(comment);
        })
    })
}

getPostById(postId);