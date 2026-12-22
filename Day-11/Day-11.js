// ------------ 2. addEventListerner() --------------------

// const button = document.querySelector("#myButton");

// button.addEventListener("click", function(){
//     console.log("Button Clicked !");
// });




// const Increase = document.querySelector("#increaseBtn");
// const Reset = document.querySelector("#reSet");
// const count = document.querySelector("#count");

// let value = 0;

// Increase.addEventListener("click", function(){
//     value += 1;
//     count.textContent = value;
// });


// Reset.addEventListener("click", function(){
//     value = 0;
//     count.textContent = value;
// });










//--------------- 3. Different types of JS events ---------------
// A. Mouse events

// const box = document.querySelector("#box");

// box.addEventListener("mouseover", function() {
//     box.style.backgroundColor = "pink";
// });

// box.addEventListener("mouseout", function() {
//     box.style.backgroundColor = "lightblue";
// });






// B. Keyboard events
// document.addEventListener("keydown", function(){
//     console.log("A key was pressed");
// });


//C. Form events
// const input = document.querySelector("#username");

// input.addEventListener("input", function(){
//     console.log(input.value);
// });








//------------------- 4. The event object(e) ---------------

// document.addEventListener("click", function(e){
//     console.log(e);
// });

// const btn = document.querySelector("#btn");

// btn.addEventListener("click", function(e){
//     console.log(e.target);
// });

// document.addEventListener("keydown", function(e) {
//     console.log(e.key);
// });






// const button = document.getElementById("loginBtn");

// button.addEventListener("click", function(){
//     console.log("Login button clicked!");
// });


const button = document.getElementById("add");

button.addEventListener("click", function(){
    console.log("Product added successfully !");
});