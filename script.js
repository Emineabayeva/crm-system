// ===== AzCRM - Müştəri İdarəetmə Sistemi =====
// Version 2.0 - Modulluq arxitekturası ilə

// ===== Storage Module =====
const Storage = {
    key: 'azcrm_data',
    
    save(data) {
        try {
            localStorage.setItem(this.key, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Saxlama xətası:', e);
            return false;
        }
    },
    
    load() {
        try {
            const data = localStorage.getItem(this.key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Yükləmə xətası:', e);
            return null;
        }
    },
    
    clear() {
        localStorage.removeItem(this.key);
    }
};

// ===== Customer Module =====
const CustomerModule = {
    data: [],
    
    init() {
        const stored = Storage.load();
        if (stored && stored.customers) {
            this.data = stored.customers;
        } else {
            this.data = [
                { id: 1, name: 'Əli Vəliyev', company: 'Tech MMC', email: 'ali@tech.az', phone: '+994 50 123 45 67', status: 'active', notes: '', createdAt: new Date().toISOString() },
                { id: 2, name: 'Nigar Xəlilova', company: 'Design Studio', email: 'nigar@design.az', phone: '+994 55 987 65 43', status: 'potential', notes: '', createdAt: new Date().toISOString() },
                { id: 3, name: 'Murad Həsənov', company: 'Global Trade', email: 'murad@global.az', phone: '+994 51 234 56 78', status: 'active', notes: '', createdAt: new Date().toISOString() },
                { id: 4, name: 'Ləman Qədimova', company: 'Marketing Pro', email: 'leman@marketing.az', phone: '+994 70 111 22 33', status: 'inactive', notes: '', createdAt: new Date().toISOString() },
                { id: 5, name: 'Tural Əhmədov', company: 'IT Solutions', email: 'tural@itsolutions.az', phone: '+994 77 444 55 66', status: 'active', notes: '', createdAt: new Date().toISOString() }
            ];
            this.save();
        }
    },
    
    save() {
        Storage.save({
            customers: this.data,
            deals: DealModule.data,
            tasks: TaskModule.data,
            activities: ActivityModule.data
        });
    },
    
    getAll() {
        return this.data;
    },
    
    getById(id) {
        return this.data.find(c => c.id === id);
    },
    
    add(customer) {
        const newCustomer = {
            id: Date.now(),
            ...customer,
            createdAt: new Date().toISOString()
        };
        this.data.push(newCustomer);
        this.save();
        ActivityModule.add('Müştəri əlavə edildi', `${customer.name} - ${customer.company}`);
        return newCustomer;
    },
    
    update(id, updates) {
        const index = this.data.findIndex(c => c.id === id);
        if (index !== -1) {
            this.data[index] = { ...this.data[index], ...updates };
            this.save();
            ActivityModule.add('Müştəri yeniləndi', `${this.data[index].name}`);
            return this.data[index];
        }
        return null;
    },
    
    delete(id) {
        const customer = this.getById(id);
        if (customer) {
            this.data = this.data.filter(c => c.id !== id);
            this.save();
            ActivityModule.add('Müştəri silindi', `${customer.name}`);
            return true;
        }
        return false;
    },
    
    search(query) {
        const q = query.toLowerCase();
        return this.data.filter(c => 
            c.name.toLowerCase().includes(q) ||
            c.company.toLowerCase().includes(q) ||
            c.email.toLowerCase().includes(q) ||
            c.phone.includes(q)
        );
    },
    
    filterByStatus(status) {
        if (status === 'all') return this.data;
        return this.data.filter(c => c.status === status);
    },
    
    getStats() {
        return {
            total: this.data.length,
            active: this.data.filter(c => c.status === 'active').length,
            potential: this.data.filter(c => c.status === 'potential').length,
            inactive: this.data.filter(c => c.status === 'inactive').length
        };
    }
};

// ===== Deal Module =====
const DealModule = {
    data: [],
    
    init() {
        const stored = Storage.load();
        if (stored && stored.deals) {
            this.data = stored.deals;
        } else {
            this.data = [
                { id: 1, title: 'Web Layihəsi', company: 'Tech MMC', amount: 5000, status: 'new', priority: 'high', date: '2024-02-15', assignee: 'Əli Vəliyev', probability: 75, createdAt: new Date().toISOString() },
                { id: 2, title: 'Mobil Tətbiq', company: 'StartUp AZ', amount: 2500, status: 'new', priority: 'medium', date: '2024-02-20', assignee: 'Nigar Xəlilova', probability: 50, createdAt: new Date().toISOString() },
                { id: 3, title: 'ERP Sistemi', company: 'Baku Bank', amount: 10000, status: 'discussion', priority: 'high', date: '2024-02-25', assignee: 'Murad Həsənov', probability: 60, createdAt: new Date().toISOString() },
                { id: 4, title: 'SEO Xidməti', company: 'Digital Agency', amount: 7500, status: 'proposal', priority: 'medium', date: '2024-03-01', assignee: 'Əli Vəliyev', probability: 80, createdAt: new Date().toISOString() },
                { id: 5, title: 'Logo Dizayn', company: 'Coffee Shop', amount: 3200, status: 'completed', priority: 'low', date: '2024-02-10', assignee: 'Nigar Xəlilova', probability: 100, createdAt: new Date().toISOString() },
                { id: 6, title: 'Hostinq Xidməti', company: 'Cloud Corp', amount: 1200, status: 'discussion', priority: 'low', date: '2024-02-28', assignee: 'Tural Əhmədov', probability: 40, createdAt: new Date().toISOString() }
            ];
            this.save();
        }
    },
    
    save() {
        Storage.save({
            customers: CustomerModule.data,
            deals: this.data,
            tasks: TaskModule.data,
            activities: ActivityModule.data
        });
    },
    
    getAll() {
        return this.data;
    },
    
    getById(id) {
        return this.data.find(d => d.id === id);
    },
    
    add(deal) {
        const newDeal = {
            id: Date.now(),
            ...deal,
            probability: this.calculateProbability(deal),
            createdAt: new Date().toISOString()
        };
        this.data.push(newDeal);
        this.save();
        ActivityModule.add('Yeni satış', `${deal.title} - ₼${deal.amount}`);
        return newDeal;
    },
    
    update(id, updates) {
        const index = this.data.findIndex(d => d.id === id);
        if (index !== -1) {
            this.data[index] = { 
                ...this.data[index], 
                ...updates,
                probability: this.calculateProbability({ ...this.data[index], ...updates })
            };
            this.save();
            ActivityModule.add('Satış yeniləndi', `${this.data[index].title}`);
            return this.data[index];
        }
        return null;
    },
    
    delete(id) {
        const deal = this.getById(id);
        if (deal) {
            this.data = this.data.filter(d => d.id !== id);
            this.save();
            ActivityModule.add('Satış silindi', `${deal.title}`);
            return true;
        }
        return false;
    },
    
    updateStatus(id, status) {
        return this.update(id, { status });
    },
    
    calculateProbability(deal) {
        const statusScores = {
            'new': 25,
            'discussion': 50,
            'proposal': 75,
            'completed': 100
        };
        return statusScores[deal.status] || 50;
    },
    
    getByStatus(status) {
        return this.data.filter(d => d.status === status);
    },
    
    getTotalValue() {
        return this.data.reduce((sum, d) => sum + d.amount, 0);
    },
    
    getCompletedValue() {
        return this.data.filter(d => d.status === 'completed').reduce((sum, d) => sum + d.amount, 0);
    },
    
    getStats() {
        return {
            total: this.data.length,
            new: this.data.filter(d => d.status === 'new').length,
            discussion: this.data.filter(d => d.status === 'discussion').length,
            proposal: this.data.filter(d => d.status === 'proposal').length,
            completed: this.data.filter(d => d.status === 'completed').length,
            totalValue: this.getTotalValue(),
            completedValue: this.getCompletedValue()
        };
    }
};

// ===== Task Module =====
const TaskModule = {
    data: [],
    
    init() {
        const stored = Storage.load();
        if (stored && stored.tasks) {
            this.data = stored.tasks;
        } else {
            this.data = [
                { id: 1, title: 'Müştəri ilə görüş - Tech MMC', description: 'Yeni layihənin təfərrüatlarını müzakirə etmək üçün görüş.', date: '2024-02-14', time: '14:00', priority: 'high', assignee: 'Əli Vəliyev', completed: false, createdAt: new Date().toISOString() },
                { id: 2, title: 'Təklif hazırla - Design Studio', description: 'Web dizayn xidmətləri üçün kommersiya təklifi hazırla.', date: '2024-02-15', time: '10:00', priority: 'medium', assignee: 'Nigar Xəlilova', completed: false, createdAt: new Date().toISOString() },
                { id: 3, title: 'Zəng et - Global Trade', description: 'Müştəri məmnuniyyəti sorğusu üçün zəng.', date: '2024-02-13', time: '16:00', priority: 'low', assignee: 'Murad Həsənov', completed: true, createdAt: new Date().toISOString() },
                { id: 4, title: 'Müqaviləni imzala', description: 'Baku Bank ilə müqavilənin imzalanması.', date: '2024-02-16', time: '11:00', priority: 'high', assignee: 'Murad Həsənov', completed: false, createdAt: new Date().toISOString() },
                { id: 5, title: 'Təqdimat hazırla', description: 'StartUp AZ üçün demo təqdimat.', date: '2024-02-18', time: '15:30', priority: 'medium', assignee: 'Əli Vəliyev', completed: false, createdAt: new Date().toISOString() }
            ];
            this.save();
        }
    },
    
    save() {
        Storage.save({
            customers: CustomerModule.data,
            deals: DealModule.data,
            tasks: this.data,
            activities: ActivityModule.data
        });
    },
    
    getAll() {
        return this.data;
    },
    
    getById(id) {
        return this.data.find(t => t.id === id);
    },
    
    add(task) {
        const newTask = {
            id: Date.now(),
            ...task,
            completed: false,
            createdAt: new Date().toISOString()
        };
        this.data.push(newTask);
        this.save();
        ActivityModule.add('Tapşırıq əlavə edildi', task.title);
        return newTask;
    },
    
    update(id, updates) {
        const index = this.data.findIndex(t => t.id === id);
        if (index !== -1) {
            this.data[index] = { ...this.data[index], ...updates };
            this.save();
            return this.data[index];
        }
        return null;
    },
    
    delete(id) {
        const task = this.getById(id);
        if (task) {
            this.data = this.data.filter(t => t.id !== id);
            this.save();
            ActivityModule.add('Tapşırıq silindi', task.title);
            return true;
        }
        return false;
    },
    
    toggleComplete(id) {
        const task = this.getById(id);
        if (task) {
            task.completed = !task.completed;
            this.save();
            ActivityModule.add(task.completed ? 'Tapşırıq tamamlandı' : 'Tapşırıq aktiv edildi', task.title);
            return task;
        }
        return null;
    },
    
    getTodayTasks() {
        const today = new Date().toISOString().split('T')[0];
        return this.data.filter(t => t.date === today);
    },
    
    getUpcomingTasks(days = 7) {
        const today = new Date();
        const future = new Date();
        future.setDate(today.getDate() + days);
        
        return this.data.filter(t => {
            const taskDate = new Date(t.date);
            return taskDate >= today && taskDate <= future && !t.completed;
        });
    },
    
    getOverdueTasks() {
        const today = new Date().toISOString().split('T')[0];
        return this.data.filter(t => t.date < today && !t.completed);
    },
    
    getCompletedTasks() {
        return this.data.filter(t => t.completed);
    },
    
    getStats() {
        return {
            total: this.data.length,
            completed: this.data.filter(t => t.completed).length,
            pending: this.data.filter(t => !t.completed).length,
            overdue: this.getOverdueTasks().length,
            high: this.data.filter(t => t.priority === 'high' && !t.completed).length
        };
    }
};

// ===== Activity Module =====
const ActivityModule = {
    data: [],
    
    init() {
        const stored = Storage.load();
        if (stored && stored.activities) {
            this.data = stored.activities;
        } else {
            this.data = [
                { id: 1, type: 'customer', action: 'Müştəri əlavə edildi', description: 'Əli Vəliyev - Tech MMC', timestamp: new Date(Date.now() - 5 * 60000).toISOString() },
                { id: 2, type: 'deal', action: 'Satış tamamlandı', description: '₼5,000 - Tech MMC', timestamp: new Date(Date.now() - 15 * 60000).toISOString() },
                { id: 3, type: 'task', action: 'Tapşırıq gecikir', description: '"Müştəri zəngi"', timestamp: new Date(Date.now() - 60 * 60000).toISOString() },
                { id: 4, type: 'note', action: 'Yeni qeyd əlavə edildi', description: 'Şirkət ABC', timestamp: new Date(Date.now() - 120 * 60000).toISOString() }
            ];
            this.save();
        }
    },
    
    save() {
        Storage.save({
            customers: CustomerModule.data,
            deals: DealModule.data,
            tasks: TaskModule.data,
            activities: this.data
        });
    },
    
    add(action, description = '', type = 'general') {
        const activity = {
            id: Date.now(),
            type,
            action,
            description,
            timestamp: new Date().toISOString()
        };
        this.data.unshift(activity);
        
        // Keep only last 50 activities
        if (this.data.length > 50) {
            this.data = this.data.slice(0, 50);
        }
        
        this.save();
        return activity;
    },
    
    getRecent(limit = 10) {
        return this.data.slice(0, limit);
    },
    
    getByType(type) {
        return this.data.filter(a => a.type === type);
    }
};

// ===== Analytics Module =====
const AnalyticsModule = {
    getCustomerStats() {
        return CustomerModule.getStats();
    },
    
    getDealStats() {
        return DealModule.getStats();
    },
    
    getTaskStats() {
        return TaskModule.getStats();
    },
    
    getMonthlyRevenue() {
        const completedDeals = DealModule.data.filter(d => d.status === 'completed');
        const monthlyData = {};
        
        completedDeals.forEach(deal => {
            const date = new Date(deal.date);
            const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            
            if (!monthlyData[monthKey]) {
                monthlyData[monthKey] = 0;
            }
            monthlyData[monthKey] += deal.amount;
        });
        
        return Object.entries(monthlyData)
            .map(([month, value]) => ({ month, value }))
            .sort((a, b) => a.month.localeCompare(b.month));
    },
    
    getSalesByMonth() {
        const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'İyun', 'İyul', 'Avq', 'Sen', 'Okt', 'Noy', 'Dek'];
        const currentYear = new Date().getFullYear();
        const data = months.map((_, index) => {
            return DealModule.data.filter(d => {
                const date = new Date(d.date);
                return date.getFullYear() === currentYear && date.getMonth() === index;
            }).length;
        });
        
        return { labels: months, data };
    },
    
    getCustomerDistribution() {
        const stats = CustomerModule.getStats();
        return [
            { label: 'Aktiv', value: stats.active, color: '#10b981' },
            { label: 'Potensial', value: stats.potential, color: '#3b82f6' },
            { label: 'Passiv', value: stats.inactive, color: '#94a3b8' }
        ];
    }
};

// ===== UI Module =====
const UIModule = {
    currentSection: 'dashboard',
    editingId: null,
    
    init() {
        this.initNavigation();
        this.initModal();
        this.initNotifications();
        this.renderAll();
    },
    
    initNavigation() {
        const menuToggle = document.getElementById('menuToggle');
        const closeSidebar = document.getElementById('closeSidebar');
        const sidebar = document.getElementById('sidebar');
        
        menuToggle?.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
        
        closeSidebar?.addEventListener('click', () => {
            sidebar.classList.remove('active');
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.closest('li').dataset.section;
                this.switchSection(section);
            });
        });
        
        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                if (!sidebar.contains(e.target) && !menuToggle?.contains(e.target)) {
                    sidebar.classList.remove('active');
                }
            }
        });
    },
    
    switchSection(section) {
        this.currentSection = section;
        
        // Update nav
        document.querySelectorAll('.sidebar-nav li').forEach(li => {
            li.classList.remove('active');
            if (li.dataset.section === section) {
                li.classList.add('active');
            }
        });
        
        // Update sections
        document.querySelectorAll('.section').forEach(s => {
            s.classList.remove('active');
            if (s.id === section) {
                s.classList.add('active');
            }
        });
        
        // Close sidebar on mobile
        if (window.innerWidth <= 768) {
            document.getElementById('sidebar')?.classList.remove('active');
        }
        
        // Refresh section data
        this.renderSection(section);
    },
    
    renderSection(section) {
        switch (section) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'customers':
                this.renderCustomers();
                break;
            case 'deals':
                this.renderDeals();
                break;
            case 'tasks':
                this.renderTasks();
                break;
            case 'analytics':
                this.renderAnalytics();
                break;
        }
    },
    
    renderAll() {
        this.renderDashboard();
        this.renderCustomers();
        this.renderDeals();
        this.renderTasks();
        this.renderAnalytics();
    },
    
    // Dashboard
    renderDashboard() {
        this.updateStats();
        this.renderActivities();
        this.renderUpcomingTasks();
    },
    
    updateStats() {
        const customerStats = CustomerModule.getStats();
        const dealStats = DealModule.getStats();
        const taskStats = TaskModule.getStats();
        const completedValue = DealModule.getCompletedValue();
        
        this.animateValue('.stat-card:nth-child(1) h3', customerStats.total);
        this.animateValue('.stat-card:nth-child(2) h3', dealStats.new + dealStats.discussion + dealStats.proposal);
        this.animateValue('.stat-card:nth-child(3) h3', taskStats.pending);
        this.updateRevenue(completedValue);
    },
    
    animateValue(selector, value) {
        const element = document.querySelector(selector);
        if (!element) return;
        
        const startValue = parseInt(element.textContent) || 0;
        const duration = 500;
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.round(startValue + (value - startValue) * easeProgress);
            
            element.textContent = currentValue.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    },
    
    updateRevenue(value) {
        const element = document.querySelector('.stat-card:nth-child(4) h3');
        if (element) {
            element.textContent = `₼${value.toLocaleString()}`;
        }
    },
    
    renderActivities() {
        const activities = ActivityModule.getRecent(5);
        const container = document.querySelector('.activity-list');
        
        if (!container) return;
        
        container.innerHTML = activities.map(activity => `
            <div class="activity-item" style="animation: fadeIn 0.3s ease">
                <div class="activity-icon ${this.getActivityIconClass(activity.type)}">
                    <i class="fas ${this.getActivityIcon(activity.type)}"></i>
                </div>
                <div class="activity-content">
                    <p>${activity.action}</p>
                    <span>${activity.description} - ${this.timeAgo(activity.timestamp)}</span>
                </div>
            </div>
        `).join('');
    },
    
    renderUpcomingTasks() {
        const tasks = TaskModule.getUpcomingTasks(3);
        const container = document.querySelector('.upcoming-tasks .task-list');
        
        if (!container) return;
        
        container.innerHTML = tasks.slice(0, 3).map(task => `
            <div class="task-item" style="animation: fadeIn 0.3s ease">
                <div class="task-checkbox">
                    <input type="checkbox" id="task${task.id}" onchange="UIModule.handleTaskToggle(${task.id})">
                    <label for="task${task.id}"></label>
                </div>
                <div class="task-content">
                    <p>${task.title}</p>
                    <span><i class="fas fa-clock"></i> ${this.formatDate(task.date)} ${task.time}</span>
                </div>
                <span class="task-priority ${task.priority}">${this.getPriorityText(task.priority)}</span>
            </div>
        `).join('');
    },
    
    // Customers
    renderCustomers() {
        this.renderCustomerTable(CustomerModule.getAll());
        this.initCustomerSearch();
    },
    
    renderCustomerTable(customers) {
        const tbody = document.getElementById('customerTableBody');
        if (!tbody) return;
        
        tbody.innerHTML = customers.map((customer, index) => `
            <tr data-id="${customer.id}" style="animation: fadeIn 0.3s ease ${index * 0.05}s both">
                <td><input type="checkbox"></td>
                <td>
                    <div class="user-cell">
                        <div class="user-avatar-small">${this.getInitials(customer.name)}</div>
                        <span>${customer.name}</span>
                    </div>
                </td>
                <td>${customer.company}</td>
                <td>${customer.email}</td>
                <td>${customer.phone}</td>
                <td><span class="status-badge ${customer.status}">${this.getStatusText(customer.status)}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-icon view-btn" onclick="UIModule.viewCustomer(${customer.id})" title="Baxış">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn-icon edit-btn" onclick="UIModule.editCustomer(${customer.id})" title="Redaktə">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn-icon delete-btn" onclick="UIModule.deleteCustomer(${customer.id})" title="Sil">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    },
    
    initCustomerSearch() {
        const searchInput = document.getElementById('customerSearch');
        if (!searchInput) return;
        
        // Remove existing listener
        const newSearchInput = searchInput.cloneNode(true);
        searchInput.parentNode.replaceChild(newSearchInput, searchInput);
        
        newSearchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = CustomerModule.search(query);
            this.renderCustomerTable(filtered);
        });
    },
    
    viewCustomer(id) {
        const customer = CustomerModule.getById(id);
        if (customer) {
            this.showModal('Müştəri Məlumatları', 'view', customer);
        }
    },
    
    editCustomer(id) {
        const customer = CustomerModule.getById(id);
        if (customer) {
            this.editingId = id;
            this.showModal('Müştərini Redaktə Et', 'customer', customer);
        }
    },
    
    deleteCustomer(id) {
        if (confirm('Bu müştərini silmək istədiyinizə əminsiniz?')) {
            CustomerModule.delete(id);
            this.renderCustomers();
            this.updateStats();
            this.showNotification('Müştəri uğurla silindi', 'success');
        }
    },
    
    // Deals
    renderDeals() {
        const statuses = ['new', 'discussion', 'proposal', 'completed'];
        
        statuses.forEach((status, index) => {
            const column = document.querySelector(`.kanban-column:nth-child(${index + 1}) .kanban-cards`);
            const countEl = document.querySelector(`.kanban-column:nth-child(${index + 1}) .kanban-header .count`);
            
            if (!column) return;
            
            const deals = DealModule.getByStatus(status);
            
            if (countEl) {
                countEl.textContent = deals.length;
            }
            
            column.innerHTML = deals.map(deal => `
                <div class="kanban-card ${status === 'completed' ? 'completed' : ''}" 
                     data-id="${deal.id}"
                     draggable="true"
                     ondragstart="UIModule.handleDragStart(event, ${deal.id})"
                     ondragend="UIModule.handleDragEnd(event)"
                     style="animation: fadeIn 0.3s ease">
                    <div class="card-header">
                        <span class="deal-amount">₼${deal.amount.toLocaleString()}</span>
                        <span class="deal-priority ${deal.priority}">${this.getPriorityText(deal.priority)}</span>
                    </div>
                    <h4>${deal.title}</h4>
                    <p class="deal-company">${deal.company}</p>
                    <div class="deal-footer">
                        <div class="deal-users">
                            <div class="user-avatar-small">${this.getInitials(deal.assignee)}</div>
                        </div>
                        <span class="deal-date"><i class="fas fa-calendar"></i> ${this.formatDate(deal.date)}</span>
                    </div>
                    <div class="deal-actions" style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                        <button class="btn-icon" onclick="UIModule.editDeal(${deal.id})" style="flex: 1;">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn-icon" onclick="UIModule.deleteDeal(${deal.id})" style="flex: 1;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');
        });
        
        this.initDragAndDrop();
    },
    
    initDragAndDrop() {
        const columns = document.querySelectorAll('.kanban-column');
        
        columns.forEach(column => {
            column.addEventListener('dragover', (e) => {
                e.preventDefault();
                column.classList.add('drag-over');
            });
            
            column.addEventListener('dragleave', () => {
                column.classList.remove('drag-over');
            });
            
            column.addEventListener('drop', (e) => {
                e.preventDefault();
                column.classList.remove('drag-over');
                
                const dealId = e.dataTransfer.getData('text/plain');
                const newStatus = column.querySelector('.kanban-header h3').textContent.toLowerCase();
                const statusMap = {
                    'yeni': 'new',
                    'müzakirə': 'discussion',
                    'təklif': 'proposal',
                    'tamamlandı': 'completed'
                };
                
                if (dealId && statusMap[newStatus]) {
                    DealModule.updateStatus(parseInt(dealId), statusMap[newStatus]);
                    this.renderDeals();
                    this.updateStats();
                }
            });
        });
    },
    
    handleDragStart(e, id) {
        e.dataTransfer.setData('text/plain', id);
        e.target.classList.add('dragging');
    },
    
    handleDragEnd(e) {
        e.target.classList.remove('dragging');
    },
    
    editDeal(id) {
        const deal = DealModule.getById(id);
        if (deal) {
            this.editingId = id;
            this.showModal('Satışı Redaktə Et', 'deal', deal);
        }
    },
    
    deleteDeal(id) {
        if (confirm('Bu satışı silmək istədiyinizə əminsiniz?')) {
            DealModule.delete(id);
            this.renderDeals();
            this.updateStats();
            this.showNotification('Satış uğurla silindi', 'success');
        }
    },
    
    // Tasks
    renderTasks() {
        this.renderTaskList(TaskModule.getAll());
        this.initTaskFilters();
    },
    
    renderTaskList(tasks) {
        const container = document.querySelector('.tasks-list');
        if (!container) return;
        
        container.innerHTML = tasks.map((task, index) => `
            <div class="task-card ${task.completed ? 'completed' : ''}" 
                 data-id="${task.id}"
                 style="animation: fadeIn 0.3s ease ${index * 0.05}s both">
                <div class="task-header">
                    <div class="task-checkbox">
                        <input type="checkbox" id="taskCard${task.id}" 
                               ${task.completed ? 'checked' : ''} 
                               onchange="UIModule.handleTaskToggle(${task.id})">
                        <label for="taskCard${task.id}"></label>
                    </div>
                    <h3>${task.title}</h3>
                    <span class="task-priority ${task.priority}">${this.getPriorityText(task.priority)}</span>
                </div>
                <p class="task-description">${task.description}</p>
                <div class="task-meta">
                    <span><i class="fas fa-calendar"></i> ${this.formatDate(task.date)}</span>
                    <span><i class="fas fa-clock"></i> ${task.time}</span>
                    <span><i class="fas fa-user"></i> ${task.assignee}</span>
                </div>
                <div class="task-actions">
                    <button class="btn-icon" onclick="UIModule.editTask(${task.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-icon" onclick="UIModule.deleteTask(${task.id})"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `).join('');
    },
    
    initTaskFilters() {
        const filterBtns = document.querySelectorAll('.task-filters .filter-btn');
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filter = btn.dataset.filter;
                this.filterTasks(filter);
            });
        });
    },
    
    filterTasks(filter) {
        let filtered = TaskModule.getAll();
        
        switch (filter) {
            case 'today':
                filtered = TaskModule.getTodayTasks();
                break;
            case 'week':
                filtered = TaskModule.getUpcomingTasks(7);
                break;
            case 'overdue':
                filtered = TaskModule.getOverdueTasks();
                break;
            case 'completed':
                filtered = TaskModule.getCompletedTasks();
                break;
        }
        
        this.renderTaskList(filtered);
    },
    
    handleTaskToggle(id) {
        TaskModule.toggleComplete(id);
        this.renderTasks();
        this.updateStats();
    },
    
    editTask(id) {
        const task = TaskModule.getById(id);
        if (task) {
            this.editingId = id;
            this.showModal('Tapşırığı Redaktə Et', 'task', task);
        }
    },
    
    deleteTask(id) {
        if (confirm('Bu tapşırığı silmək istədiyinizə əminsiniz?')) {
            TaskModule.delete(id);
            this.renderTasks();
            this.updateStats();
            this.showNotification('Tapşırıq uğurla silindi', 'success');
        }
    },
    
    // Analytics
    renderAnalytics() {
        this.renderSalesChart();
        this.renderCustomerChart();
        this.renderRevenueChart();
    },
    
    renderSalesChart() {
        const chartData = AnalyticsModule.getSalesByMonth();
        const container = document.getElementById('salesChart');
        
        if (!container) return;
        
        const maxValue = Math.max(...chartData.data);
        
        container.innerHTML = `
            <div class="simple-chart">
                <div class="chart-bars">
                    ${chartData.data.map((value, i) => `
                        <div class="chart-bar-wrapper">
                            <div class="chart-bar" style="height: ${(value / maxValue) * 100}%; animation: growUp 0.5s ease ${i * 0.05}s both">
                                <div class="chart-tooltip">${value} satış</div>
                            </div>
                            <span class="chart-label">${chartData.labels[i]}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    renderCustomerChart() {
        const data = AnalyticsModule.getCustomerDistribution();
        const container = document.getElementById('customerChart');
        
        if (!container) return;
        
        const total = data.reduce((sum, item) => sum + item.value, 0);
        
        container.innerHTML = `
            <div class="simple-pie-chart">
                <div class="pie-legend">
                    ${data.map(item => `
                        <div class="legend-item">
                            <span class="legend-color" style="background: ${item.color}"></span>
                            <span class="legend-label">${item.label}</span>
                            <span class="legend-value">${item.value} (${total > 0 ? Math.round((item.value / total) * 100) : 0}%)</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    renderRevenueChart() {
        const monthlyData = AnalyticsModule.getMonthlyRevenue();
        const container = document.getElementById('revenueChart');
        
        if (!container) return;
        
        // Generate last 6 months data
        const months = [];
        const values = [];
        const now = new Date();
        
        for (let i = 5; i >= 0; i--) {
            const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            const monthData = monthlyData.find(m => m.month === monthKey);
            
            months.push(date.toLocaleDateString('az-AZ', { month: 'short' }));
            values.push(monthData ? monthData.value : 0);
        }
        
        const maxValue = Math.max(...values, 1);
        
        container.innerHTML = `
            <div class="simple-chart">
                <div class="chart-line">
                    <svg viewBox="0 0 100 50" class="line-chart-svg">
                        <polyline
                            points="${values.map((v, i) => `${(i / (values.length - 1)) * 100},${50 - (v / maxValue) * 50}`).join(' ')}"
                            fill="none"
                            stroke="url(#gradient)"
                            stroke-width="2"
                        />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style="stop-color:#6366f1" />
                                <stop offset="100%" style="stop-color:#8b5cf6" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div class="chart-labels">
                        ${months.map(m => `<span>${m}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;
    },
    
    // Modal
    initModal() {
        const modal = document.getElementById('modal');
        const closeModal = document.getElementById('closeModal');
        const cancelBtn = document.getElementById('cancelBtn');
        
        closeModal?.addEventListener('click', () => this.hideModal());
        cancelBtn?.addEventListener('click', () => this.hideModal());
        
        modal?.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.hideModal();
            }
        });
        
        // Add buttons
        document.getElementById('addCustomerBtn')?.addEventListener('click', () => {
            this.showModal('Yeni Müştəri', 'customer');
        });
        
        document.getElementById('addDealBtn')?.addEventListener('click', () => {
            this.showModal('Yeni Satış', 'deal');
        });
        
        document.getElementById('addTaskBtn')?.addEventListener('click', () => {
            this.showModal('Yeni Tapşırıq', 'task');
        });
        
        // Form submit
        document.getElementById('modalForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit();
        });
    },
    
    showModal(title, type, data = null) {
        const modal = document.getElementById('modal');
        const modalTitle = document.getElementById('modalTitle');
        const modalForm = document.getElementById('modalForm');
        
        if (!modal || !modalTitle || !modalForm) return;
        
        modalTitle.textContent = title;
        modal.classList.add('active');
        this.editingId = data?.id || null;
        modalForm.dataset.type = type;
        
        // Reset form
        modalForm.reset();
        
        // Update form fields based on type
        this.updateFormFields(type);
        
        // Fill form if editing
        if (data) {
            this.fillForm(data, type);
        }
    },
    
    hideModal() {
        const modal = document.getElementById('modal');
        modal?.classList.remove('active');
        this.editingId = null;
        document.getElementById('modalForm')?.reset();
    },
    
    updateFormFields(type) {
        const formGroups = document.querySelectorAll('#modalForm .form-group');
        
        formGroups.forEach(group => {
            const label = group.querySelector('label');
            const input = group.querySelector('input, select, textarea');
            
            if (!label || !input) return;
            
            const fieldName = input.name;
            group.style.display = 'block';
            
            if (type === 'customer' || type === 'view') {
                if (['title', 'amount', 'time', 'priority', 'assignee'].includes(fieldName)) {
                    group.style.display = 'none';
                }
                if (fieldName === 'notes') {
                    label.textContent = 'Qeydlər';
                }
            } else if (type === 'deal') {
                if (['name', 'email', 'phone', 'status', 'notes', 'time'].includes(fieldName)) {
                    group.style.display = 'none';
                }
                if (fieldName === 'company') {
                    label.textContent = 'Şirkət / Müştəri';
                }
            } else if (type === 'task') {
                if (['name', 'company', 'email', 'phone', 'status', 'amount'].includes(fieldName)) {
                    group.style.display = 'none';
                }
                if (fieldName === 'notes') {
                    label.textContent = 'Təsvir';
                }
                if (fieldName === 'title') {
                    group.style.display = 'block';
                }
            }
        });
        
        // Add title field for tasks and deals
        if (type === 'task' || type === 'deal') {
            const form = document.getElementById('modalForm');
            let titleGroup = form.querySelector('[name="title"]')?.closest('.form-group');
            
            if (!titleGroup) {
                titleGroup = document.createElement('div');
                titleGroup.className = 'form-group';
                titleGroup.innerHTML = `
                    <label>Başlıq</label>
                    <input type="text" name="title" placeholder="Başlıq daxil edin" required>
                `;
                
                const firstGroup = form.querySelector('.form-group');
                form.insertBefore(titleGroup, firstGroup);
            }
            
            titleGroup.style.display = 'block';
        }
    },
    
    fillForm(data, type) {
        const form = document.getElementById('modalForm');
        
        if (type === 'customer' || type === 'view') {
            form.querySelector('[name="name"]').value = data.name;
            form.querySelector('[name="company"]').value = data.company;
            form.querySelector('[name="email"]').value = data.email;
            form.querySelector('[name="phone"]').value = data.phone;
            form.querySelector('[name="status"]').value = data.status;
            form.querySelector('[name="notes"]').value = data.notes || '';
            
            // Disable inputs for view mode
            if (type === 'view') {
                form.querySelectorAll('input, select, textarea').forEach(el => {
                    el.disabled = true;
                });
                document.getElementById('cancelBtn').textContent = 'Bağla';
            }
        } else if (type === 'deal') {
            const titleInput = form.querySelector('[name="title"]');
            if (titleInput) titleInput.value = data.title;
            form.querySelector('[name="company"]').value = data.company;
            form.querySelector('[name="amount"]').value = data.amount;
            form.querySelector('[name="priority"]').value = data.priority;
            form.querySelector('[name="date"]').value = data.date;
            form.querySelector('[name="assignee"]').value = data.assignee;
        } else if (type === 'task') {
            const titleInput = form.querySelector('[name="title"]');
            if (titleInput) titleInput.value = data.title;
            form.querySelector('[name="notes"]').value = data.description;
            form.querySelector('[name="date"]').value = data.date;
            form.querySelector('[name="time"]').value = data.time;
            form.querySelector('[name="priority"]').value = data.priority;
            form.querySelector('[name="assignee"]').value = data.assignee;
        }
    },
    
    handleFormSubmit() {
        const form = document.getElementById('modalForm');
        const formData = new FormData(form);
        const type = form.dataset.type;
        
        // Re-enable disabled inputs
        form.querySelectorAll('input, select, textarea').forEach(el => {
            el.disabled = false;
        });
        document.getElementById('cancelBtn').textContent = 'Ləğv et';
        
        if (type === 'customer') {
            const customer = {
                name: formData.get('name'),
                company: formData.get('company'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                status: formData.get('status'),
                notes: formData.get('notes')
            };
            
            if (this.editingId) {
                CustomerModule.update(this.editingId, customer);
                this.showNotification('Müştəri yeniləndi', 'success');
            } else {
                CustomerModule.add(customer);
                this.showNotification('Müştəri əlavə edildi', 'success');
            }
            
            this.renderCustomers();
        } else if (type === 'deal') {
            const deal = {
                title: formData.get('title'),
                company: formData.get('company'),
                amount: parseFloat(formData.get('amount')) || 0,
                priority: formData.get('priority'),
                date: formData.get('date'),
                assignee: formData.get('assignee'),
                status: 'new'
            };
            
            if (this.editingId) {
                DealModule.update(this.editingId, deal);
                this.showNotification('Satış yeniləndi', 'success');
            } else {
                DealModule.add(deal);
                this.showNotification('Satış əlavə edildi', 'success');
            }
            
            this.renderDeals();
        } else if (type === 'task') {
            const task = {
                title: formData.get('title'),
                description: formData.get('notes'),
                date: formData.get('date'),
                time: formData.get('time'),
                priority: formData.get('priority'),
                assignee: formData.get('assignee')
            };
            
            if (this.editingId) {
                TaskModule.update(this.editingId, task);
                this.showNotification('Tapşırıq yeniləndi', 'success');
            } else {
                TaskModule.add(task);
                this.showNotification('Tapşırıq əlavə edildi', 'success');
            }
            
            this.renderTasks();
        }
        
        this.hideModal();
        this.updateStats();
    },
    
    // Notifications
    initNotifications() {
        // Add notification container
        let container = document.querySelector('.notification-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'notification-container';
            document.body.appendChild(container);
        }
    },
    
    showNotification(message, type = 'success') {
        const container = document.querySelector('.notification-container');
        if (!container) return;
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        container.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    },
    
    // Utility functions
    getInitials(name) {
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    },
    
    getStatusText(status) {
        const statusMap = {
            'active': 'Aktiv',
            'potential': 'Potensial',
            'inactive': 'Passiv'
        };
        return statusMap[status] || status;
    },
    
    getPriorityText(priority) {
        const priorityMap = {
            'high': 'Yüksək',
            'medium': 'Orta',
            'low': 'Aşağı'
        };
        return priorityMap[priority] || priority;
    },
    
    formatDate(dateStr) {
        const date = new Date(dateStr);
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        return date.toLocaleDateString('az-AZ', options);
    },
    
    timeAgo(timestamp) {
        const now = new Date();
        const past = new Date(timestamp);
        const diff = Math.floor((now - past) / 1000);
        
        if (diff < 60) return 'indi';
        if (diff < 3600) return `${Math.floor(diff / 60)} dəqiqə əvvəl`;
        if (diff < 86400) return `${Math.floor(diff / 3600)} saat əvvəl`;
        if (diff < 604800) return `${Math.floor(diff / 86400)} gün əvvəl`;
        return this.formatDate(timestamp);
    },
    
    getActivityIcon(type) {
        const icons = {
            'customer': '',
            'deal': 'success',
            'task': 'warning',
            'note': ''
        };
        return icons[type] || '';
    },
    
    getActivityIconClass(type) {
        const classes = {
            'customer': '',
            'deal': 'success',
            'task': 'warning',
            'note': ''
        };
        return classes[type] || '';
    }
};

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize modules
    Storage.init?.() || Storage;
    CustomerModule.init();
    DealModule.init();
    TaskModule.init();
    ActivityModule.init();
    
    // Initialize UI
    UIModule.init();
});

