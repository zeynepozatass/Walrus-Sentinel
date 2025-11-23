
const currentUrl = window.location.href;


chrome.runtime.sendMessage({ action: "scan_url", url: currentUrl }, (response) => {
    if (response && response.isRisky) {
        showWarningOverlay(response);
    }
});

function showWarningOverlay(data) {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background-color: #8B0000; z-index: 2147483647; color: white;
        display: flex; flex-direction: column; justify-content: center; align-items: center;
        font-family: 'Segoe UI', sans-serif; text-align: center;
    `;
    
    
    overlay.innerHTML = `
        <div style="background: rgba(0,0,0,0.3); padding: 40px; border-radius: 15px; border: 2px solid #ff4444; max-width: 800px;">
            <h1 style="font-size: 48px; margin: 0 0 20px 0;">🛡️ Walrus Sentinel</h1>
            <h2 style="font-size: 32px; color: #ffcccc; margin-bottom: 30px;">⚠️ MALICIOUS SITE DETECTED!</h2>
            
            <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 10px; margin-bottom: 30px; text-align: left;">
                <p style="font-size: 20px; margin: 10px 0;"><strong>🛑 Threat Type:</strong> ${data.type}</p>
                <p style="font-size: 18px; margin: 10px 0;"><strong>📝 Detail:</strong> ${data.warning}</p>
                <p style="font-size: 14px; margin-top: 20px; color: #aaa;">Data Source: Walrus Decentralized Storage</p>
            </div>

            <button id="walrus-ignore-btn" style="
                padding: 15px 40px; font-size: 18px; background: transparent; color: white;
                border: 2px solid white; cursor: pointer; border-radius: 30px; font-weight: bold;
            ">Accept Risk & Proceed</button>
        </div>
    `;
    
    document.body.appendChild(overlay);
    document.getElementById('walrus-ignore-btn').onclick = () => { overlay.remove(); };
}