const query = new URLSearchParams(location.search);
const to = query.get('to') || 'my favorite human';
const note = query.get('message') || 'You mean more to me than you probably know. I hope today is kind to you. 💖';
const from = query.get('from');
const vibe = query.get('vibe') || 'love';
document.body.dataset.vibe = vibe;
document.querySelector('#to').textContent = `For ${to},`;
document.querySelector('#noteText').textContent = note;
document.querySelector('#from').textContent = from ? `— ${from} ♥` : '♥';
document.querySelector('#copyButton').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    document.querySelector('#copyStatus').textContent = 'Link copied! Send it to your favorite person 💖';
  } catch {
    document.querySelector('#copyStatus').textContent = 'Copy the link from the address bar and send it! 💌';
  }
});

const rain = document.querySelector('#heartRain');
function burst() {
  for (let i = 0; i < 22; i += 1) {
    const heart = document.createElement('span');
    heart.textContent = ['♥', '✦', '💖', '✨'][i % 4];
    heart.style.left = `${25 + Math.random() * 50}%`;
    heart.style.setProperty('--x', `${(Math.random() - .5) * 420}px`);
    heart.style.setProperty('--r', `${(Math.random() - .5) * 240}deg`);
    heart.style.animationDelay = `${Math.random() * .18}s`;
    rain.appendChild(heart);
    setTimeout(() => heart.remove(), 1300);
  }
}
document.querySelector('#heartButton').addEventListener('click', burst);
document.querySelectorAll('[data-reaction]').forEach((button) => button.addEventListener('click', () => {
  button.classList.add('picked');
  document.querySelector('#copyStatus').textContent = `${button.dataset.reaction} reaction received — cute.`;
  burst();
}));
