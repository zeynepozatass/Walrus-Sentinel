
const currentUrl = window.location.href;


chrome.runtime.sendMessage({ action: "scan_url", url: currentUrl }, (response) => {
    
    if (response && response.isRisky) {
        showWarningOverlay(response);
    }
});


function showWarningOverlay(data) {
    const overlay = document.createElement('div');
    
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: #8B0000; /* Koyu Kırmızı */
        z-index: 2147483647; /* En üst katman */
        color: white;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        text-align: center;
    `;
    
    
    overlay.innerHTML = `
        <div style="background: rgba(0,0,0,0.3); padding: 40px; border-radius: 15px; border: 2px solid #ff4444; max-width: 800px;">
            <h1 style="font-size: 48px; margin: 0 0 20px 0;">🛡️ Walrus Sentinel</h1>
            <h2 style="font-size: 32px; color: #ffcccc; margin-bottom: 30px;">⚠️ RİSKLİ SİTE TESPİT EDİLDİ!</h2>
            
            <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 10px; margin-bottom: 30px; text-align: left;">
                <p style="font-size: 20px; margin: 10px 0;"><strong>🛑 Tehdit Türü:</strong> ${data.type}</p>
                <p style="font-size: 18px; margin: 10px 0;"><strong>📝 Detay:</strong> ${data.warning}</p>
                <p style="font-size: 14px; margin-top: 20px; color: #aaa;">Veri Kaynağı: Walrus Decentralized Storage</p>
            </div>

            <button id="walrus-ignore-btn" style="
                padding: 15px 40px;
                font-size: 18px;
                background: transparent;
                color: white;
                border: 2px solid white;
                cursor: pointer;
                border-radius: 30px;
                font-weight: bold;
                transition: all 0.3s ease;
            ">Riski Kabul Et ve Gir</button>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    
    document.getElementById('walrus-ignore-btn').onclick = () => {
        overlay.remove();
    };
    
    
    const btn = document.getElementById('walrus-ignore-btn');
    btn.onmouseover = () => { btn.style.background = 'white'; btn.style.color = '#8B0000'; };
    btn.onmouseout = () => { btn.style.background = 'transparent'; btn.style.color = 'white'; };
}