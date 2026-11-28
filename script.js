let btn = document.createElement("button")
let input = document.querySelector("input")
let inbox = document.querySelector("#str_inp")
let dlt = document.createElement("span")
let ul = document.querySelector("ul")
let msg = document.querySelector("#msg")
let rsbtn = document.querySelector("#dlt")
let list = document.querySelector("#list")

// Edit ke liye naye variables
let u_box = document.querySelector("#u_box");
let u_msg = document.querySelector("#u_msg");
let updt = document.querySelector("#updt");
let cancelEdit = document.querySelector("#cancelEdit");
let editTarget = null;

//console.log(input)
btn.innerText = "create new task"
btn.style.height = "40px"
btn.style.width = "150px"
btn.style.backgroundColor = "red"
btn.style.color = "white"
document.querySelector("body").prepend(btn)
document.querySelector("body").prepend(input)
document.querySelector("body").after(rsbtn)
rsbtn.style.height = "40px"
rsbtn.style.width = "100px"
rsbtn.innerText = "reset all data"

function add(){
  if(input.value == ""){
    msg.innerText = "data are not provided"

    return 1
  } 
  let dlbtn = document.createElement("button")
  dlbtn.innerHTML = "<i>delete</i>"
  let edit = document.createElement("button")


  edit.innerHTML= "<i>edit</i>"

  dlbtn.style.height = "35px"
  dlbtn.style.width = "90px"
  edit.style.height = "35px"
  edit.style.width = "90px"
  //dlbtn.classList.add("delete")
 // edit.classList.add("edit ")

  let li = document.createElement("li")
  let text = document.createTextNode(input.value)

  list = text
  li.appendChild(list)
  li.appendChild(dlbtn)
  li.appendChild(edit)



  msg.innerText = ""

  ul.append(li)

  input.value = ""
  // add delete and edit working 

  dlbtn.addEventListener("click",function () {
    dlbtn.parentElement.remove()
  })

  //add reset functionality 
  let kh = innerHTML = ""
rsbtn.addEventListener("click", function (){
  ul.innerText = ""
}
)

// Edit functionality
edit.addEventListener("click", function() {
  editTarget = text;

  u_msg.value = text.textContent;

  // Original input ki jagah Update box show hoga
  input.style.display = "none";
  btn.style.display = "none";
  u_box.style.display = "block";
});


}

// Update functionality (add function ke bahar)
updt.addEventListener("click", function() {
  if (u_msg.value.trim() == "") {
    msg.innerText = "Data are not provided";
    return;
  }

  if (editTarget == null) {
    return;
  }

  editTarget.textContent = u_msg.value;

  editTarget = null;
  u_msg.value = "";
  u_box.style.display = "none";

  input.style.display = "inline";
  btn.style.display = "inline";

  msg.innerText = "";
});

// Cancel functionality
cancelEdit.addEventListener("click", function() {
  editTarget = null;
  u_msg.value = "";
  u_box.style.display = "none";

  input.style.display = "inline";
  btn.style.display = "inline";

  msg.innerText = "";
});

btn.addEventListener("click", add)