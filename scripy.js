var a=document.querySelector(".classbox")
var b=document.getElementById("addbit")
var c=document.querySelector(".popbox")

 b.addEventListener("click",function(){
    a.style.display="block"
    c.style.display="block"

 })
 //select cancel buttion 
 var cancelbit=document.getElementById("bit-cancel")
 cancelbit.addEventListener("click",function(){
   event.preventDefault()
       a.style.display="none"
       c.style.display="none"
 })
 //addbit and input box and div
var content=document.querySelector(".container")
var box1=document.getElementById("box1")
var box2=document.getElementById("box2")
var box3=document.getElementById("box3")
var bitadd=document.getElementById("bit-add")

bitadd.addEventListener("click",function(){
   event.preventDefault()
     var div=document.createElement("div")
   div.setAttribute("class","bookcontainer")
  div.innerHTML=`<center><h1>${box1.value}</h1>
  <h3>${box2.value}</h3>
  <p>${box3.value}</p>
  <button onclick="delectd(event)">delect</button>
  </center>`
  content.append(div)
      a.style.display="none"
       c.style.display="none"
})

function delectd(event){
   event.target.parentElement.remove()
}