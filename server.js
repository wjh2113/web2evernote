import express from 'express';
import session from 'express-session';
import { config } from './config.js';
import { fetchUrl } from './scraper.js';
import { saveToEvernote, getUserNotebooks, getUserInfo } from './evernote.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(join(__dirname, 'public')));

// Session configuration
app.use(session({
  secret: config.sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: false,
    maxAge: 24 * 60 * 60 * 1000
  }
}));

// Routes

// Home page
app.get('/', (req, res) => {
  res.sendFile(join(__dirname, 'public', 'index.html'));
});

// Get user info
app.get('/api/user', async (req, res) => {
  try {
    const userInfo = await getUserInfo();
    req.session.username = userInfo.username;
    res.json({ 
      success: true, 
      data: { 
        username: userInfo.username,
        authenticated: true
      }
    });
  } catch (error) {
    res.json({ 
      success: true, 
      data: { 
        authenticated: false
      }
    });
  }
});

// Logout
app.get('/auth/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

// Fetch URL content
app.post('/api/fetch', async (req, res) => {
  try {
    const { url } = req.body;
    
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }
    
    const content = await fetchUrl(url);
    res.json({ success: true, data: content });
  } catch (error) {
    console.error('Fetch error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get user notebooks
app.get('/api/notebooks', async (req, res) => {
  try {
    const notebooks = await getUserNotebooks();
    res.json({ success: true, data: notebooks });
  } catch (error) {
    console.error('Get notebooks error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Save to Evernote
app.post('/api/save', async (req, res) => {
  try {
    const { title, content, notebookGuid, tags } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }
    
    const note = await saveToEvernote(title, content, notebookGuid, tags);
    
    res.json({ 
      success: true, 
      data: { 
        noteGuid: note.guid,
        noteUrl: `https://yinxiang.com/notes/${note.guid}`
      }
    });
  } catch (error) {
    console.error('Save to Evernote error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Start server
const PORT = config.port || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Web2Evernote server running at http://localhost:${PORT}`);
  console.log(`📝 Press Ctrl+C to stop the server`);
});
