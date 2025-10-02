
const inputBox= document.querySelector("#inputBox");
const btn= document.querySelector(".btn");
const list_container=document.querySelector(".list-container");

function addTask(){
    if(inputBox.value==''){
        
        Toastify({
          text: "you most write somethings",
          duration: 3000,
          className: "info",
          newWindow: true,
          close: true,
          gravity: "top", 
          position: "center", 
          stopOnFocus: true, // Prevents dismissing of toast on hover
         style: {
            background: "linear-gradient(135deg, #153677, #4e085f)",
            //  background: "linear-gradient(to right, #00b09b, #96c93d)",
            },
          onClick: function(){} // Callback after click
        }).showToast();
    }else{
        let li = document.createElement("li");

        li.innerHTML=inputBox.value;
        list_container.appendChild(li);
        let span= document.createElement("span");
        span.innerHTML="\u00d7"
        li.appendChild(span);
        
    }
    inputBox.value='';
     saveData();
}

btn.addEventListener("click",addTask);
// Enter key press par bhi addTask chale
inputBox.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

list_container.addEventListener("click",function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle('checked');
         saveData();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
         saveData();
    }
}, false);

function saveData(){
    localStorage.setItem("data",list_container.innerHTML);
}

function showTask(){
    list_container.innerHTML=localStorage.getItem("data");
}
showTask();