// Add CSS for notifications and animations
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .notification-container {
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 3000;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
    
    .notification {
        background: var(--bg-secondary);
        color: var(--text-primary);
        padding: 1rem 1.5rem;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        min-width: 300px;
        transform: translateX(120%);
        transition: transform 0.3s ease;
        border-left: 4px solid;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification-success {
        border-color: var(--success);
    }
    
    .notification-success i {
        color: var(--success);
    }
    
    .notification-error {
        border-color: var(--danger);
    }
    
    .notification-error i {
        color: var(--danger);
    }
    
    .kanban-column.drag-over {
        background: rgba(99, 102, 241, 0.1);
    }
    
    .kanban-card.dragging {
        opacity: 0.5;
    }
    
    @keyframes growUp {
        from {
            height: 0;
        }
        to {
            height: var(--final-height);
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .deal-actions {
        opacity: 0;
        transition: opacity 0.2s ease;
    }
    
    .kanban-card:hover .deal-actions {
        opacity: 1;
    }
`;
document.head.appendChild(additionalStyles);

// ===== Theme Module =====
const ThemeModule = {
    currentTheme: 'dark',
    
    init() {
        // Load saved theme
        const saved = localStorage.getItem('azcrm_theme');
        if (saved) {
            this.currentTheme = saved;
            this.applyTheme();
        }
        
        // Init theme toggle
        const themeToggle = document.getElementById('themeToggle');
        themeToggle?.addEventListener('click', () => this.toggleTheme());
    },
    
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme();
        localStorage.setItem('azcrm_theme', this.currentTheme);
    },
    
    applyTheme() {
        const body = document.body;
        const icon = document.querySelector('#themeToggle i');
        
        if (this.currentTheme === 'light') {
            body.classList.add('light-theme');
            if (icon) {
                icon.className = 'fas fa-sun';
            }
        } else {
            body.classList.remove('light-theme');
            if (icon) {
                icon.className = 'fas fa-moon';
            }
        }
    }
};

// ===== Export Module =====
const ExportModule = {
    init() {
        const exportBtn = document.getElementById('exportBtn');
        exportBtn?.addEventListener('click', () => this.exportData());
    },
    
    exportData() {
        const btn = document.getElementById('exportBtn');
        btn?.classList.add('exporting');
        
        const data = {
            version: '2.0',
            exportDate: new Date().toISOString(),
            customers: CustomerModule.getAll(),
            deals: DealModule.getAll(),
            tasks: TaskModule.getAll(),
            activities: ActivityModule.getRecent(50)
        };
        
        // Create blob and download
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `azcrm-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        setTimeout(() => {
            btn?.classList.remove('exporting');
        }, 1000);
        
        UIModule.showNotification('Məlumatlar uğurla ixrac edildi', 'success');
    },
    
    importData(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    
                    if (data.customers) CustomerModule.data = data.customers;
                    if (data.deals) DealModule.data = data.deals;
                    if (data.tasks) TaskModule.data = data.tasks;
                    if (data.activities) ActivityModule.data = data.activities;
                    
                    // Save all
                    CustomerModule.save();
                    
                    resolve(data);
                } catch (error) {
                    reject(error);
                }
            };
            
            reader.onerror = () => reject(reader.error);
            reader.readAsText(file);
        });
    }
};

