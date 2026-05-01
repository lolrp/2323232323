const preloader = document.querySelector('#preloader');

window.addEventListener('load', () => {
  setTimeout(() => {
    if (preloader) preloader.classList.add('hidden');
  }, 650);
});

const cursor = document.querySelector('#customCursor');

if (cursor) {
  window.addEventListener('mousemove', event => {
    cursor.style.left = event.clientX + 'px';
    cursor.style.top = event.clientY + 'px';
  });

  document.querySelectorAll('a, button, .track, input, textarea').forEach(element => {
    element.addEventListener('mouseenter', () => cursor.classList.add('big'));
    element.addEventListener('mouseleave', () => cursor.classList.remove('big'));
  });
}

const menuBtn = document.querySelector('#menuBtn');
const closeMenu = document.querySelector('#closeMenu');
const mobileMenu = document.querySelector('#mobileMenu');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => mobileMenu.classList.add('open'));
}

if (closeMenu && mobileMenu) {
  closeMenu.addEventListener('click', () => mobileMenu.classList.remove('open'));
}

document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

const themeBtn = document.querySelector('#themeBtn');

if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('light');
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light');

    if (document.body.classList.contains('light')) {
      localStorage.setItem('theme', 'light');
    } else {
      localStorage.setItem('theme', 'dark');
    }
  });
}

const revealItems = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.15 });

revealItems.forEach(item => observer.observe(item));

const playBtn = document.querySelector('#playBtn');
const progress = document.querySelector('#progress');
const seekBar = document.querySelector('#seekBar');
const statusText = document.querySelector('#playerStatus');
const currentTrack = document.querySelector('#currentTrack');
const audioPlayer = document.querySelector('#audioPlayer');
const currentTimeText = document.querySelector('#currentTime');
const durationTimeText = document.querySelector('#durationTime');
const volumeControl = document.querySelector('#volumeControl');
const prevTrack = document.querySelector('#prevTrack');
const nextTrack = document.querySelector('#nextTrack');
const coverImage = document.querySelector('#coverImage');
const visualizer = document.querySelector('#visualizer');

const tracks = Array.from(document.querySelectorAll('.track[data-src]'));
let activeTrackIndex = 0;

if (playBtn && audioPlayer) {
  playBtn.addEventListener('click', () => {
    if (audioPlayer.paused) {
      audioPlayer.play();
    } else {
      audioPlayer.pause();
    }
  });

  tracks.forEach((track, index) => {
    track.addEventListener('click', () => {
      setTrack(index, true);
    });
  });

  if (prevTrack) {
    prevTrack.addEventListener('click', () => {
      const index = (activeTrackIndex - 1 + tracks.length) % tracks.length;
      setTrack(index, true);
    });
  }

  if (nextTrack) {
    nextTrack.addEventListener('click', () => {
      const index = (activeTrackIndex + 1) % tracks.length;
      setTrack(index, true);
    });
  }

  audioPlayer.addEventListener('play', () => {
    playBtn.textContent = '⏸';
    statusText.textContent = 'сейчас играет';
    if (visualizer) visualizer.classList.add('playing');
  });

  audioPlayer.addEventListener('pause', () => {
    playBtn.textContent = '▶';
    statusText.textContent = 'на паузе';
    if (visualizer) visualizer.classList.remove('playing');
  });

  audioPlayer.addEventListener('loadedmetadata', () => {
    durationTimeText.textContent = formatTime(audioPlayer.duration);
  });

  audioPlayer.addEventListener('timeupdate', () => {
    if (!audioPlayer.duration) return;

    const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    progress.style.width = percent + '%';
    currentTimeText.textContent = formatTime(audioPlayer.currentTime);
  });

  audioPlayer.addEventListener('ended', () => {
    const nextIndex = (activeTrackIndex + 1) % tracks.length;
    setTrack(nextIndex, true);
  });

  if (seekBar) {
    seekBar.addEventListener('click', event => {
      if (!audioPlayer.duration) return;

      const rect = seekBar.getBoundingClientRect();
      const clickPosition = event.clientX - rect.left;
      audioPlayer.currentTime = (clickPosition / rect.width) * audioPlayer.duration;
    });
  }

  if (volumeControl) {
    volumeControl.addEventListener('input', () => {
      audioPlayer.volume = volumeControl.value;
    });
  }
}

function setTrack(index, playAfterChange) {
  const track = tracks[index];
  if (!track) return;

  const src = track.dataset.src;
  if (!src) return;

  activeTrackIndex = index;
  currentTrack.textContent = track.dataset.title;

  tracks.forEach(item => item.classList.remove('active-track'));
  track.classList.add('active-track');

  if (coverImage && track.dataset.cover) {
    coverImage.src = track.dataset.cover;
  }

  if (!audioPlayer.src.includes(src)) {
    audioPlayer.src = src;
    audioPlayer.load();
  }

  if (playAfterChange) {
    audioPlayer.play();
  }
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';

  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');

  return `${minutes}:${secs}`;
}

const modal = document.querySelector('#modal');
const modalImg = document.querySelector('#modalImg');
const modalClose = document.querySelector('#modalClose');

document.querySelectorAll('.gallery-img').forEach(img => {
  img.addEventListener('click', () => {
    modalImg.src = img.src;
    modal.classList.add('open');
  });
});

if (modalClose) {
  modalClose.addEventListener('click', () => modal.classList.remove('open'));
}

if (modal) {
  modal.addEventListener('click', event => {
    if (event.target === modal) {
      modal.classList.remove('open');
    }
  });
}

const form = document.querySelector('#contactForm');
const formMsg = document.querySelector('#formMsg');

if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.classList.add('form-sent');
    formMsg.hidden = false;
    form.reset();

    setTimeout(() => {
      form.classList.remove('form-sent');
    }, 500);
  });
}