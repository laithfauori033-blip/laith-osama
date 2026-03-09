function changeBackground(){document.body.style.backgroundColor='#e8f6ff';}
function sendMessage(){alert('تم إرسال رسالتك بنجاح!');}

const btn = document.getElementById("themeToggle");

btn.onclick = function () {
document.body.classList.toggle("dark");
};