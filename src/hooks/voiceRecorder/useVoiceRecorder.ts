import { useRef, useState } from "react";

export function useVoiceRecorder() {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);

  async function start() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);

    chunksRef.current = [];
    recorder.ondataavailable = (e) => chunksRef.current.push(e.data);

    recorder.start();
    mediaRecorderRef.current = recorder;
    setIsRecording(true);
  }

  async function stop(): Promise<File> {
    return new Promise((resolve) => {
      const recorder = mediaRecorderRef.current;
      if (!recorder) return;

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/wav" });
        const file = new File([blob], "speech.wav", { type: "audio/wav" });
        setIsRecording(false);
        resolve(file);
      };

      recorder.stop();
    });
  }

  return { start, stop, isRecording };
}
