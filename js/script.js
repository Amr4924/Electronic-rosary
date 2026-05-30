let target = document.getElementById("targ");
let counter = document.getElementById("count");
let list= document.getElementById("listsp");

let temp=target.value;
let tempSelect=list.value;

let totalDay=0;
let totalMonth=0;
let pestDay=0;
let total=0;

function counterNum() {
    counter.value++;
    let targetvalue=target.value;

    if(target.value==counter.value) {
        alert("تهانينا! لقد وصلت إلى هدفك ("+targetvalue + ") "+ "لذكر " +"\""+ list.value+"\"");
    }
}
function reset() {
    counter.value=0;
    target.value=temp;
    list.value=tempSelect;
}

function toggleMode() {
    let body=document.getElementById("page");
    let isDark =body.classList.toggle("dark-Mode");

    document.getElementById("click").textContent = isDark ? "☀️":"🌙";
}