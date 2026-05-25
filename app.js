class MemoryApp {
    constructor() {
        this.photos = JSON.parse(localStorage.getItem('photos')) || [];
        this.memories = JSON.parse(localStorage.getItem('memories')) || [];
        this.diaries = JSON.parse(localStorage.getItem('diaries')) || [];
        this.directories = JSON.parse(localStorage.getItem('directories')) || this.getDefaultDirectories();
        
        this.currentFilter = 'all';
        this.currentPhotoId = null;
        this.currentViewMode = 'timeline';
        
        this.init();
    }

    getDefaultDirectories() {
        return [
            { id: 'root', name: '全部回忆', icon: '📂', children: [], expanded: true },
            { id: 'daily', name: '日常点滴', icon: '🌸', parent: 'root', children: [], expanded: true },
            { id: 'travel', name: '旅行足迹', icon: '✈️', parent: 'root', children: [], expanded: true },
            { id: 'special', name: '重要纪念', icon: '💝', parent: 'root', children: [], expanded: true },
            { id: 'food', name: '美食时光', icon: '🍰', parent: 'root', children: [], expanded: true }
        ];
    }

    init() {
        this.createCanvas();
        this.createFloatingHearts();
        this.createLightRays();
        this.createNebula();
        this.updateStats();
        this.renderPhotos();
        this.renderTimeline();
        this.renderDiaries();
        this.renderDirectories();
        this.setupEventListeners();
        this.setupScrollAnimation();
        this.setupParticles();
    }

    createCanvas() {
        const canvas = document.createElement('canvas');
        canvas.id = 'particleCanvas';
        document.body.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        
        resize();
        window.addEventListener('resize', resize);
        
        this.particles = [];
        this.canvas = canvas;
        this.ctx = ctx;
    }

    setupParticles() {
        const isMobile = window.innerWidth < 768;
        const particleCount = isMobile ? 40 : 80;
        const starCount = isMobile ? 25 : 50;
        const trailCount = isMobile ? 8 : 15;
        
        class Particle {
            constructor() {
                this.reset();
            }
            
            reset() {
                this.x = Math.random() * window.innerWidth;
                this.y = Math.random() * window.innerHeight;
                this.size = Math.random() * 3 + 1;
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
                this.opacity = Math.random() * 0.5 + 0.2;
                this.color = this.getRandomColor();
                this.pulseSpeed = Math.random() * 0.003 + 0.001;
                this.pulseOffset = Math.random() * Math.PI * 2;
            }
            
            getRandomColor() {
                const colors = ['255, 16, 240', '0, 255, 255', '255, 215, 0', '139, 92, 246', '236, 72, 153'];
                return colors[Math.floor(Math.random() * colors.length)];
            }
            
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                if (this.x < 0 || this.x > window.innerWidth) this.speedX *= -1;
                if (this.y < 0 || this.y > window.innerHeight) this.speedY *= -1;
                
                this.opacity = Math.sin(Date.now() * this.pulseSpeed + this.pulseOffset) * 0.3 + 0.4;
            }
            
            draw(ctx) {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
                ctx.fill();
                
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${this.color}, ${this.opacity * 0.3})`;
                ctx.fill();
                
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size * 4, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${this.color}, ${this.opacity * 0.1})`;
                ctx.fill();
            }
        }
        
        class StarParticle {
            constructor() {
                this.reset();
            }
            
            reset() {
                this.x = Math.random() * window.innerWidth;
                this.y = Math.random() * window.innerHeight;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.2;
                this.speedY = (Math.random() - 0.5) * 0.2;
                this.opacity = Math.random() * 0.6 + 0.2;
                this.twinkleSpeed = Math.random() * 0.005 + 0.002;
                this.twinkleOffset = Math.random() * Math.PI * 2;
            }
            
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                if (this.x < 0 || this.x > window.innerWidth) this.speedX *= -1;
                if (this.y < 0 || this.y > window.innerHeight) this.speedY *= -1;
                
                this.opacity = Math.sin(Date.now() * this.twinkleSpeed + this.twinkleOffset) * 0.3 + 0.4;
            }
            
            draw(ctx) {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
                ctx.fill();
                
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity * 0.2})`;
                ctx.fill();
            }
        }
        
        class LightTrail {
            constructor() {
                this.points = [];
                this.maxPoints = 20;
                this.x = Math.random() * window.innerWidth;
                this.y = Math.random() * window.innerHeight;
                this.speedX = (Math.random() - 0.5) * 1.5;
                this.speedY = (Math.random() - 0.5) * 1.5;
                this.color = this.getRandomColor();
            }
            
            getRandomColor() {
                const colors = ['255, 16, 240', '0, 255, 255', '255, 215, 0', '139, 92, 246'];
                return colors[Math.floor(Math.random() * colors.length)];
            }
            
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                if (this.x < 0 || this.x > window.innerWidth) this.speedX *= -1;
                if (this.y < 0 || this.y > window.innerHeight) this.speedY *= -1;
                
                this.points.unshift({ x: this.x, y: this.y });
                if (this.points.length > this.maxPoints) {
                    this.points.pop();
                }
            }
            
            draw(ctx) {
                if (this.points.length < 2) return;
                
                for (let i = 0; i < this.points.length - 1; i++) {
                    const opacity = (1 - i / this.points.length) * 0.6;
                    const width = (1 - i / this.points.length) * 3;
                    
                    ctx.beginPath();
                    ctx.moveTo(this.points[i].x, this.points[i].y);
                    ctx.lineTo(this.points[i + 1].x, this.points[i + 1].y);
                    ctx.strokeStyle = `rgba(${this.color}, ${opacity})`;
                    ctx.lineWidth = width;
                    ctx.lineCap = 'round';
                    ctx.stroke();
                }
            }
        }

        for (let i = 0; i < particleCount; i++) {
            this.particles.push(new Particle());
        }
        
        for (let i = 0; i < starCount; i++) {
            this.particles.push(new StarParticle());
        }
        
        for (let i = 0; i < trailCount; i++) {
            this.particles.push(new LightTrail());
        }

        this.animateParticles();
    }

    animateParticles() {
        const ctx = this.ctx;
        const canvas = this.canvas;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        this.particles.forEach(particle => {
            particle.update();
            particle.draw(ctx);
        });

        this.particles.forEach((p1, i) => {
            this.particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(255, 16, 240, ${0.15 * (1 - distance / 150)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(() => this.animateParticles());
    }

    createFloatingHearts() {
        const heartsContainer = document.getElementById('hearts');
        const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '❤️', '🩷', '✨', '🌟'];
        
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 20 + 's';
            heart.style.fontSize = (16 + Math.random() * 22) + 'px';
            heartsContainer.appendChild(heart);
        }
    }

    createLightRays() {
        const raysContainer = document.querySelector('.light-rays');
        if (!raysContainer) return;
        
        for (let i = 0; i < 8; i++) {
            const ray = document.createElement('div');
            ray.className = 'ray';
            ray.style.left = (5 + Math.random() * 90) + '%';
            ray.style.animationDelay = Math.random() * 6 + 's';
            ray.style.height = (150 + Math.random() * 150) + 'px';
            raysContainer.appendChild(ray);
        }
    }

    createNebula() {
        const body = document.body;
        
        const nebula1 = document.createElement('div');
        nebula1.className = 'nebula nebula-1';
        body.appendChild(nebula1);
        
        const nebula2 = document.createElement('div');
        nebula2.className = 'nebula nebula-2';
        body.appendChild(nebula2);
    }

    setupEventListeners() {
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => this.showSection(e.target.dataset.section || e.target.parentElement.dataset.section));
        });

        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) this.closeModal(modal.id);
            });
        });

        document.getElementById('photoInput').addEventListener('change', (e) => this.handlePhotoUpload(e));
        document.getElementById('memoryForm').addEventListener('submit', (e) => this.saveMemory(e));
        document.getElementById('diaryForm').addEventListener('submit', (e) => this.saveDiary(e));
        document.getElementById('directoryForm').addEventListener('submit', (e) => this.saveDirectory(e));
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal.active').forEach(m => this.closeModal(m.id));
            }
        });
    }

    showSection(sectionId) {
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        
        const section = document.getElementById(sectionId);
        const tab = document.querySelector(`[data-section="${sectionId}"]`);
        
        if (section) section.classList.add('active');
        if (tab) tab.classList.add('active');
        
        if (sectionId === 'photos') {
            this.currentViewMode = document.querySelector('.view-mode.active')?.dataset.mode || 'timeline';
        }
    }

    updateStats() {
        document.getElementById('photoCount').textContent = this.photos.length;
        document.getElementById('memoryCount').textContent = this.memories.length;
        document.getElementById('diaryCount').textContent = this.diaries.length;
    }

    handlePhotoUpload(event) {
        const files = event.target.files;
        Array.from(files).forEach(file => {
            if (!file.type.startsWith('image/')) {
                alert('请选择有效的图片文件（JPG/PNG）');
                return;
            }

            const reader = new FileReader();
            reader.onload = (e) => {
                const photo = {
                    id: Date.now(),
                    src: e.target.result,
                    date: new Date().toISOString().split('T')[0],
                    category: '日常',
                    description: '新上传的照片',
                    eventId: null
                };
                this.photos.push(photo);
                this.saveData();
                this.renderPhotos();
                this.updateStats();
            };
            reader.readAsDataURL(file);
        });
        event.target.value = '';
    }

    renderPhotos() {
        const grid = document.getElementById('photoGrid');
        const filteredPhotos = this.currentFilter === 'all' 
            ? this.photos 
            : this.photos.filter(p => p.category === this.currentFilter);

        if (filteredPhotos.length === 0) {
            grid.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📷</div>
                    <p class="empty-text">还没有照片</p>
                    <p class="empty-hint">点击上方按钮上传第一张照片吧！</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = filteredPhotos.map(photo => `
            <div class="photo-item" onclick="app.viewPhoto(${photo.id})">
                <img src="${photo.src}" alt="${photo.description}">
                <div class="photo-overlay">
                    <div class="photo-date">📅 ${photo.date}</div>
                    <div class="photo-category">🏷️ ${photo.category}</div>
                </div>
            </div>
        `).join('');
    }

    filterPhotos(category) {
        this.currentFilter = category;
        document.querySelectorAll('.category-tag').forEach(t => t.classList.remove('active'));
        event.target.classList.add('active');
        this.renderPhotos();
    }

    viewPhoto(id) {
        const photo = this.photos.find(p => p.id === id);
        if (!photo) return;

        this.currentPhotoId = id;
        document.getElementById('viewerTitle').textContent = photo.category;
        document.getElementById('viewerImage').src = photo.src;
        document.getElementById('viewerDescription').textContent = `${photo.date} - ${photo.description}`;
        document.getElementById('photoViewerModal').classList.add('active');
    }

    deletePhoto() {
        if (!this.currentPhotoId) return;
        this.photos = this.photos.filter(p => p.id !== this.currentPhotoId);
        this.memories = this.memories.filter(m => m.photoId !== this.currentPhotoId);
        this.saveData();
        this.updateStats();
        this.renderPhotos();
        this.renderTimeline();
        this.closeModal('photoViewerModal');
        this.currentPhotoId = null;
    }

    prevPhoto() {
        if (!this.currentPhotoId) return;
        const currentIndex = this.photos.findIndex(p => p.id === this.currentPhotoId);
        const prevIndex = currentIndex > 0 ? currentIndex - 1 : this.photos.length - 1;
        this.viewPhoto(this.photos[prevIndex].id);
    }

    nextPhoto() {
        if (!this.currentPhotoId) return;
        const currentIndex = this.photos.findIndex(p => p.id === this.currentPhotoId);
        const nextIndex = currentIndex < this.photos.length - 1 ? currentIndex + 1 : 0;
        this.viewPhoto(this.photos[nextIndex].id);
    }

    saveMemory(event) {
        event.preventDefault();

        const title = document.getElementById('memoryTitle').value;
        const date = document.getElementById('memoryDate').value;
        const category = document.getElementById('memoryCategory').value;
        const description = document.getElementById('memoryDescription').value;
        const photoInput = document.getElementById('memoryPhoto');

        const memory = {
            id: Date.now(),
            title,
            date,
            category,
            description,
            photoId: null
        };

        if (photoInput.files.length > 0) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const photo = {
                    id: Date.now(),
                    src: e.target.result,
                    date,
                    category,
                    description
                };
                this.photos.push(photo);
                memory.photoId = photo.id;
                this.memories.push(memory);
                this.saveData();
                this.updateStats();
                this.renderPhotos();
                this.renderTimeline();
                this.closeModal('memoryModal');
                this.resetMemoryForm();
            };
            reader.readAsDataURL(photoInput.files[0]);
        } else {
            this.memories.push(memory);
            this.saveData();
            this.updateStats();
            this.renderTimeline();
            this.closeModal('memoryModal');
            this.resetMemoryForm();
        }
    }

    resetMemoryForm() {
        document.getElementById('memoryTitle').value = '';
        document.getElementById('memoryDate').value = new Date().toISOString().split('T')[0];
        document.getElementById('memoryDescription').value = '';
        document.getElementById('memoryPhoto').value = '';
        document.getElementById('memoryPhotoPreview').style.display = 'none';
    }

    previewMemoryPhoto(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const preview = document.getElementById('memoryPhotoPreview');
                preview.src = e.target.result;
                preview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    }

    renderTimeline() {
        const timeline = document.getElementById('timelineView');
        
        const sampleMemories = this.getSampleMemories();
        
        if (this.memories.length === 0 && sampleMemories.length === 0) {
            timeline.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📅</div>
                    <p class="empty-text">时间轴还是空的</p>
                    <p class="empty-hint">添加第一个美好的回忆吧！</p>
                </div>
            `;
            return;
        }

        const allMemories = [...sampleMemories, ...this.memories];
        const sortedMemories = allMemories.sort((a, b) => new Date(b.date) - new Date(a.date));

        timeline.innerHTML = sortedMemories.map((memory, index) => {
            const photo = memory.photoId ? this.photos.find(p => p.id === memory.photoId) : null;
            return `
                <div class="timeline-item" style="animation-delay: ${index * 0.15}s">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <div class="timeline-date">📅 ${memory.date}</div>
                        <div class="timeline-title">${memory.title}</div>
                        <div class="timeline-text">${memory.description}</div>
                        ${photo ? `<img src="${photo.src}" class="timeline-photo" alt="${memory.title}">` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }

    getSampleMemories() {
        return [
            {
                id: 'sample1',
                title: '🌟 初次相遇',
                date: '2024-01-15',
                category: '日常',
                description: '那是一个阳光明媚的下午，我们在校园的樱花树下第一次相遇。你的笑容如同春天的微风，温暖而明媚。',
                photoId: null
            },
            {
                id: 'sample2',
                title: '🎬 第一次看电影',
                date: '2024-02-14',
                category: '纪念日',
                description: '情人节这天，我们一起看了《你的名字》。散场时你说，如果我们也能穿越时空相遇就好了。那一刻，我的心跳漏了一拍。',
                photoId: null
            },
            {
                id: 'sample3',
                title: '🍜 深夜食堂',
                date: '2024-03-20',
                category: '美食',
                description: '考试周的压力让我们都疲惫不堪，那天晚上我们一起去吃了巷子口的小笼包。你说没有什么烦恼是一顿美食解决不了的，如果有，那就吃两顿。',
                photoId: null
            },
            {
                id: 'sample4',
                title: '✈️ 说走就走的旅行',
                date: '2024-04-05',
                category: '旅行',
                description: '清明假期，我们临时起意去了海边。清晨看日出，傍晚数星星，那是我见过最美的星空，因为有你在身边。',
                photoId: null
            },
            {
                id: 'sample5',
                title: '🎂 生日惊喜',
                date: '2024-05-10',
                category: '纪念日',
                description: '你生日那天，我偷偷准备了一个月的惊喜。当蜡烛点燃的那一刻，你眼眶里的泪光比烛火更耀眼。',
                photoId: null
            },
            {
                id: 'sample6',
                title: '🌸 樱花季',
                date: '2024-05-01',
                category: '日常',
                description: '又到了一年一度的樱花季，我们再次走过那条小路。花瓣飘落在你发间，美得像一幅画。我偷偷拍下了这一刻。',
                photoId: null
            },
            {
                id: 'sample7',
                title: '🎓 毕业典礼',
                date: '2024-06-15',
                category: '纪念日',
                description: '穿上学士服的那天，我们约定好要一起拍很多照片。前路漫漫，但只要牵着你的手，我什么都不怕。',
                photoId: null
            },
            {
                id: 'sample8',
                title: '🏠 第一次做饭',
                date: '2024-07-22',
                category: '日常',
                description: '你说想学做红烧肉，结果厨房差点变成战场。虽然味道一般，但我觉得那是世界上最好吃的晚餐。',
                photoId: null
            },
            {
                id: 'sample9',
                title: '🎃 万圣节派对',
                date: '2024-10-31',
                category: '日常',
                description: '你打扮成小女巫的样子超级可爱！我们一起做了南瓜灯，虽然我的被你雕成了外星生物。',
                photoId: null
            },
            {
                id: 'sample10',
                title: '❄️ 第一场雪',
                date: '2024-12-24',
                category: '纪念日',
                description: '平安夜遇上初雪，我们一起在雪地里写下彼此的名字。你说想和我一起走到白头，那我一定会紧紧握住你的手。',
                photoId: null
            },
            {
                id: 'sample11',
                title: '🎆 新年倒数',
                date: '2025-01-01',
                category: '纪念日',
                description: '新年的钟声响起时，你在我耳边说了一声"我喜欢你"。那一刻，烟花绽放，人群欢呼，而我的眼里只有你。',
                photoId: null
            },
            {
                id: 'sample12',
                title: '🌧️ 雨中漫步',
                date: '2025-02-14',
                category: '日常',
                description: '情人节又下雨了，我们共撑一把伞。你靠在我肩上说，这就是最浪漫的事。我把这一刻刻进了心里。',
                photoId: null
            },
            {
                id: 'sample13',
                title: '🎨 第一次画画',
                date: '2025-03-08',
                category: '日常',
                description: '妇女节这天，你送了我一套水彩颜料。我们一起在阳台上画日落，虽然画得不太像，但我会永远珍藏。',
                photoId: null
            },
            {
                id: 'sample14',
                title: '🌅 海边日出',
                date: '2025-03-21',
                category: '旅行',
                description: '春分时节，我们凌晨四点起床去看海边日出。当第一缕阳光洒在海面上，你说是见过最美的开始。',
                photoId: null
            },
            {
                id: 'sample15',
                title: '🎸 音乐会之夜',
                date: '2025-04-12',
                category: '日常',
                description: '你喜欢的那位歌手来开演唱会，我终于抢到了票。你的尖叫声比舞台上的音响还大，但我好喜欢看你兴奋的样子。',
                photoId: null
            },
            {
                id: 'sample16',
                title: '🌺 春季野餐',
                date: '2025-04-20',
                category: '日常',
                description: '阳光正好，微风不燥。我们带着自己做的三明治去公园野餐。你做的草莓蛋糕成了全场最佳！',
                photoId: null
            },
            {
                id: 'sample17',
                title: '📚 图书馆约会',
                date: '2025-05-02',
                category: '日常',
                description: '虽然说是去图书馆学习，但我们的视线总是不自觉地飘向对方。你在草稿纸上画的小爱心，我偷偷留下来了。',
                photoId: null
            },
            {
                id: 'sample18',
                title: '🎁 100天纪念',
                date: '2025-05-15',
                category: '纪念日',
                description: '我们在一起100天啦！你说未来的日子还要一起度过很多个100天。我数了数，有道理！',
                photoId: null
            },
            {
                id: 'sample19',
                title: '🌙 夜市小吃街',
                date: '2025-05-25',
                category: '美食',
                description: '夏夜里的夜市最热闹了！我们从头吃到尾，烤冷面、臭豆腐、麻辣烫...你嘴角沾了酱的样子真可爱。',
                photoId: null
            },
            {
                id: 'sample20',
                title: '🎢 游乐园冒险',
                date: '2025-06-01',
                category: '旅行',
                description: '儿童节我们去了游乐园！明明是你吵着要坐过山车，结果吓得叫最大声的是你，下来腿软的还是你。',
                photoId: null
            },
            {
                id: 'sample21',
                title: '🌧️ 台风天的温暖',
                date: '2025-07-25',
                category: '日常',
                description: '台风登陆那天，外面狂风暴雨。我们窝在沙发上一起看电影，吃着爆米花，感觉世界都温暖了。',
                photoId: null
            },
            {
                id: 'sample22',
                title: '🍉 夏季吃瓜大赛',
                date: '2025-08-08',
                category: '美食',
                description: '你说想吃西瓜，我们就举办了一场吃瓜大赛。最后你赢了，代价是裙子染成了粉红色，笑死我了！',
                photoId: null
            },
            {
                id: 'sample23',
                title: '🌌 星空露营',
                date: '2025-08-15',
                category: '旅行',
                description: '我们一起去郊外露营看流星雨。你许了好多愿望，我许的只有一个：希望你的愿望都能实现。',
                photoId: null
            },
            {
                id: 'sample24',
                title: '📸 拍立得时刻',
                date: '2025-09-03',
                category: '日常',
                description: '你送了我一台拍立得相机，我们用它记录了无数个瞬间。每一张照片背后都有一个故事，关于我们的故事。',
                photoId: null
            },
            {
                id: 'sample25',
                title: '🍂 秋天的第一杯奶茶',
                date: '2025-09-22',
                category: '日常',
                description: '入秋的第一天，你冒着雨给我买了奶茶。温暖的不只是奶茶，还有你的心意。',
                photoId: null
            },
            {
                id: 'sample26',
                title: '🎑 中秋赏月',
                date: '2025-09-28',
                category: '纪念日',
                description: '中秋节我们一起赏月吃月饼。你说今晚的月亮很圆，我说你比月亮还圆。你说我嘴太甜了，我说是因为吃了你做的月饼。',
                photoId: null
            },
            {
                id: 'sample27',
                title: '🍁 秋叶标本',
                date: '2025-10-15',
                category: '日常',
                description: '我们一起收集了好多秋天的落叶，做成了标本夹在书里。你说这是秋天的形状，我说是我们共同的记忆。',
                photoId: null
            },
            {
                id: 'sample28',
                title: '🎭 万圣节装扮',
                date: '2025-10-31',
                category: '日常',
                description: '今年你COS了冰雪奇缘的艾莎，我当了一天的克里斯托弗。路人说我们是最可爱的CP！',
                photoId: null
            },
            {
                id: 'sample29',
                title: '🧣 织围巾的冬天',
                date: '2025-11-15',
                category: '日常',
                description: '你说想亲手给我织一条围巾。虽然针法不太均匀，但我每天都戴着，因为里面有你的温度。',
                photoId: null
            },
            {
                id: 'sample30',
                title: '🍲 火锅暖冬',
                date: '2025-11-28',
                category: '美食',
                description: '天冷了就该吃火锅！我们为了煮虾滑能吃还是牛肉丸吵了半天，最后当然是两个都要！',
                photoId: null
            },
            {
                id: 'sample31',
                title: '🎄 圣诞树装扮',
                date: '2025-12-01',
                category: '日常',
                description: '圣诞月第一天我们就迫不及待地把圣诞树装饰好了。你站在梯子上挂星星的样子，像极了小仙女。',
                photoId: null
            },
            {
                id: 'sample32',
                title: '🎅 圣诞约会',
                date: '2025-12-24',
                category: '纪念日',
                description: '平安夜我们一起吃了烛光晚餐，然后散步看街边的圣诞装饰。你说想要一份特别的礼物，然后踮起脚吻了我。',
                photoId: null
            }
        ];
    }

    saveDiary(event) {
        event.preventDefault();

        const diary = {
            id: Date.now(),
            date: document.getElementById('diaryDate').value,
            title: document.getElementById('diaryTitle').value,
            content: document.getElementById('diaryContentModal').value,
            createdAt: new Date().toISOString()
        };

        this.diaries.push(diary);
        this.saveData();
        this.updateStats();
        this.renderDiaries();
        this.closeModal('diaryModal');

        document.getElementById('diaryDate').value = new Date().toISOString().split('T')[0];
        document.getElementById('diaryTitle').value = '';
        document.getElementById('diaryContentModal').value = '';
    }

    renderDiaries() {
        const container = document.getElementById('diaryEntries');

        if (this.diaries.length === 0) {
            container.innerHTML = '';
            return;
        }

        const sortedDiaries = [...this.diaries].sort((a, b) => new Date(b.date) - new Date(a.date));

        container.innerHTML = sortedDiaries.map(diary => `
            <div class="diary-entry">
                <div class="diary-header">
                    <div class="diary-date">📅 ${diary.date}</div>
                </div>
                <div class="diary-title">${diary.title}</div>
                <div class="diary-content">${diary.content.replace(/\n/g, '<br>')}</div>
            </div>
        `).join('');
    }

    saveDirectory(event) {
        event.preventDefault();

        const directory = {
            id: Date.now().toString(),
            name: document.getElementById('directoryName').value,
            icon: document.getElementById('directoryIcon').value,
            parent: 'root',
            children: [],
            expanded: true
        };

        this.directories.push(directory);
        this.saveData();
        this.renderDirectories();
        this.closeModal('directoryModal');

        document.getElementById('directoryName').value = '';
    }

    renderDirectories() {
        const list = document.getElementById('directoryList');
        
        const rootDirs = this.directories.filter(d => !d.parent || d.parent === 'root');
        
        list.innerHTML = rootDirs.map(dir => this.renderDirectoryItem(dir)).join('');
    }

    renderDirectoryItem(dir) {
        const children = this.directories.filter(d => d.parent === dir.id);
        return `
            <li class="directory-item" data-id="${dir.id}">
                <span class="directory-icon">${dir.icon}</span>
                <span class="directory-name">${dir.name}</span>
                <div class="directory-actions">
                    <button class="action-btn" onclick="app.editDirectory('${dir.id}')" title="编辑">✏️</button>
                    <button class="action-btn" onclick="app.deleteDirectory('${dir.id}')" title="删除">🗑️</button>
                </div>
                ${children.length > 0 ? `
                    <ul class="sub-directory ${dir.expanded ? '' : 'hidden'}">
                        ${children.map(child => this.renderDirectoryItem(child)).join('')}
                    </ul>
                ` : ''}
            </li>
        `;
    }

    editDirectory(id) {
        const dir = this.directories.find(d => d.id === id);
        if (!dir) return;

        const newName = prompt('请输入新的目录名称:', dir.name);
        if (newName && newName.trim()) {
            dir.name = newName.trim();
            this.saveData();
            this.renderDirectories();
        }
    }

    deleteDirectory(id) {
        if (!confirm('确定要删除这个目录吗？')) return;
        
        this.directories = this.directories.filter(d => d.id !== id && d.parent !== id);
        this.saveData();
        this.renderDirectories();
    }

    showDirectoryContent(dirId) {
        const container = document.getElementById('directoryContent');
        
        if (dirId === 'root' || dirId === 'all') {
            this.renderDirectoryPhotos(this.photos, container);
            return;
        }

        const categoryMap = {
            'daily': '日常',
            'travel': '旅行',
            'special': '纪念日',
            'food': '美食'
        };

        const category = categoryMap[dirId];
        if (category) {
            const filteredPhotos = this.photos.filter(p => p.category === category);
            this.renderDirectoryPhotos(filteredPhotos, container);
        } else {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📂</div>
                    <p class="empty-text">这个目录还没有内容</p>
                </div>
            `;
        }
    }

    renderDirectoryPhotos(photos, container) {
        if (photos.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📂</div>
                    <p class="empty-text">这个目录还没有内容</p>
                </div>
            `;
            return;
        }

        container.innerHTML = photos.map(photo => `
            <div class="photo-item" onclick="app.viewPhoto(${photo.id})">
                <img src="${photo.src}" alt="${photo.description}">
                <div class="photo-overlay">
                    <div class="photo-date">📅 ${photo.date}</div>
                    <div class="photo-category">🏷️ ${photo.category}</div>
                </div>
            </div>
        `).join('');
    }

    closeModal(modalId) {
        document.getElementById(modalId)?.classList.remove('active');
    }

    saveData() {
        localStorage.setItem('photos', JSON.stringify(this.photos));
        localStorage.setItem('memories', JSON.stringify(this.memories));
        localStorage.setItem('diaries', JSON.stringify(this.diaries));
        localStorage.setItem('directories', JSON.stringify(this.directories));
    }

    formatText(command) {
        document.execCommand(command, false, null);
        document.getElementById('diaryContent').focus();
    }

    insertEmoji(emoji) {
        const editor = document.getElementById('diaryContent');
        editor.focus();
        
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        const text = editor.value;
        
        editor.value = text.substring(0, start) + emoji + text.substring(end);
        editor.selectionStart = editor.selectionEnd = start + emoji.length;
    }

    toggleEmojiPicker() {
        const picker = document.getElementById('emojiPicker');
        picker.style.display = picker.style.display === 'none' ? 'grid' : 'none';
    }

    insertDate() {
        const date = new Date().toLocaleDateString('zh-CN', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            weekday: 'long'
        });
        this.insertEmoji(`📅 ${date} `);
    }

    setupScrollAnimation() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.scroll-animate').forEach(el => observer.observe(el));
    }

    switchViewMode(mode) {
        this.currentViewMode = mode;
        document.querySelectorAll('.view-mode').forEach(v => v.classList.remove('active'));
        event.target.classList.add('active');
        
        if (mode === 'timeline') {
            document.getElementById('photosTimeline').style.display = 'block';
            document.getElementById('photosGrid').style.display = 'none';
        } else {
            document.getElementById('photosTimeline').style.display = 'none';
            document.getElementById('photosGrid').style.display = 'grid';
        }
    }
}

const app = new MemoryApp();