
const WALRUS_AGGREGATOR = "https://aggregator.walrus-testnet.walrus.space/v1/blobs/";

const CONFIG = {
    RISK_DB_BLOB_ID: "", 
    CACHE_DURATION: 300000 
};


const FALLBACK_RISK_DB = [
    {
        "url": "google.com", 
        "risk_level": "HIGH",
        "type": "XSS Vulnerability",
        "warning": "This site has been flagged by Walrus Sentinel as carrying a high XSS risk."
    },
    {
        "url": "example.com",
        "risk_level": "CRITICAL",
        "type": "Wallet Drainer",
        "warning": "Malicious script detected! Do not connect your wallet."
    },
    {
        "url": "test-hack.com",
        "risk_level": "MEDIUM",
        "type": "Phishing Risk",
        "warning": "Suspicious URL pattern detected."
    }
];

async function fetchRiskDatabase() {
    try {
        if (CONFIG.RISK_DB_BLOB_ID && CONFIG.RISK_DB_BLOB_ID.length > 10) {
            const response = await fetch(WALRUS_AGGREGATOR + CONFIG.RISK_DB_BLOB_ID);
            if (response.ok) {
                return await response.json();
            }
        }
        throw new Error("Blob ID yok");
    } catch (error) {
        return FALLBACK_RISK_DB; 
    }
}

async function checkUrlRisk(currentUrl) {
    try {
        const urlObj = new URL(currentUrl);
        const hostname = urlObj.hostname.replace('www.', '');
        
        const riskDb = await fetchRiskDatabase();
        
        const riskFound = riskDb.find(entry => hostname.includes(entry.url));
        
        if (riskFound) {
            return {
                isRisky: true,
                ...riskFound
            };
        } else {
            return {
                isRisky: false,
                message: "Site Safe"
            };
        }
    } catch (e) {
        return { isRisky: false, error: e.message };
    }
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "scan_url") {
        checkUrlRisk(request.url).then(result => {
            sendResponse(result);
        });
        return true; 
    }
});