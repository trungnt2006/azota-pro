chrome.storage.local.get(['enabled'], (result) => {
    if (result.enabled) {
        const script = document.createElement('script');
        script.src = chrome.runtime.getURL('inject.js');
        (document.head || document.documentElement).appendChild(script);
    }
});
