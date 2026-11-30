if (allowGameWindow()) {
const detail = document.getElementById('detail');
function showMiniature(id, view) {
  const img = document.getElementById(view);
  const sprite = miniatureSource(id, view);
  img.onerror = () => { img.hidden = true; };
  img.hidden = !sprite;
  if (sprite) img.src = sprite;
}
document.querySelectorAll('[data-id]').forEach(button => {
  button.onclick = () => {
    const { id, name } = button.dataset;
    document.getElementById('name').textContent = name;
    document.getElementById('big').src = 'art/big/'+id+'.webp';
    showMiniature(id, 'front');
    showMiniature(id, 'back');
    detail.showModal();
  };
});
document.getElementById('close').onclick = () => detail.close();
}
