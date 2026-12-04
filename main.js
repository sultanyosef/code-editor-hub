const STORAGE_KEY = 'workspace-files-v1';
const PROJECT_NAME_KEY = 'workspace-project-name-v1';
const EXTENSIONS_KEY = 'workspace-extensions-v1';
const UI_LANG_KEY = 'workspace-ui-lang-v1';

const storageAdapter = {
  async getItem(key) {
    if (window.miniappsAI?.storage?.getItem) {
      return await window.miniappsAI.storage.getItem(key);
    }
    return window.localStorage.getItem(key);
  },
  async setItem(key, value) {
    if (window.miniappsAI?.storage?.setItem) {
      return await window.miniappsAI.storage.setItem(key, value);
    }
    window.localStorage.setItem(key, value);
  }
};

const translations = {
  ar: {
    'app.eyebrow': 'مساحة العمل',
    'app.title': 'محرر كود أونلاين',
    'app.online': 'متصل',
    'app.uiLanguage': 'لغة الواجهة',
    'actions.newFile': 'ملف جديد',
    'actions.openFile': 'فتح ملف',
    'actions.openFolder': 'فتح مجلد',
    'actions.saveProject': 'حفظ المشروع',
    'actions.saveAs': 'حفظ As',
    'actions.extensions': 'الإضافات',
    'actions.resetProject': 'إعادة ضبط',
    'actions.download': 'تحميل المشروع',
    'actions.run': 'تشغيل',
    'actions.delete': 'حذف',
    'actions.rename': 'تعديل الاسم',
    'actions.renameFile': 'تعديل اسم الملف',
    'actions.clear': 'مسح',
    'actions.openFileItem': 'فتح الملف {name}',
    'extensions.title': 'الإضافات (Extensions)',
    'extensions.install': 'تثبيت إضافة (.js)',
    'extensions.status': 'مفعّل: {active} من {total}',
    'extensions.remove': 'إزالة الإضافة',
    'project.ariaLabel': 'قائمة ملفات المشروع',
    'project.label': 'المشروع',
    'project.files': 'الملفات',
    'project.empty': 'لا توجد ملفات في المشروع',
    'project.emptyShort': 'بدون ملف',
    'tip.title': 'اختصارات سريعة',
    'tip.body': 'Ctrl + S للحفظ، وCtrl + Enter للتشغيل.',
    'editor.language': 'لغة الملف',
    'editor.saved': 'محفوظ',
    'editor.saving': 'جارٍ الحفظ...',
    'editor.notSaved': 'غير محفوظ',
    'editor.codeEditor': 'محتوى الملف',
    'languages.html': 'HTML',
    'languages.css': 'CSS',
    'languages.javascript': 'JavaScript',
    'languages.python': 'Python',
    'languages.java': 'Java',
    'languages.c': 'C',
    'languages.cpp': 'C++',
    'languages.sql': 'SQL',
    'languages.xml': 'XML',
    'languages.shell': 'Shell / CMD',
    'languages.markdown': 'Markdown',
    'languages.text': 'نص عادي',
    'panels.preview': 'المعاينة المباشرة',
    'panels.terminal': 'الطرفية',
    'preview.live': 'مباشر',
    'preview.refresh': 'تحديث المعاينة',
    'preview.title': 'معاينة المشروع المباشرة',
    'preview.note': 'تتحدث المعاينة تلقائياً أثناء تعديل ملفات HTML وCSS وJavaScript.',
    'terminal.inputLabel': 'أمر الطرفية',
    'terminal.placeholder': 'اكتب أمراً مثل help أو ls',
    'terminal.welcome': 'مرحباً بك في طرفية مساحة العمل.',
    'terminal.helpHint': 'اكتب help لعرض الأوامر المتاحة.',
    'terminal.help': 'الأوامر المتاحة: help, ls, dir, pwd, echo <نص>, cat <ملف>, run, clear',
    'terminal.fileMissing': 'الملف غير موجود: {name}',
    'terminal.unknown': 'أمر غير معروف: {command}',
    'terminal.previewReady': 'تم تحديث المعاينة المباشرة بنجاح.',
    'terminal.runtimeHint': 'ملف {language}: يتم عرض المعاينة المباشرة لملفات الويب (HTML/CSS/JS)، ويمكنك تحميل المشروع وتشغيله محلياً.',
    'terminal.windowsHint': 'على Windows يمكنك استخدام run-windows.bat لتشغيل خادم محلي.',
    'dialog.fileNamePrompt': 'أدخل اسم الملف الجديد (مثال: page.html أو app.py):',
    'dialog.useTemplatePrompt': 'إضافة قالب جاهز لـ {name}؟ (إلغاء لإنشاء ملف فارغ)',
    'dialog.saveAsPrompt': 'أدخل الاسم الجديد للحفظ (اسم ملف أو أرشيف .zip):',
    'dialog.deleteConfirm': 'هل تريد حذف الملف "{name}"؟',
    'dialog.resetConfirm': 'هل تريد إعادة ضبط المشروع إلى الملفات الافتراضية؟',
    'messages.loadError': 'تعذر تحميل ملفات المشروع المحفوظة.',
    'messages.saveError': 'تعذر حفظ المشروع.',
    'messages.projectSaved': 'تم حفظ المشروع.',
    'messages.fileExists': 'يوجد ملف بهذا الاسم بالفعل.',
    'messages.fileCreated': 'تم إنشاء الملف {name}.',
    'messages.fileOpened': 'تم فتح الملف {name}.',
    'messages.folderEmpty': 'المجلد لا يحتوي على ملفات نصية مدعومة.',
    'messages.folderOpened': 'تم فتح المجلد {name} ({count} ملفات).',
    'messages.fileRenamed': 'تمت إعادة تسمية {oldName} إلى {newName}.',
    'messages.fileDeleted': 'تم حذف الملف.',
    'messages.saveAsSuccess': 'تم الحفظ باسم {name}.',
    'messages.projectReset': 'تمت إعادة ضبط المشروع.',
    'messages.previewReady': 'المعاينة جاهزة.',
    'messages.downloadReady': 'تم تجهيز أرشيف المشروع للتحميل.',
    'messages.downloadError': 'تعذر تحميل المشروع.',
    'messages.langChanged': 'تم تغيير لغة الواجهة.',
    'download.readme': 'تم تصدير المشروع من محرر الكود أونلاين.\n'
  },
  en: {
    'app.eyebrow': 'WORKSPACE',
    'app.title': 'Online Code Editor',
    'app.online': 'Online',
    'app.uiLanguage': 'UI Language',
    'actions.newFile': 'New File',
    'actions.openFile': 'Open File',
    'actions.openFolder': 'Open Folder',
    'actions.saveProject': 'Save Project',
    'actions.saveAs': 'Save As',
    'actions.extensions': 'Extensions',
    'actions.resetProject': 'Reset',
    'actions.download': 'Download Project',
    'actions.run': 'Run',
    'actions.delete': 'Delete',
    'actions.rename': 'Rename',
    'actions.renameFile': 'Rename file',
    'actions.clear': 'Clear',
    'actions.openFileItem': 'Open file {name}',
    'extensions.title': 'Extensions',
    'extensions.install': 'Install Extension (.js)',
    'extensions.status': 'Enabled: {active} of {total}',
    'extensions.remove': 'Remove extension',
    'project.ariaLabel': 'Project file list',
    'project.label': 'PROJECT',
    'project.files': 'Files',
    'project.empty': 'No files in project',
    'project.emptyShort': 'No file',
    'tip.title': 'Quick Shortcuts',
    'tip.body': 'Ctrl + S to save, Ctrl + Enter to run.',
    'editor.language': 'File Language',
    'editor.saved': 'Saved',
    'editor.saving': 'Saving...',
    'editor.notSaved': 'Not saved',
    'editor.codeEditor': 'File content',
    'languages.html': 'HTML',
    'languages.css': 'CSS',
    'languages.javascript': 'JavaScript',
    'languages.python': 'Python',
    'languages.java': 'Java',
    'languages.c': 'C',
    'languages.cpp': 'C++',
    'languages.sql': 'SQL',
    'languages.xml': 'XML',
    'languages.shell': 'Shell / CMD',
    'languages.markdown': 'Markdown',
    'languages.text': 'Plain Text',
    'panels.preview': 'Live Preview',
    'panels.terminal': 'Terminal',
    'preview.live': 'Live',
    'preview.refresh': 'Refresh preview',
    'preview.title': 'Live Project Preview',
    'preview.note': 'Preview updates automatically as you edit HTML, CSS, and JavaScript files.',
    'terminal.inputLabel': 'Terminal command',
    'terminal.placeholder': 'Type a command like help or ls',
    'terminal.welcome': 'Welcome to the workspace terminal.',
    'terminal.helpHint': 'Type help to list available commands.',
    'terminal.help': 'Commands: help, ls, dir, pwd, echo <text>, cat <file>, run, clear',
    'terminal.fileMissing': 'File not found: {name}',
    'terminal.unknown': 'Unknown command: {command}',
    'terminal.previewReady': 'Live preview updated.',
    'terminal.runtimeHint': '{language} file: Live preview renders web files (HTML/CSS/JS). You can download and run the project locally.',
    'terminal.windowsHint': 'On Windows you can use run-windows.bat to start a local server.',
    'dialog.fileNamePrompt': 'Enter new file name (e.g., page.html or app.py):',
    'dialog.useTemplatePrompt': 'Insert starter template for {name}? (Cancel for an empty file)',
    'dialog.saveAsPrompt': 'Enter new name to save (file name or .zip archive):',
    'dialog.deleteConfirm': 'Delete file "{name}"?',
    'dialog.resetConfirm': 'Reset project to default files?',
    'messages.loadError': 'Failed to load saved project files.',
    'messages.saveError': 'Failed to save project.',
    'messages.projectSaved': 'Project saved.',
    'messages.fileExists': 'A file with this name already exists.',
    'messages.fileCreated': 'Created file {name}.',
    'messages.fileOpened': 'Opened file {name}.',
    'messages.folderEmpty': 'Folder contains no supported text files.',
    'messages.folderOpened': 'Opened folder {name} ({count} files).',
    'messages.fileRenamed': 'Renamed {oldName} to {newName}.',
    'messages.fileDeleted': 'File deleted.',
    'messages.saveAsSuccess': 'Saved as {name}.',
    'messages.projectReset': 'Project reset to defaults.',
    'messages.previewReady': 'Preview is ready.',
    'messages.downloadReady': 'Project archive is ready for download.',
    'messages.downloadError': 'Failed to download project.',
    'messages.langChanged': 'Interface language updated.',
    'download.readme': 'Exported from Online Code Editor.\n'
  }
};

