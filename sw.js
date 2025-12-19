// PWA Service Worker - 讓網頁可以安裝到桌面
self.addEventListener('install', (event) => {
    console.log('Service Worker 正在安裝中...');
});

self.addEventListener('fetch', (event) => {
    // 這裡可以留空，只要有這段程式碼，瀏覽器就會認為這是一個有效的 PWA
});
