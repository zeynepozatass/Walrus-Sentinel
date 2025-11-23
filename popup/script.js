document.addEventListener('DOMContentLoaded', async () => {
    const statusText = document.getElementById('status-text');
    const statusCard = document.getElementById('status-card');
    const urlText = document.getElementById('current-url');
    const icon = document.querySelector('.status-icon');

    
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (tab && tab.url) {
        const urlObj = new URL(tab.url);
        urlText.textContent = urlObj.hostname;

        
        chrome.runtime.sendMessage({ action: "scan_url", url: tab.url }, (response) => {
            if (response && response.isRisky) {
                
                statusCard.style.borderColor = "#f87171";
                statusText.textContent = "RISK DETECTED!";
                statusText.className = "status-text risk";
                icon.textContent = "⚠️";
                icon.style.color = "#f87171";
            } else {
                
                statusCard.style.borderColor = "#4ade80";
                statusText.textContent = "SAFE (WALRUS)";
                statusText.className = "status-text safe";
                icon.textContent = "🛡️";
                icon.style.color = "#4ade80";
            }
        });
    } else {
        urlText.textContent = "No URL Found";
    }

    
    const expertBtn = document.getElementById('expert-btn');
    if (expertBtn) {
        expertBtn.addEventListener('click', () => {
            alert("🚀 Walrus Sentinel - Expert Gateway\n\nThis module is currently in 'UI Prototype' mode.\n\nSmart Contract integration and SUI rewards will be activated in Phase 2.\n\nThanks for sharing our vision!");
        });
    }
});