// v1 packs salt (16 bytes), IV (12 bytes), and authenticated ciphertext.
const utf8 = new TextEncoder();

async function derive(password, salt) {
  const key = await crypto.subtle.importKey('raw', utf8.encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 600000 },
    key, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']
  );
}

export async function sealPost(password, post) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv }, await derive(password, salt), utf8.encode(JSON.stringify(post))
  );
  const bytes = new Uint8Array(encrypted);
  let binary = String.fromCharCode(...salt, ...iv);
  for (let i = 0; i < bytes.length; i += 8192) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  }
  return 'v1.' + btoa(binary);
}

export async function openSealedPost(password, payload) {
  if (!payload.startsWith('v1.')) throw new Error('Unknown post format');
  const bytes = Uint8Array.from(atob(payload.slice(3)), c => c.charCodeAt(0));
  const plain = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: bytes.slice(16, 28) },
    await derive(password, bytes.slice(0, 16)), bytes.subarray(28)
  );
  return JSON.parse(new TextDecoder().decode(plain));
}
