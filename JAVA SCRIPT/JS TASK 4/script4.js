const nameInput = document.getElementById("name")
const rollInput = document.getElementById("roll")
const deptInput = document.getElementById("dept")
const addBtn = document.getElementById("addBtn")
const table = document.getElementById("studentTable")

addBtn.addEventListener("click", function () {
    if (nameInput.value === "" || rollInput.value === "" || deptInput.value === "") return

    const row = document.createElement("tr")

    const td1 = document.createElement("td")
    td1.innerText = nameInput.value
    const td2 = document.createElement("td")
    td2.innerText = rollInput.value
    const td3 = document.createElement("td")
    td3.innerText = deptInput.value
    const td4 = document.createElement("td")

    const delBtn = document.createElement("button")
    delBtn.innerText = "Delete"

    delBtn.addEventListener("click", function () {
        row.remove()
    })

    td4.appendChild(delBtn)

    row.appendChild(td1)
    row.appendChild(td2)
    row.appendChild(td3)
    row.appendChild(td4)

    table.appendChild(row)

    nameInput.value = ""
    rollInput.value = ""
    deptInput.value = ""
})
