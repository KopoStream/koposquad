"use client";

import { useEffect, useState } from "react";
import type { ComponentProps } from "react";

export default function ConsentIframe(
  props: ComponentProps<"iframe">
) {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    function checkConsent() {
      try {
        const saved = localStorage.getItem("koposquad-consent");
        setAllowed(
          saved ? JSON.parse(saved).external === true : false
        );
      } catch {
        setAllowed(false);
      }
    }

    checkConsent();

    window.addEventListener(
      "koposquad-consent-changed",
      checkConsent
    );

    return () => {
      window.removeEventListener(
        "koposquad-consent-changed",
        checkConsent
      );
    };
  }, []);

  if (!allowed) {
    return (
      <div className="flex h-full min-h-[200px] w-full flex-col items-center justify-center bg-zinc-950 p-6 text-center">
        <p className="text-lg font-black text-purple-400">
          Ulkopuolinen sisältö
        </p>

        <p className="mt-3 max-w-sm text-sm text-gray-400">
          Salli ulkopuolinen sisältö evästeasetuksista
          nähdäksesi Twitch-lähetyksen tai chatin.
        </p>
      </div>
    );
  }

  return <iframe {...props} />;
}