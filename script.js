// رسالة ترحيب تظهر داخل الصفحة عند الضغط على الزر
const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");

welcomeBtn.addEventListener("click", function () {
  welcomeMessage.textContent = "أهلاً وسهلاً بك في صفحتي البحثية! نتمنى لك قراءة ممتعة.";
});

// زر إضافي للتبديل بين المظهر الفاتح والداكن
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeBtn.textContent = "☀ المظهر الفاتح";
  } else {
    themeBtn.textContent = "◐ تغيير المظهر";
  }
});
