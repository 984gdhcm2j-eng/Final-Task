// زر بسيط لعرض رسالة عند فتح الصفحة
const welcomeBtn = document.getElementById('welcomeBtn');
const welcomeMessage = document.getElementById('welcomeMessage');

welcomeBtn.addEventListener('click', function () {
  welcomeMessage.textContent = 'أهلاً بيك، نتمنى إن الصفحة تكون واضحة ومفيدة.';
});

// تغيير ألوان الصفحة بين الوضع العادي والليلي
const themeBtn = document.getElementById('themeBtn');

themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    themeBtn.textContent = 'الوضع العادي';
  } else {
    themeBtn.textContent = 'الوضع الليلي';
  }
});
