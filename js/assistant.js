/**
 * Portfolio assistant: chat widget that answers visitors' questions about Eman.
 * The backend lives in assistant-api/. Set its address in index.html with
 * data-endpoint on this script tag; until then the live site shows quick links
 * instead of the chat.
 */
(function () {
  'use strict';

  const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname);
  const endpoint = isLocal
    ? 'http://localhost:3000/api/chat'
    : document.currentScript.dataset.endpoint;

  const MAX_HISTORY = 11; // the API accepts 20; odd, so it starts with a question
  const LINKS = {
    'case-study': ['Case study', '#case-study'],
    experience: ['Experience', '#experience'],
    projects: ['Projects', '#lookup'],
    demos: ['Demos', '#demo-projects'],
    education: ['Education', '#education'],
    skills: ['Skills', '#skills'],
    awards: ['Awards', '#awards'],
    cv: ['Open CV', 'https://drive.google.com/file/d/1TwQKyfEgCSyCbzYb8K5OKDoEayCsa38l/view?usp=sharing'],
    email: ['Email Eman', 'mailto:emanshehta2001@gmail.com'],
    linkedin: ['LinkedIn', 'https://www.linkedin.com/in/eman-shehta-443894219/'],
    github: ['GitHub', 'https://github.com/EmanShehta']
  };
  const SUGGESTIONS = [
    "What is Eman's strongest experience?",
    'Tell me about the duplicate charges fix',
    'Is Eman available for remote work?'
  ];

  const root = document.createElement('div');
  root.className = 'assistant';
  root.innerHTML = `
    <button type="button" class="assistant-launcher" aria-expanded="false" aria-controls="assistant-panel">
      <i class="fas fa-comment-dots" aria-hidden="true"></i><span>Ask about Eman</span>
    </button>
    <section class="assistant-panel" id="assistant-panel" role="dialog" aria-label="Ask about Eman" hidden>
      <header class="assistant-header">
        <strong>Ask about Eman</strong>
        <button type="button" class="assistant-close" aria-label="Close chat"><i class="fas fa-times" aria-hidden="true"></i></button>
      </header>
      <div class="assistant-log" role="log" aria-live="polite" tabindex="0" aria-label="Conversation"></div>
      <form class="assistant-form">
        <input type="text" maxlength="1000" autocomplete="off" dir="auto" placeholder="Type your question" aria-label="Your question">
        <button type="submit" aria-label="Send"><i class="fas fa-paper-plane" aria-hidden="true"></i></button>
      </form>
      <p class="assistant-note">AI answers can be wrong. Please don't share sensitive information.</p>
    </section>`;
  document.body.appendChild(root);

  const launcher = root.querySelector('.assistant-launcher');
  const panel = root.querySelector('.assistant-panel');
  const log = root.querySelector('.assistant-log');
  const form = root.querySelector('form');
  const input = form.querySelector('input');
  const sendButton = form.querySelector('button');
  const closeButton = root.querySelector('.assistant-close');
  const history = [];
  let busy = false;

  function setOpen(open) {
    panel.hidden = !open;
    launcher.hidden = open;
    launcher.setAttribute('aria-expanded', String(open));
    (!open ? launcher : endpoint ? input : closeButton).focus();
  }
  launcher.addEventListener('click', () => setOpen(true));
  closeButton.addEventListener('click', () => setOpen(false));
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });

  // Model output is only ever set as text, never as HTML.
  function addMessage(role, text) {
    const el = document.createElement('div');
    el.className = `assistant-msg assistant-msg-${role}`;
    el.dir = 'auto';
    el.textContent = text;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }

  function addLinks(ids) {
    const row = document.createElement('div');
    row.className = 'assistant-chips';
    ids.filter(id => Object.hasOwn(LINKS, id)).forEach(id => {
      const [label, href] = LINKS[id];
      const a = document.createElement('a');
      a.textContent = label;
      a.href = href;
      if (href.startsWith('https:')) {
        a.target = '_blank';
        a.rel = 'noopener';
      } else if (href.startsWith('#')) {
        // On small screens the panel covers the page, so close it first.
        a.addEventListener('click', () => { if (window.innerWidth <= 576) setOpen(false); });
      }
      row.appendChild(a);
    });
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
  }

  async function ask(question) {
    if (busy) return;
    busy = true;
    sendButton.disabled = true;
    root.querySelector('.assistant-suggestions')?.remove();
    addMessage('user', question);
    const bubble = addMessage('assistant', 'Thinking…');
    bubble.classList.add('is-pending');

    let answer = '';
    let finished = false;
    const links = new Set();
    const handle = event => {
      if (event.type === 'text') {
        answer += event.text;
        bubble.classList.remove('is-pending');
        bubble.textContent = answer;
        log.scrollTop = log.scrollHeight;
      } else if (event.type === 'status' && !answer) {
        bubble.textContent = event.text;
      } else if (event.type === 'links') {
        event.links.forEach(id => links.add(id));
      } else if (event.type === 'done') {
        finished = true;
      } else if (event.type === 'error') {
        throw new UserError(event.text);
      }
    };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          messages: [...history, { role: 'user', content: question }].slice(-MAX_HISTORY)
        })
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new UserError(body.error);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop();
        lines.filter(Boolean).forEach(line => handle(JSON.parse(line)));
      }
      if (!finished) throw new UserError('The answer was cut off. Please try again.');

      history.push({ role: 'user', content: question }, { role: 'assistant', content: answer.slice(0, 6000) });
      if (links.size) addLinks([...links]);
    } catch (error) {
      const text = (error instanceof UserError && error.message) ||
        'The assistant is unavailable right now. You can email Eman instead.';
      if (!answer) bubble.remove();
      addMessage('error', text);
      addLinks(['email']);
    } finally {
      busy = false;
      sendButton.disabled = false;
    }
  }

  class UserError extends Error {}

  form.addEventListener('submit', e => {
    e.preventDefault();
    const question = input.value.trim();
    if (!question || busy) return;
    input.value = '';
    ask(question);
  });

  if (!endpoint) {
    panel.classList.add('is-links');
    form.hidden = true;
    root.querySelector('.assistant-note').hidden = true;
    addMessage('assistant', 'Hi! The AI chat is coming soon. Until then, here is where to learn more about Eman or get in touch.');
    addLinks(['cv', 'experience', 'projects', 'skills', 'email', 'linkedin']);
    return;
  }

  addMessage('assistant', "Hi! I'm an AI assistant. Ask me about Eman's experience, projects or skills, in English or Arabic.");
  const suggestions = document.createElement('div');
  suggestions.className = 'assistant-chips assistant-suggestions';
  SUGGESTIONS.forEach(text => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    button.addEventListener('click', () => { input.focus(); ask(text); });
    suggestions.appendChild(button);
  });
  log.appendChild(suggestions);
})();
