// State
let fetchedContent = null;
let notebooks = [];

// DOM Elements
const urlInput = document.getElementById('url-input');
const fetchBtn = document.getElementById('fetch-btn');
const loading = document.getElementById('loading');
const previewSection = document.getElementById('preview-section');
const contentPreview = document.getElementById('content-preview');
const noteTitle = document.getElementById('note-title');
const notebookSelect = document.getElementById('notebook-select');
const tagsInput = document.getElementById('tags-input');
const saveBtn = document.getElementById('save-btn');
const backBtn = document.getElementById('back-btn');
const errorMessage = document.getElementById('error-message');
const successMessage = document.getElementById('success-message');
const userInfo = document.getElementById('user-info');
const historyList = document.getElementById('history-list');

// Load history from localStorage
function loadHistory() {
  const history = JSON.parse(localStorage.getItem('web2evernote-history') || '[]');
  if (history.length === 0) {
    historyList.innerHTML = '<p class="text-gray-500 text-sm">暂无历史记录</p>';
  } else {
    historyList.innerHTML = history.slice(0, 10).map(item => `
      <div class="flex justify-between items-center p-3 bg-gray-50 rounded hover:bg-gray-100">
        <div class="flex-1 min-w-0">
          <p class="font-medium text-gray-900 truncate">${item.title}</p>
          <p class="text-sm text-gray-500 truncate">${item.url}</p>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xs text-gray-400">${new Date(item.date).toLocaleDateString()}</span>
          <button onclick="refetch('${item.url}')" class="text-green-600 hover:text-green-700 text-sm">重新保存</button>
        </div>
      </div>
    `).join('');
  }
}

// Add to history
function addToHistory(url, title) {
  const history = JSON.parse(localStorage.getItem('web2evernote-history') || '[]');
  history.unshift({ url, title, date: new Date().toISOString() });
  localStorage.setItem('web2evernote-history', JSON.stringify(history.slice(0, 50)));
  loadHistory();
}

// Check auth status
async function checkAuth() {
  try {
    const res = await fetch('/api/user');
    const data = await res.json();
    
    if (data.success && data.data.authenticated) {
      userInfo.innerHTML = `
        <span class="text-gray-600">👤 ${data.data.username}</span>
        <a href="/auth/logout" class="text-red-600 hover:text-red-700 text-sm">退出</a>
      `;
    } else {
      userInfo.innerHTML = `
        <span class="text-green-600 text-sm">✓ 已连接印象笔记</span>
      `;
    }
  } catch (error) {
    console.error('Auth check failed:', error);
    userInfo.innerHTML = '<span class="text-red-600 text-sm">✗ 连接失败</span>';
  }
}

// Fetch URL content
async function fetchContent() {
  const url = urlInput.value.trim();
  
  if (!url) {
    showError('请输入网页 URL');
    return;
  }
  
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    showError('URL 必须以 http:// 或 https:// 开头');
    return;
  }
  
  // Show loading
  loading.classList.remove('hidden');
  previewSection.classList.add('hidden');
  errorMessage.classList.add('hidden');
  successMessage.classList.add('hidden');
  fetchBtn.classList.add('loading');
  
  try {
    const res = await fetch('/api/fetch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });
    
    const data = await res.json();
    
    if (!res.ok || !data.success) {
      throw new Error(data.error || '抓取失败');
    }
    
    // Store fetched content
    fetchedContent = data.data;
    
    // Populate preview
    noteTitle.value = fetchedContent.title;
    contentPreview.innerHTML = `
      <div class="prose max-w-none">
        <h3 class="text-lg font-semibold mb-2">${fetchedContent.title}</h3>
        ${fetchedContent.description ? `<p class="text-gray-600 mb-4">${fetchedContent.description}</p>` : ''}
        <div class="text-gray-700">${fetchedContent.content.substring(0, 1000)}...</div>
      </div>
    `;
    
    // Load notebooks
    await loadNotebooks();
    
    // Show preview
    loading.classList.add('hidden');
    previewSection.classList.remove('hidden');
    
  } catch (error) {
    showError(error.message);
    loading.classList.add('hidden');
  } finally {
    fetchBtn.classList.remove('loading');
  }
}

// Load notebooks
async function loadNotebooks() {
  try {
    const res = await fetch('/api/notebooks');
    const data = await res.json();
    
    if (data.success) {
      notebooks = data.data;
      notebookSelect.innerHTML = `
        <option value="">默认笔记本</option>
        ${notebooks.map(nb => `
          <option value="${nb.guid}" ${nb.defaultNotebook ? 'selected' : ''}>${nb.name}</option>
        `).join('')}
      `;
    }
  } catch (error) {
    console.error('Failed to load notebooks:', error);
  }
}

// Save to Evernote
async function saveToEvernote() {
  const title = noteTitle.value.trim() || fetchedContent.title;
  const notebookGuid = notebookSelect.value || null;
  const tags = tagsInput.value.split(',').map(t => t.trim()).filter(t => t);
  
  // Convert content to ENML format
  const enmlContent = `
    <?xml version="1.0" encoding="UTF-8"?>
    <!DOCTYPE en-note SYSTEM "http://xml.evernote.com/pub/enml2.dtd">
    <en-note>
      <div>
        <h1>${title}</h1>
        <p><small>来源：<a href="${fetchedContent.url}">${fetchedContent.url}</a></small></p>
        <hr/>
        ${fetchedContent.content}
      </div>
    </en-note>
  `;
  
  saveBtn.classList.add('loading');
  
  try {
    const res = await fetch('/api/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        content: enmlContent,
        notebookGuid,
        tags
      })
    });
    
    const data = await res.json();
    
    if (!res.ok || !data.success) {
      throw new Error(data.error || '保存失败');
    }
    
    // Success!
    showSuccess(`✓ 保存成功！\n\n笔记标题：${title}`);
    
    // Add to history
    addToHistory(fetchedContent.url, title);
    
    // Reset
    setTimeout(() => {
      previewSection.classList.add('hidden');
      urlInput.value = '';
      fetchedContent = null;
      successMessage.classList.add('hidden');
    }, 2000);
    
  } catch (error) {
    showError(error.message);
  } finally {
    saveBtn.classList.remove('loading');
  }
}

// Show error
function showError(message) {
  errorMessage.textContent = '✗ ' + message;
  errorMessage.classList.remove('hidden');
  setTimeout(() => {
    errorMessage.classList.add('hidden');
  }, 5000);
}

// Show success
function showSuccess(message) {
  successMessage.textContent = message;
  successMessage.classList.remove('hidden');
}

// Refetch from history
window.refetch = function(url) {
  urlInput.value = url;
  fetchContent();
};

// Event listeners
fetchBtn.addEventListener('click', fetchContent);
saveBtn.addEventListener('click', saveToEvernote);
backBtn.addEventListener('click', () => {
  previewSection.classList.add('hidden');
  fetchedContent = null;
});

urlInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') fetchContent();
});

// Initialize
checkAuth();
loadHistory();
