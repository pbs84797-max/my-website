function goYes() {
    document.getElementById("page1").classList.remove("active");
    document.getElementById("page2").classList.add("active");
}

function goNo() {
    document.getElementById("page1").classList.remove("active");
    document.getElementById("tryPage").classList.add("active");
}

function backToMain() {
    document.getElementById("tryPage").classList.remove("active");
    document.getElementById("page1").classList.add("active");
}

function goLetter() {
    document.getElementById("page2").classList.remove("active");
    document.getElementById("page3").classList.add("active");
}
