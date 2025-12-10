const userType = document.getElementById("userType")
const rollBox = document.getElementById("rollBox")
const deptBox = document.getElementById("deptBox")

userType.addEventListener("change", function () {
    if (userType.value === "student") {
        rollBox.style.display = "block"
        deptBox.style.display = "none"
    } else if (userType.value === "teacher") {
        deptBox.style.display = "block"
        rollBox.style.display = "none"
    } else {
        rollBox.style.display = "none"
        deptBox.style.display = "none"
    }
})
