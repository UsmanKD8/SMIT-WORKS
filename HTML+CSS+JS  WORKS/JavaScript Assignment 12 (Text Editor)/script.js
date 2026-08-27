const editor = document.getElementById('editor');
const toolButtons = document.querySelectorAll('.tool-btn[data-command]');
const fontName = document.getElementById('fontName');
const fontSize = document.getElementById('fontSize');
const foreColor = document.getElementById('foreColor');
const hiliteColor = document.getElementById('hiliteColor');
const clearEditor = document.getElementById('clearEditor');
const downloadBtn = document.getElementById('downloadBtn');
const wordCountElem = document.getElementById('wordCount');
const charCountElem = document.getElementById('charCount');

// Execute rich-text styling commands
toolButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const command = btn.getAttribute('data-command');

    if (command === 'createLink') {
      const url = prompt('Enter link URL (e.g. https://example.com):');
      if (url) document.execCommand(command, false, url);
    } else {
      document.execCommand(command, false, null);
    }
    editor.focus();
  });
});

// Dropdowns & Color Pickers
fontName.addEventListener('change', () => {
  document.execCommand('fontName', false, fontName.value);
  editor.focus();
});

fontSize.addEventListener('change', () => {
  document.execCommand('fontSize', false, fontSize.value);
  editor.focus();
});

foreColor.addEventListener('input', () => {
  document.execCommand('foreColor', false, foreColor.value);
});

hiliteColor.addEventListener('input', () => {
  document.execCommand('hiliteColor', false, hiliteColor.value);
});

// Clear Editor
clearEditor.addEventListener('click', () => {
  if (confirm('Are you sure you want to clear all text?')) {
    editor.innerHTML = '';
    updateCounters();
    editor.focus();
  }
});

// Word & Character Counter
function updateCounters() {
  const text = editor.innerText.trim();
  charCountElem.textContent = text.length;

  const words = text === '' ? 0 : text.split(/\s+/).length;
  wordCountElem.textContent = words;
}

editor.addEventListener('input', updateCounters);

// Save Text as File
downloadBtn.addEventListener('click', () => {
  const text = editor.innerText;
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const anchor = document.createElement('a');
  anchor.href = URL.createObjectURL(blob);
  anchor.download = 'document.txt';
  anchor.click();
  URL.revokeObjectURL(anchor.href);
});

// Initial Count
updateCounters();