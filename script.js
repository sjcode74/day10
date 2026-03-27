document.getElementById("darkModeToggle").onclick = () => {
    document.body.classList.toggle("dark");
};

document.getElementById("projectform").addEventListener("submit", function(e){
    e.preventDefault();
    let name = document.getElementById("projectname").values;
    if(name === ""){
        alert("Enter project name");
        return;
    }
    let div = document.createElement("div");
    div.textContent = name;
    document.getElementById("projectlist").appendChild(div);
    this.reset();
});
document.getElementById("contactform").addEventListener("submit", function(e){
    e.preventDefault();
    let name = document.getElementById("name").value;
})