const form = document.querySelector('#noteForm');
const recipient = document.querySelector('#recipient');
const message = document.querySelector('#message');
const sender = document.querySelector('#sender');
const counter = document.querySelector('#counter');

document.querySelectorAll('.vibe').forEach((button) => {
  button.addEventListener('click', () => {
    document.body.dataset.vibe = button.dataset.vibe;
    document.querySelectorAll('.vibe').forEach((item) => item.classList.toggle('active', item === button));
  });
});

document.querySelectorAll('.prompt').forEach((button) => {
  button.addEventListener('click', () => {
    message.value = button.dataset.message;
    message.focus();
    counter.textContent = `${message.value.length} / 1000 characters`;
  });
});

message.addEventListener('input', () => { counter.textContent = `${message.value.length} / 1000 characters`; });

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = recipient.value.trim() || 'my favorite human';
  const note = message.value.trim() || 'You mean more to me than you probably know. I hope today is kind to you. 💖';
  const from = sender.value.trim();
  const text = `For ${name} 💌\n\n${note}${from ? `\n\n— ${from}` : ''}`;
  const vibe = document.body.dataset.vibe || 'love';
  const url = `note.html?to=${encodeURIComponent(name)}&message=${encodeURIComponent(note)}&from=${encodeURIComponent(from)}&vibe=${encodeURIComponent(vibe)}`;
  navigator.clipboard?.writeText(`${text}\n\n${location.origin === 'null' ? '' : location.origin}${location.pathname.replace('letter.html', url)}`);
  location.href = url;
});
