
function setTheme(isEnabled) {
    if (isEnabled) {
        document.documentElement.setAttribute('data-theme', 'dark');
        applySmartDarkMode()
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        location.reload(); 
    }
}

function applySmartDarkMode() {
    if (document.documentElement.getAttribute('data-theme') !== 'dark') return;

    const allElements = document.querySelectorAll('*:not(.dark-processed)');

    allElements.forEach(el => {
        const style = window.getComputedStyle(el);
        
        const bgColor = style.backgroundColor;
        if (bgColor && bgColor !== 'transparent' && bgColor !== 'rgba(0, 0, 0, 0)') {
            const rgb = bgColor.match(/\d+/g);
            if (rgb) {
                const brightness = (parseInt(rgb[0]) * 299 + parseInt(rgb[1]) * 587 + parseInt(rgb[2]) * 114) / 1000;
                if (brightness > 180) { 
                    el.style.setProperty('background-color', '#1c1c1c', 'important');
                    el.style.setProperty('border-color', '#333', 'important');
                }
            }
        }

        const textColor = style.color;
        const txtRgb = textColor.match(/\d+/g);
        if (txtRgb) {
            const textBrightness = (parseInt(txtRgb[0]) * 299 + parseInt(txtRgb[1]) * 587 + parseInt(txtRgb[2]) * 114) / 1000;
            if (textBrightness < 150) {
                el.style.setProperty('color', '#c3c3c3', 'important');
            }
        }
    
        el.classList.add('dark-processed');
    });
}

chrome.storage.local.get('darkModeState', (data) => {
    if (data.darkModeState) {
        setTheme(true);
        
        const observer = new MutationObserver(() => {
            applySmartDarkMode();
        });

        observer.observe(document.documentElement, { 
            childList: true, 
            subtree: true 
        });
    }
});

chrome.runtime.onMessage.addListener((request) => {
    setTheme(request.enabled);
});