import { useState, useEffect, useRef, useCallback } from 'react';
import './Metronome.css';

export function Metronome() {
  const [bpm, setBpm] = useState(120);
  const [isPlaying, setIsPlaying] = useState(false);
  const [beatCount, setCurrentBeat] = useState(0);
  const [beatsPerMeasure, setBeatsPerMeasure] = useState(4);
  const [bpmInput, setBpmInput] = useState('120');
  const timerRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const beatCountRef = useRef(0);
  const bpmRef = useRef(120);
  const bpmChangeTimerRef = useRef<number | null>(null);

  const playClick = useCallback((isAccent: boolean) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }

    const ctx = audioContextRef.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    // Higher pitch for accented beat (first beat of measure)
    oscillator.frequency.value = isAccent ? 1000 : 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.5, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.1);
  }, []);

  const tick = useCallback(() => {
    beatCountRef.current = (beatCountRef.current + 1) % beatsPerMeasure;
    const isAccent = beatCountRef.current === 0;
    setCurrentBeat(beatCountRef.current);
    playClick(isAccent);
  }, [beatsPerMeasure, playClick]);

  useEffect(() => {
    if (isPlaying) {
      const interval = 60000 / bpmRef.current;
      beatCountRef.current = -1;
      tick();
      timerRef.current = window.setInterval(tick, interval);

      return () => {
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
        requestAnimationFrame(() => {
          setCurrentBeat(0);
        });
      };
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      beatCountRef.current = 0;
      requestAnimationFrame(() => {
        setCurrentBeat(0);
      });
    }
  }, [isPlaying, tick]);

  useEffect(() => {
    if (isPlaying) {
      if (bpmChangeTimerRef.current) {
        clearTimeout(bpmChangeTimerRef.current);
      }
      
      bpmChangeTimerRef.current = window.setTimeout(() => {
        bpmRef.current = bpm;
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
        timerRef.current = window.setInterval(tick, 60000 / bpmRef.current);
        bpmChangeTimerRef.current = null;
      }, 500);
    } else {
      bpmRef.current = bpm;
    }
    
    return () => {
      if (bpmChangeTimerRef.current) {
        clearTimeout(bpmChangeTimerRef.current);
      }
    };
  }, [bpm, isPlaying, tick]);

  const handleBpmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(300, Math.max(30, parseInt(e.target.value) || 60));
    setBpm(value);
    setBpmInput(String(value));
  };

  const handleBpmInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBpmInput(e.target.value);
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value >= 30 && value <= 300) {
      setBpm(value);
    }
  };

  const handleBpmInputBlur = () => {
    const value = Math.min(300, Math.max(30, parseInt(bpmInput) || 120));
    setBpm(value);
    setBpmInput(String(value));
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleTapTempo = () => {
    const now = Date.now();
    const tapTempoData = (window as unknown as { __tapTempoData?: { times: number[] } }).__tapTempoData || { times: [] };
    
    tapTempoData.times = tapTempoData.times.filter((t: number) => now - t < 2000);
    tapTempoData.times.push(now);
    (window as unknown as { __tapTempoData: { times: number[] } }).__tapTempoData = tapTempoData;

    if (tapTempoData.times.length >= 2) {
      const intervals: number[] = [];
      for (let i = 1; i < tapTempoData.times.length; i++) {
        intervals.push(tapTempoData.times[i] - tapTempoData.times[i - 1]);
      }
      const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const newBpm = Math.round(60000 / avgInterval);
      if (newBpm >= 30 && newBpm <= 300) {
        setBpm(newBpm);
      }
    }
  };

  return (
    <div className="metronome">
      <div className="metronome__container">
        <h1 className="metronome__title">Метроном</h1>
        
        <div className="metronome__display">
          <div className="metronome__bpm">
            <span className="metronome__bpm-value">{bpm}</span>
            <span className="metronome__bpm-label">BPM</span>
          </div>
          
          <div className="metronome__beats">
            {Array.from({ length: beatsPerMeasure }).map((_, index) => (
              <div
                key={index}
                className={`metronome__beat ${beatCount === index && isPlaying ? 'metronome__beat--active' : ''}`}
              />
            ))}
          </div>
        </div>

        <div className="metronome__controls">
          <div className="metronome__control-group">
            <label className="metronome__label">Темп</label>
            <div className="metronome__bpm-controls">
              <button 
                className="metronome__btn metronome__btn--tempo"
                onClick={() => {
                  const newBpm = Math.max(30, bpm - 1);
                  setBpm(newBpm);
                  setBpmInput(String(newBpm));
                }}
                aria-label="Уменьшить темп"
              >
                −
              </button>
              <input
                type="range"
                min="30"
                max="300"
                value={bpm}
                onChange={handleBpmChange}
                className="metronome__slider"
              />
              <button 
                className="metronome__btn metronome__btn--tempo"
                onClick={() => {
                  const newBpm = Math.min(300, bpm + 1);
                  setBpm(newBpm);
                  setBpmInput(String(newBpm));
                }}
                aria-label="Увеличить темп"
              >
                +
              </button>
            </div>
            <div className="metronome__bpm-input-group">
              <input
                type="text"
                value={bpmInput}
                onChange={handleBpmInputChange}
                onBlur={handleBpmInputBlur}
                className="metronome__bpm-input"
                aria-label="Введите темп"
              />
              <span className="metronome__bpm-input-label">BPM</span>
            </div>
          </div>

          <div className="metronome__control-group">
            <label className="metronome__label">Размер</label>
            <div className="metronome__time-signature">
              {[1, 2, 3, 4, 6].map((beats) => (
                <button
                  key={beats}
                  className={`metronome__btn metronome__btn--signature ${
                    beatsPerMeasure === beats ? 'metronome__btn--active' : ''
                  }`}
                  onClick={() => setBeatsPerMeasure(beats)}
                >
                  {beats}/4
                </button>
              ))}
            </div>
          </div>

          <div className="metronome__control-group">
            <button
              className="metronome__btn metronome__btn--tap"
              onClick={handleTapTempo}
            >
              Tap Tempo
            </button>
          </div>
        </div>

        <button
          className={`metronome__btn metronome__btn--play ${
            isPlaying ? 'metronome__btn--playing' : ''
          }`}
          onClick={togglePlay}
        >
          {isPlaying ? (
            <>
              <span className="metronome__icon">⏹</span>
              <span>Стоп</span>
            </>
          ) : (
            <>
              <span className="metronome__icon">▶</span>
              <span>Старт</span>
            </>
          )}
        </button>

        <a href="/" className="metronome__back">
          ← На главную
        </a>
      </div>
    </div>
  );
}
