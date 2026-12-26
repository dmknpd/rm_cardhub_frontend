import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  CheckIcon,
  ClipboardDocumentIcon,
} from "@heroicons/react/24/outline";
import { useAuth } from "../../hooks/auth/useAuth";

const credentials = [
  { label: "email", value: "user@mail.com" },
  { label: "password", value: "1234" },
];

const findOpenDialog = () =>
  [...document.querySelectorAll<HTMLDialogElement>("dialog[open]")].at(-1) ??
  document.body;

export const TestCredentials = () => {
  const { accessToken, isAuthLoading } = useAuth();
  const isGuest = !isAuthLoading && !accessToken;

  const [container, setContainer] = useState<HTMLElement>(findOpenDialog);
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (label: string, value: string) =>
    navigator.clipboard.writeText(value).then(() => {
      setCopied(label);
      setTimeout(() => setCopied((c) => (c === label ? null : c)), 1500);
    }).catch(() => {});


  useEffect(() => {
    if (!isGuest) return;

    const observer = new MutationObserver(() => setContainer(findOpenDialog()));
    observer.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["open"],
    });
    return () => observer.disconnect();
  }, [isGuest]);

  if (!isGuest) return null;

  return createPortal(
    <div className="fixed bottom-4 right-4 z-50 rounded-md border border-gray-700 bg-gray-800 p-3 text-sm text-white shadow-xl light:bg-neutral-100 light:border-neutral-300 light:text-black">
      <p className="mb-1 font-semibold">Test Credentials</p>
      {credentials.map(({ label, value }) => (
        <div key={label} className="flex items-center gap-2">
          <span>
            <span className="text-gray-400 light:text-black/50">{label}: </span>
            <span className="font-medium">{value}</span>
          </span>
          <button
            type="button"
            aria-label={`Copy ${label}`}
            onClick={() => copy(label, value)}
            className="cursor-pointer rounded p-1 text-gray-400 transition-colors hover:bg-white/10 hover:text-turquoise-400 light:text-black/50 light:hover:bg-neutral-300 light:hover:text-turquoise-600"
          >
            {copied === label ? (
              <CheckIcon className="h-4 w-4" />
            ) : (
              <ClipboardDocumentIcon className="h-4 w-4" />
            )}
          </button>
        </div>
      ))}
    </div>,
    container,
  );
};