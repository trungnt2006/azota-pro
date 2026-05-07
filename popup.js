const sw = document.getElementById('sw');
const st = document.getElementById('st');

chrome.storage.local.get(['enabled'], (result) => {
    sw.checked = result.enabled || false;
    updateStatus(sw.checked);
});

sw.addEventListener('change', () => {
    chrome.storage.local.set({ enabled: sw.checked });
    updateStatus(sw.checked);
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
        if (tabs[0]) {
            chrome.tabs.reload(tabs[0].id);
        }
    });
});

function updateStatus(enabled) {
    st.innerText = enabled ? "Đang hoạt động" : "Đang tắt";
    st.style.color = enabled ? "#0062ff" : "#64748b";
}
