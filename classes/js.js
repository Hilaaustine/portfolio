// function changedText(){
//     document.getElementById("title").innerHTML = "Text changed with JS!"
// }

// function changedColour(){
//     document.getElementById("heading").style.color ='blue';
// // }

// document.getElementById("btn").addEventListener("click",function(){
//     document.getElementById("output").innerHTML = "Button was clicked!";
// });

// document.getElementById("name").addEventListener("keyup", functicon(){
//     document.getElementById("greet").innerHTML = "Hello," + this.value;
// });

// function changedColor() {
//     document.getElementById("body").style.backgroundColor='red';
// }

// let input = document.getElementById('in');

// input.addEventListener('keyup', function(event) {
//     console.log('key pressed:' + event.key);
//     console.log('current value:' + this.value);

// });

//   let nums = [1, 2, 3, 4];
//   let squares = nums.map(n => n * n);
//   console.log(squares);

// let nums = [10,15,20,25];
// let evens = nums.filter(n => n % 2 ===0);
// console.log(evens);

//   let nums = [1, 2, 3, 4, 5];
//   let sum = nums.reduce((acc, n) => acc + n, 0);
//   console.log(sum);

//   let nums = [5, 10, 15, 20];

//   console.log(nums.find(n => n > 10));   // 15
//   console.log(nums.some(n => n > 18));   // true
//   console.log(nums.every(n => n > 3));   // true

    // .calc { width: 200px; margin: auto; }
    // .display { width: 100%; height: 40px; text-align: right; margin-bottom: 10px; }
    // .btn { width: 45px; height: 45px; margin: 2px; font-size: 18px; }


//       function press(val) {
//       document.getElementById("display").value += val;
//     }
//     function calculate() {
//       document.getElementById("display").value =
//         eval(document.getElementById("display").value);
//     }
//     function clearDisplay() {
//       document.getElementById("display").value = "";
//     }
//     function deleteDisplay() {
//         document.getElementById("display").value = "";
//     }


//   const doubled = [1, 2, 3, 4].map(num => num * 2);
// console.log(doubled); 

let student ={name:"ada",age:"22",course:"css"}

// convert object ---> JSON String
let jsonStr = JSON.stringify(student);
console.log("jSON:",jsonStr);

// convert back JSON String---> object
let obj = JSON.parse(jsonStr);
  console.log("Object:", obj.name, obj.age);



// click : when an Element is click

// mouseover : when mouse leave an Element

// keydowm / keyup : when key pressed and released 
 
// submit : when form is submit

// change : when input value changes

//load :when the webpage finishes loading