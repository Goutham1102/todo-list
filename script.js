function addTask(){
    task = taskinput.value;
    console.log(task)
    if (task == ""){
        alert("please fill the form")
    }
    else{
        //add to list
        let li=document.createElement("li")
        li.innerHTML =`
        <div class = "flex justify-evenly mt-6 items-center"><i class="fa-solid fa-check"></i>      
        ${task} 
        <button type="button" onclick="editTask(this)"><i class="fa-solid fa-pen-to-square"></i></button>
         <button type="button" onclick = "deleteTask(this)"><i class="fa-solid fa-minus"></i></div></button>`
        tasklist.appendChild(li)
        taskinput.value=" "


    }
}
//edit an existing task
function editTask(button){
    console.log(button);
    li=button.parentNode;
    console.log(li);
    console.log(li.childNodes[1]);
    currentText=li.childNodes[1].textContent
    console.log(currentText);
    newText =prompt("enter new task",currentText)
    if (newText){
        li.childNodes[1].textContent =newText
    }

    
}
function deleteTask(button){
    console.log(button);
    console.log(button.closest("li"));
    let li = button.closest("li");
    li.remove();
}