(function() {
    const open = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function() {
        this.addEventListener('readystatechange', function() {
            if (this.readyState === 4 && (this.responseURL.includes('CheckVipObject') || this.responseURL.includes('can-attempt-exam'))) {
                try {
                    Object.defineProperty(this, 'response', { writable: true });
                    Object.defineProperty(this, 'responseText', { writable: true });
                    let data = JSON.parse(this.responseText);
                    data.data = true;
                    this.response = this.responseText = JSON.stringify(data);
                } catch(e) {}
            }
        });
        return open.apply(this, arguments);
    };

    setInterval(() => {
        const m = document.querySelector('.modal, .modal-backdrop, [class*="overlay"]');
        if (m && document.body.innerText.includes('đông học sinh')) {
            m.remove();
            document.body.style.overflow = 'auto';
            document.body.classList.remove('modal-open');
        }
    }, 1000);
})();