function formatMessage(template, values = {}) {
  return String(template).replace(/\{(\w+)\}/g, (_, k) => (values[k] !== undefined ? values[k] : `{${k}}`));
}

const t = (key, values) => {
  if (window.miniappI18n?.t) {
    const custom = window.miniappI18n.t(key, values);
    if (custom && custom !== key) return custom;
  }
  const lang = state?.uiLang || 'ar';
  const dict = translations[lang] || translations.ar;
  const raw = dict[key] ?? translations.ar[key] ?? key;
  return formatMessage(raw, values);
};

const seedFiles = [
  { name: 'index.html', language: 'htmlmixed', content: '<!doctype html>\n<html lang="ar">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>مشروعي</title>\n</head>\n<body>\n  <main class="card">\n    <h1>مرحباً بك</h1>\n    <p>ابدأ تعديل الملفات وشغّل المعاينة.</p>\n    <button id="hello">اضغط هنا</button>\n  </main>\n</body>\n</html>' },
  { name: 'style.css', language: 'css', content: 'body {\n  margin: 0;\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  font-family: system-ui, sans-serif;\n  background: #e8f4f2;\n  color: #12333a;\n}\n.card {\n  padding: 32px;\n  border-radius: 20px;\n  background: white;\n  box-shadow: 0 16px 40px #12333a22;\n}' },
  { name: 'script.js', language: 'javascript', content: "document.querySelector('#hello')?.addEventListener('click', () => {\n  alert('تم تشغيل JavaScript بنجاح!');\n});" },
  { name: 'main.py', language: 'python', content: "def greet(name):\n    return f\"Hello, {name}!\"\n\nprint(greet('Python'))" },
  { name: 'Main.java', language: 'text/x-java', content: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello from Java");\n    }\n}' }
];

const fileTemplates = {
  html: '<!doctype html>\n<html lang="ar">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>صفحة جديدة</title>\n</head>\n<body>\n  <h1>مرحباً</h1>\n</body>\n</html>',
  htm: '<!doctype html>\n<html lang="ar">\n<head>\n  <meta charset="UTF-8">\n  <title>صفحة جديدة</title>\n</head>\n<body>\n  <h1>مرحباً</h1>\n</body>\n</html>',
  css: '/* ملف تنسيق جديد */\nbody {\n  font-family: system-ui, sans-serif;\n  margin: 0;\n  padding: 20px;\n}',
  js: '// ملف JavaScript جديد\nconsole.log("جاهز للتشغيل");\n',
  py: '# ملف Python جديد\ndef main():\n    print("Hello from Python!")\n\nif __name__ == "__main__":\n    main()\n',
  java: 'public class NewClass {\n    public static void main(String[] args) {\n        System.out.println("Hello from Java!");\n    }\n}',
  md: '# عنوان جديد\n\nاكتب ملاحظاتك أو شرح المشروع هنا.\n',
  json: '{\n  "name": "my-project",\n  "version": "1.0.0"\n}'
};

const ignoredFolderNames = new Set(['node_modules', '.git', '.svn', '.hg', '__pycache__', '.next', 'dist', 'build']);
const binaryExtensions = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'ico', 'bmp', 'woff', 'woff2', 'ttf', 'eot', 'otf', 'mp3', 'mp4', 'wav', 'ogg', 'zip', 'rar', '7z', 'exe', 'dll', 'so', 'dylib', 'pdf']);

