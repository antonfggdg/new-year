const snow = document.querySelector('.snow');

for (let i = 0; i < 40; i++) {
  const flake = document.createElement('span');

  flake.style.left = Math.random() * 100 + '%';
  flake.style.animationDuration = 5 + Math.random() * 5 + 's';
  flake.style.opacity = Math.random();

  snow.appendChild(flake);
}
