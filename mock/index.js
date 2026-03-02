// function a(()=>{
//     console.log("abc");
// })


// const { bufferAttribute } = require("three/tsl");

// const a=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//        resolve("resolved a")
//     },1000)
// })

// const b=new Promise((reject)=>{
//     reject("rejected");
// })

// const c=new Promise((resolve)=>{
//     resolve("new resolved");
// })

// Promise.all([a,b,c])
// .then(()=>console.log("all method"))
// .catch((err)=>console.log(err));

// Promise.allSettled([a,b,c])
// .then(()=>console.log("allSettled method"))
// .catch((err)=>console.log(err));

// Promise.any([a,b,c])
// .then(()=>console.log("any method"))
// .catch((err)=>console.log(err));

// Promise.race([a,b,c])
// .then(()=>console.log("race method"))
// .catch((err)=>console.log(err));

// Promise.all([a,b,c])
// .then(()=>console.log("all method"))
// .catch((err)=>console.log(err));

// console.log(1);
// setTimeout(()=>console.log(2));
// Promise.resolve()
// .then(()=>console.log(3));
// console.log(4);

//ashwani sir phase 1 question
// const body = document.querySelector("body");
// const ul = document.createElement("ul");
// body.appendChild(ul);
// const btn = document.createElement("button");
// btn.style.height = "30px";
// btn.style.width = "40px";
// body.appendChild(btn);
// btn.textContent = "Insert";
// let liCount = 0;
// btn.addEventListener("click", (e) => {
//   e.preventDefault();
//   liCount++;
//   const li = document.createElement("li");
//   li.style.height = "15px";
//   li.style.padding = "4px";
//   li.textContent = `${liCount}`;
//   const btn2=document.createElement("button");
//   btn2.addEventListener("click",(e)=>{
//     e.preventDefault();
//     li.textContent="";
//   })
//   ul.append(li);
// });

//ashwani sir phase 2 question
// const body=document.querySelector("body");
// const btn1=document.createElement("button");
// const btn2=document.createElement("button");
// btn1.textContent="+";
// btn2.textContent="-";
// const div=document.createElement("div");
// let count=0;
// div.textContent=`${count}`
// body.append(div);
// body.append(btn1);
// body.append(btn2);

// btn1.addEventListener('click',()=>{
//   count++;
//   div.textContent=`${count}`
// })

// btn2.addEventListener('click',()=>{
//   count--;
//   div.textContent=`${count}`
// })

//rolling
// const body=document.querySelector("body");
// const div=document.createElement("div");
// const btn=document.createElement("button");
// const div2=document.createElement("div");
// div.style.height="20px";
// div2.style.height="20px";
// btn.style.height="30px";
// btn.style.width="50px";
// btn.textContent="Roll"

// let count=0;
// body.append(div,btn,div2);

// btn.addEventListener("click",()=>{
//   count=Math.floor(Math.random()*6)+1;
//   if(count==6){
//     div.textContent=`${count}`;
//     div2.textContent="Lottery";
//   }
//   else{
//   div.textContent=`${count}`;
//   div2.textContent="";
//   }
// })

//score update
// const body=document.querySelector("body");
// const div=document.createElement("div");
// const btn=document.createElement("button");
// div.style.height="40px";
// btn.style.height="30px";
// btn.style.width="50px";
// btn.textContent="Ghumao"
// body.append(div);
// body.append(btn);
// let score=0;
// btn.addEventListener("click",()=>{
//   let r=Math.floor(Math.random()*10)+1;
//   if(r>5){
//     score++;
//   }
//   else{
//     score--;
//   }
//   div.textContent=`${score}`;

// })

//like dislike
// const body=document.querySelector("body");
// for(let i=1;i<=5;i++){
//   const post=document.createElement("div");
//   post.textContent+="Post"+i;
//   const like=document.createElement("button");
//   like.textContent="❤️";
//   like.style.border="none";
//   like.style.padding="0";
//   like.style.cursor="pointer"
//   let likeCount=document.createElement("div");
//   likeCount.textContent="0 Likes";
//   body.append(post,like,likeCount)
//   let count=0;

