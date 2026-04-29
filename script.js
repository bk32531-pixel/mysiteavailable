const yesBtn = document.getElementById('yes');
const noBtn = document.getElementById('no');
let scale = 1;

noBtn.addEventListener('click', () => {
  scale += 0.3;
  yesBtn.style.transform = `scale(${scale})`;
  if (scale >= 10) {
    document.body.innerHTML = "<h1 style='color:white;text-shadow:2px 2px 8px #ff69b4;font-size:4em;'>Biliyordum! 💞</h1>";
  }
});

yesBtn.addEventListener('click', () => {
  document.body.innerHTML = "<h1 style='color:white;text-shadow:2px 2px 8px #ff69b4;font-size:4em;'>Ben de seni seviyorum! 💕</h1>";
});