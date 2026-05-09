let selectedValue = null;

// وظيفة للانتقال التلقائي (تستخدم في q1, q2, q3)
function saveAndNext(key, value, nextPage) {
    localStorage.setItem(key, value);
    window.location.href = nextPage;
}

// وظيفة لاختيار الخيار دون انتقال (تستخدم في q4)
function selectOption(btn, value) {
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach(b => {
        b.style.backgroundColor = "white";
        b.style.color = "#2c3e50";
    });

    btn.style.backgroundColor = "#d4af37";
    btn.style.color = "white";
    
    selectedValue = value;

    // إظهار زر Submit بعد الاختيار
    const submitBtn = document.querySelector('.action-btn');
    if (submitBtn) submitBtn.classList.add('show');
}

// وظيفة الإرسال النهائي (تستخدم في q4)
function submitJourney(key, nextPage) {
    if (selectedValue) {
        localStorage.setItem(key, selectedValue);
        window.location.href = nextPage;
    }
}