// ===== Notification Panel Module =====
const NotificationPanelModule = {
    notifications: [
        { id: 1, type: 'success', title: 'Satış tamamlandı', message: 'Tech MMC - ₼5,000', time: '5 dəqiqə əvvəl', read: false },
        { id: 2, type: 'warning', title: 'Tapşırıq gecikir', message: '"Müştəri zəngi" - 1 saat əvvəl', time: '1 saat əvvəl', read: false },
        { id: 3, type: 'info', title: 'Yeni müştəri', message: 'Ləman Qədimova əlavə olundu', time: '2 saat əvvəl', read: false }
    ],
    
    init() {
        const btn = document.getElementById('notificationBtn');
        const panel = this.createPanel();
        
        btn?.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggle();
        });
        
        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (!panel.contains(e.target) && !btn?.contains(e.target)) {
                this.hide();
            }
        });
    },
    
    createPanel() {
        let panel = document.querySelector('.notification-panel');
        
        if (!panel) {
            panel = document.createElement('div');
            panel.className = 'notification-panel';
            panel.innerHTML = `
                <div class="notification-panel-header">
                    <h3>Bildirişlər (${this.notifications.filter(n => !n.read).length})</h3>
                    <button class="mark-all-read">Hamısını oxu</button>
                </div>
                <div class="notification-panel-body">
                    ${this.renderNotifications()}
                </div>
                <div class="notification-panel-footer">
                    <button class="btn btn-secondary" style="width: 100%">Bütün bildirişləri gör</button>
                </div>
            `;
            document.body.appendChild(panel);
            
            // Add event listeners
            panel.querySelector('.mark-all-read')?.addEventListener('click', () => this.markAllRead());
        }
        
        return panel;
    },
    
    renderNotifications() {
        return this.notifications.map(n => `
            <div class="notification-item ${n.read ? '' : 'unread'}" data-id="${n.id}">
                <div class="notification-item-icon ${n.type}">
                    <i class="fas fa-${n.type === 'success' ? 'check-circle' : n.type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
                </div>
                <div class="notification-item-content">
                    <h4>${n.title}</h4>
                    <p>${n.message}</p>
                    <span class="notification-item-time">${n.time}</span>
                </div>
            </div>
        `).join('');
    },
    
    toggle() {
        const panel = document.querySelector('.notification-panel');
        panel?.classList.toggle('active');
    },
    
    show() {
        const panel = document.querySelector('.notification-panel');
        panel?.classList.add('active');
    },
    
    hide() {
        const panel = document.querySelector('.notification-panel');
        panel?.classList.remove('active');
    },
    
    markAllRead() {
        this.notifications.forEach(n => n.read = true);
        this.refresh();
        this.updateBadge();
    },
    
    refresh() {
        const body = document.querySelector('.notification-panel-body');
        const header = document.querySelector('.notification-panel-header h3');
        
        if (body) {
            body.innerHTML = this.renderNotifications();
        }
        
        if (header) {
            header.textContent = `Bildirişlər (${this.notifications.filter(n => !n.read).length})`;
        }
    },
    
    updateBadge() {
        const badge = document.querySelector('.notification-btn .badge');
        const unread = this.notifications.filter(n => !n.read).length;
        
        if (badge) {
            badge.textContent = unread;
            badge.style.display = unread > 0 ? 'inline-block' : 'none';
        }
    }
};

