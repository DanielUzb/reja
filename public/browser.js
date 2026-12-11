// const { response } = require("../app");

// const { response } = require("../app");

console.log("FrontEnd JS ishga tushdi");

function itemTemplate(item) {
    return `<li
        class="list-group-item list-group-item-info d-flex align-items-center justify-content-between"
    >
        <span class="item-text">${item.reja}</span>
        <div>
            <button data-id="${item._id}"
              class="edit-me btn btn-secondary btn-sm mr-1">
                O'zgartirish
            </button>
            <button data-id="${item._id}" class="delete-me btn btn-danger btn-sm">O'chirish</button>
        </div>
    </li>`
}

let createField = document.getElementById("create-field");

document.getElementById("create-form")
.addEventListener("submit", function (e){
e.preventDefault();

axios.post("/create-item", { reja: createField.value })
.then((response) => {
    document.getElementById("item-list")
    .insertAdjacentHTML("beforeend", itemTemplate(response.data))
    createField.value="";
    createField.focus();
})
.catch((err) => {
    console.log("Iltimos qaytdan harakat qiling");
});
});

// delete oper
document.addEventListener("click", function (e) {
    console.log(e.target);
    if (e.target.classList.contains("delete-me")){
        if (confirm("Aniq o'chirmoqchimisiz?")){
            axios

            .post("/delete-item", { id: e.target.getAttribute("data-id")})
            .then((response) => {
                console.log(response.data);
                e.target.parentElement.parentElement.remove();
            })
            .catch((err) => {
                console.log("Iltimos qaytdan harakat qiling");
            })
        }
        }


// edit oper
// edit tugmasini borligini tekashirish 
if (e.target.classList.contains("edit-me")){
let userInput = prompt(
    "O'zgartirish kiriting", // o'z qiymatini olib beradi (eskisi tayor turadi)
     e.target.parentElement.parentElement.querySelector(".item-text")
     .innerHTML);   
     if (userInput){
       // serverga id va yangi matnni yuboramiz
        axios
        .post("/edit-item",{
        id: e.target.getAttribute("data-id"),
             new_input: userInput,})
// muvaffaqiyatli bolsa, sahifani yangilaydi
             .then((response) => {
                  console.log(response.data); // frontendga o'zgargan qiymatni pryamoy chiqarib beradi 
                  e.target.parentElement.parentElement.querySelector(".item-text")
     .innerHTML = userInput;
     // xato bolsa buyer ishlaydi
             }).catch((err) => {
                 console.log("Iltimos qaytdan harakat qiling")
});
             }
}
})

// hammasini o'chirish

document.getElementById("clean-all").addEventListener("click", function() {
    // serverga hammasini ochirish sorovini yuborish
    axios.post("/delete-all", { delete_all: true}).then(response => {
    // o'chirildi degan pop-up chiqaradi
        alert(response.data.state);
        // sahifani qayta yangilab beradi
        document.location.reload();
    })
})