const builtInExtensions = [
  {
    id: 'builtin-time-cmd',
    name: 'أمر الوقت (time)',
    enabled: true,
    builtIn: true,
    code: `
      api.registerCommand('time', () => {
        api.log(new Date().toLocaleString(), 'success');
      });
    `
  },
  {
    id: 'builtin-snippet-insert',
    name: 'إدراج تعليق سريع',
    enabled: true,
    builtIn: true,
    code: `
      api.addToolbarAction('إدراج تعليق', () => {
        const current = api.getEditorContent();
        const line = '\\n// ' + new Date().toLocaleTimeString() + '\\n';
        api.setEditorContent(current + line);
        api.toast('Inserted');
      });
    `
  }
];

const state = {
  uiLang: 'ar',
  files: [],
  projectName: 'my-project',
  activeName: '',
  terminalLines: [],
  extensions: [],
  runtimeCommands: new Map(),
  runtimeToolbarButtons: [],
  editor: null,
  fallback: false,
  saveTimer: null,
  previewTimer: null,
  toastTimer: null,
  changingEditor: false
};

const $ = (id) => document.getElementById(id);

function applyUILanguage(lang, notify = false) {
  const nextLang = lang === 'en' ? 'en' : 'ar';
  state.uiLang = nextLang;
  document.documentElement.lang = nextLang;
  document.documentElement.dir = nextLang === 'en' ? 'ltr' : 'rtl';
  document.title = t('app.title');

  const picker = $('uiLanguageSelect');
  if (picker && picker.value !== nextLang) picker.value = nextLang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) el.setAttribute('placeholder', t(key));
  });

  document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria-label');
    if (key) el.setAttribute('aria-label', t(key));
  });

  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    if (key) el.setAttribute('title', t(key));
  });

  setSaveState('editor.saved');
  renderFiles();
  renderExtensionsUI();
  updateEditorForActive();

  storageAdapter.setItem(UI_LANG_KEY, nextLang).catch(() => {});
  if (notify) showToast('messages.langChanged');
}

async function loadUILanguage() {
  try {
    const saved = await storageAdapter.getItem(UI_LANG_KEY);
    if (saved === 'en' || saved === 'ar') {
      state.uiLang = saved;
    }
  } catch (e) {
    state.uiLang = 'ar';
  }
}

function cloneSeed() {
  return seedFiles.map((file) => ({ ...file }));
}

function fileByName(name) {
  return state.files.find((file) => file.name === name);
}

function extensionOf(name) {
  return name.includes('.') ? name.split('.').pop().toLowerCase() : '';
}

function modeForName(name) {
  const ext = extensionOf(name);
  const modes = {
    html: 'htmlmixed', htm: 'htmlmixed', css: 'css', js: 'javascript',
    mjs: 'javascript', ts: 'javascript', py: 'python', java: 'text/x-java',
    c: 'text/x-csrc', cpp: 'text/x-c++src', h: 'text/x-csrc', sh: 'shell',
    bat: 'shell', cmd: 'shell', md: 'markdown', json: 'javascript',
    xml: 'xml', sql: 'text/x-sql'
  };
  return modes[ext] || 'text/plain';
}

function templateForName(name) {
  const ext = extensionOf(name);
  return fileTemplates[ext] ?? '';
}

function languageKey(mode) {
  const keys = {
    htmlmixed: 'languages.html', css: 'languages.css', javascript: 'languages.javascript',
    python: 'languages.python', 'text/x-java': 'languages.java', 'text/x-csrc': 'languages.c',
    'text/x-c++src': 'languages.cpp', 'text/x-sql': 'languages.sql', xml: 'languages.xml',
    shell: 'languages.shell', markdown: 'languages.markdown', 'text/plain': 'languages.text'
  };
  return keys[mode] || 'languages.text';
}