// ===== Settings Panel Module =====
const SettingsPanelModule = {
    init() {
        const btn = document.getElementById('settingsBtn');
        const panel = this.createPanel();
        
        btn?.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggle();
        });
        
        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (!panel.contains(e.target) && !btn?.contains(e.target)) {
                this.hide();
            }
        });
    },
    
    createPanel() {
        let panel = document.querySelector('.settings-panel');
        
        if (!panel) {
            panel = document.createElement('div');
            panel.className = 'settings-panel';
            panel.innerHTML = `
                <div class="settings-panel-header">
                    <h2>Tənzimləmələr</h2>
                    <button class="close-modal" onclick="SettingsPanelModule.hide()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="settings-panel-body">
                    <div class="settings-group">
                        <h3>Görünüş</h3>
                        <div class="settings-item">
                            <div class="settings-item-info">
                                <h4>Qaranlıq Tema</h4>
                                <p>Tətbiqi qaranlıq rejimdə istifadə et</p>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" id="darkThemeToggle" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="settings-item">
                            <div class="settings-item-info">
                                <h4>Kompakt Rejim</h4>
                                <p>Daha çox məlumat ekranda göstər</p>
                            </div>
                            <label class="toggle-switch">
                                <input type="checkbox" id="compactModeToggle">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                    <div class="settings-group">
                        <h3>Məlumatlar</h3>
                        <div class="data-actions">
                            <button class="data-action-btn" onclick="ExportModule.exportData()">
                                <i class="fas fa-download"></i>
                                <span>Məlumatları İxrac Et</span>
                            </button>
                            <button class="data-action-btn" onclick="document.getElementById('importFile').click()">
                                <i class="fas fa-upload"></i>
                                <span>Məlumatları İdxal Et</span>
                            </button>
                            <input type="file" id="importFile" accept=".json" style="display: none" onchange="SettingsPanelModule.handleImport(this)">
                            <button class="data-action-btn danger" onclick="SettingsPanelModule.clearAllData()">
                                <i class="fas fa-trash"></i>
                                <span>Bütün Məlumatları Sil</span>
                            </button>
                        </div>
                    </div>
                    <div class="settings-group">
                        <h3>Qısayollar</h3>
                        <button class="data-action-btn" onclick="ShortcutsModalModule.show()">
                            <i class="fas fa-keyboard"></i>
                            <span>Klaviatura Qısayollarını Göstər</span>
                        </button>
                    </div>
                </div>
                <div class="settings-panel-footer">
                    <button class="close-settings-btn" onclick="SettingsPanelModule.hide()">Bağla</button>
                </div>
            `;
            document.body.appendChild(panel);
            
            // Add event listeners
            panel.querySelector('#darkThemeToggle')?.addEventListener('change', (e) => {
                if (!e.target.checked) {
                    ThemeModule.currentTheme = 'light';
                } else {
                    ThemeModule.currentTheme = 'dark';
                }
                ThemeModule.applyTheme();
            });
        }
        
        return panel;
    },
    
    toggle() {
        const panel = document.querySelector('.settings-panel');
        panel?.classList.toggle('active');
    },
    
    show() {
        const panel = document.querySelector('.settings-panel');
        panel?.classList.add('active');
    },
    
    hide() {
        const panel = document.querySelector('.settings-panel');
        panel?.classList.remove('active');
    },
    
    async handleImport(input) {
        const file = input.files[0];
        if (!file) return;
        
        try {
            await ExportModule.importData(file);
            UIModule.renderAll();
            UIModule.showNotification('Məlumatlar uğurla idxal edildi', 'success');
            this.hide();
        } catch (error) {
            UIModule.showNotification('Idxal xətası: ' + error.message, 'error');
        }
        
        input.value = '';
    },
    
    clearAllData() {
        if (confirm('Bütün məlumatları silmək istədiyinizə əminsiniz? Bu əməliyyat geri qaytarılmaz!')) {
            Storage.clear();
            localStorage.clear();
            location.reload();
        }
    }
};

