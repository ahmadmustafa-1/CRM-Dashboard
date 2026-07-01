/* ==========================================
   UNIVERSAL CRM DASHBOARD - MASTER JAVASCRIPT
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  setupSidebar();
  setupGlobalSearch();
  ensureGlobalModalExists();
});

// Sidebar Collapsible Toggle & Mobile Drawer Menu
function setupSidebar() {
  const sidebar = document.getElementById('sidebar');
  const toggleBtn = document.getElementById('toggle-sidebar');
  const mobileToggleBtn = document.getElementById('mobile-menu-toggle');
  
  if (sidebar) {
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        const isCollapsed = sidebar.classList.contains('collapsed');
        const icon = toggleBtn.querySelector('i');
        if (icon) {
          icon.className = isCollapsed ? 'fa-solid fa-angles-right' : 'fa-solid fa-angles-left';
        }
      });
    }

    if (mobileToggleBtn) {
      mobileToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sidebar.classList.toggle('mobile-open');
      });
    }

    // Close mobile sidebar on tapping dashboard content
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.addEventListener('click', () => {
        if (sidebar.classList.contains('mobile-open')) {
          sidebar.classList.remove('mobile-open');
        }
      });
    }
  }
}

// Global Search Input Trigger with smart widget highlighting
function setupGlobalSearch() {
  const input = document.getElementById('global-search-input');
  if (input) {
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        const query = input.value.trim().toLowerCase();
        if (!query) return;

        // If searching on Dashboard Overview
        if (document.getElementById('dashSalesChart') || document.querySelector('.timeline')) {
          let targetWidget = null;
          
          if (query.includes('meet') || query.includes('sync') || query.includes('call') || query.includes('schedule')) {
            // Find Today's Meetings widget card
            const cards = document.querySelectorAll('.glass-card');
            cards.forEach(card => {
              const titleEl = card.querySelector('h3');
              if (titleEl && titleEl.textContent.toLowerCase().includes('meeting')) {
                targetWidget = card;
              }
            });
          } else if (query.includes('revenue') || query.includes('sales') || query.includes('chart') || query.includes('graph')) {
            const cards = document.querySelectorAll('.glass-card');
            cards.forEach(card => {
              const titleEl = card.querySelector('h3');
              if (titleEl && titleEl.textContent.toLowerCase().includes('sales')) {
                targetWidget = card;
              }
            });
          } else if (query.includes('customer') || query.includes('client')) {
            targetWidget = document.querySelector('.stat-widget:nth-child(1)') || document.querySelector('.glass-card');
          } else if (query.includes('lead')) {
            targetWidget = document.querySelector('.stat-widget:nth-child(2)');
          } else if (query.includes('employee') || query.includes('team')) {
            targetWidget = document.querySelector('.stat-widget:nth-child(3)');
          } else if (query.includes('task') || query.includes('todo')) {
            targetWidget = document.querySelector('.stat-widget:nth-child(4)');
          } else if (query.includes('timeline') || query.includes('activity')) {
            const cards = document.querySelectorAll('.glass-card');
            cards.forEach(card => {
              const titleEl = card.querySelector('h3');
              if (titleEl && titleEl.textContent.toLowerCase().includes('timeline')) {
                targetWidget = card;
              }
            });
          }

          if (targetWidget) {
            targetWidget.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Add a beautiful pulsing highlight border glow
            targetWidget.classList.add('search-highlight-pulse');
            setTimeout(() => {
              targetWidget.classList.remove('search-highlight-pulse');
            }, 3000);
          } else {
            alert(`No specific widget found for "${input.value}". Try searching "meetings", "revenue", or "tasks".`);
          }
        } else {
          // If on a sub-page, perform dynamic table/list search
          const table = document.querySelector('table');
          if (table) {
            filterTable(query, table.id);
          } else {
            alert(`Searching for: "${input.value}"`);
          }
        }
      }
    });
  }
}

// Ensure Global Modal exists on every page
function ensureGlobalModalExists() {
  if (!document.getElementById('global-modal')) {
    const modalHTML = `
      <div class="modal-overlay" id="global-modal">
        <div class="modal-card">
          <div class="modal-header">
            <h3>Quick Add Record</h3>
            <button class="close-modal" onclick="closeGlobalModal()"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <form onsubmit="handleModalSubmit(event)">
            <div class="form-group">
              <label class="form-label">Record Type</label>
              <select class="form-control" id="modal-record-type" onchange="updateModalFields()">
                <option value="customer">New Customer</option>
                <option value="lead">New Lead</option>
                <option value="task">New Task</option>
                <option value="meeting">Schedule Meeting</option>
              </select>
            </div>
            <div id="dynamic-modal-fields"></div>
            <div style="display:flex; justify-content:flex-end; gap:12px; margin-top:24px;">
              <button type="button" class="btn btn-secondary" onclick="closeGlobalModal()">Cancel</button>
              <button type="submit" class="btn btn-primary">Save Record</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
  }
}

// Global Modal Handlers
function openGlobalModal(defaultType = 'customer') {
  ensureGlobalModalExists();
  const modal = document.getElementById('global-modal');
  const typeSelect = document.getElementById('modal-record-type');
  
  if (typeSelect && defaultType) {
    typeSelect.value = defaultType;
  }
  
  if (modal) {
    modal.classList.add('active');
    updateModalFields();
  }
}

function closeGlobalModal() {
  const modal = document.getElementById('global-modal');
  if (modal) {
    modal.classList.remove('active');
  }
}

function updateModalFields() {
  const typeSelect = document.getElementById('modal-record-type');
  const fields = document.getElementById('dynamic-modal-fields');
  if (!typeSelect || !fields) return;

  const type = typeSelect.value;
  if (type === 'customer' || type === 'lead') {
    fields.innerHTML = `
      <div class="form-group"><label class="form-label">Company Name</label><input type="text" class="form-control" required placeholder="e.g. Mehran Enterprises"></div>
      <div class="form-group"><label class="form-label">Contact Person</label><input type="text" class="form-control" required placeholder="e.g. Tariq Mahmood"></div>
      <div class="form-group"><label class="form-label">Phone Number</label><input type="text" class="form-control" required value="+92 300 1234567"></div>
    `;
  } else if (type === 'task') {
    fields.innerHTML = `
      <div class="form-group"><label class="form-label">Task Title</label><input type="text" class="form-control" required placeholder="e.g. Review Q3 proposal"></div>
      <div class="form-group"><label class="form-label">Priority</label><select class="form-control"><option>High</option><option>Medium</option><option>Low</option></select></div>
    `;
  } else {
    fields.innerHTML = `
      <div class="form-group"><label class="form-label">Meeting Title</label><input type="text" class="form-control" required placeholder="e.g. Client Review Session"></div>
      <div class="form-group"><label class="form-label">Platform</label><input type="text" class="form-control" value="Zoom Meeting"></div>
    `;
  }
}

function handleModalSubmit(e) {
  e.preventDefault();
  closeGlobalModal();
  alert('New record successfully saved to database!');
}

// Mark All Notifications Read
function markAllNotificationsRead() {
  const badge1 = document.getElementById('unread-count-badge');
  const badge2 = document.getElementById('notif-badge');
  if (badge1) badge1.style.display = 'none';
  if (badge2) badge2.style.display = 'none';

  const unreadCards = document.querySelectorAll('.notification-card');
  unreadCards.forEach(card => {
    card.style.background = 'rgba(255, 255, 255, 0.01)';
  });

  alert('All notifications marked as read!');
}

function markAllRead() {
  markAllNotificationsRead();
}

// Dynamic Task Checkbox Toggle Handler
function toggleTaskCheck(checkbox) {
  const taskTitle = checkbox.nextElementSibling.querySelector('div:first-child');
  if (taskTitle) {
    if (checkbox.checked) {
      taskTitle.style.textDecoration = 'line-through';
      taskTitle.style.color = 'var(--text-muted)';
    } else {
      taskTitle.style.textDecoration = 'none';
      taskTitle.style.color = 'var(--text-primary)';
    }
  }
}

// Dynamic Settings Tab Switcher
function switchSettingsTab(tabName) {
  const tabs = document.querySelectorAll('.settings-tab-btn');
  tabs.forEach(btn => {
    btn.style.background = 'rgba(255, 255, 255, 0.06)';
  });

  const activeBtn = document.getElementById(`tab-btn-${tabName}`);
  if (activeBtn) {
    activeBtn.style.background = 'rgba(99, 102, 241, 0.2)';
  }

  const panels = document.querySelectorAll('.settings-panel');
  panels.forEach(panel => panel.style.display = 'none');

  const targetPanel = document.getElementById(`panel-${tabName}`);
  if (targetPanel) {
    targetPanel.style.display = 'block';
  }
}

// Table Live Filter Helper
function filterTable(query, tableId) {
  const q = query.toLowerCase();
  const rows = document.querySelectorAll(`#${tableId} tbody tr`);
  rows.forEach(row => {
    const text = row.innerText.toLowerCase();
    row.style.display = text.includes(q) ? '' : 'none';
  });
}

function filterCustomerTable(query) {
  filterTable(query, 'customer-table');
}

// Combined Search and Status filter for Customer List
function filterCustomerList() {
  const searchInput = document.querySelector('.navbar-search input[placeholder*="Filter customer"]');
  const statusSelect = document.getElementById('status-filter-select');
  
  const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const statusFilter = statusSelect ? statusSelect.value.toLowerCase() : 'all';
  
  const rows = document.querySelectorAll('#customer-table tbody tr');
  rows.forEach(row => {
    const rowText = row.innerText.toLowerCase();
    const matchesSearch = rowText.includes(query);
    
    const statusBadge = row.querySelector('.status-badge');
    const statusText = statusBadge ? statusBadge.textContent.toLowerCase().trim() : '';
    const matchesStatus = (statusFilter === 'all' || statusText === statusFilter);
    
    row.style.display = (matchesSearch && matchesStatus) ? '' : 'none';
  });
}
