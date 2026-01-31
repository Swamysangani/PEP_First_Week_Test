let container=document.getElementById("container");
let ul=document.createElement("ul");
let student=[
    {name: "Arun", marks: 85},
    {name: "Bala", marks: 98},
    {name: "ron", marks: 75}
];
let colors = ["lightblue", "lightgreen", "lightpink"];
student.forEach((student,index)=>{
    let li=document.createElement("li");
    li.textContent=student.name+" - "+student.marks;
    li.style.backgroundColor=colors[index];
    
    li.style.margin = "5px";
    li.style.padding = "8px";
    ul.appendChild(li);
});
container.appendChild(ul);