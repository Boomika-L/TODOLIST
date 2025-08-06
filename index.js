const inputbox= document.getElementById("inputbox");
const list= document.getElementById("list");
function Addtask()
{
    if(inputbox.value === "")
    {
        alert("enter some task");
    }
    else{
        let li=document.createElement("li");
        li.innerHTML=inputbox.value;
        list.appendChild(li);
        let span=document.createElement("span");
        span.innerHTML="\u00d7";
        li.appendChild(span);
    }
    inputbox.value='';
    savedata();
}
list.addEventListener("click",function(e)
{
    if(e.target.tagName ==="LI")
    {
        e.target.classList.toggle("checked");
    }
     else  if(e.target.tagName ==="SPAN")
    {
        e.target.parentElement.remove();
    }
}
,false);
function savedata()
{
    localStorage.setItem("data",list.innerHTML);
}
function showtask()
{
    list.innerHTML=localStorage.getItem("data");
}
showtask();