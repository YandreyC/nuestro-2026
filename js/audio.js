/* =========================================================
   MOTOR DE AUDIO DESDE YOUTUBE (IFrame Player API)
   Reproduce la canción configurada en segundo plano tras la primera
   interacción del usuario ("Toca para empezar →").
   ========================================================= */

const YouTubeAudio = (() => {
  let player = null;
  let localPlayer = null;
  let isReady = false;
  let isPlaying = false;
  let wantsPlay = false;
  let hasError = false;
  let isLoading = false;
  const isFileProtocol = window.location.protocol === "file:";
  let listeners = [];

  function notify() {
    listeners.forEach((cb) => cb({ isPlaying, isReady, hasError, isLoading, isFileProtocol }));
  }

  function onChange(cb) {
    listeners.push(cb);
    cb({ isPlaying, isReady, hasError, isLoading, isFileProtocol });
  }

  function init() {
    if (isFileProtocol) {
      hasError = true;
      notify();
      return;
    }

    if (WRAPPED_CONFIG.song.audioFile) {
      createLocalPlayer();
      return;
    }

    if (window.YT && window.YT.Player) {
      createPlayer();
      return;
    }

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === "function") prevCallback();
      createPlayer();
    };

    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    tag.onerror = () => {
      hasError = true;
      notify();
    };
    document.head.appendChild(tag);
  }

  function createLocalPlayer() {
    localPlayer = new Audio();
    localPlayer.loop = true;
    localPlayer.preload = "none";
    localPlayer.src = WRAPPED_CONFIG.song.audioFile;
    localPlayer.volume = Math.min(1, Math.max(0, (Number(WRAPPED_CONFIG.song.volume) || 70) / 100));

    localPlayer.addEventListener("canplaythrough", () => {
      isReady = true;
      isLoading = false;
      hasError = false;
      if (wantsPlay && !isPlaying) safePlay();
      notify();
    });
    localPlayer.addEventListener("playing", () => {
      isPlaying = true;
      isLoading = false;
      hasError = false;
      notify();
    });
    localPlayer.addEventListener("pause", () => {
      isPlaying = false;
      notify();
    });
    localPlayer.addEventListener("ended", () => {
      isPlaying = false;
      notify();
    });
    localPlayer.addEventListener("error", () => {
      hasError = true;
      isReady = false;
      isLoading = false;
      isPlaying = false;
      notify();
    });
  }

  function createPlayer() {
    const vars = {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      loop: 1,
      playlist: WRAPPED_CONFIG.song.youtubeId,
      modestbranding: 1,
      playsinline: 1,
      rel: 0,
      start: WRAPPED_CONFIG.song.startSeconds || 0
    };

    // Solo enviar origin si se abre desde http/https (GitHub Pages o servidor local)
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      vars.origin = window.location.origin;
    }

    try {
      player = new YT.Player("ytPlayer", {
        height: "200",
        width: "200",
        videoId: WRAPPED_CONFIG.song.youtubeId,
        playerVars: vars,
        events: {
          onReady: () => {
            isReady = true;
            try {
              player.setVolume(WRAPPED_CONFIG.song.volume ?? 70);
            } catch (_) {}
            if (wantsPlay) {
              safePlay();
            }
            notify();
          },
          onStateChange: (ev) => {
            if (ev.data === YT.PlayerState.PLAYING) {
              isPlaying = true;
              hasError = false;
            } else if (ev.data === YT.PlayerState.PAUSED || ev.data === YT.PlayerState.ENDED) {
              isPlaying = false;
            }
            notify();
          },
          onError: () => {
            hasError = true;
            isPlaying = false;
            notify();
          }
        }
      });
    } catch (_) {
      hasError = true;
      notify();
    }
  }

  function safePlay() {
    wantsPlay = true;
    if (WRAPPED_CONFIG.song.audioFile) {
      if (!localPlayer) return false;
      try {
        localPlayer.volume = (WRAPPED_CONFIG.song.volume ?? 70) / 100;
        isLoading = true;
        notify();
        const playPromise = localPlayer.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            hasError = true;
            isLoading = false;
            notify();
          });
        }
        return true;
      } catch (_) {
        hasError = true;
        isLoading = false;
        notify();
        return false;
      }
    }
    if (!isReady || !player) return false;
    try {
      player.unMute();
      player.setVolume(WRAPPED_CONFIG.song.volume ?? 70);
      player.playVideo();
      return true;
    } catch (_) {
      hasError = true;
      notify();
      return false;
    }
  }

  function pause() {
    wantsPlay = false;
    if (WRAPPED_CONFIG.song.audioFile) {
      if (localPlayer) localPlayer.pause();
      isPlaying = false;
      notify();
      return;
    }
    if (!isReady || !player) return;
    try {
      player.pauseVideo();
    } catch (_) {}
    isPlaying = false;
    notify();
  }

  function toggle() {
    if (hasError) {
      return { ok: false, reason: isFileProtocol ? "file-protocol" : "error" };
    }
    if (isPlaying) {
      pause();
      return { ok: true, state: "paused" };
    }
    safePlay();
    return { ok: true, state: isReady ? "playing" : "loading" };
  }

  return {
    init,
    play: safePlay,
    pause,
    toggle,
    onChange,
    getState: () => ({ isPlaying, isReady, hasError, isLoading, isFileProtocol })
  };
})();
