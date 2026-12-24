import { openSealedPost } from './post-lock.js';

const form = document.querySelector('#post-lock');
const input = form.querySelector('input');
const button = form.querySelector('button');
const status = form.querySelector('p');

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!crypto.subtle) {
    status.textContent = 'Open this post over HTTPS in a browser that supports Web Crypto.';
    return;
  }
  if (button.disabled) return;
  button.disabled = true;
  status.textContent = 'Unlocking…';
  try {
    const { html } = await openSealedPost(input.value, form.dataset.sealed);
    const content = document.createElement('div');
    content.className = 'post-content md-content';
    content.innerHTML = html;
    input.value = '';
    form.replaceWith(content);
    document.dispatchEvent(new Event('post-unlocked'));
  } catch {
    status.textContent = 'Incorrect password or damaged post. Please try again.';
    button.disabled = false;
    input.select();
  }
});
