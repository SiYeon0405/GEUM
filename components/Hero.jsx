'use client';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
export default function Hero() {
  const player = useRef(null),
    enabled = useRef(true),
    [playing, setPlaying] = useState(true);
  useEffect(() => {
    const video = player.current,
      media = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = true;
    function update() {
      if (visible && enabled.current && !document.hidden && !document.querySelector('#popup')?.open)
        video.play().catch(() => setPlaying(false));
      else {
        video.pause();
        setPlaying(false);
      }
    }
    function motion() {
      enabled.current = !media.matches;
      update();
    }
    motion();
    const watcher = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      update();
    });
    watcher.observe(video);
    media.addEventListener('change', motion);
    document.addEventListener('geum:dialog', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      watcher.disconnect();
      media.removeEventListener('change', motion);
      document.removeEventListener('geum:dialog', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);
  function toggle() {
    const v = player.current;
    enabled.current = v.paused;
    if (v.paused) v.play().catch(() => setPlaying(false));
    else v.pause();
  }
  return (
    <section id="hero" aria-label="금산의 산과 계곡">
      <video
        id="mountain"
        muted
        ref={player}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        loop
        playsInline
        preload="auto"
        poster="/assets/poster.webp"
        aria-label="대둔산 낙조대에 흐르는 안개와 신음산 자락 신안사 전경"
        src="/assets/mountain.mp4"
      ></video>
      <div className="hero-copy">
        <h1>
          <em>From</em> Geumsan
        </h1>
        <p>금산의 사계절을 한 잔에 우립니다.</p>
      </div>
      <button
        type="button"
        onClick={() =>
          document
            .getElementById('collection')
            .scrollIntoView({
              behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
            })
        }
        className="discover"
        aria-label="아래에서 차 컬렉션 보기"
      >
        Tea Collection
        <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2v19m-7-7 7 7 7-7" />
        </svg>
      </button>

      <button
        type="button"
        onClick={toggle}
        className="iconbtn"
        id="autoplay"
        aria-label={playing ? '영상 일시 정지' : '영상 재생'}
      >
        <Icon name={playing ? 'pause' : 'play'} />
      </button>
    </section>
  );
}
