//Store and retrieve data using Session Storage


function saveData() {
    const name = document.getElementById("username").value
    sessionStorage.setItem("username", name)
    alert("Data saved")
}

function loadData(){
    const savedName = sessionStorage.getItem("username")
    if (savedName) {
        document.getElementById("output").textContent = "Stored Name: " + savedName
    } else {
        document.getElementById("output").textContent = "Stored Name: " + savedName
    }
}