"use client";

import { useEffect, useRef, useState } from "react";

export default function DestinationHub() {
  const [naming, setNaming] = useState(false);
  const [name, setName] = useState("");
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (naming) nameInputRef.current?.focus({ preventScroll: true });
  }, [naming]);

  function beginGame(event) {
    const banner = event.currentTarget.closest("#second-banner");
    banner.dataset.nycNaming = "true";
    banner.dispatchEvent(new CustomEvent("smq:nyc-new-game"));
    setNaming(true);
  }

  function submitName(event) {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) return;
    const banner = event.currentTarget.closest("#second-banner");
    banner.dispatchEvent(new CustomEvent("smq:nyc-player-created", { detail: { name: trimmed } }));
    delete banner.dataset.nycNaming;
    setNaming(false);
  }

  return (
    <div id="mall-seq1">
      {/* DESTINATIONS............................................................................................... */}

      <div className="mall-zone" id="zone-coney">
        <a href="#zone-coney" className="mall-zone-label" data-lieu="coney">
          Coney Island
        </a>
      </div>

      <div className="mall-zone" id="zone-mall">
        <a href="#zone-mall" className="mall-zone-label" data-lieu="mall">
          SMQ Mall
        </a>
      </div>

      <div className="mall-zone" id="zone-casino">
        <a href="#zone-casino" className="mall-zone-label" data-lieu="casino">
          SMQ Casino
        </a>
      </div>

      {/* LIGHT EFFECTS........................................................................................................ */}

      <div className="effet-lumiere-coney"></div>
      <div className="effet-lumiere-mall"></div>
      <div className="effet-lumiere-casino"></div>

      {/* PLAYER INFORMATION......................................................................................... */}

      <div id="mall-gauche">
        <div id="mall-logo-zone">
          <div id="mall-logo"></div>

          <div id="mall-titre">
            <div id="mall-bienvenue">Welcome to</div>
            <div id="mall-nom">New York City</div>
          </div>
        </div>

        <div id="mall-retraites-zone">
          <div id="mall-retraites-label">Joueur</div>

          <div id="mall-carousel">
            <div id="mall-retraite-actif">
              <div id="mall-current-nom"></div>
              <div id="mall-current-argent"></div>
            </div>
          </div>

          <button type="button" id="nyc-new-game" hidden onClick={beginGame}>
            <span className="nyc-new-game-label">Nouvelle partie</span>
          </button>
        </div>
      </div>

      {naming && (
        <div className="employee-game-entry nyc-name-entry">
          <div className="employee-game-rules-screen">
            <form className="employee-game-name-form" onSubmit={submitName}>
              <label htmlFor="nyc-player-name">Choisissez le nom de votre joueur</label>
              <div className="employee-game-name-row">
                <div className="employee-game-name-field">
                  <div className="employee-game-name-slots" aria-hidden="true">
                    {Array.from({ length: 12 }, (_, index) => (
                      <span key={index} className={index === name.length ? "employee-name-blink" : ""}>
                        {name[index] || "\u00a0"}
                      </span>
                    ))}
                  </div>
                  <input
                    ref={nameInputRef}
                    id="nyc-player-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value.replace(/[^a-zA-ZÀ-ÖØ-öø-ÿ '-]/g, "").toUpperCase().slice(0, 12))}
                    maxLength={12}
                    autoComplete="off"
                    spellCheck={false}
                    aria-describedby="nyc-name-hint"
                  />
                </div>
              </div>
              <p id="nyc-name-hint" className="employee-game-name-message" role="status">
                De 2 à 12 caractères. Appuyez sur <strong className="employee-name-enter">ENTRÉE</strong> quand votre nom est saisi.
              </p>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
