document.addEventListener('DOMContentLoaded', () => {
    
    const navbar = document.querySelector('.navbar');
    
    // 1. 導覽列滾動優化
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.borderBottom = '1px solid rgba(0,0,0,0.1)';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            navbar.style.borderBottom = 'none';
            navbar.style.background = 'rgba(255, 255, 255, 0.8)';
        }
    });

    // 2. Apple 風格的揭露動畫 (Intersection Observer)
    const observerOptions = {
        threshold: 0.1, // 當物件出現 10% 時觸發
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    // 套用動畫到所有區塊
    const sections = document.querySelectorAll('.section, .hero');
    sections.forEach(section => {
        section.classList.add('reveal');
        revealObserver.observe(section);
    });

    // 3. 平滑捲動高亮 (保留你原本的需求並優化)
    const links = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = "";
        const scrollPos = window.pageYOffset + 100;

        sections.forEach((section) => {
            if (scrollPos >= section.offsetTop) {
                current = section.getAttribute("id");
            }
        });

        links.forEach((link) => {
            link.style.color = link.getAttribute("href").includes(current) 
                ? "var(--apple-text)" 
                : "var(--apple-text-dim)";
        });
    });

    console.log("Apple-style Portfolio Loaded.");
});