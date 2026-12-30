(function () {
  'use strict';

  const header = document.getElementById('naver-header');
  const form = document.getElementById('nh-form');
  const input = document.getElementById('nh-query');
  const list = document.getElementById('nh-suggestions');
  const keyboard = document.getElementById('nh-keyboard');
  const ai = document.getElementById('nh-ai-panel');
  const menu = document.getElementById('nh-menu');
  const toast = document.getElementById('nh-toast');
  const model = header.querySelector('.nh-banner img');
  const defaults = [
    '날씨', '네이버 증권', '코스피 마감', '서울사이버대학교',
    '다크에덴R', '거상 겨울 업데이트', '네이버 웹툰', '치지직'
  ];
  const supplied = window.NAVER_MOCK_DATA?.searchSuggestions;
  const terms = Array.isArray(supplied) ? supplied.filter(s => typeof s === 'string' && s.trim()) : [];
  const suggestions = terms.length ? [...new Set(terms)] : defaults;

  function showFallback() {
    model.hidden = true;
    header.querySelector('.nh-ad-fallback').removeAttribute('hidden');
  }
  model.addEventListener('error', showFallback);
  if (model.complete && !model.naturalWidth) showFallback();

  let panel = null;
  let trigger = null;
  let selected = -1;
  let draft = '';
  let toastTimer;

  function notify(text) {
    clearTimeout(toastTimer);
    toast.textContent = text;
    toastTimer = setTimeout(() => { toast.textContent = ''; }, 2600);
  }

  function closePanel(restoreFocus = false) {
    if (!panel) return;
    const previous = trigger;
    panel.hidden = true;
    previous.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    selected = -1;
    panel = trigger = null;
    if (restoreFocus) previous.focus({ preventScroll: true });
  }

  function openPanel(next, owner) {
    if (panel !== next || owner !== trigger) closePanel();
    panel = next;
    trigger = owner;
    panel.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
  }

  function preview(isAI = false) {
    const value = input.value.trim();
    closePanel();
    input.focus({ preventScroll: true });
    if (!value) {
      notify('검색어를 입력해 주세요.');
      return;
    }
    notify((isAI ? 'AI 검색 미리보기' : '검색 미리보기') + ' · ' + value);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!composing) preview();
  });

  // 자동완성은 마우스와 방향키 모두 입력란에 초점을 유지한다.
  let composing = false;
  function suggest() {
    draft = input.value;
    selected = -1;
    input.removeAttribute('aria-activedescendant');
    const query = draft.trim().toLowerCase();
    if (!query) {
      closePanel();
      return;
    }
    const matches = suggestions.filter(term => term.toLowerCase().includes(query)).slice(0, 8);
    if (!matches.length) matches.push(draft.trim());
    const rows = matches.map((term, index) => {
      const item = document.createElement('li');
      const label = document.createElement('span');
      const bold = document.createElement('strong');
      const start = term.toLowerCase().indexOf(query);
      bold.textContent = term.slice(start, start + query.length);
      label.append(term.slice(0, start), bold, term.slice(start + query.length));
      item.id = 'nh-option-' + index;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', 'false');
      item.append(label);
      return item;
    });
    list.replaceChildren(...rows);
    openPanel(list, input);
  }

  input.addEventListener('compositionstart', () => { composing = true; });
  input.addEventListener('compositionend', () => {
    composing = false;
    suggest();
  });
  input.addEventListener('input', suggest);
  input.addEventListener('click', () => {
    if (input.value && panel !== keyboard) suggest();
  });
  input.addEventListener('keydown', event => {
    if (event.isComposing || composing || event.keyCode === 229) return;
    if (!['ArrowDown', 'ArrowUp'].includes(event.key) || !input.value.trim()) return;
    event.preventDefault();
    if (panel !== list) suggest();
    const options = list.children;
    const step = event.key === 'ArrowDown' ? 1 : -1;
    if (selected >= 0) options[selected].setAttribute('aria-selected', 'false');
    selected = (selected + step + options.length + 1) % (options.length + 1);
    if (selected === options.length) {
      selected = -1;
      input.value = draft;
      input.removeAttribute('aria-activedescendant');
    } else {
      const option = options[selected];
      option.setAttribute('aria-selected', 'true');
      input.setAttribute('aria-activedescendant', option.id);
      input.value = option.textContent;
    }
  });
  list.addEventListener('mousedown', event => event.preventDefault());
  list.addEventListener('click', event => {
    const item = event.target.closest('[role="option"]');
    if (!item) return;
    input.value = item.textContent;
    preview();
  });

  // 두벌식 자판에서 마지막 음절의 초성·중성·종성을 조합한다.
  const initials = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const vowels = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
  const finals = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
  const pairs = {
    'ㅗㅏ': 'ㅘ', 'ㅗㅐ': 'ㅙ', 'ㅗㅣ': 'ㅚ', 'ㅜㅓ': 'ㅝ', 'ㅜㅔ': 'ㅞ', 'ㅜㅣ': 'ㅟ', 'ㅡㅣ': 'ㅢ',
    'ㄱㅅ': 'ㄳ', 'ㄴㅈ': 'ㄵ', 'ㄴㅎ': 'ㄶ', 'ㄹㄱ': 'ㄺ', 'ㄹㅁ': 'ㄻ', 'ㄹㅂ': 'ㄼ',
    'ㄹㅅ': 'ㄽ', 'ㄹㅌ': 'ㄾ', 'ㄹㅍ': 'ㄿ', 'ㄹㅎ': 'ㅀ', 'ㅂㅅ': 'ㅄ'
  };

  function syllable(initial, vowel, last = 0) {
    return String.fromCharCode(0xac00 + (initial * 21 + vowel) * 28 + last);
  }

  function joinKey(text, key) {
    if (!text || !/[ㄱ-ㅎㅏ-ㅣ]/.test(key)) return text + key;
    const prev = text.slice(-1);
    const head = text.slice(0, -1);
    const vowel = vowels.indexOf(key);
    if (initials.includes(prev) && vowel >= 0) return head + syllable(initials.indexOf(prev), vowel);
    const code = prev.charCodeAt(0) - 0xac00;
    if (code < 0 || code >= 11172) return text + key;

    const first = Math.floor(code / 588);
    const middle = Math.floor(code / 28) % 21;
    const last = code % 28;
    if (vowel >= 0 && last) {
      const split = Object.keys(pairs).find(k => pairs[k] === finals[last]);
      const tail = split ? finals.indexOf(split[0]) : 0;
      const next = initials.indexOf(split ? split[1] : finals[last]);
      return head + syllable(first, middle, tail) + syllable(next, vowel);
    }
    if (vowel >= 0) {
      const merged = pairs[vowels[middle] + key];
      return merged ? head + syllable(first, vowels.indexOf(merged)) : text + key;
    }
    const index = finals.indexOf(last ? pairs[finals[last] + key] : key);
    return index > 0 ? head + syllable(first, middle, index) : text + key;
  }

  const rows = {
    ko: ['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', 'ㅋㅌㅊㅍㅠㅜㅡ'],
    en: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']
  };
  let language = 'ko';
  let shift = false;

  function drawKeyboard() {
    const letters = rows[language].map(line => shift ? line.toUpperCase() : line);
    if (shift && language === 'ko') letters[0] = 'ㅃㅉㄸㄲㅆㅛㅕㅑㅒㅖ';
    const keys = [
      [...'1234567890', 'erase'], [...letters[0]], [...letters[1]],
      ['shift', ...letters[2]], ['language', 'space', 'search', 'close']
    ];
    const captions = {
      shift: 'Shift', language: language === 'ko' ? '영문' : '한글', space: '띄어쓰기',
      erase: '지우기', search: '검색', close: '닫기'
    };
    keyboard.replaceChildren(...keys.map(line => {
      const row = document.createElement('div');
      row.className = 'nh-key-row';
      line.forEach(key => {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.key = key;
        button.textContent = captions[key] || key;
        if (key === 'shift') button.setAttribute('aria-pressed', String(shift));
        row.append(button);
      });
      return row;
    }));
  }

  keyboard.addEventListener('mousedown', event => event.preventDefault());
  keyboard.addEventListener('click', event => {
    const key = event.target.dataset.key;
    if (!key) return;
    input.focus({ preventScroll: true });
    if (key === 'close') return closePanel();
    if (key === 'search') return preview();
    if (key === 'language' || key === 'shift') {
      if (key === 'language') language = language === 'ko' ? 'en' : 'ko';
      shift = key === 'shift' && !shift;
      return drawKeyboard();
    }
    const start = input.selectionStart;
    const end = input.selectionEnd;
    const before = input.value.slice(0, start);
    const after = input.value.slice(end);
    const left = key === 'erase'
      ? (start === end ? [...before].slice(0, -1).join('') : before)
      : joinKey(before, key === 'space' ? ' ' : key);
    if (left.length + after.length <= input.maxLength) {
      input.value = left + after;
      input.setSelectionRange(left.length, left.length);
    }
    if (shift) {
      shift = false;
      drawKeyboard();
    }
  });

  header.querySelectorAll('button[aria-controls]').forEach(button => {
    const target = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => {
      if (trigger === button) return closePanel();
      if (target === menu) menu.classList.toggle('nh-top-menu', button.classList.contains('nh-tool'));
      if (target === ai && input.value.trim()) return preview(true);
      if (target === keyboard) {
        input.focus({ preventScroll: true });
        drawKeyboard();
      }
      openPanel(target, button);
    });
  });

  ai.addEventListener('click', event => {
    const prompt = event.target.closest('button');
    if (!prompt) return;
    input.value = prompt.textContent;
    preview(true);
  });
  menu.querySelector('.nh-close').addEventListener('click', () => closePanel(true));
  header.addEventListener('click', event => {
    const service = event.target.closest('[data-preview]');
    if (!service) return;
    closePanel();
    notify(service.dataset.preview + ' 미리보기');
  });

  function dismiss(event) {
    if (!panel || panel.contains(event.target) || trigger.contains(event.target)) return;
    if (event.target === input && panel === keyboard) return;
    closePanel();
  }
  document.addEventListener('pointerdown', dismiss);
  document.addEventListener('focusin', dismiss);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !panel || event.isComposing || composing) return;
    event.preventDefault();
    if (panel === list) input.value = draft;
    closePanel(true);
  });
})();
