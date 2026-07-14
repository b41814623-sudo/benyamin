// const todoform = document.getElementById("todoform");
// const container = document.getElementById("container");

// const todos = [];

// todoform.addEventListener("submit", (e) => {
//     e.preventDefault();

//     const newtodo = {
//         title: e.target.todotitle.value,
//         dec: e.target.tododec.value,
//     };

//     todos.push(newtodo);

//     renderingui(todos, container);

//     console.log(todos);
// });

// function renderingui(list, container) {
//     container.innerHTML = "";
//     list.forEach((item) => {
//         const box = document.createElement("div");
//         box.classList.add("item");
//         box.innerHTML = `<div>${item.title}</div><div>${item.dec}</div>`

//         container.appendChild(box);
//     });
// }

const todoform = document.getElementById("todoform");
const container = document.getElementById("container");

const todos = JSON.parse(localStorage.getItem("tasks")) || [];

todoform.addEventListener("submit", (e) => {
    e.preventDefault();

    const newtodo = {
        title: e.target.todotitle.value,
        dec: e.target.tododec.value,
    };

    todos.push(newtodo);

    localStorage.setItem("tasks", JSON.stringify(todos)) //برای زخیره سازی داده

    renderingui(todos, container);

    console.log(todos);
});

function renderingui(list, container) {
    container.innerHTML = "";
    list.forEach((item) => {
        const box = document.createElement("div");
        box.classList.add("item"); //class دادیم بهش
        box.innerHTML = `<div>${item.title}</div><div>${item.dec}</div>`

        container.appendChild(box); 
    });
}





