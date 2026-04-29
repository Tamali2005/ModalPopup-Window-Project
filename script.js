  // ── OPEN MODAL ──
  function openModal(id) {
    const overlay = document.getElementById('overlay-' + id);
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    // Trigger progress bar for alert
    if (id === 'alert') {
      setTimeout(() => {
        document.getElementById('alert-progress').style.width = '72%';
      }, 100);
    }
  }

  // ── CLOSE MODAL ──
  function closeModal(id) {
    const overlay = document.getElementById('overlay-' + id);
    const modal = document.getElementById('modal-' + id);
    // Closing animation
    modal.style.transform = 'scale(0.92) translateY(20px)';
    modal.style.opacity = '0';
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.classList.remove('active');
      modal.style.transform = '';
      modal.style.opacity = '';
      overlay.style.opacity = '';
      document.body.style.overflow = '';
      // Reset progress
      if (id === 'alert') {
        document.getElementById('alert-progress').style.width = '0%';
      }
    }, 380);
  }

  // ── OVERLAY CLICK (close on backdrop) ──
  function handleOverlayClick(e, id) {
    if (e.target === document.getElementById('overlay-' + id)) {
      closeModal(id);
    }
  }

  // ── ESC KEY CLOSE ──
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.overlay.active').forEach(o => {
        const id = o.id.replace('overlay-', '');
        closeModal(id);
      });
    }
  });

  // ── GALLERY LOGIC ──
  const galleryItems = [
    { emoji: '🌸', label: 'Cherry Blossoms — Spring Collection' },
    { emoji: '🌊', label: 'Ocean Waves — Coastal Series' },
    { emoji: '🏔️', label: 'Mountain Peak — Alpine Journey' },
    { emoji: '🌅', label: 'Golden Sunset — Evening Light' },
    { emoji: '🌿', label: 'Forest Path — Nature Walk' },
    { emoji: '🌌', label: 'Night Sky — Milky Way' },
  ];
  let currentGallery = 0;

  function selectGallery(i) {
    currentGallery = i;
    const preview = document.getElementById('galleryPreview');
    preview.style.transform = 'scale(0.92)';
    preview.style.opacity = '0';
    setTimeout(() => {
      preview.textContent = galleryItems[i].emoji;
      document.getElementById('galleryLabel').textContent = galleryItems[i].label;
      document.getElementById('galleryCounter').textContent = `${i + 1} / ${galleryItems.length}`;
      preview.style.transform = '';
      preview.style.opacity = '';
    }, 180);
    document.querySelectorAll('.gallery-thumb').forEach((t, idx) => {
      t.classList.toggle('active', idx === i);
    });
  }

  function galleryNav(dir) {
    currentGallery = (currentGallery + dir + galleryItems.length) % galleryItems.length;
    selectGallery(currentGallery);
  }

  // ── SUBMIT HANDLER ──
  function handleSubmit(id) {
    closeModal(id);
    const messages = {
      contact: { icon: '📬', title: 'Message Sent!', text: 'We\'ll get back to you soon.' },
      alert: { icon: '✅', title: 'Session Extended!', text: 'You have 30 more minutes.' },
      signup: { icon: '🎉', title: 'Account Created!', text: 'Welcome aboard!' },
      confirm: { icon: '🗑️', title: 'Project Deleted', text: 'The project has been removed.' },
      gallery: { icon: '🖼️', title: 'Download Started!', text: 'Your image is being saved.' },
      cookie: { icon: '🍪', title: 'Preferences Saved!', text: 'Your cookie settings are updated.' },
    };
    if (messages[id]) {
      setTimeout(() => showToast(messages[id].icon, messages[id].title, messages[id].text), 400);
    }
  }

  // ── TOAST NOTIFICATION ──
  function showToast(icon, title, subtitle) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-icon">${icon}</span><div class="toast-text"><strong>${title}</strong><span>${subtitle}</span></div>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = 'toastOut 0.35s ease forwards';
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }

  // ── SCROLL REVEAL ──
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => observer.observe(el));