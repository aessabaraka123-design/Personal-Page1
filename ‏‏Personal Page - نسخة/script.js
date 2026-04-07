
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    document.querySelectorAll('section').forEach((section) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'all 0.8s ease-out';
        observer.observe(section);
    });

    const toggleBtn = document.getElementById('dark-mode-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;

    // التحقق من وجود اختيار سابق في المتصفح
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-theme');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    toggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        
        // تغيير الأيقونة وحفظ الحالة
        if (body.classList.contains('dark-theme')) {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });
    

        const textElement = document.getElementById('typing-text');
        const phrases = ["مطور ويب متخصص", "خبير Laravel", "Backend Developer", "حلول برمجية متكاملة"];
        let i = 0, j = 0, isDeleting = false;

        function type() {
            const current = phrases[i];
            // إضافة رمز الـ | ليعطي شكل مؤشر الكتابة الاحترافي
            textElement.innerHTML = (isDeleting ? current.substring(0, j--) : current.substring(0, j++)) + '<span style="border-left: 2px solid var(--primary); margin-right: 5px; animation: blink 0.7s infinite;"></span>';
            
            if (!isDeleting && j === current.length + 1) { 
                isDeleting = true; 
                setTimeout(type, 1500); 
            }
            else if (isDeleting && j === 0) { 
                isDeleting = false; 
                i = (i + 1) % phrases.length; 
                setTimeout(type, 500); 
            }
            else { 
                setTimeout(type, isDeleting ? 50 : 100); 
            }
        }
        
        // كود وميض المؤشر
        const style = document.createElement('style');
        style.innerHTML = "@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }";
        document.head.appendChild(style);

        type();
