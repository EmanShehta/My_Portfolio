/**
 * "Ask about Eman" button: answers visitors' questions about Eman.
 * The answers come from js/assistant-answers.js; nothing leaves the browser.
 */
(function () {
  'use strict';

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
    'Is Eman available for remote work?',
    'ما هي خبرة إيمان؟'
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
      <p class="assistant-note">Automatic answers based on this portfolio.</p>
    </section>`;
  document.body.appendChild(root);

  const launcher = root.querySelector('.assistant-launcher');
  const panel = root.querySelector('.assistant-panel');
  const log = root.querySelector('.assistant-log');
  const form = root.querySelector('form');
  const input = form.querySelector('input');

  function setOpen(open) {
    panel.hidden = !open;
    launcher.hidden = open;
    launcher.setAttribute('aria-expanded', String(open));
    (open ? input : launcher).focus();
  }
  launcher.addEventListener('click', () => setOpen(true));
  root.querySelector('.assistant-close').addEventListener('click', () => setOpen(false));
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });

  // Messages are only ever set as text, never as HTML.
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
    if (!ids.length) return;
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

  function ask(question) {
    root.querySelector('.assistant-suggestions')?.remove();
    addMessage('user', question);
    const answer = window.assistantAnswer(question);
    addMessage('assistant', answer.text);
    addLinks(answer.links);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = '';
    ask(question);
  });

  addMessage('assistant', "Hi! Ask me about Eman's experience, projects or skills, in English or Arabic.");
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
