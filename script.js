// basic interactions: like, comment modal, share copy, follow, save
document.addEventListener('DOMContentLoaded', () => {
  const likeBtn = document.querySelector('.like-btn');
  const likesCountEl = document.querySelector('.likes-count');
  const commentBtn = document.querySelector('.comment-btn');
  const shareBtn = document.querySelector('.share-btn');
  const saveBtn = document.querySelector('.save-btn');
  const followBtn = document.querySelector('.follow');
  const modal = document.getElementById('commentModal');
  const closeModal = document.getElementById('closeModal');
  const sendComment = document.getElementById('sendComment');
  const commentText = document.getElementById('commentText');

  // like toggle
  likeBtn.addEventListener('click', () => {
    const liked = likeBtn.classList.toggle('liked');
    likeBtn.setAttribute('aria-pressed', liked ? 'true' : 'false');

    // simple count change
    let current = Number(likesCountEl.textContent);
    likesCountEl.textContent = liked ? (current + 1) : (current - 1);

    // small pop animation
    likeBtn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 220 });
  });

  // comment modal
  commentBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
  });
  closeModal.addEventListener('click', () => {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  });

  // share -> copy current page url (demo)
  shareBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      shareBtn.animate([{opacity:1},{opacity:0.4},{opacity:1}],{duration:300});
      alert('Link copied to clipboard (demo).');
    } catch (err) {
      alert('Unable to copy link. Use browser address bar.');
    }
  });

  // save/bookmark toggle
  saveBtn.addEventListener('click', () => {
    saveBtn.classList.toggle('saved');
    saveBtn.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-6px)' }, { transform: 'translateY(0)' }], { duration: 220 });
  });

  // follow button
  followBtn.addEventListener('click', () => {
    const followed = followBtn.classList.toggle('following');
    followBtn.textContent = followed ? 'Following' : 'Follow';
    followBtn.style.background = followed ? 'linear-gradient(90deg,#0ea5e9,#7c3aed)' : 'transparent';
    followBtn.style.color = followed ? '#fff' : '#fff';
  });

  // add comment
  sendComment.addEventListener('click', () => {
    const v = commentText.value.trim();
    if (!v) return;
    const list = modal.querySelector('.comments-list');
    const p = document.createElement('p');
    p.innerHTML = `<strong>You</strong> ${escapeHtml(v)}`;
    list.appendChild(p);
    commentText.value = '';
    // auto scroll
    list.scrollTop = list.scrollHeight;
  });

  // helper to escape
  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  }
});
