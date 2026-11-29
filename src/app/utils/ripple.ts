import type {MouseEvent} from 'react';

export function triggerButtonRipple(event: MouseEvent<HTMLElement>) {
  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();
  const diameter = Math.max(rect.width, rect.height) * 2;
  const ripple = document.createElement('span');

  ripple.className = 'rp';
  ripple.style.width = `${diameter}px`;
  ripple.style.height = `${diameter}px`;
  ripple.style.left = `${event.clientX - rect.left - diameter / 2}px`;
  ripple.style.top = `${event.clientY - rect.top - diameter / 2}px`;

  button.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 600);
}
