// DOM 載入完成後執行
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. 動態更新頁尾年份
    const yearSpan = document.querySelector('footer p');
    if (yearSpan) {
        const currentYear = new Date().getFullYear();
        yearSpan.innerHTML = `&copy; ${currentYear} Fujii Kaze Fan Page. Designed with VS Code.`;
    }

    // 2. 點擊標題互動（隨機切換藤井風風格的溫暖小語）
    const headerTitle = document.querySelector('header h1');
    const subtitle = document.querySelector('header .subtitle');

    const quotes = [
        "「放手吧，讓一切順其自然。」 — Fujii Kaze",
        "「愛是唯一的答案。」 — Fujii Kaze",
        "「隨時保持內心的平靜與自由。」 — Fujii Kaze",
        "「今天又是美好的一天，笑一個吧！」 — Fujii Kaze"
    ];

    if (headerTitle) {
        headerTitle.style.cursor = 'pointer';
        headerTitle.title = '點擊看看驚喜小語！';
        
        headerTitle.addEventListener('click', () => {
            const randomIndex = Math.floor(Math.random() * quotes.length);
            subtitle.style.opacity = 0;
            
            setTimeout(() => {
                subtitle.textContent = quotes[randomIndex];
                subtitle.style.opacity = 1;
                subtitle.style.transition = 'opacity 0.4s ease';
            }, 200);
        });
    }

    // 3. 網頁元素淡入效果
    const container = document.querySelector('.container');
    if (container) {
        container.style.opacity = 0;
        container.style.transform = 'translateY(20px)';
        container.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

        setTimeout(() => {
            container.style.opacity = 1;
            container.style.transform = 'translateY(0)';
        }, 100);
    }
});