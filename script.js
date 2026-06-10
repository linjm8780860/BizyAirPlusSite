// ===== Theme Toggle =====
(function () {
    const key = 'bizyair-theme';
    const saved = localStorage.getItem(key);
    if (saved) {
        document.documentElement.setAttribute('data-theme', saved);
    }
    const btn = document.querySelector('.theme-toggle');
    const icon = document.getElementById('themeIcon');
    function updateIcon() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        icon.textContent = isDark ? '\u263E' : '\u2600'; // moon / sun
    }
    updateIcon();
    btn.addEventListener('click', function () {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem(key, next);
        updateIcon();
    });
})();

// ===== Copy to Clipboard =====
(function () {
    document.querySelectorAll('.copy-line-btn').forEach(function (btn) {
        btn.addEventListener('click', async function () {
            var cmd = btn.getAttribute('data-cmd');
            if (!cmd) return;
            var copyIcon = btn.querySelector('.copy-icon');
            var checkIcon = btn.querySelector('.check-icon');
            var ok = false;
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(cmd);
                    ok = true;
                } else {
                    var ta = document.createElement('textarea');
                    ta.value = cmd;
                    ta.style.position = 'fixed';
                    ta.style.opacity = '0';
                    document.body.appendChild(ta);
                    ta.select();
                    ok = document.execCommand('copy');
                    ta.remove();
                }
            } catch (e) { ok = false; }
            if (ok) {
                btn.classList.add('copied');
                if (copyIcon) copyIcon.style.display = 'none';
                if (checkIcon) checkIcon.style.display = 'block';
                setTimeout(function () {
                    btn.classList.remove('copied');
                    if (copyIcon) copyIcon.style.display = 'block';
                    if (checkIcon) checkIcon.style.display = 'none';
                }, 2000);
            }
        });
    });
})();

// ===== Modal Logic =====
(function () {
    const modal = document.getElementById('qrModal');
    const btn = document.getElementById('communityBtn');
    const closeBtn = modal.querySelector('.modal-close');

    function openModal(e) {
        e.preventDefault();
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // 防止背景滚动
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    btn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    // 点击背景关闭
    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // ESC键关闭
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
})();