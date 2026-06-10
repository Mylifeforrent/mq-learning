// 主逻辑 - 章节加载和管理
async function loadChapter(chapterId) {
    const contentContainer = document.getElementById('contentContainer');
    if (!contentContainer) return;

    try {
        // 显示加载状态
        contentContainer.innerHTML = '<div class="loading">加载中...</div>';
        
        // 加载章节内容
        const response = await fetch(`content/${chapterId}.html`);
        if (!response.ok) {
            throw new Error(`无法加载章节: ${chapterId}`);
        }
        
        const html = await response.text();
        contentContainer.innerHTML = html;
        
        // 更新导航状态
        navigationManager.setCurrentChapter(chapterId);
        
        // 重新初始化代码高亮
        if (window.Prism) {
            Prism.highlightAll();
        }
        
        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // 添加代码复制功能
        addCopyButtons();
        
    } catch (error) {
        console.error('加载章节失败:', error);
        contentContainer.innerHTML = `
            <div class="error-message">
                <h2>加载失败</h2>
                <p>无法加载章节内容,请检查文件是否存在。</p>
                <p>错误信息: ${error.message}</p>
            </div>
        `;
    }
}

// 添加代码复制按钮
function addCopyButtons() {
    const codeBlocks = document.querySelectorAll('pre');
    codeBlocks.forEach(pre => {
        // 检查是否已有复制按钮
        if (pre.querySelector('.copy-btn')) return;
        
        const button = document.createElement('button');
        button.className = 'copy-btn';
        button.textContent = '复制';
        button.style.cssText = `
            position: absolute;
            top: 5px;
            right: 5px;
            padding: 4px 8px;
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 4px;
            color: #fff;
            font-size: 12px;
            cursor: pointer;
            opacity: 0;
            transition: opacity 0.2s;
        `;
        
        pre.style.position = 'relative';
        pre.appendChild(button);
        
        pre.addEventListener('mouseenter', () => {
            button.style.opacity = '1';
        });
        
        pre.addEventListener('mouseleave', () => {
            button.style.opacity = '0';
        });
        
        button.addEventListener('click', async () => {
            const code = pre.querySelector('code');
            if (code) {
                try {
                    await navigator.clipboard.writeText(code.textContent);
                    button.textContent = '已复制!';
                    setTimeout(() => {
                        button.textContent = '复制';
                    }, 2000);
                } catch (err) {
                    console.error('复制失败:', err);
                    button.textContent = '失败';
                }
            }
        });
    });
}

// 添加入场动画效果
function addEntranceAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1
    });

    // 观察所有章节标题和代码块
    document.querySelectorAll('.chapter-content h2, .code-example, .project-code').forEach(el => {
        observer.observe(el);
    });
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', () => {
    console.log('EagleMQ教程已加载');
    
    // 如果有保存的进度,可以提示用户
    const savedChapter = localStorage.getItem('currentChapter');
    if (savedChapter) {
        console.log(`检测到上次阅读进度: ${savedChapter}`);
        // 可以选择自动恢复或显示提示
    }
});

// 导出函数供全局使用
window.loadChapter = loadChapter;