function normalizeFiles(files) {
  if (!Array.isArray(files)) return cloneSeed();
  return files.filter((file) => file && typeof file.name === 'string').map((file) => ({
    name: file.name.slice(0, 160),
    language: typeof file.language === 'string' ? file.language : modeForName(file.name),
    content: typeof file.content === 'string' ? file.content : ''
  }));
}

function updateProjectNameUI() {
  const label = $('projectNameLabel');
  const crumb = $('breadcrumbProject');
  if (label) label.textContent = state.projectName || 'my-project';
  if (crumb) crumb.textContent = state.projectName || 'my-project';
}

async function loadProjectName() {
  try {
    const savedName = await storageAdapter.getItem(PROJECT_NAME_KEY);
    if (typeof savedName === 'string' && savedName.trim()) {
      state.projectName = savedName.trim().slice(0, 80);
    }
  } catch (error) {
    state.projectName = 'my-project';
  }
  updateProjectNameUI();
}

async function loadFiles() {
  try {
    const raw = await storageAdapter.getItem(STORAGE_KEY);
    if (raw === null || raw === undefined) return cloneSeed();
    const parsed = JSON.parse(raw);
    return normalizeFiles(parsed);
  } catch (error) {
    showToast('messages.loadError');
    return cloneSeed();
  }
}

async function loadExtensions() {
  try {
    const raw = await storageAdapter.getItem(EXTENSIONS_KEY);
    if (!raw) return builtInExtensions.map((x) => ({ ...x }));
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.length) return builtInExtensions.map((x) => ({ ...x }));
    const merged = builtInExtensions.map((b) => {
      const found = parsed.find((p) => p && p.id === b.id);
      return found ? { ...b, enabled: Boolean(found.enabled) } : { ...b };
    });
    const custom = parsed.filter((p) => p && typeof p.id === 'string' && typeof p.code === 'string' && !p.builtIn);
    return [...merged, ...custom];
  } catch (e) {
    return builtInExtensions.map((x) => ({ ...x }));
  }
}

async function persistExtensions() {
  try {
    await storageAdapter.setItem(EXTENSIONS_KEY, JSON.stringify(state.extensions));
  } catch (e) {
    // ignore storage error
  }
}

function createExtensionAPI(extMeta) {
  return {
    id: extMeta.id,
    name: extMeta.name,
    log: (msg, type = 'success') => appendTerminal(`[${extMeta.name}] ${msg}`, type),
    toast: (msg) => {
      const toast = $('toast');
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.add('show');
      window.clearTimeout(state.toastTimer);
      state.toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2800);
    },
    getActiveFile: () => fileByName(state.activeName) || null,
    getEditorContent: () => {
      if (state.editor && typeof state.editor.getValue === 'function') return state.editor.getValue();
      return $('fallbackCode')?.value || '';
    },
    setEditorContent: (newContent) => {
      const file = fileByName(state.activeName);
      if (file) file.content = String(newContent ?? '');
      state.changingEditor = true;
      if (state.editor && typeof state.editor.setValue === 'function') {
        state.editor.setValue(String(newContent ?? ''));
      } else if ($('fallbackCode')) {
        $('fallbackCode').value = String(newContent ?? '');
      }
      state.changingEditor = false;
      scheduleSave();
      scheduleLivePreview();
    },
    registerCommand: (cmdName, handler) => {
      if (typeof cmdName === 'string' && cmdName.trim() && typeof handler === 'function') {
        state.runtimeCommands.set(cmdName.trim(), handler);
      }
    },
    addToolbarAction: (label, onClick) => {
      if (typeof label === 'string' && typeof onClick === 'function') {
        state.runtimeToolbarButtons.push({ id: extMeta.id, label, onClick });
      }
    }
  };
}

function applyActiveExtensions() {
  state.runtimeCommands.clear();
  state.runtimeToolbarButtons.forEach((btn) => btn.element?.remove());
  state.runtimeToolbarButtons = [];

  const toolbar = document.querySelector('.editor-tools');
  for (const ext of state.extensions) {
    if (!ext.enabled || typeof ext.code !== 'string') continue;
    try {
      const api = createExtensionAPI(ext);
      const runner = new Function('api', ext.code);
      runner(api);
    } catch (err) {
      appendTerminal(`Extension error (${ext.name}): ${err.message}`, 'error');
    }
  }

  if (toolbar) {
    state.runtimeToolbarButtons.forEach((item) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'button button-quiet ext-action-btn';
      button.textContent = item.label;
      button.addEventListener('click', item.onClick);
      toolbar.prepend(button);
      item.element = button;
    });
  }
  renderExtensionsUI();
}

function renderExtensionsUI() {
  const list = $('extensionsList');
  const status = $('extensionsStatusText');
  if (!list) return;
  list.replaceChildren();

  const activeCount = state.extensions.filter((e) => e.enabled).length;
  if (status) status.textContent = t('extensions.status', { active: activeCount, total: state.extensions.length });

  state.extensions.forEach((ext) => {
    const chip = document.createElement('div');
    chip.style.cssText = 'display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:var(--surface-2);border:1px solid var(--line);font-size:12px;';

    const toggle = document.createElement('input');
    toggle.type = 'checkbox';
    toggle.checked = Boolean(ext.enabled);
    toggle.addEventListener('change', async () => {
      ext.enabled = toggle.checked;
      await persistExtensions();
      applyActiveExtensions();
    });

    const title = document.createElement('span');
    title.textContent = ext.name;

    chip.append(toggle, title);

    if (!ext.builtIn) {
      const del = document.createElement('button');
      del.type = 'button';
      del.textContent = '×';
      del.title = t('extensions.remove');
      del.style.cssText = 'border:none;background:transparent;cursor:pointer;font-size:14px;color:var(--danger);padding:0 2px;';
      del.addEventListener('click', async () => {
        state.extensions = state.extensions.filter((x) => x.id !== ext.id);
        await persistExtensions();
        applyActiveExtensions();
      });
      chip.appendChild(del);
    }

    list.appendChild(chip);
  });
}

function installExtensionFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    const code = typeof reader.result === 'string' ? reader.result : '';
    if (!code.trim()) return;
    const cleanName = sanitizeFileName(file.name.replace(/\.js$/i, '')) || 'custom-extension';
    const newExt = {
      id: `ext-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: cleanName,
      enabled: true,
      builtIn: false,
      code
    };
    state.extensions.push(newExt);
    await persistExtensions();
    applyActiveExtensions();
    appendTerminal(`Installed extension: ${cleanName}`, 'success');
  };
  reader.readAsText(file, 'UTF-8');
}

function syncActiveFileFromEditor() {
  const file = fileByName(state.activeName);
  if (!file) return;
  if (state.editor && typeof state.editor.getValue === 'function') {
    file.content = state.editor.getValue();
  } else if (state.fallback && $('fallbackCode')) {
    file.content = $('fallbackCode').value;
  }
}

async function persistFiles() {
  syncActiveFileFromEditor();
  try {
    await storageAdapter.setItem(STORAGE_KEY, JSON.stringify(state.files));
    await storageAdapter.setItem(PROJECT_NAME_KEY, state.projectName || 'my-project');
    setSaveState('editor.saved');
  } catch (error) {
    setSaveState('editor.notSaved');
    showToast('messages.saveError');
  }
}

async function saveProject() {
  await persistFiles();
  showToast('messages.projectSaved');
}

function scheduleSave() {
  setSaveState('editor.saving');
  window.clearTimeout(state.saveTimer);
  state.saveTimer = window.setTimeout(persistFiles, 500);
}

function setSaveState(key) {
  const element = $('saveState');
  if (element) element.textContent = t(key);
}

function showToast(key, values) {
  const toast = $('toast');
  if (!toast) return;
  toast.textContent = t(key, values);
  toast.classList.add('show');
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2800);
}

function fileBadge(name) {
  const ext = extensionOf(name);
  return (ext || 'txt').slice(0, 4).toUpperCase();
}

function sanitizeFileName(rawName) {
  return rawName.trim().replace(/[\\:*?"<>|]/g, '-').slice(0, 160);
}

function sanitizeRelativePath(rawPath) {
  return rawPath
    .replace(/\\/g, '/')
    .split('/')
    .map((part) => part.trim().replace(/[\\:*?"<>|]/g, '-'))
    .filter((part) => part && part !== '.' && part !== '..')
    .join('/')
    .slice(0, 160);
}

function beginRenameActiveFile() {
  const file = fileByName(state.activeName);
  const breadcrumb = $('breadcrumbFile');
  const input = $('renameFileInput');
  const renameBtn = $('renameFileButton');
  if (!file || !breadcrumb || !input) return;

  breadcrumb.hidden = true;
  if (renameBtn) renameBtn.hidden = true;
  input.hidden = false;
  input.value = file.name;
  input.focus();

  const dotIndex = file.name.lastIndexOf('.');
  input.setSelectionRange(0, dotIndex > 0 ? dotIndex : file.name.length);
}

function cancelRenameActiveFile() {
  const breadcrumb = $('breadcrumbFile');
  const input = $('renameFileInput');
  const renameBtn = $('renameFileButton');
  if (!breadcrumb || !input) return;

  input.hidden = true;
  breadcrumb.hidden = false;
  if (renameBtn) renameBtn.hidden = false;
}

function commitRenameActiveFile() {
  const file = fileByName(state.activeName);
  const input = $('renameFileInput');
  if (!file || !input || input.hidden) return;

  const cleanName = sanitizeFileName(input.value);
  cancelRenameActiveFile();

  if (!cleanName || cleanName === file.name) return;

  if (fileByName(cleanName)) {
    showToast('messages.fileExists');
    return;
  }

  const oldName = file.name;
  const oldExt = extensionOf(oldName);
  const newExt = extensionOf(cleanName);

  file.name = cleanName;
  if (oldExt !== newExt) {
    file.language = modeForName(cleanName);
  }
  state.activeName = cleanName;

  renderFiles();
  updateEditorForActive();
  renderPreview();
  scheduleSave();
  showToast('messages.fileRenamed', { oldName, newName: cleanName });
}

function renderFiles() {
  const list = $('fileList');
  if (!list) return;
  list.replaceChildren();
  if (!state.files.length) {
    const empty = document.createElement('li');
    empty.className = 'empty-files';
    empty.textContent = t('project.empty');
    list.appendChild(empty);
    return;
  }
  state.files.forEach((file) => {
    const item = document.createElement('li');
    item.className = 'file-item';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `file-button${file.name === state.activeName ? ' active' : ''}`;
    button.title = file.name;
    button.setAttribute('aria-label', t('actions.openFileItem', { name: file.name }));
    const badge = document.createElement('span');
    badge.className = 'file-icon';
    badge.textContent = fileBadge(file.name);
    const label = document.createElement('span');
    label.className = 'file-name';
    label.textContent = file.name;
    button.append(badge, label);
    button.addEventListener('click', () => selectFile(file.name));
    item.appendChild(button);
    list.appendChild(item);
  });
}

function updateEditorForActive() {
  cancelRenameActiveFile();
  const file = fileByName(state.activeName);
  if (!file) {
    if ($('breadcrumbFile')) $('breadcrumbFile').textContent = t('project.emptyShort');
    state.changingEditor = true;
    if (state.editor) state.editor.setValue('');
    else if (state.fallback && $('fallbackCode')) $('fallbackCode').value = '';
    state.changingEditor = false;
    return;
  }
  if ($('breadcrumbFile')) $('breadcrumbFile').textContent = file.name;
  if ($('languageSelect')) $('languageSelect').value = file.language;
  state.changingEditor = true;
  if (state.editor) {
    state.editor.setOption('mode', file.language);
    state.editor.setValue(file.content);
    state.editor.clearHistory();
  } else if (state.fallback && $('fallbackCode')) {
    $('fallbackCode').value = file.content;
  }
  state.changingEditor = false;
}

function selectFile(name) {
  if (!fileByName(name)) return;
  syncActiveFileFromEditor();
  state.activeName = name;
  renderFiles();
  updateEditorForActive();
  state.editor?.focus();
  renderPreview();
}

function initializeEditor() {
  const textarea = $('codeEditor');
  if (window.CodeMirror && textarea) {
    state.editor = window.CodeMirror.fromTextArea(textarea, {
      lineNumbers: true,
      lineWrapping: false,
      indentUnit: 2,
      tabSize: 2,
      mode: 'htmlmixed',
      theme: 'default',
      autofocus: true,
      extraKeys: {
        'Ctrl-S': () => saveProject(),
        'Cmd-S': () => saveProject(),
        'Ctrl-Enter': () => runActive(),
        'Cmd-Enter': () => runActive()
      }
    });
    state.editor.on('change', () => {
      if (state.changingEditor) return;
      const file = fileByName(state.activeName);
      if (!file) return;
      file.content = state.editor.getValue();
      scheduleSave();
      scheduleLivePreview();
    });
  } else {
    state.fallback = true;
    if (textarea) textarea.hidden = true;
    if ($('fallbackEditor')) $('fallbackEditor').hidden = false;
    $('fallbackCode')?.addEventListener('input', () => {
      const file = fileByName(state.activeName);
      if (file) {
        file.content = $('fallbackCode').value;
        scheduleSave();
        scheduleLivePreview();
      }
    });
  }
  updateEditorForActive();
}

function appendTerminal(text, type = 'system') {
  const output = $('terminalOutput');
  if (!output) return;
  const line = document.createElement('p');
  line.className = `terminal-line ${type}`;
  line.textContent = text;
  output.appendChild(line);
  output.scrollTop = output.scrollHeight;
}

function clearTerminal() {
  state.terminalLines = [];
  $('terminalOutput')?.replaceChildren();
}

function showPanel(panelId) {
  const isPreview = panelId === 'previewPanel';
  $('terminalPanel').hidden = isPreview;
  $('previewPanel').hidden = !isPreview;
  $('terminalTab').classList.toggle('active', !isPreview);
  $('previewTab').classList.toggle('active', isPreview);
  if (isPreview) renderPreview();
}

function findFileBySuffix(suffixes) {
  return state.files.find((f) => suffixes.some((s) => f.name.toLowerCase().endsWith(s)));
}

function buildPreviewDocument() {
  const activeFile = fileByName(state.activeName);
  const isActiveHtml = activeFile && ['html', 'htm'].includes(extensionOf(activeFile.name));
  const htmlFile = isActiveHtml
    ? activeFile
    : (fileByName('index.html') || fileByName('index.htm') || findFileBySuffix(['/index.html', 'index.html', '.html', '.htm']));
  const cssFile = fileByName('style.css') || fileByName('styles.css') || findFileBySuffix(['/style.css', '/styles.css', '.css']);
  const jsFile = fileByName('script.js') || fileByName('main.js') || findFileBySuffix(['/script.js', '/main.js', '.js']);

  let html = htmlFile?.content || '<!doctype html><html><head><meta charset="UTF-8"><title>Preview</title></head><body><h1>Preview</h1></body></html>';
  const css = cssFile?.content || '';
  const js = (jsFile?.content || '').replace(/<\/script/gi, '<\\/script');

  html = html.replace(/<link[^>]+href=["'][^"']*(style|css)[^"']*["'][^>]*>/gi, '');
  html = html.replace(/<script[^>]+src=["'][^"']*(script|main)[^"']*["'][^>]*><\/script>/gi, '');

  const styles = `<style>${css}</style>`;
  const script = `<script>\nwindow.addEventListener('error', (e) => console.error('Preview Error:', e.message));\ntry {\n${js}\n} catch (err) { console.error(err); }\n<\/script>`;

  if (/<\/head>/i.test(html)) html = html.replace(/<\/head>/i, `${styles}</head>`);
  else html = `${styles}${html}`;

  if (/<\/body>/i.test(html)) html = html.replace(/<\/body>/i, `${script}</body>`);
  else html += script;

  return html;
}

function renderPreview() {
  const frame = $('previewFrame');
  const address = $('previewAddress');
  if (address) {
    const activeFile = fileByName(state.activeName);
    const targetName = (activeFile && ['html', 'htm'].includes(extensionOf(activeFile.name)))
      ? activeFile.name
      : (fileByName('index.html')?.name || 'index.html');
    address.textContent = `preview://${targetName}`;
  }
  if (frame) frame.srcdoc = buildPreviewDocument();
}

