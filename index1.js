//Store and retrieve data using Local Storage


function saveData() {
    const name = document.getElementById("username").value
    localStorage.setItem("username",name)
    alert("Data saved")
}

function loadData(){
    const savedName = localStorage.getItem("username")
    // const savedName = localStorage.removeItem("username")
    if (savedName) {
        document.getElementById("output").textContent = "Stored Name: " + savedName
    } else {
        document.getElementById("output").textContent = "No data found in Local Storage."
    }
}