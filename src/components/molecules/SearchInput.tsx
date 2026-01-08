import { type ChangeEvent } from "react";
import { Input } from "../atoms/Input";
import {
  MagnifyingGlassIcon,
  MicrophoneIcon,
  StopIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useI18n } from "../../hooks/i18n/useI18n";
import { useSpeechToText } from "../../hooks/ai/useSpeechToText";
import { useVoiceRecorder } from "../../hooks/voiceRecorder/useVoiceRecorder";
import { Button } from "../atoms/Button";
import { Loader } from "../atoms/Loader";

interface SearchInputProps {
  search: string;
  setSearch: (value: string) => void;
}

export const SearchInput = ({ search, setSearch }: SearchInputProps) => {
  const { t } = useI18n();

  const { speechToText, loading } = useSpeechToText();
  const recorder = useVoiceRecorder();

  const handleClear = () => {
    setSearch("");
  };

  const handleVoiceClick = async () => {
    if (!recorder.isRecording) {
      await recorder.start();
    } else {
      const file = await recorder.stop();
      const result = await speechToText(file);
      if (result) {
        setSearch(result.join(" "));
      }
    }
  };

  return (
    <div className="w-full relative">
      <Input
        placeholder={t("common.search")}
        value={search}
        className="pr-10"
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setSearch(e.target.value)
        }
      />

      <div className="absolute top-1 right-2 z-1000 flex items-center gap-1">
        {search && (
          <Button variant="ghost" onClick={handleClear}>
            <XMarkIcon className="w-6 h-6 hover:text-accent" />
          </Button>
        )}

        <Button
          variant="ghost"
          onClick={handleVoiceClick}
          disabled={loading}
          className="p-1"
        >
          {loading ? (
            <Loader variant="sm" />
          ) : recorder.isRecording ? (
            <StopIcon className="size-6 text-red-500 animate-pulse" />
          ) : (
            <MicrophoneIcon className="size-6 hover:text-accent" />
          )}
        </Button>

        {!search && <MagnifyingGlassIcon className="size-6 opacity-50" />}
      </div>
    </div>
  );
};
