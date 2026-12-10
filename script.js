// 1- زر رسالة الترحيب - المطلوب من الدكتور
document.getElementById("myButton").addEventListener("click", function() {
  document.getElementById("welcomeMessage").textContent = "Welcome! Thanks for visiting my page";
  alert("Welcome to my interactive page!");
});

// 2- زر تغيير لون الخلفية - لمسة إضافية
const colors = ["#f4f6f8", "#fef9e7", "#eafaf1", "#fdedec", "#eaf2f8"];
let i = 0;

document.getElementById("colorBtn").addEventListener("click", function() {
  document.body.style.backgroundColor = colors[i];
  i = (i + 1) % colors.length;
});

// 3- زر إظهار / إخفاء الجدول - لمسة إضافية
document.getElementById("toggleBtn").addEventListener("click", function() {
  const section = document.getElementById("tableSection");
  if (section.style.display === "none") {
    section.style.display = "block";
  } else {
    section.style.display = "none";
  }
});