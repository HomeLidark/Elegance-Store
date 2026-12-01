/* ============================================
   Notifications - Front End Only (بيانات وهمية)
============================================ */

function toggleNotifications() {
    const dd = document.getElementById('notifDropdown');
    if (!dd) return;
    dd.classList.toggle('show');
}

function markAllRead(e) {
    if (e) e.preventDefault();
    document.querySelectorAll('.notif-item.unread').forEach(item => {
        item.classList.remove('unread');
    });
    const badge = document.getElementById('notifBadge');
    if (badge) badge.style.display = 'none';
}

document.addEventListener('click', (e) => {
    const wrapper = document.querySelector('.notification-wrapper');
    const dd = document.getElementById('notifDropdown');
    if (wrapper && dd && !wrapper.contains(e.target)) {
        dd.classList.remove('show');
    }
});