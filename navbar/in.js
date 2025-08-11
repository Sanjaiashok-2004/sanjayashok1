var addbtn=document.getElementById("addbtn")
var overlay=document.querySelector(".overlay")
var pop=document.querySelector(".pop")

addbtn.addEventListener("click",function (){
    pop.style.display="block"
    overlay.style.display="block"
    


})

var close=document.getElementById("close")

close.addEventListener("click",function(){
    event.preventDefault()
    pop.style.display="none"
    overlay.style.display="none"
    

})


var add=document.getElementById("add")
var booktitle=document.getElementById("booktitle")
var bookauthor=document.getElementById("bookauthor")
var bookdescription=document.getElementById("bookdescription")
var container=document.querySelector(".container")

add.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","bookcontainer")
    div.innerHTML=`<h1>${booktitle.value}</h1>
    <h5>${bookauthor.value}</h5>
    <p>${bookdescription.value}</p>
    <button  onclick="deletebook(event)"/>close</button>`
   
    
      container.append(div)
      pop.style.display="none"
    overlay.style.display="none"
    
})
function deletebook(event){
    event.target.parentElement.remove()

}