function scheduleLivePreview() {
  window.clearTimeout(state.previewTimer);
  state.previewTimer = window.setTimeout(() => {
    renderPreview();
  }, 180);
}

function isWebFile(file) {
  return ['htmlmixed', 'css', 'javascript'].includes(file?.language) || ['html', 'htm', 'css', 'js', 'mjs'].includes(extensionOf(file?.name || ''));
}

function runActive() {
  syncActiveFileFromEditor();
  const file = fileByName(state.activeName);
  if (!file) return;
  if (isWebFile(file)) {
    renderPreview();
    showPanel('previewPanel');
    appendTerminal(t('terminal.previewReady'), 'success');
    showToast('messages.previewReady');
  } else {
    showPanel('terminalPanel');
    appendTerminal(t('terminal.runtimeHint', { language: t(languageKey(file.language)) }), 'system');
    appendTerminal(t('terminal.windowsHint'), 'system');
  }
}

function handleCommand(command) {
  const input = command.trim();
  if (!input) return;
  appendTerminal(`$ ${input}`, 'system');
  const [verb, ...rest] = input.split(/\s+/);
  const argument = rest.join(' ');
  if (verb === 'clear') { clearTerminal(); return; }
  if (verb === 'help') {
    const extra = Array.from(state.runtimeCommands.keys());
    const baseHelp = t('terminal.help');
    appendTerminal(extra.length ? `${baseHelp} | ${extra.join(', ')}` : baseHelp, 'success');
    return;
  }
  if (verb === 'ls' || verb === 'dir') {
    appendTerminal(state.files.map((file) => file.name).join('    ') || t('project.empty'), 'success');
    return;
  }
  if (verb === 'pwd') { appendTerminal(`/${state.projectName || 'my-project'}`, 'success'); return; }
  if (verb === 'echo') { appendTerminal(argument, 'success'); return; }
  if (verb === 'cat' || verb === 'type') {
    const file = fileByName(argument);
    appendTerminal(file ? file.content : t('terminal.fileMissing', { name: argument }), file ? 'success' : 'error');
    return;
  }
  if (verb === 'run' || verb === 'start') { runActive(); return; }
  if (state.runtimeCommands.has(verb)) {
    state.runtimeCommands.get(verb)(argument, rest);
    return;
  }
  appendTerminal(t('terminal.unknown', { command: verb }), 'error');
}

