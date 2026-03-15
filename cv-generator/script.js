let skills=[]

function addSkill(){

let skill=document.getElementById("skillInput").value

skills.push(skill)

let li=document.createElement("li")

li.innerText=skill

document.getElementById("skillsList").appendChild(li)

document.getElementById("skillInput").value=""
}

function addEducation(){

let div=document.createElement("div")

div.innerHTML=`
<input class="form-control mb-2 degree" placeholder="Degree">
<input class="form-control mb-2 university" placeholder="University">
`

document.getElementById("educationContainer").appendChild(div)
}

function addExperience(){

let div=document.createElement("div")

div.innerHTML=`
<input class="form-control mb-2 job" placeholder="Job Title">
<input class="form-control mb-2 company" placeholder="Company">
`

document.getElementById("experienceContainer").appendChild(div)
}

function generateCV(){

document.getElementById("cv-name").innerHTML=
document.getElementById("name").value

document.getElementById("cv-contact").innerHTML=
document.getElementById("email").value+" | "+
document.getElementById("phone").value


let eduHTML=""

document.querySelectorAll(".degree").forEach((deg,i)=>{

let uni=document.querySelectorAll(".university")[i].value

eduHTML+=`<li>${deg.value} - ${uni}</li>`

})

document.getElementById("cv-education").innerHTML=eduHTML


let expHTML=""

document.querySelectorAll(".job").forEach((job,i)=>{

let company=document.querySelectorAll(".company")[i].value

expHTML+=`<li>${job.value} at ${company}</li>`

})

document.getElementById("cv-experience").innerHTML=expHTML


let skillHTML=""

skills.forEach(s=>{

skillHTML+=`<li>${s}</li>`

})
function addSkill(){

let skill=document.getElementById("skillInput").value

if(skill==="") return

let li=document.createElement("li")

li.innerHTML=`
<span>⭐ ${skill}</span>
<button onclick="removeSkill(this)">❌</button>
`

document.getElementById("skillsList").appendChild(li)

saveData()

document.getElementById("skillInput").value=""
}

function removeSkill(btn){

btn.parentElement.remove()

saveData()
}

document.getElementById("cv-skills").innerHTML=skillHTML


let location=document.getElementById("location").value

document.getElementById("mapFrame").src=
`https://maps.google.com/maps?q=${location}&output=embed`


let file=document.getElementById("imgInput").files[0]

if(file){

let reader=new FileReader()

reader.onload=function(e){

document.getElementById("cv-img").src=e.target.result

}

reader.readAsDataURL(file)

}

}

function selectTemplate(num){

let cv=document.getElementById("cv-template")

cv.className="card p-4 template"+num

}

function changeTheme(color){

document.getElementById("cv-template").style.borderTop="10px solid "+color

}

function downloadPDF(){

let element=document.getElementById("cv-template")

html2pdf().from(element).save("MyCV.pdf")

}

function downloadWord(){

let text=document.getElementById("cv-template").innerText

let blob=new Blob([text],{type:"application/msword"})

saveAs(blob,"MyCV.doc")

}

new Sortable(document.getElementById("cv-sections"),{
animation:150
})
document.querySelectorAll("input, textarea").forEach(input=>{

input.addEventListener("input", generateCV)

})
function saveData(){

let data={

name:document.getElementById("name").value,
email:document.getElementById("email").value,
phone:document.getElementById("phone").value,
location:document.getElementById("location").value

}

localStorage.setItem("cvData",JSON.stringify(data))
}

function loadData(){

let data=JSON.parse(localStorage.getItem("cvData"))

if(!data) return

document.getElementById("name").value=data.name
document.getElementById("email").value=data.email
document.getElementById("phone").value=data.phone
document.getElementById("location").value=data.location

generateCV()
}

window.onload=loadData