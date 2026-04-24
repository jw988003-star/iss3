const API_KEY = 'DEMO_KEY';
const API_URL = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;

async function fetchAPOD() {
    const loadingEl = document.getElementById('loading');
    const errorEl = document.getElementById('error');
    const contentEl = document.getElementById('content');

    // UI 초기화
    loadingEl.classList.remove('hidden');
    errorEl.classList.add('hidden');
    contentEl.classList.add('hidden');

    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP Error! status: ${response.status}`);
        }
        const data = await response.json();
        
        displayAPOD(data);
        
        loadingEl.classList.add('hidden');
        contentEl.classList.remove('hidden');
    } catch (error) {
        console.error('Error fetching APOD:', error);
        loadingEl.classList.add('hidden');
        errorEl.classList.remove('hidden');
    }
}

function displayAPOD(data) {
    const mediaContainer = document.getElementById('media-container');
    const titleEl = document.getElementById('apod-title');
    const dateEl = document.getElementById('apod-date');
    const explanationEl = document.getElementById('apod-explanation');
    const copyrightEl = document.getElementById('apod-copyright');

    // 이전 미디어 지우기
    mediaContainer.innerHTML = '';

    if (data.media_type === 'image') {
        const img = document.createElement('img');
        img.src = data.url;
        img.alt = data.title;
        img.loading = 'lazy';
        mediaContainer.appendChild(img);
    } else if (data.media_type === 'video') {
        const iframe = document.createElement('iframe');
        iframe.src = data.url;
        iframe.allowFullscreen = true;
        mediaContainer.appendChild(iframe);
    }

    titleEl.textContent = data.title;
    dateEl.textContent = data.date;
    explanationEl.textContent = data.explanation;
    
    if (data.copyright) {
        copyrightEl.textContent = `© ${data.copyright}`;
    } else {
        copyrightEl.textContent = '';
    }
}

// 앱 초기화
document.addEventListener('DOMContentLoaded', fetchAPOD);
