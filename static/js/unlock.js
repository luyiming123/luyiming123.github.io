import { openSealedPost } from './post-lock.js';

const form = document.querySelector('#post-lock');
const input = form.querySelector('input');
const button = form.querySelector('button');
const status = form.querySelector('p');

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!crypto.subtle) {
    status.textContent = '请使用支持 Web Crypto 的浏览器通过 HTTPS 打开本文。';
    return;
  }
  if (button.disabled) return;
  button.disabled = true;
  status.textContent = '正在解锁…';
  try {
    const { html } = await openSealedPost(input.value, form.dataset.sealed);
    const content = document.createElement('div');
    content.className = 'post-content md-content';
    content.innerHTML = html;
    input.value = '';
    form.replaceWith(content);
    document.dispatchEvent(new Event('post-unlocked'));
  } catch {
    status.textContent = '密码错误或文章已损坏，请重试。';
    button.disabled = false;
    input.select();
  }
});
