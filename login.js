
const form = document.querySelector('form');
const usernameInput = document.querySelector('input[type="text"]');
const passwordInput = document.querySelector('input[type="password"]');

// 2. مراقبة حدث إرسال النموذج (Submit) عند الضغط على الزر
form.addEventListener('submit', function(event) {
    // منع الصفحة من إعادة التحميل الافتراضية
    event.preventDefault(); 

    // 3. تحديد اسم المستخدم وكلمة المرور الصحيحة (كمثال)
    const correctUsername = "admin";
    const correctPassword = "123";

    // 4.\\ التحقق من البيانات المدخلة
    if (usernameInput.value === correctUsername && passwordInput.value === correctPassword) {
        alert("تم تسجيل الدخول بنجاح! جاري تحويلك...");
        // هنا يمكنك توجيهه لصفحة أخرى بعد النجاح
        window.location.href = "platform.html"; 
    } else {
        alert("اسم المستخدم أو كلمة المرور غير صحيحة! حاول مجدداً.");
    }
});