//   like.addEventListener("click",()=>{
//     count++;
//     likeCount.textContent=`${count} Likes`;
//     like.disabled=true;
//   })
// }

//Form
// const body = document.body;
// const form = document.createElement("form");
// const nameInput = document.createElement("input");
// nameInput.type = "text";
// nameInput.placeholder = "Enter Name";
// const ageInput = document.createElement("input");
// ageInput.type = "number";
// ageInput.placeholder = "Enter Age";
// const emailInput = document.createElement("input");
// emailInput.type = "email";
// emailInput.placeholder = "Enter email";
// const submitBtn = document.createElement("button");
// submitBtn.type = "submit";
// submitBtn.style.height = "30px";
// submitBtn.style.width = "50px";
// submitBtn.textContent = "Submit";
// form.append(nameInput, ageInput, emailInput, submitBtn);
// body.appendChild(form);
//   const users = [];

// form.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const name = nameInput.value.trim();
//   const age = ageInput.value.trim();
//   const email = emailInput.value.trim();
//   if (!name || !email || !age) {
//     alert("Fill all details");
//     return;
//   }
//   if (age < 0) {
//     alert("Age cant be negative");
//     return;
//   }
//   const user = {
//     name: name,
//     age: age,
//     email: email,
//   };
//   users.push(user);
//   const div = document.createElement("div");
//   div.textContent =`Name: ${user.name},Age: ${user.age} ,Email: ${user.email}`;
//   body.appendChild(div);
//     form.reset();
// });

//Dynamic List with Sorting
// const body = document.body;
// const valueInput = document.createElement("input");
// valueInput.type = "number";
// valueInput.placeholder = "Enter Number";
// const addBtn = document.createElement("button");
// addBtn.textContent = "Add";
// const clearBtn = document.createElement("button");
// clearBtn.textContent = "Clear";
// let numbers = [];
// body.append(valueInput, addBtn, clearBtn);
// const high = document.createElement("div");
// const low = document.createElement("div");
// const sortedArrayAsc = document.createElement("div");
// const sortedArrayDesc = document.createElement("div");

// addBtn.addEventListener("click", () => {
//   high.textContent = "";
//   low.textContent = "";
//   sortedArrayAsc.textContent = "";
//   sortedArrayDesc.textContent = "";

//   const newNumber = valueInput.value;
//   numbers.push(newNumber);
//   high.textContent = `Maximum value: ${Math.max(...numbers)}`;
//   low.textContent = `Minimum Value: ${Math.min(...numbers)}`;
//   body.append(high, low);

//   numbers.sort((a, b) => a - b);
//   sortedArrayAsc.textContent = `Sorted Asc :${numbers.map((number) => number)}`;
//   numbers.sort((a, b) => b - a);
//   sortedArrayDesc.textContent = `Sorted Desc :${numbers.map((number) => number)}`;
//   body.append(sortedArrayAsc, sortedArrayDesc);
//   console.log(numbers);
// });

// clearBtn.addEventListener("click", () => {
//   numbers = [];
// });


//Todo List
const body = document.body;
const valueInput = document.createElement("input");
valueInput.type = "text";
valueInput.placeholder = "Add todo";
const clearBtn=document.createElement("button");
clearBtn.textContent="Clear"
const ListContainer=document.createElement("div");
// add delete clear
let todos=[];
const addBtn=document.createElement("button");
addBtn.textContent="Add";
body.append(valueInput,addBtn,clearBtn,ListContainer);
addBtn.addEventListener("click",()=>{
     const todoVal=valueInput.value.trim();
     if(!todoVal)return;
  const todoDiv=document.createElement("div");
  const text=document.createElement("span");
  text.textContent=todoVal;
   const delBtn=document.createElement("button");
   delBtn.textContent="Delete";
   todos.push(todoVal);
   delBtn.addEventListener("click",()=>{
    todos=todos.filter((todo)=>todo!==todoVal);
    todoDiv.remove();
   })
   todoDiv.append(text,delBtn);
   ListContainer.append(todoDiv);
   valueInput.value="";
})

clearBtn.addEventListener("click",()=>{
  todos=[];
  ListContainer.innerHTML="";
  valueInput.value=""
})