// ===== Shortcuts Modal Module =====
const ShortcutsModalModule = {
    shortcuts: [
        { key: 'Alt + D', action: 'İdarə Panelinə keç' },
        { key: 'Alt + C', action: 'Müştərilərə keç' },
        { key: 'Alt + S', action: 'Satışlara keç' },
        { key: 'Alt + T', action: 'Tapşırıqlara keç' },
        { key: 'Alt + A', action: 'Analitikaya keç' },
        { key: 'N', action: 'Yeni müştəri əlavə et' },
        { key: 'Escape', action: 'Modalı bağla' },
        { key: 'Ctrl + K', action: 'Axtarışa fokuslan' }
    ],
    
    init() {
        this.createModal();
        this.initKeyboardShortcuts();
    },
    
    createModal() {
        let modal = document.querySelector('.shortcuts-modal');
        
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'shortcuts-modal';
            modal.innerHTML = `
                <div class="shortcuts-modal-content">
                    <div class="shortcuts-modal-header">
                        <h2>Klaviatura Qısayolları</h2>
                        <button class="close-modal" onclick="ShortcutsModalModule.hide()">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="shortcuts-modal-body">
                        <div class="shortcuts-grid">
                            ${this.shortcuts.map(s => `
                                <div class="shortcut-item">
                                    <span>${s.action}</span>
                                    <div class="shortcut-key">
                                        ${s.key.split(' + ').map(k => `<kbd>${k}</kbd>`).join(' + ')}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }
        
        return modal;
    },
    
    show() {
        const modal = document.querySelector('.shortcuts-modal');
        modal?.classList.add('active');
    },
    
    hide() {
        const modal = document.querySelector('.shortcuts-modal');
        modal?.classList.remove('active');
    },
    
    initKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Alt + Key combinations
            if (e.altKey) {
                switch (e.key.toLowerCase()) {
                    case 'd':
                        e.preventDefault();
                        UIModule.switchSection('dashboard');
                        break;
                    case 'c':
                        e.preventDefault();
                        UIModule.switchSection('customers');
                        break;
                    case 's':
                        e.preventDefault();
                        UIModule.switchSection('deals');
                        break;
                    case 't':
                        e.preventDefault();
                        UIModule.switchSection('tasks');
                        break;
                    case 'a':
                        e.preventDefault();
                        UIModule.switchSection('analytics');
                        break;
                }
            }
            
            // Escape to close modals
            if (e.key === 'Escape') {
                this.hide();
                UIModule.hideModal();
                SettingsPanelModule.hide();
                NotificationPanelModule.hide();
            }
            
            // Ctrl + K for search
            if (e.ctrlKey && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                document.querySelector('.search-bar input')?.focus();
            }
            
            // N for new customer (when in customers section)
            if (e.key.toLowerCase() === 'n' && UIModule.currentSection === 'customers' && !e.ctrlKey && !e.altKey) {
                const activeElement = document.activeElement;
                if (activeElement.tagName !== 'INPUT' && activeElement.tagName !== 'TEXTAREA') {
                    e.preventDefault();
                    UIModule.showModal('Yeni Müştəri', 'customer');
                }
            }
        });
    }
};

