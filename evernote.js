// evernote.js - 印象笔记 API 封装（Developer Token 简化版）
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const evernoteModule = require('evernote');
const evernote = evernoteModule.Evernote;
import { config } from './config.js';

// 国内版印象笔记服务地址
const EVERNOTE_CHINA_SERVICE_URL = 'https://app.yinxiang.com/edam/user';

// Initialize Evernote client with Developer Token
const client = new evernote.Client({
  token: config.evernoteConsumerKey, // Developer Token 作为认证凭证
  sandbox: config.evernoteSandbox
});

// Get note store
const noteStore = client.getNoteStore();

// Get user notebooks
export const getUserNotebooks = async () => {
  try {
    const notebooks = await noteStore.listNotebooks();
    
    return notebooks.map(nb => ({
      guid: nb.guid,
      name: nb.name,
      defaultNotebook: nb.defaultNotebook
    }));
  } catch (error) {
    throw new Error(`Failed to get notebooks: ${error.message}`);
  }
};

// Get user info
export const getUserInfo = async () => {
  try {
    const userStore = client.getUserStore();
    const user = await userStore.getUser();
    return {
      username: user.username,
      email: user.email
    };
  } catch (error) {
    throw new Error(`Failed to get user info: ${error.message}`);
  }
};

// Save note to Evernote
export const saveToEvernote = async (title, content, notebookGuid = null, tags = []) => {
  try {
    const note = new evernote.Note();
    note.title = title;
    note.content = content;
    
    if (tags && tags.length > 0) {
      note.tagNames = tags;
    }
    
    if (notebookGuid) {
      note.notebookGuid = notebookGuid;
    }
    
    const createdNote = await noteStore.createNote(note);
    
    return {
      guid: createdNote.guid,
      title: createdNote.title,
      created: createdNote.created,
      shardId: createdNote.shardId
    };
  } catch (error) {
    throw new Error(`Failed to save note: ${error.message}`);
  }
};
