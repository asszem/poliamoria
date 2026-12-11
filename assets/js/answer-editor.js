import { copy } from './site-copy.js';
export function createAnswerActions() {
  const actions = document.createElement('div');
  actions.className = 'answer-editor-actions';
  const [done, cancel, remove] = [copy.done, copy.cancel, copy.removeAnswer].map((label) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    actions.append(button);
    return button;
  });
  return { actions, done, cancel, remove };
}

let pointerDown = false;
let pendingExits = [];
document.addEventListener('pointerdown', () => { pointerDown = true; }, true);
function flushExits() {
  const callbacks = pendingExits;
  pendingExits = [];
  for (const callback of callbacks) callback();
}

function finishPointer() {
  pointerDown = false;
  if (pendingExits.length) setTimeout(flushExits, 0);
}
window.addEventListener('pagehide', flushExits);
document.addEventListener('pointerup', finishPointer, true);
document.addEventListener('pointercancel', finishPointer, true);

export function afterEditorExit(callback) {
  if (pointerDown) pendingExits.push(callback);
  else queueMicrotask(callback);
}

export function createAnswerBubble(question, answer = '') {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'answer-bubble';
  const prompt = document.createElement('strong');
  prompt.textContent = question;
  const text = document.createElement('span');
  text.className = 'answer-bubble-text';
  text.textContent = answer;
  button.append(prompt, text);
  return { button, text };
}