// ===== Clock Widget Module =====
const ClockWidgetModule = {
    init() {
        this.updateClock();
        setInterval(() => this.updateClock(), 1000);
    },
    
    updateClock() {
        const now = new Date();
        const timeEl = document.getElementById('currentTime');
        const dateEl = document.getElementById('currentDate');
        const greetingEl = document.getElementById('greeting');
        
        if (timeEl) {
            timeEl.textContent = now.toLocaleTimeString('az-AZ', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            });
        }
        
        if (dateEl) {
            dateEl.textContent = now.toLocaleDateString('az-AZ', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });
        }
        
        if (greetingEl) {
            const hour = now.getHours();
            let greeting = '';
            
            if (hour >= 5 && hour < 12) {
                greeting = 'Xoş səhər!';
            } else if (hour >= 12 && hour < 17) {
                greeting = 'Xoş gün!';
            } else if (hour >= 17 && hour < 21) {
                greeting = 'Xoş axşam!';
            } else {
                greeting = 'Xoş gecə!';
            }
            
            greetingEl.textContent = greeting;
        }
    }
};

// ===== Notes Module =====
const NotesModule = {
    data: [],
    
    init() {
        const stored = Storage.load();
        if (stored && stored.notes) {
            this.data = stored.notes;
        } else {
            this.data = [
                { id: 1, title: 'Görüş qeydləri', content: 'Tech MMC ilə görüş bu gün saat 14:00', createdAt: new Date().toISOString() },
                { id: 2, title: 'Satış strategiyası', content: 'Yeni müştərilər üçün endirimlər təklif et', createdAt: new Date().toISOString() }
            ];
            this.save();
        }
    },
    
    save() {
        const stored = Storage.load() || {};
        stored.notes = this.data;
        Storage.save(stored);
    },
    
    getAll() {
        return this.data;
    },
    
    add(note) {
        const newNote = {
            id: Date.now(),
            ...note,
            createdAt: new Date().toISOString()
        };
        this.data.unshift(newNote);
        this.save();
        ActivityModule.add('Qeyd əlavə edildi', note.title);
        return newNote;
    },
    
    update(id, updates) {
        const index = this.data.findIndex(n => n.id === id);
        if (index !== -1) {
            this.data[index] = { ...this.data[index], ...updates };
            this.save();
            return this.data[index];
        }
        return null;
    },
    
    delete(id) {
        const note = this.data.find(n => n.id === id);
        if (note) {
            this.data = this.data.filter(n => n.id !== id);
            this.save();
            ActivityModule.add('Qeyd silindi', note.title);
            return true;
        }
        return false;
    }
};

// ===== Update Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize modules
    CustomerModule.init();
    DealModule.init();
    TaskModule.init();
    ActivityModule.init();
    NotesModule.init();
    
    // Initialize UI
    UIModule.init();
    
    // Initialize additional modules
    ThemeModule.init();
    ExportModule.init();
    NotificationPanelModule.init();
    SettingsPanelModule.init();
    ShortcutsModalModule.init();
    ClockWidgetModule.init();
});
