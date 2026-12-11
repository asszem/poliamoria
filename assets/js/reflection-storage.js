const prefix = 'poliamoria:reading:';
const resetKey = 'poliamoria:answers-reset';

export function load(key) {
  try {
    return localStorage.getItem(prefix + key);
  } catch {
    return null;
  }
}

export function save(key, value) {
  try {
    if (value) localStorage.setItem(prefix + key, value);
    else localStorage.removeItem(prefix + key);
    return true;
  } catch {
    return false;
  }
}

export function collect(card, route, questions) {
  return save('collected:' + card, JSON.stringify({ card, route, questions }));
}

export function getAnswers() {
  const answers = [];
  try {
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(prefix + 'collected:')) continue;
      const { card, route, questions } = JSON.parse(localStorage.getItem(key));
      if (!/^[a-z0-9-]+$/.test(card) || !/^[a-z0-9-]+$/.test(route) || !Array.isArray(questions)) continue;
      for (const { id, question } of questions) {
        const answer = load(card + ':answer:' + id);
        if (answer?.trim()) answers.push({ card, route, id, question, answer });
      }
    }
  } catch {
    // The collection is unavailable when browser storage is blocked.
  }
  return answers;
}

export function clearAnswers() {
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith(prefix)) localStorage.removeItem(key);
    }
    localStorage.setItem(resetKey, String(Date.now()));
    return true;
  } catch {
    return false;
  }
}

export function observeAnswers(update, reset) {
  let lastReset = loadReset();
  function checkReset() {
    const currentReset = loadReset();
    if (currentReset !== lastReset) reset?.();
    lastReset = currentReset;
  }
  window.addEventListener('reflection-answers-change', () => {
    checkReset();
    update();
  });
  window.addEventListener('pageshow', () => {
    checkReset();
    update();
  });
  window.addEventListener('storage', ({ key }) => {
    if (key === null || key === resetKey) checkReset();
    if (key === null || key === resetKey || key.startsWith(prefix)) update();
  });
}

function loadReset() {
  try {
    return localStorage.getItem(resetKey);
  } catch {
    return null;
  }
}

export function notifyAnswers() {
  window.dispatchEvent(new Event('reflection-answers-change'));
}
