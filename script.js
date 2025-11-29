document.addEventListener('DOMContentLoaded', function() {
    // ===== MESSAGE FILTERING FUNCTIONALITY =====
    const filterButtons = document.querySelectorAll('.filter-menu button');
    const messages = document.querySelectorAll('.message-box');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;

            messages.forEach(message => {
                const messageTags = message.querySelectorAll('.tag');
                const tagsArray = Array.from(messageTags).map(tag => tag.classList[1].toLowerCase());

                if (filter === 'all') {
                    message.style.display = 'block';
                } else if (tagsArray.includes(filter.toLowerCase())) {
                    message.style.display = 'block';
                } else {
                    message.style.display = 'none';
                }
            });
        });
    });

    // ===== SMOOTH SCROLL FOR MENU BUTTONS =====
    const menuButtons = document.querySelectorAll('.menu p');
    const sectionIds = ['home', 'letter-section', 'music-section', 'picture-section']; // update if your sections have IDs

    menuButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const targetId = sectionIds[index];
            const targetEl = document.getElementById(targetId);
            if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // ===== MUSIC PLAYER FUNCTIONALITY =====
    const audio = new Audio();
    const playPauseBtn = document.querySelector('.play-pause');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const progressBar = document.querySelector('.progress-bar');
    const progress = document.querySelector('.progress');
    const currentTimeEl = document.querySelector('.current');
    const durationEl = document.querySelector('.duration');
    const albumArt = document.querySelector('.album-art');
    const playlistItems = document.querySelectorAll('.playlist-item');
    const songTitle = document.querySelector('.song-title');
    const songArtist = document.querySelector('.song-artist');
    const volumeSlider = document.querySelector('.volume-slider');
    const volumeProgress = document.querySelector('.volume-progress');

    const playlist = [
        { title: "Kalapastangan", artist: "By fitterkarma", src: "Kalapastangan.mp3", duration: "0:41", cover: "download (8).jpg" },
        { title: "Pag-ibig ng Ikaw at Ako", artist: "Earl Agustin", src: "Pag-ibig ng Ikaw at Ako.mp3", duration: "0:51", cover: "download (9).jpg" },
        { title: "Pahina", artist: "Cup of Joe", src: "multo.mp3", duration: "0:57", cover: "download (10).jpg" }
    ];

    let isPlaying = false;
    let currentSongIndex = 0;

    function loadSong(index) {
        const song = playlist[index];
        audio.src = song.src;
        songTitle.textContent = song.title;
        songArtist.textContent = song.artist;
        durationEl.textContent = song.duration;
        albumArt.querySelector('img').src = song.cover;

        playlistItems.forEach(item => item.classList.remove('active'));
        playlistItems[index].classList.add('active');

        progress.style.width = '0%';
        currentTimeEl.textContent = '0:00';

        if (isPlaying) audio.play();
    }

    function playSong() { 
        isPlaying = true; 
        playPauseBtn.innerHTML = '⏸'; 
        albumArt.classList.add('playing'); 
        audio.play(); 
    }

    function pauseSong() { 
        isPlaying = false; 
        playPauseBtn.innerHTML = '▶'; 
        albumArt.classList.remove('playing'); 
        audio.pause(); 
    }

    function prevSong() { 
        currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length; 
        loadSong(currentSongIndex); 
        if (isPlaying) playSong(); 
    }

    function nextSong() { 
        currentSongIndex = (currentSongIndex + 1) % playlist.length; 
        loadSong(currentSongIndex); 
        if (isPlaying) playSong(); 
    }

    function updateProgress(e) {
        const { duration, currentTime } = e.srcElement;
        const progressPercent = (currentTime / duration) * 100;
        progress.style.width = `${progressPercent}%`;
        const minutes = Math.floor(currentTime / 60);
        const seconds = Math.floor(currentTime % 60);
        currentTimeEl.textContent = `${minutes}:${seconds.toString().padStart(2,'0')}`;
    }

    function setProgress(e) { 
        audio.currentTime = (e.offsetX / this.clientWidth) * audio.duration; 
    }

    function setVolume(e) { 
        const volume = e.offsetX / this.clientWidth; 
        audio.volume = volume; 
        volumeProgress.style.width = `${volume*100}%`; 
    }

    playPauseBtn.addEventListener('click', () => { isPlaying ? pauseSong() : playSong(); });
    prevBtn.addEventListener('click', prevSong);
    nextBtn.addEventListener('click', nextSong);
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', nextSong);
    progressBar.addEventListener('click', setProgress);
    volumeSlider.addEventListener('click', setVolume);

    playlistItems.forEach((item,index) => {
        item.addEventListener('click', () => { currentSongIndex = index; loadSong(currentSongIndex); playSong(); });
    });

    loadSong(0);
});
