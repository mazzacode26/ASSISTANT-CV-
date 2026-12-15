import { useCallback, useEffect, useRef, useState } from "react";
import type { Language } from "../data/arthurProfile";

export type JarvisConnectionState = "idle" | "connecting" | "connected" | "error";

export interface TranscriptEntry {
  id: string;
  role: "user" | "jarvis";
  text: string;
}

interface UseJarvisLiveOptions {
  language: Language;
  onFocusSection?: (section: string, highlightId: string | null) => void;
}

function float32ToBase64Pcm16(float32: Float32Array): string {
  const int16 = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i++) {
    const clamped = Math.max(-1, Math.min(1, float32[i]));
    int16[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
  }
  const bytes = new Uint8Array(int16.buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64Pcm16ToFloat32(base64: string): Float32Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const int16 = new Int16Array(bytes.buffer);
  const float32 = new Float32Array(int16.length);
  for (let i = 0; i < int16.length; i++) {
    float32[i] = int16[i] / 32768;
  }
  return float32;
}

const GREETING_PROMPT_BY_LANG: Record<Language, string> = {
  en: "Briefly introduce yourself as Jarvis, Arthur Lambeau's executive voice advocate, and invite the visitor to ask about his SaaS sales track record or September 2026 apprenticeship.",
  fr: "Présente-toi brièvement comme Jarvis, le représentant vocal d'Arthur Lambeau, et invite le visiteur à te poser ses questions sur son parcours SaaS ou son alternance de septembre 2026.",
  es: "Preséntate brevemente como Jarvis, el representante de voz de Arthur Lambeau, e invita al visitante a preguntar sobre su trayectoria SaaS o su alternancia de septiembre de 2026.",
};

export function useJarvisLive({ language, onFocusSection }: UseJarvisLiveOptions) {
  const [status, setStatus] = useState<JarvisConnectionState>("idle");
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [micAvailable, setMicAvailable] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [transcripts, setTranscripts] = useState<TranscriptEntry[]>([]);
  const [audioLevel, setAudioLevel] = useState(0);

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const inputAnalyserRef = useRef<AnalyserNode | null>(null);
  const outputAnalyserRef = useRef<AnalyserNode | null>(null);
  const nextStartTimeRef = useRef(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const rafRef = useRef<number | null>(null);

  const isMutedRef = useRef(isMuted);
  const languageRef = useRef(language);
  const onFocusRef = useRef(onFocusSection);
  const pendingPromptRef = useRef<string | null>(null);
  const activeTurnRef = useRef<{ user: string | null; jarvis: string | null }>({
    user: null,
    jarvis: null,
  });

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    languageRef.current = language;
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: "language", language }));
    }
  }, [language]);

  useEffect(() => {
    onFocusRef.current = onFocusSection;
  }, [onFocusSection]);

  const appendTranscriptDelta = useCallback((role: "user" | "jarvis", delta: string) => {
    if (!delta) return;
    setTranscripts((prev) => {
      const currentId = activeTurnRef.current[role];
      if (currentId) {
        return prev.map((entry) =>
          entry.id === currentId
            ? {
                ...entry,
                text:
                  entry.text.endsWith(" ") || delta.startsWith(" ") || /^[.,!?;:]/.test(delta)
                    ? `${entry.text}${delta}`
                    : `${entry.text} ${delta}`,
              }
            : entry
        );
      }
      const newId = `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      activeTurnRef.current[role] = newId;
      // Starting a new speaker turn closes the opposite speaker's active turn bubble
      activeTurnRef.current[role === "user" ? "jarvis" : "user"] = null;
      return [...prev.slice(-14), { id: newId, role, text: delta.trimStart() }];
    });
  }, []);

  const stopPlayback = useCallback(() => {
    for (const src of activeSourcesRef.current) {
      try {
        src.stop();
        src.disconnect();
      } catch {
        // Ignore already stopped sources
      }
    }
    activeSourcesRef.current.clear();
    if (outputCtxRef.current) {
      nextStartTimeRef.current = outputCtxRef.current.currentTime;
    } else {
      nextStartTimeRef.current = 0;
    }
    setIsSpeaking(false);
  }, []);

  const cleanupAudioAndSocket = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    stopPlayback();

    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // Ignore
      }
      processorRef.current = null;
    }
    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.disconnect();
      } catch {
        // Ignore
      }
      sourceNodeRef.current = null;
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
    if (inputCtxRef.current) {
      inputCtxRef.current.close().catch(() => {});
      inputCtxRef.current = null;
    }
    if (outputCtxRef.current) {
      outputCtxRef.current.close().catch(() => {});
      outputCtxRef.current = null;
    }
    inputAnalyserRef.current = null;
    outputAnalyserRef.current = null;

    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // Ignore
      }
      wsRef.current = null;
    }
    setAudioLevel(0);
    setIsSpeaking(false);
  }, [stopPlayback]);

  const scheduleAudioChunk = useCallback((base64Data: string) => {
    const ctx = outputCtxRef.current;
    const analyser = outputAnalyserRef.current;
    if (!ctx || !analyser) return;

    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const float32 = base64Pcm16ToFloat32(base64Data);
    const buffer = ctx.createBuffer(1, float32.length, 24000);
    buffer.getChannelData(0).set(float32);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(analyser);

    const now = ctx.currentTime;
    const startTime = Math.max(now + 0.02, nextStartTimeRef.current);
    nextStartTimeRef.current = startTime + buffer.duration;

    activeSourcesRef.current.add(source);
    setIsSpeaking(true);

    source.onended = () => {
      activeSourcesRef.current.delete(source);
      if (activeSourcesRef.current.size === 0) {
        setIsSpeaking(false);
      }
    };

    source.start(startTime);
  }, []);

  const startVisualizerLoop = useCallback(() => {
    const dataArray = new Uint8Array(64);
    const tick = () => {
      let peak = 0;
      const outAnalyser = outputAnalyserRef.current;
      const inAnalyser = inputAnalyserRef.current;

      if (activeSourcesRef.current.size > 0 && outAnalyser) {
        outAnalyser.getByteFrequencyData(dataArray);
        for (let i = 0; i < dataArray.length; i++) {
          if (dataArray[i] > peak) peak = dataArray[i];
        }
      } else if (!isMutedRef.current && inAnalyser) {
        inAnalyser.getByteFrequencyData(dataArray);
        for (let i = 0; i < dataArray.length; i++) {
          if (dataArray[i] > peak) peak = dataArray[i];
        }
      }

      setAudioLevel(peak / 255);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const startSession = useCallback(
    async (initialPrompt?: string) => {
      if (status === "connecting") return;
      if (status === "connected" && wsRef.current?.readyState === WebSocket.OPEN) {
        if (initialPrompt) {
          activeTurnRef.current.jarvis = null;
          setTranscripts((prev) => [
            ...prev.slice(-14),
            { id: `user-${Date.now()}`, role: "user", text: initialPrompt },
          ]);
          wsRef.current.send(JSON.stringify({ type: "text", text: initialPrompt }));
        }
        return;
      }

      cleanupAudioAndSocket();
      setErrorMessage(null);
      setStatus("connecting");
      setIsMuted(false);
      activeTurnRef.current = { user: null, jarvis: null };
      pendingPromptRef.current =
        initialPrompt || GREETING_PROMPT_BY_LANG[languageRef.current];

      // Initialize 24kHz output AudioContext inside user gesture
      const outputCtx = new AudioContext({ sampleRate: 24000 });
      await outputCtx.resume();
      const outputAnalyser = outputCtx.createAnalyser();
      outputAnalyser.fftSize = 128;
      outputAnalyser.connect(outputCtx.destination);
      outputCtxRef.current = outputCtx;
      outputAnalyserRef.current = outputAnalyser;
      nextStartTimeRef.current = outputCtx.currentTime;

      // Attempt 16kHz microphone capture (falls back gracefully to listen+text if denied)
      try {
        const inputCtx = new AudioContext({ sampleRate: 16000 });
        await inputCtx.resume();
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
        const source = inputCtx.createMediaStreamSource(stream);
        const inputAnalyser = inputCtx.createAnalyser();
        inputAnalyser.fftSize = 128;
        const processor = inputCtx.createScriptProcessor(4096, 1, 1);

        source.connect(inputAnalyser);
        inputAnalyser.connect(processor);
        processor.connect(inputCtx.destination);

        processor.onaudioprocess = (event) => {
          if (isMutedRef.current) return;
          const ws = wsRef.current;
          if (!ws || ws.readyState !== WebSocket.OPEN) return;
          const channel = event.inputBuffer.getChannelData(0);
          const base64 = float32ToBase64Pcm16(channel);
          ws.send(JSON.stringify({ type: "audio", data: base64 }));
        };

        inputCtxRef.current = inputCtx;
        streamRef.current = stream;
        sourceNodeRef.current = source;
        inputAnalyserRef.current = inputAnalyser;
        processorRef.current = processor;
        setMicAvailable(true);
      } catch {
        setMicAvailable(false);
        setIsMuted(true);
      }

      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      const ws = new WebSocket(
        `${protocol}//${window.location.host}/api/live?lang=${languageRef.current}`
      );
      wsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data) as {
            type: string;
            data?: string;
            text?: string;
            message?: string;
            section?: string;
            highlightId?: string | null;
          };

          if (msg.type === "ready") {
            setStatus("connected");
            startVisualizerLoop();
            if (pendingPromptRef.current) {
              const promptToSend = pendingPromptRef.current;
              pendingPromptRef.current = null;
              if (initialPrompt) {
                setTranscripts((prev) => [
                  ...prev.slice(-14),
                  { id: `user-${Date.now()}`, role: "user", text: promptToSend },
                ]);
              }
              ws.send(JSON.stringify({ type: "text", text: promptToSend }));
            }
          } else if (msg.type === "audio" && msg.data) {
            scheduleAudioChunk(msg.data);
          } else if (msg.type === "input_transcript" && msg.text) {
            appendTranscriptDelta("user", msg.text);
          } else if (msg.type === "output_transcript" && msg.text) {
            appendTranscriptDelta("jarvis", msg.text);
          } else if (msg.type === "interrupted") {
            stopPlayback();
            activeTurnRef.current.jarvis = null;
          } else if (msg.type === "turn_complete") {
            activeTurnRef.current.jarvis = null;
            activeTurnRef.current.user = null;
          } else if (msg.type === "ui_focus" && msg.section) {
            onFocusRef.current?.(msg.section, msg.highlightId ?? null);
          } else if (msg.type === "error") {
            setErrorMessage(msg.message || "Voice connection error.");
            setStatus("error");
            cleanupAudioAndSocket();
          } else if (msg.type === "closed") {
            setStatus((prev) => (prev === "error" ? "error" : "idle"));
            cleanupAudioAndSocket();
          }
        } catch {
          // Ignore invalid JSON frames
        }
      };

      ws.onerror = () => {
        setErrorMessage("Unable to establish live audio WebSocket connection.");
        setStatus("error");
        cleanupAudioAndSocket();
      };

      ws.onclose = () => {
        setStatus((prev) => (prev === "error" ? "error" : "idle"));
        cleanupAudioAndSocket();
      };
    },
    [
      appendTranscriptDelta,
      cleanupAudioAndSocket,
      scheduleAudioChunk,
      startVisualizerLoop,
      status,
      stopPlayback,
    ]
  );

  const endSession = useCallback(() => {
    cleanupAudioAndSocket();
    setStatus("idle");
  }, [cleanupAudioAndSocket]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const sendTextPrompt = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      if (status !== "connected" || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
        void startSession(trimmed);
        return;
      }
      activeTurnRef.current.jarvis = null;
      activeTurnRef.current.user = null;
      setTranscripts((prev) => [
        ...prev.slice(-14),
        { id: `user-${Date.now()}`, role: "user", text: trimmed },
      ]);
      wsRef.current.send(JSON.stringify({ type: "text", text: trimmed }));
    },
    [startSession, status]
  );

  useEffect(() => {
    return () => {
      cleanupAudioAndSocket();
    };
  }, [cleanupAudioAndSocket]);

  return {
    status,
    isMuted,
    isSpeaking,
    micAvailable,
    errorMessage,
    transcripts,
    audioLevel,
    startSession,
    endSession,
    toggleMute,
    sendTextPrompt,
  };
}
