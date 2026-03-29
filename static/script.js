let form=document.getElementById("form");

let editId=null;

let token=localStorage.getItem("token");

let currentPage=1;


/* PROTECT */

if(!token){

window.location="/";

}


/* PHOTO PREVIEW */

document.getElementById("photo")
.addEventListener("change",function(){

let file=this.files[0];

if(file){

let reader=new FileReader();

reader.onload=function(e){

document.getElementById(
"photoPreview"
).src=e.target.result;

}

reader.readAsDataURL(file);

}

});


/* SAVE */

form.addEventListener("submit",saveStudent);

function saveStudent(e){

e.preventDefault();

let formData=new FormData();

formData.append(
"id",
editId || Date.now().toString()
);

formData.append(
"name",
document.getElementById("name").value
);

formData.append(
"studentId",
document.getElementById("studentId").value
);

formData.append(
"email",
document.getElementById("email").value
);

formData.append(
"course",
document.getElementById("course").value
);

formData.append(
"phone",
document.getElementById("phone").value
);

let file=document.getElementById("photo").files[0];

if(file){

formData.append("photo",file);

}


/* UPDATE */

if(editId){

fetch("/api/students/"+editId,{

method:"PUT",

headers:{
"Authorization":token
},

body:formData

})
.then(()=>{

successMsg("Updated");

editId=null;

loadStudents();

});

}


/* ADD */

else{

fetch("/api/students",{

method:"POST",

headers:{
"Authorization":token
},

body:formData

})
.then(()=>{

successMsg("Student Added");

loadStudents();

});

}

form.reset();

}



/* LOAD */

function loadStudents(){

fetch("/api/students",{

headers:{
"Authorization":token
}

})

.then(res=>res.json())

.then(data=>{

let rows="";

data.forEach(s=>{

rows+=`

<tr>

<td>${s.name}</td>

<td>${s.studentId}</td>

<td>${s.email}</td>

<td>${s.course}</td>

<td>${s.phone}</td>

<td>

<img
src="/static/uploads/${s.photo}"
width="50"
class="rounded"
style="cursor:pointer"
onclick="openImage('${s.photo}')">

</td>

<td>

<button
class="btn btn-warning btn-sm"
onclick="edit('${s.id}')">

Edit

</button>

<button
class="btn btn-danger btn-sm"
onclick="del('${s.id}')">

Delete

</button>

</td>

</tr>

`;

});

document.getElementById("data").innerHTML=rows;

});

}



/* IMAGE VIEW */

function openImage(photo){

document.getElementById("previewImg").src=

"/static/uploads/"+photo;

new bootstrap.Modal(

document.getElementById("imageModal")

).show();

}



/* DELETE */

function del(id){

Swal.fire({

title:"Delete Student?",

icon:"warning",

showCancelButton:true,

confirmButtonColor:"#ef4444",

confirmButtonText:"Delete"

}).then(result=>{

if(result.isConfirmed){

fetch("/api/students/"+id,{

method:"DELETE",

headers:{
"Authorization":token
}

})
.then(()=>{

successMsg("Deleted");

loadStudents();

});

}

});

}



/* EDIT */

function edit(id){

fetch("/api/students",{

headers:{
"Authorization":token
}

})

.then(res=>res.json())

.then(data=>{

let s=data.find(
x=>x.id==id
);

document.getElementById("name").value=s.name;

document.getElementById("studentId").value=s.studentId;

document.getElementById("email").value=s.email;

document.getElementById("course").value=s.course;

document.getElementById("phone").value=s.phone;

editId=id;

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}



/* SEARCH */

document
.getElementById("search")
.addEventListener("keyup",function(){

let value=this.value.toLowerCase();

fetch("/api/students",{

headers:{
"Authorization":token
}

})

.then(res=>res.json())

.then(data=>{

let rows="";

data
.filter(s=>
s.name.toLowerCase().includes(value)
)

.forEach(s=>{

rows+=`

<tr>

<td>${s.name}</td>

<td>${s.studentId}</td>

<td>${s.email}</td>

<td>${s.course}</td>

<td>${s.phone}</td>

<td>

<img
src="/static/uploads/${s.photo}"
width="50"
onclick="openImage('${s.photo}')">

</td>

<td>

<button
class="btn btn-warning btn-sm"
onclick="edit('${s.id}')">

Edit

</button>

<button
class="btn btn-danger btn-sm"
onclick="del('${s.id}')">

Delete

</button>

</td>

</tr>

`;

});

document.getElementById("data").innerHTML=rows;

});

});


/* SUCCESS MESSAGE */

function successMsg(msg){

Swal.fire({

toast:true,

position:"top-end",

icon:"success",

title:msg,

showConfirmButton:false,

timer:1500

});

}



/* LOGOUT */

function logout(){

localStorage.removeItem("token");

window.location="/";

}


/* LOAD */

loadStudents();