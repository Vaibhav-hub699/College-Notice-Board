let notices = JSON.parse(localStorage.getItem("notices")) || [
{
title:"Semester Exam Schedule",
description:"Semester exams start from 15 July."
},
{
title:"Python Workshop",
description:"Workshop will be held in Lab 3."
}
];

function saveData(){
localStorage.setItem(
"notices",
JSON.stringify(notices)
);
}

function renderNotices(){

const noticeList =
document.getElementById("noticeList");

noticeList.innerHTML = "";

let search =
document.getElementById("search")
.value.toLowerCase();

notices
.filter(n =>
n.title.toLowerCase().includes(search)
)
.forEach((notice,index)=>{

let div =
document.createElement("div");

div.className="notice";

div.innerHTML=`
<h3>${notice.title}</h3>
<p>${notice.description}</p>
<button class="delete"
onclick="deleteNotice(${index})">
Delete
</button>
`;

div.addEventListener("click",function(e){

if(e.target.tagName!=="BUTTON"){
div.classList.toggle("active");
}

});

noticeList.appendChild(div);

});
}

function showForm(){
document.getElementById("popup").style.display="block";
}

function closeForm(){
document.getElementById("popup").style.display="none";
}

function addNotice(){

let title =
document.getElementById("title").value;

let description =
document.getElementById("description").value;

if(title==="" || description===""){
alert("Fill all fields");
return;
}

notices.push({
title,
description
});

saveData();
renderNotices();

document.getElementById("title").value="";
document.getElementById("description").value="";

closeForm();
}

function deleteNotice(index){

notices.splice(index,1);

saveData();
renderNotices();

}

document
.getElementById("search")
.addEventListener("input",renderNotices);

renderNotices();