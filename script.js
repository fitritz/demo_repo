const btn = document.getElementById('btn');
const message = document.getElementById('message');

const messages = [
  'You clicked the button!',
  'Nice, another click!',
  'Keep going...',
  'You are awesome!',
];

let count = 0;

btn.addEventListener('click', () => {
  message.textContent = messages[count % messages.length];
  count++;
});
