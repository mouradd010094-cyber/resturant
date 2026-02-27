// window.alert("اهلا بك بمطاعم الرحمن");
// // document.write("<h1>hello</h1");
// console.log("hello");
// console.log("log");
// console.log("error");
// console.table("mourad,ahmed,mostafa");
// console.log("%chello","color:red");
// var myname="mourad"
// console.log("hello"+myname);
// console.log(typeof "mourad");
// console.log(typeof "17");
// console.log(typeof 17);
// console.log(typeof true);
// console.log(typeof false);
// console.log(typeof [12, 17, 18]); 
// console.log(typeof {name: "ahmed", age: 19, country: "eg"});
// console.log(typeof ["mo", "rad", "moh"]);
// console.log(typeof undefined);
// console.log(typeof null);
// var user="mourad";
// console.log(user);
// var userName="moh";
// console.log(userName);
// console.log("elzero\nschool");
// let desc = "mourad";
// let markup = `<h2>${desc}</h2>`; // Added backticks
// document.write(markup);
function goToMenu() {
    window.location.href = 'menu.html';
}


let count = 0;
const cartDisplay = document.getElementById('cart-counter');
const orderButtons = document.querySelectorAll('.order-btn');

orderButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        count++;
        cartDisplay.innerText = `🛒 السلة: ${count}`;
        alert("تمت إضافة الوجبة لطلبك بنجاح! 🎉");
    });
});

// 3. زر الوضع الليلي
const darkBtn = document.getElementById('darkModeToggle');
darkBtn.onclick = () => {
    document.body.style.backgroundColor = document.body.style.backgroundColor === 'rgb(30, 30, 30)' ? '#f8f9fa' : '#1e1e1e';
    document.body.style.color = document.body.style.color === 'white' ? 'black' : 'white';
};
function goToMenu() {
    window.location.href = "menu.html"; 
}

// باقي الأكواد التي أضفناها سابقاً (السلة والوضع الليلي)
let count = 0;
const cartDisplay = document.getElementById('cart-counter');

// إضافة وظيفة بسيطة للسلة إذا ضغط المستخدم على الصور
document.querySelectorAll('.food-card').forEach(card => {
    card.style.cursor = "pointer";
    card.onclick = () => {
        count++;
        if(cartDisplay) cartDisplay.innerText = `🛒 السلة: ${count}`;
        alert("تمت إضافة الوجبة للسلة!");

}function goToMenu() {
    window.location.href = "pages/n.html";
}