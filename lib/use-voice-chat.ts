'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  cleanForSpeech,
  getRecognitionCtor,
  pickVoice,
  splitSentences,
  VOICE_LANGUAGES,
  type SpeechRecognitionLike,
} from './voice';

export type VoiceState = 'idle' | 'listening' | 'thinking' | 'speaking';

const MAX_SILENT_TURNS = 2;
// Browsers end a non-continuous recognition after ~1s of quiet and the bot would start
// answering mid-thought. Instead we keep listening and only submit after this much silence.
const END_OF_SPEECH_MS = 1300;

// A 0.1s silent clip. Playing it inside the tap that starts the call unlocks audio playback on iOS and Chrome.
const SILENT_WAV = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';

export function useVoiceChat(onUtterance: (text: string) => Promise<string | null>, lang: string) {
  const [supported, setSupported] = useState(false);
  const [active, setActive] = useState(false);
  const [state, setState] = useState<VoiceState>('idle');
  const [interim, setInterim] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [dictating, setDictating] = useState(false);

  const langRef = useRef(lang);
  langRef.current = lang;
  const activeRef = useRef(false);
  const turnRef = useRef(0);
  const silentTurns = useRef(0);
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const dictRef = useRef<SpeechRecognitionLike | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const ttsFailures = useRef(0);
  const onUtteranceRef = useRef(onUtterance);
  onUtteranceRef.current = onUtterance;

  useEffect(() => {
    setSupported(Boolean(getRecognitionCtor()) && 'speechSynthesis' in window);
    // Voices load asynchronously in Chrome; touching the list early warms it up.
    window.speechSynthesis?.getVoices();
    return () => {
      activeRef.current = false;
      recRef.current?.abort();
      dictRef.current?.abort();
      cancelSpeech();
    };
  }, []);

  // Stops whatever is being said, whether it is a neural clip or the browser's own voice.
  const cancelSpeech = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    const a = audioRef.current;
    if (a) {
      a.onended = null;
      a.onerror = null;
      a.pause();
    }
    window.speechSynthesis?.cancel();
  }, []);

  // Fallback voice: the browser's built-in speech, one sentence at a time.
  const speakWithBrowser = useCallback(
    (chunks: string[]) =>
      new Promise<void>((resolve) => {
        const synth = window.speechSynthesis;
        if (!synth || chunks.length === 0) return resolve();
        synth.cancel();
        const { voice, available, female } = pickVoice(langRef.current);
        if (!available) {
          const label = VOICE_LANGUAGES.find((l) => l.code === langRef.current)?.label ?? 'this language';
          setNotice(`No ${label} voice is installed on this device, so I'll reply in text only.`);
          return resolve();
        }
        setNotice(null);
        let i = 0;
        const next = () => {
          if (!activeRef.current || i >= chunks.length) return resolve();
          const u = new SpeechSynthesisUtterance(chunks[i++]);
          u.lang = voice?.lang ?? langRef.current;
          if (voice) u.voice = voice;
          // If the only voice found isn't a known female one, nudge the pitch up.
          u.pitch = female ? 1.05 : 1.2;
          u.rate = 1;
          // Browsers sometimes stall mid-sentence (long utterances, network voices) and never fire onend,
          // which would leave the call stuck. A watchdog moves on, and a keep-alive nudges Chrome's 15s stall.
          let done = false;
          const finish = (advance: boolean) => {
            if (done) return;
            done = true;
            clearTimeout(watchdog);
            clearInterval(keepAlive);
            if (advance) next();
            else resolve();
          };
          const watchdog = setTimeout(() => { synth.cancel(); finish(true); }, 4000 + chunks[i - 1].length * 110);
          const keepAlive = setInterval(() => { if (synth.speaking && !synth.paused) { synth.pause(); synth.resume(); } }, 10000);
          u.onend = () => finish(true);
          u.onerror = (e) => finish(e.error !== 'interrupted' && e.error !== 'canceled');
          synth.speak(u);
        };
        next();
      }),
    []
  );

  // Main voice: neural speech from /api/tts. Every sentence is requested up front and played in order,
  // so while one sentence is playing the next is already being prepared. Any failure drops to the browser voice.
  const speak = useCallback(
    async (text: string) => {
      const chunks = splitSentences(cleanForSpeech(text));
      if (chunks.length === 0) return;
      cancelSpeech();

      // Too many recent failures: don't make the caller wait on a service that is down.
      if (ttsFailures.current >= 2 || !audioRef.current) return speakWithBrowser(chunks);

      const ctrl = new AbortController();
      abortRef.current = ctrl;
      const clips = chunks.map((c) =>
        fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: c }),
          signal: ctrl.signal,
        })
          .then((r) => (r.ok ? r.blob() : Promise.reject(new Error('tts ' + r.status))))
          .catch(() => null),
      );

      setNotice(null);
      const audio = audioRef.current;
      for (let i = 0; i < chunks.length; i++) {
        const blob = await clips[i];
        if (ctrl.signal.aborted || !activeRef.current) return;
        if (!blob) {
          ttsFailures.current += 1;
          ctrl.abort();
          return speakWithBrowser(chunks.slice(i));
        }
        ttsFailures.current = 0;
        const url = URL.createObjectURL(blob);
        const played = await new Promise<boolean>((resolve) => {
          const done = (ok: boolean) => {
            clearTimeout(watchdog);
            audio.onended = null;
            audio.onerror = null;
            URL.revokeObjectURL(url);
            resolve(ok);
          };
          // If the clip never finishes (stalled decode), move on rather than freeze the call.
          const watchdog = setTimeout(() => { audio.pause(); done(true); }, 20000);
          audio.onended = () => done(true);
          audio.onerror = () => done(false);
          audio.src = url;
          audio.play().catch(() => done(false));
        });
        if (ctrl.signal.aborted || !activeRef.current) return;
        if (!played) {
          ttsFailures.current += 1;
          ctrl.abort();
          return speakWithBrowser(chunks.slice(i));
        }
      }
    },
    [cancelSpeech, speakWithBrowser]
  );

  const stop = useCallback(() => {
    activeRef.current = false;
    turnRef.current += 1;
    recRef.current?.abort();
    cancelSpeech();
    setActive(false);
    setState('idle');
    setInterim('');
  }, [cancelSpeech]);

  const listen = useCallback(() => {
    const Ctor = getRecognitionCtor();
    if (!Ctor || !activeRef.current) return;

    const turn = ++turnRef.current;
    const rec = new Ctor();
    rec.lang = langRef.current;
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    let heard = '';
    let failed = false;
    let silenceTimer: ReturnType<typeof setTimeout> | null = null;
    const clearSilenceTimer = () => {
      if (silenceTimer) clearTimeout(silenceTimer);
      silenceTimer = null;
    };

    rec.onresult = (e) => {
      let finalPart = '';
      let interimPart = '';
      for (let i = 0; i < e.results.length; i++) {
        const result = e.results[i];
        if (result.isFinal) finalPart += result[0].transcript;
        else interimPart += result[0].transcript;
      }
      heard = (finalPart + interimPart).trim();
      setInterim(heard);
      // Every new word restarts the countdown; only a real pause ends the turn.
      clearSilenceTimer();
      silenceTimer = setTimeout(() => {
        try {
          rec.stop();
        } catch {
          // already stopped
        }
      }, END_OF_SPEECH_MS);
    };

    rec.onerror = (e) => {
      clearSilenceTimer();
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        failed = true;
        setError('Microphone access is blocked. Allow it in your browser settings to talk to DevBot.');
        stop();
      } else if (e.error === 'network') {
        failed = true;
        setError('Voice recognition needs an internet connection.');
        stop();
      }
      // 'no-speech' and 'aborted' are handled in onend.
    };

    rec.onend = async () => {
      clearSilenceTimer();
      if (failed || turn !== turnRef.current || !activeRef.current) return;
      const text = heard.trim();
      setInterim('');

      if (!text) {
        silentTurns.current += 1;
        if (silentTurns.current >= MAX_SILENT_TURNS) {
          setState('idle');
          setError("I didn't hear anything. Tap the mic when you're ready.");
          return;
        }
        listen();
        return;
      }

      silentTurns.current = 0;
      setState('thinking');
      const reply = await onUtteranceRef.current(text);
      if (turn !== turnRef.current || !activeRef.current) return;

      if (reply) {
        setState('speaking');
        await speak(reply);
        if (turn !== turnRef.current || !activeRef.current) return;
      }
      listen();
    };

    recRef.current = rec;
    setState('listening');
    try {
      rec.start();
    } catch {
      // start() throws if a session is already running; the running one will report back.
    }
  }, [speak, stop]);

  const stopDictation = useCallback(() => {
    dictRef.current?.abort();
    dictRef.current = null;
    setDictating(false);
  }, []);

  // Starts the call. With a greeting, the receptionist speaks first and only then starts listening.
  const start = useCallback(
    (greeting?: string) => {
      stopDictation();
      setError(null);
      setNotice(null);
      silentTurns.current = 0;
      activeRef.current = true;
      setActive(true);
      // iOS Safari only allows speech synthesis that was unlocked by a user gesture.
      window.speechSynthesis?.speak(new SpeechSynthesisUtterance(''));
      // Same idea for the neural voice: create the audio element and play a silent clip inside this tap.
      if (!audioRef.current) audioRef.current = new Audio();
      audioRef.current.src = SILENT_WAV;
      void audioRef.current.play().catch(() => {
        audioRef.current = null; // autoplay blocked: use the browser voice instead
      });
      if (!greeting) {
        listen();
        return;
      }
      const turn = ++turnRef.current;
      setState('speaking');
      void speak(greeting).then(() => {
        // Ignore if the caller tapped to interrupt (a newer turn took over) or hung up.
        if (turn !== turnRef.current || !activeRef.current) return;
        listen();
      });
    },
    [listen, speak, stopDictation]
  );

  // Tapping the orb: interrupt the bot, finish an utterance early, or resume after silence.
  const tapOrb = useCallback(() => {
    if (!activeRef.current) return;
    if (state === 'speaking') {
      cancelSpeech();
      listen();
    } else if (state === 'listening') {
      recRef.current?.stop();
    } else if (state === 'idle') {
      silentTurns.current = 0;
      setError(null);
      listen();
    }
  }, [state, listen, cancelSpeech]);

  // One-shot dictation into the text box (no auto-send, so names and emails can be corrected).
  const toggleDictation = useCallback(
    (baseText: string, onText: (text: string) => void) => {
      if (dictRef.current) {
        dictRef.current.stop();
        return;
      }
      const Ctor = getRecognitionCtor();
      if (!Ctor) return;
      if (activeRef.current) stop();
      setError(null);

      const rec = new Ctor();
      rec.lang = langRef.current;
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      const prefix = baseText.trim() ? baseText.trim() + ' ' : '';

      rec.onresult = (e) => {
        let text = '';
        for (let i = 0; i < e.results.length; i++) text += e.results[i][0].transcript;
        onText(prefix + text.trim());
      };
      rec.onerror = (e) => {
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
          setError('Microphone access is blocked. Allow it in your browser settings.');
        }
      };
      rec.onend = () => {
        dictRef.current = null;
        setDictating(false);
      };

      dictRef.current = rec;
      setDictating(true);
      try {
        rec.start();
      } catch {
        dictRef.current = null;
        setDictating(false);
      }
    },
    [stop]
  );

  return { supported, active, state, interim, error, notice, dictating, start, stop, tapOrb, toggleDictation };
}
