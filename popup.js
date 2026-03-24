document.getElementById('toggleBtn').addEventListener('click', () => {
    chrome.storage.local.get('darkModeState', (data) => {
        const newState = !data.darkModeState;
        
        // Save state
        chrome.storage.local.set({ darkModeState: newState }, () => {
            // Tell the current tab to apply the theme NOW
            chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                if (tabs[0]) {
                    chrome.tabs.sendMessage(tabs[0].id, { enabled: newState });
                }
            });
        });
    });
});