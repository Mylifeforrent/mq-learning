// 搜索功能
class SearchManager {
    constructor() {
        this.searchInput = document.getElementById('searchInput');
        this.contentContainer = document.getElementById('contentContainer');
        this.searchIndex = [];
        
        this.init();
    }

    init() {
        if (this.searchInput) {
            // 防抖搜索
            let debounceTimer;
            this.searchInput.addEventListener('input', (e) => {
                clearTimeout(debounceTimer);
                debounceTimer = setTimeout(() => {
                    this.performSearch(e.target.value);
                }, 300);
            });
            
            // ESC键清除搜索
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    this.clearSearch();
                }
            });
        }
    }

    async performSearch(query) {
        if (!query || query.trim().length === 0) {
            this.clearSearchHighlight();
            return;
        }

        const searchTerm = query.toLowerCase().trim();
        
        // 在当前章节内容中搜索
        const contentArea = document.querySelector('.chapter-content');
        if (!contentArea) return;

        this.clearSearchHighlight();
        
        // 搜索文本节点
        this.highlightText(contentArea, searchTerm);
        
        // 显示搜索结果数量
        const matches = contentArea.querySelectorAll('.search-highlight');
        console.log(`找到 ${matches.length} 个匹配项`);
    }

    highlightText(element, searchTerm) {
        const walker = document.createTreeWalker(
            element,
            NodeFilter.SHOW_TEXT,
            null,
            false
        );

        const nodesToReplace = [];
        let node;

        while (node = walker.nextNode()) {
            const text = node.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                nodesToReplace.push(node);
            }
        }

        nodesToReplace.forEach(node => {
            const parent = node.parentNode;
            const text = node.textContent;
            const regex = new RegExp(`(${searchTerm})`, 'gi');
            const parts = text.split(regex);

            const fragment = document.createDocumentFragment();
            parts.forEach((part, index) => {
                if (part.toLowerCase() === searchTerm) {
                    const span = document.createElement('span');
                    span.className = 'search-highlight';
                    span.textContent = part;
                    fragment.appendChild(span);
                } else {
                    fragment.appendChild(document.createTextNode(part));
                }
            });

            parent.replaceChild(fragment, node);
        });
    }

    clearSearchHighlight() {
        const highlights = document.querySelectorAll('.search-highlight');
        highlights.forEach(highlight => {
            const parent = highlight.parentNode;
            parent.replaceChild(document.createTextNode(highlight.textContent), highlight);
            parent.normalize(); // 合并相邻的文本节点
        });
    }

    clearSearch() {
        if (this.searchInput) {
            this.searchInput.value = '';
        }
        this.clearSearchHighlight();
    }

    // 构建搜索索引(可以用于全文搜索)
    buildSearchIndex() {
        chapters.forEach(chapter => {
            // 这里可以异步加载每个章节的内容并建立索引
            // 为了简化,暂时只支持当前页面的搜索
        });
    }
}

// 初始化搜索管理器
const searchManager = new SearchManager();
