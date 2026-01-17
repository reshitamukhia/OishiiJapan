document.addEventListener('DOMContentLoaded', () => {
    console.log('Japan Food Website Loaded');

    // 导航栏滚动效果
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(34, 34, 34, 0.95)';
            header.style.padding = '0.5rem 0';
        } else {
            header.style.backgroundColor = '#222';
            header.style.padding = '1rem 0';
        }
    });

    // 简单的表单提交交互（在about页面）
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // 获取输入值
            const name = document.getElementById('name').value;
            alert(`Thank you, ${name}! We have received your message.`);
            form.reset();
        });
    }
});
