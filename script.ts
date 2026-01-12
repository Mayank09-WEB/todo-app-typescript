console.log("HELLO TS");
    
document.addEventListener("DOMContentLoaded", () => {

  const nameInput = document.getElementById("inputtodo") as HTMLInputElement;
  const descInput = document.getElementById("tododescription") as HTMLInputElement;
  const durationInput = document.getElementById("tododuration") as HTMLInputElement;
  const addButton = document.getElementById("addbtn") as HTMLButtonElement;
  const todoList = document.getElementById("todolist") as HTMLUListElement;

  addButton.addEventListener("click", () => {

    const name = nameInput.value.trim();
    const description = descInput.value.trim();
    const duration = Number(durationInput.value);

    if (!name || !description || !duration) {
      alert("All fields are required");
      return;
    }
//to do list mein kya hoga
    const li = document.createElement("li");

    li.innerHTML = `
      <b>${name}</b><br>
      Description: ${description}<br>
      Duration: ${duration} hour(s)<br>
      Status: <span class="status">Pending</span>
      <hr>

    `;
 
    const statusSpan = li.querySelector(".status") as HTMLSpanElement;
//complete button
    const cmpltbtn=document.createElement("button");
  cmpltbtn.id="completebtn";
    cmpltbtn.innerText="Completed";
cmpltbtn.addEventListener("click",()=>{
    statusSpan.innerText="completed";
    statusSpan.classList.remove("pending");
statusSpan.classList.add("completed");
cmpltbtn.disabled=true;



});
//deletebtn
 const deletebtn=document.createElement("button");
 deletebtn.id="dltbtn";
 deletebtn.innerText="Delete"
 deletebtn.addEventListener("click",()=>{
li.remove();
 });

    li.appendChild(deletebtn);
     li.appendChild(cmpltbtn); 
     todoList.appendChild(li);  
         
 //timer 
         setTimeout(() => {
      statusSpan.innerText = "Incomplete";
      statusSpan.style.color = "red";
    }, duration * 60 * 60 * 1000);

 //khtm hone k baad clear krne k liye
    nameInput.value = "";
    descInput.value = "";
    durationInput.value = "";
  });

});
