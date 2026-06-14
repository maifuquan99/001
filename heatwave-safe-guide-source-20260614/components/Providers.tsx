"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { translateNodeText, translateText } from "@/data/translations";

export type Language = "ko" | "zh";

type AccessibilityState = {
  largeText: boolean;
  highContrast: boolean;
  simpleMode: boolean;
  voiceGuide: boolean;
  toggleLargeText: () => void;
  toggleHighContrast: () => void;
  toggleSimpleMode: () => void;
  toggleVoiceGuide: () => void;
};

type ToastState = {
  showToast: (message: string) => void;
};

type LanguageState = {
  language: Language;
  toggleLanguage: () => void;
  t: (message: string) => string;
};

const AccessibilityContext = createContext<AccessibilityState | null>(null);
const ToastContext = createContext<ToastState | null>(null);
const LanguageContext = createContext<LanguageState | null>(null);

function LanguageDomTranslator({ language }: { language: Language }) {
  const originalText = useRef<WeakMap<Text, string>>(new WeakMap());

  useEffect(() => {
    document.documentElement.lang = language === "ko" ? "ko" : "zh-CN";

    const shouldSkip = (node: Node) => {
      const parent = node.parentElement;
      return !parent || ["SCRIPT", "STYLE", "TEXTAREA", "INPUT"].includes(parent.tagName) || parent.closest("[data-no-translate]");
    };

    const translateTextNode = (node: Text) => {
      if (shouldSkip(node)) {
        return;
      }

      const current = node.nodeValue ?? "";
      const trimmed = current.trim();
      if (!trimmed) {
        return;
      }

      if (language === "ko") {
        const original = originalText.current.get(node);
        if (original !== undefined) {
          node.nodeValue = original;
        }
        return;
      }

      const translatedCurrent = translateNodeText(current);
      if (translatedCurrent !== current) {
        originalText.current.set(node, current);
        node.nodeValue = translatedCurrent;
        return;
      }

      const original = originalText.current.get(node);
      if (original !== undefined) {
        node.nodeValue = translateNodeText(original);
      }
    };

    const translateTree = (root: ParentNode) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode() as Text | null;

      while (node) {
        translateTextNode(node);
        node = walker.nextNode() as Text | null;
      }
    };

    translateTree(document.body);

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === "characterData") {
          translateTextNode(mutation.target as Text);
        }

        for (const node of Array.from(mutation.addedNodes)) {
          if (node.nodeType === Node.TEXT_NODE) {
            translateTextNode(node as Text);
          } else if (node.nodeType === Node.ELEMENT_NODE) {
            translateTree(node as Element);
          }
        }
      }
    });

    observer.observe(document.body, { characterData: true, childList: true, subtree: true });
    return () => observer.disconnect();
  }, [language]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [largeText, setLargeText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [simpleMode, setSimpleMode] = useState(false);
  const [voiceGuide, setVoiceGuide] = useState(false);
  const [toast, setToast] = useState("");
  const [language, setLanguage] = useState<Language>("ko");

  useEffect(() => {
    const saved = window.localStorage.getItem("heatwatch-language");
    if (saved === "ko" || saved === "zh") {
      setLanguage(saved);
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle("large-text", largeText);
    document.body.classList.toggle("high-contrast", highContrast);
    document.body.classList.toggle("simple-mode", simpleMode);
  }, [largeText, highContrast, simpleMode]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2800);
  }, []);

  const accessibility = useMemo(
    () => ({
      largeText,
      highContrast,
      simpleMode,
      voiceGuide,
      toggleLargeText: () => setLargeText((value) => !value),
      toggleHighContrast: () => setHighContrast((value) => !value),
      toggleSimpleMode: () => setSimpleMode((value) => !value),
      toggleVoiceGuide: () => setVoiceGuide((value) => !value)
    }),
    [largeText, highContrast, simpleMode, voiceGuide]
  );

  const languageValue = useMemo(
    () => ({
      language,
      toggleLanguage: () => {
        setLanguage((value) => {
          const next = value === "ko" ? "zh" : "ko";
          window.localStorage.setItem("heatwatch-language", next);
          return next;
        });
      },
      t: (message: string) => translateText(language, message)
    }),
    [language]
  );

  return (
    <AccessibilityContext.Provider value={accessibility}>
      <LanguageContext.Provider value={languageValue}>
        <ToastContext.Provider value={{ showToast }}>
          <LanguageDomTranslator language={language} />
          {children}
          {toast ? (
            <div
              aria-live="polite"
              className="fixed bottom-6 left-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 rounded-lg bg-ink px-6 py-4 text-center text-lg font-bold text-white shadow-soft"
            >
              {language === "zh" ? translateText("zh", toast) : toast}
            </div>
          ) : null}
        </ToastContext.Provider>
      </LanguageContext.Provider>
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const value = useContext(AccessibilityContext);
  if (!value) {
    throw new Error("useAccessibility must be used inside Providers");
  }
  return value;
}

export function useToast() {
  const value = useContext(ToastContext);
  if (!value) {
    throw new Error("useToast must be used inside Providers");
  }
  return value;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) {
    throw new Error("useLanguage must be used inside Providers");
  }
  return value;
}
