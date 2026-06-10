// 章节配置
const chapters = [
    { id: 'chapter01', title: '第1章: 什么是消息队列', section: '入门篇' },
    { id: 'chapter02', title: '第2章: 消息队列的核心架构', section: '入门篇' },
    { id: 'chapter03', title: '第3章: 消息存储设计', section: '进阶篇' },
    { id: 'chapter04', title: '第4章: 文件IO与性能优化', section: '进阶篇' },
    { id: 'chapter05', title: '第5章: 消息生产流程', section: '实战篇' },
    { id: 'chapter06', title: '第6章: 消息消费流程', section: '实战篇' },
    { id: 'chapter07', title: '第7章: NameServer服务发现', section: '高级篇' },
    { id: 'chapter08', title: '第8章: Broker集群与复制', section: '高级篇' },
    { id: 'chapter09', title: '第9章: 重平衡机制', section: '高级篇' },
    { id: 'chapter10', title: '第10章: 延迟消息与时间轮', section: '专家篇' },
    { id: 'chapter11', title: '第11章: 消息协议与编解码', section: '专家篇' },
    { id: 'chapter12', title: '第12章: 事务消息实现', section: '专家篇' }
];

class NavigationManager {
    constructor() {
        this.currentChapter = null;
        this.chapterSelect = document.getElementById('chapterSelect');
        this.tocList = document.getElementById('tocList');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        
        this.init();
    }

    init() {
        // 填充章节选择器
        this.populateChapterSelect();
        
        // 生成目录
        this.generateTOC();
        
        // 绑定事件
        if (this.chapterSelect) {
            this.chapterSelect.addEventListener('change', (e) => {
                if (e.target.value) {
                    loadChapter(e.target.value);
                }
            });
        }
        
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.goToPrevChapter());
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.goToNextChapter());
        }
        
        // 恢复上次阅读进度
        this.restoreProgress();
    }

    populateChapterSelect() {
        if (!this.chapterSelect) return;
        
        let currentSection = '';
        chapters.forEach(chapter => {
            if (chapter.section !== currentSection) {
                currentSection = chapter.section;
                const optgroup = document.createElement('optgroup');
                optgroup.label = currentSection;
                this.chapterSelect.appendChild(optgroup);
            }
            
            const option = document.createElement('option');
            option.value = chapter.id;
            option.textContent = chapter.title;
            this.chapterSelect.lastElementChild.appendChild(option);
        });
    }

    generateTOC() {
        if (!this.tocList) return;
        
        let currentSection = '';
        chapters.forEach(chapter => {
            if (chapter.section !== currentSection) {
                currentSection = chapter.section;
                const li = document.createElement('li');
                li.className = 'section-title';
                li.textContent = currentSection;
                this.tocList.appendChild(li);
            }
            
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = '#';
            a.textContent = chapter.title;
            a.dataset.chapterId = chapter.id;
            a.addEventListener('click', (e) => {
                e.preventDefault();
                loadChapter(chapter.id);
            });
            li.appendChild(a);
            this.tocList.appendChild(li);
        });
    }

    setCurrentChapter(chapterId) {
        this.currentChapter = chapterId;
        
        // 更新选择器
        if (this.chapterSelect) {
            this.chapterSelect.value = chapterId;
        }
        
        // 更新目录高亮
        this.updateTOCHighlight(chapterId);
        
        // 更新按钮状态
        this.updateNavButtons();
        
        // 保存进度
        this.saveProgress(chapterId);
    }

    updateTOCHighlight(chapterId) {
        if (!this.tocList) return;
        
        const links = this.tocList.querySelectorAll('a');
        links.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.chapterId === chapterId) {
                link.classList.add('active');
            }
        });
    }

    updateNavButtons() {
        if (!this.currentChapter || !this.prevBtn || !this.nextBtn) return;
        
        const currentIndex = chapters.findIndex(c => c.id === this.currentChapter);
        
        this.prevBtn.disabled = currentIndex === 0;
        this.nextBtn.disabled = currentIndex === chapters.length - 1;
    }

    goToPrevChapter() {
        if (!this.currentChapter) return;
        
        const currentIndex = chapters.findIndex(c => c.id === this.currentChapter);
        if (currentIndex > 0) {
            loadChapter(chapters[currentIndex - 1].id);
        }
    }

    goToNextChapter() {
        if (!this.currentChapter) return;
        
        const currentIndex = chapters.findIndex(c => c.id === this.currentChapter);
        if (currentIndex < chapters.length - 1) {
            loadChapter(chapters[currentIndex + 1].id);
        }
    }

    saveProgress(chapterId) {
        localStorage.setItem('currentChapter', chapterId);
        localStorage.setItem('lastVisit', new Date().toISOString());
    }

    restoreProgress() {
        const savedChapter = localStorage.getItem('currentChapter');
        if (savedChapter) {
            // 可以选择自动加载或提示用户
            console.log(`上次学习到: ${savedChapter}`);
        }
    }

    getCurrentChapter() {
        return this.currentChapter;
    }
}

// 初始化导航管理器
const navigationManager = new NavigationManager();