function createNewFile() {
  syncActiveFileFromEditor();
  const rawName = window.prompt(t('dialog.fileNamePrompt'), 'page.html');
  if (!rawName) return;

  const cleanName = sanitizeFileName(rawName);
  if (!cleanName) return;

  if (fileByName(cleanName)) {
    showToast('messages.fileExists');
    selectFile(cleanName);
    return;
  }

  const language = modeForName(cleanName);
  const useTemplate = window.confirm(t('dialog.useTemplatePrompt', { name: cleanName }));
  const content = useTemplate ? templateForName(cleanName) : '';

  state.files.push({
    name: cleanName,
    language,
    content
  });
  state.activeName = cleanName;
  renderFiles();
  updateEditorForActive();
  renderPreview();
  scheduleSave();
  showToast('messages.fileCreated', { name: cleanName });
}

function readDiskFileText(diskFile) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => resolve('');
    reader.readAsText(diskFile, 'UTF-8');
  });
}

function openFilesFromDisk(fileList) {
  if (!fileList || !fileList.length) return;
  syncActiveFileFromEditor();
  let lastOpenedName = '';

  Array.from(fileList).forEach((diskFile) => {
    const cleanName = sanitizeFileName(diskFile.name);
    if (!cleanName) return;
    const reader = new FileReader();
    reader.onload = () => {
      const textContent = typeof reader.result === 'string' ? reader.result : '';
      const existing = fileByName(cleanName);
      if (existing) {
        existing.content = textContent;
        existing.language = modeForName(cleanName);
      } else {
        state.files.push({
          name: cleanName,
          language: modeForName(cleanName),
          content: textContent
        });
      }
      lastOpenedName = cleanName;
      state.activeName = lastOpenedName;
      renderFiles();
      updateEditorForActive();
      renderPreview();
      scheduleSave();
      showToast('messages.fileOpened', { name: cleanName });
    };
    reader.readAsText(diskFile, 'UTF-8');
  });
}

async function openFolderFromDisk(fileList) {
  if (!fileList || !fileList.length) return;
  syncActiveFileFromEditor();

  const rawEntries = Array.from(fileList);
  const firstRel = (rawEntries[0].webkitRelativePath || '').replace(/\\/g, '/');
  const rootFolderName = firstRel.includes('/') ? sanitizeFileName(firstRel.split('/')[0]) : 'opened-folder';

  const filtered = rawEntries.filter((f) => {
    const rel = (f.webkitRelativePath || f.name).replace(/\\/g, '/');
    const parts = rel.split('/');
    if (parts.some((p) => ignoredFolderNames.has(p))) return false;
    const ext = extensionOf(f.name);
    if (binaryExtensions.has(ext)) return false;
    if (f.size > 2 * 1024 * 1024) return false;
    return true;
  }).slice(0, 150);

  if (!filtered.length) {
    showToast('messages.folderEmpty');
    return;
  }

  const loaded = [];
  for (const diskFile of filtered) {
    const rawRel = (diskFile.webkitRelativePath || diskFile.name).replace(/\\/g, '/');
    const withoutRoot = rawRel.includes('/') ? rawRel.split('/').slice(1).join('/') : rawRel;
    const cleanPath = sanitizeRelativePath(withoutRoot || diskFile.name);
    if (!cleanPath) continue;
    const textContent = await readDiskFileText(diskFile);
    loaded.push({
      name: cleanPath,
      language: modeForName(cleanPath),
      content: textContent
    });
  }

  if (!loaded.length) {
    showToast('messages.folderEmpty');
    return;
  }

  state.projectName = rootFolderName || 'opened-folder';
  state.files = loaded;
  const preferredActive =
    loaded.find((f) => f.name.toLowerCase() === 'index.html') ||
    loaded.find((f) => f.name.toLowerCase().endsWith('/index.html')) ||
    loaded[0];
  state.activeName = preferredActive ? preferredActive.name : '';

  updateProjectNameUI();
  renderFiles();
  updateEditorForActive();
  renderPreview();
  await persistFiles();
  appendTerminal(`Opened folder: ${state.projectName} (${loaded.length} files)`, 'success');
  showToast('messages.folderOpened', { name: state.projectName, count: loaded.length });
}

