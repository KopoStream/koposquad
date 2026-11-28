"use client";

import { useEffect, useState } from "react";

export default function CookieConsent() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [external, setExternal] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("koposquad-consent");

      if (saved) {
        const settings = JSON.parse(saved);
        setExternal(settings.external === true);
        setAnalytics(settings.analytics === true);
      } else {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }

    setReady(true);
  }, []);

  function saveSettings(external: boolean, analytics: boolean) {
    const settings = {
      necessary: true,
      external,
      analytics,
    };

    localStorage.setItem(
      "koposquad-consent",
      JSON.stringify(settings)
    );

    setExternal(external);
    setAnalytics(analytics);
    setOpen(false);
    setCustomize(false);

    window.dispatchEvent(
      new Event("koposquad-consent-changed")
    );
  }

  if (!ready) return null;

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => {
            setCustomize(true);
            setOpen(true);
          }}
          className="fixed bottom-5 left-5 z-[9990] rounded-xl border border-purple-500/40 bg-zinc-950 px-4 py-3 text-xs font-bold text-purple-300 shadow-xl transition hover:bg-purple-950"
        >
          Evästeasetukset
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-purple-500/40 bg-gradient-to-br from-zinc-950 via-[#100919] to-zinc-950 p-6 shadow-[0_0_70px_rgba(168,85,247,0.25)] sm:p-9"
          >
            <img
              src="/images/ks-logo.png.png"
              alt="KOPOSQUAD"
              className="mb-5 h-16 w-16 object-contain"
            />

            <p className="text-xs font-black uppercase tracking-[0.3em] text-purple-400">
              KOPOSQUAD • Yksityisyys
            </p>

            <h2
              id="cookie-title"
              className="mt-3 text-3xl font-black text-white"
            >
              Evästeasetukset
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-400">
              Haluamme kunnioittaa yksityisyyttäsi.
              Voit itse päättää, sallitko valinnaisen
              analytiikan ja ulkopuoliset sisältöpalvelut.
              Välttämättömät toiminnot ovat aina käytössä.
            </p>

            {customize && (
              <div className="mt-6 space-y-3">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <strong>Välttämättömät</strong>
                    <span className="text-xs font-bold text-purple-400">
                      Aina käytössä
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-gray-400">
                    Sivuston toiminta ja asetusten muistaminen.
                  </p>
                </div>

                <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div>
                    <strong>Analytiikka</strong>
                    <p className="mt-2 text-sm text-gray-400">
                      Sivuston käytön tilastointi, mikäli käytössä.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={analytics}
                    onChange={(e) => setAnalytics(e.target.checked)}
                    className="h-5 w-5 accent-purple-600"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div>
                    <strong>Ulkopuolinen sisältö</strong>
                    <p className="mt-2 text-sm text-gray-400">
                      Esimerkiksi Twitch-soitin ja chat.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={external}
                    onChange={(e) => setExternal(e.target.checked)}
                    className="h-5 w-5 accent-purple-600"
                  />
                </label>
              </div>
            )}

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <button
                onClick={() => saveSettings(true, true)}
                className="rounded-xl bg-purple-600 px-5 py-3 font-bold text-white transition hover:bg-purple-500"
              >
                Hyväksy kaikki
              </button>

              <button
                onClick={() => saveSettings(false, false)}
                className="rounded-xl bg-purple-600 px-5 py-3 font-bold text-white transition hover:bg-purple-500"
              >
                Hylkää tarpeettomat
              </button>

              <button
                onClick={() =>
                  customize
                    ? saveSettings(external, analytics)
                    : setCustomize(true)
                }
                className="rounded-xl border border-purple-500/40 px-5 py-3 font-bold text-purple-300 transition hover:bg-purple-500/10 sm:col-span-2"
              >
                {customize
                  ? "Tallenna asetukset"
                  : "Mukauta asetuksia"}
              </button>
            </div>

            <a
              href="/tietosuoja"
              className="mt-5 block text-center text-xs text-gray-400 underline hover:text-purple-300"
            >
              Lue tietosuojaseloste
            </a>
          </div>
        </div>
      )}
    </>
  );
}