async function saveProjectAs() {
  syncActiveFileFromEditor();
  const activeFile = fileByName(state.activeName);
  const suggestedName = activeFile ? `copy-${activeFile.name}` : `${state.projectName || 'my-project'}-copy.zip`;
  const rawInput = window.prompt(t('dialog.saveAsPrompt'), suggestedName);
  if (!rawInput) return;

  const cleanInput = sanitizeFileName(rawInput);
  if (!cleanInput) return;

  if (extensionOf(cleanInput) === 'zip') {
    if (!window.JSZip) { showToast('messages.downloadError'); return; }
    try {
      const zip = new window.JSZip();
      state.files.forEach((file) => zip.file(file.name, file.content));
      const blob = await zip.generateAsync({ type: 'blob' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = cleanInput;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      await persistFiles();
      showToast('messages.saveAsSuccess', { name: cleanInput });
    } catch (error) {
      showToast('messages.downloadError');
    }
    return;
  }

  const content = activeFile ? activeFile.content : '';
  const language = modeForName(cleanInput);
  const existing = fileByName(cleanInput);

  if (existing) {
    existing.content = content;
    existing.language = language;
  } else {
    state.files.push({ name: cleanInput, language, content });
  }

  state.activeName = cleanInput;
  renderFiles();
  updateEditorForActive();
  renderPreview();
  await persistFiles();

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = cleanInput;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  showToast('messages.saveAsSuccess', { name: cleanInput });
}

async function resetProjectToDefault() {
  if (!window.confirm(t('dialog.resetConfirm'))) return;
  state.projectName = 'my-project';
  state.files = cloneSeed();
  state.activeName = state.files[0]?.name || '';
  updateProjectNameUI();
  renderFiles();
  updateEditorForActive();
  renderPreview();
  await persistFiles();
  showToast('messages.projectReset');
}

function deleteActiveFile() {
  const file = fileByName(state.activeName);
  if (!file) return;
  if (!window.confirm(t('dialog.deleteConfirm', { name: file.name }))) return;
  state.files = state.files.filter((entry) => entry.name !== file.name);
  state.activeName = state.files[0]?.name || '';
  renderFiles();
  updateEditorForActive();
  renderPreview();
  scheduleSave();
  showToast('messages.fileDeleted');
}

async function downloadProject() {
  syncActiveFileFromEditor();
  if (!window.JSZip) { showToast('messages.downloadError'); return; }
  try {
    const zip = new window.JSZip();
    state.files.forEach((file) => zip.file(file.name, file.content));
    zip.file('README.txt', t('download.readme'));
    zip.file('run-windows.bat', '@echo off\r\nwhere py >nul 2>nul\r\nif %errorlevel%==0 (\r\n  start http://localhost:8000\r\n  py -m http.server 8000\r\n) else (\r\n  start index.html\r\n)\r\npause\r\n');
    const blob = await zip.generateAsync({ type: 'blob' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${state.projectName || 'my-project'}.zip`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    showToast('messages.downloadReady');
  } catch (error) {
    showToast('messages.downloadError');
  }
}

function bindEvents() {
  $('uiLanguageSelect')?.addEventListener('change', (event) => {
    applyUILanguage(event.target.value, true);
  });
  $('newFileButton')?.addEventListener('click', createNewFile);
  $('newFileTopButton')?.addEventListener('click', createNewFile);
  $('openFileButton')?.addEventListener('click', () => $('openFileInput')?.click());
  $('openFileInput')?.addEventListener('change', (event) => {
    openFilesFromDisk(event.target.files);
    event.target.value = '';
  });
  $('openFolderButton')?.addEventListener('click', () => $('openFolderInput')?.click());
  $('openFolderInput')?.addEventListener('change', (event) => {
    openFolderFromDisk(event.target.files);
    event.target.value = '';
  });
  $('extensionsButton')?.addEventListener('click', () => {
    const panel = $('extensionsPanel');
    if (panel) panel.hidden = !panel.hidden;
  });
  $('installExtensionButton')?.addEventListener('click', () => $('installExtensionInput')?.click());
  $('installExtensionInput')?.addEventListener('change', (event) => {
    const f = event.target.files?.[0];
    if (f) installExtensionFile(f);
    event.target.value = '';
  });
  $('saveProjectButton')?.addEventListener('click', saveProject);
  $('saveAsButton')?.addEventListener('click', saveProjectAs);
  $('resetProjectButton')?.addEventListener('click', resetProjectToDefault);
  $('deleteFileButton')?.addEventListener('click', deleteActiveFile);
  $('downloadButton')?.addEventListener('click', downloadProject);
  $('runButton')?.addEventListener('click', runActive);
  $('previewRefreshButton')?.addEventListener('click', () => renderPreview());
  $('clearTerminalButton')?.addEventListener('click', clearTerminal);
  $('renameFileButton')?.addEventListener('click', beginRenameActiveFile);
  $('breadcrumbFile')?.addEventListener('click', beginRenameActiveFile);
  $('renameFileInput')?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      commitRenameActiveFile();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      cancelRenameActiveFile();
    }
  });
  $('renameFileInput')?.addEventListener('blur', () => {
    commitRenameActiveFile();
  });
  $('terminalForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = $('terminalInput');
    handleCommand(input.value);
    input.value = '';
  });
  document.querySelectorAll('.panel-tab').forEach((tab) => tab.addEventListener('click', () => showPanel(tab.dataset.panel)));
  $('languageSelect')?.addEventListener('change', (event) => {
    const file = fileByName(state.activeName);
    if (!file) return;
    file.language = event.target.value;
    if (state.editor) state.editor.setOption('mode', file.language);
    scheduleSave();
    scheduleLivePreview();
  });
  window.addEventListener('beforeunload', () => { persistFiles(); });
}

async function boot() {
  await loadUILanguage();
  await loadProjectName();
  state.files = await loadFiles();
  state.activeName = state.files[0]?.name || '';
  state.extensions = await loadExtensions();
  await persistFiles();
  renderFiles();
  initializeEditor();
  bindEvents();
  applyActiveExtensions();
  applyUILanguage(state.uiLang, false);
  renderPreview();
  appendTerminal(t('terminal.welcome'), 'system');
  appendTerminal(t('terminal.helpHint'), 'system');
}

document.addEventListener('DOMContentLoaded', boot);