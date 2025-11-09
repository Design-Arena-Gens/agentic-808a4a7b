"use client";

import { useCallback, useState } from "react";

const svgAssetPath = "/postulink-logo.svg";

type Status = {
  message: string;
  tone: "idle" | "success" | "error" | "loading";
};

const initialStatus: Status = {
  message: "Ressources vectorielles et bitmap optimisées pour le produit.",
  tone: "idle"
};

export default function DownloadButtons() {
  const [status, setStatus] = useState<Status>(initialStatus);

  const handleSvgDownload = useCallback(() => {
    const anchor = document.createElement("a");
    anchor.href = svgAssetPath;
    anchor.download = "postulink-logo.svg";
    anchor.rel = "noopener";
    anchor.click();
    setStatus({
      message: "Logo vectoriel téléchargé (SVG).",
      tone: "success"
    });
  }, []);

  const handlePngDownload = useCallback(async () => {
    try {
      setStatus({
        message: "Conversion PNG en cours...",
        tone: "loading"
      });

      const response = await fetch(svgAssetPath);
      if (!response.ok) {
        throw new Error(`Impossible de charger le logo (${response.status})`);
      }

      const svgText = await response.text();
      const svgBlob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
      const svgUrl = URL.createObjectURL(svgBlob);

      const image = new Image();
      image.crossOrigin = "anonymous";

      const imageLoaded = new Promise<HTMLImageElement>((resolve, reject) => {
        image.onload = () => resolve(image);
        image.onerror = reject;
      });

      image.src = svgUrl;
      const img = await imageLoaded;

      const scale = 4;
      const canvas = document.createElement("canvas");
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        throw new Error("Canvas non disponible.");
      }

      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            setStatus({
              message: "La conversion PNG a échoué.",
              tone: "error"
            });
            return;
          }
          const blobUrl = URL.createObjectURL(blob);
          const anchor = document.createElement("a");
          anchor.href = blobUrl;
          anchor.download = "postulink-logo.png";
          anchor.rel = "noopener";
          anchor.click();
          URL.revokeObjectURL(blobUrl);
          setStatus({
            message: "Logo bitmap téléchargé (PNG 4x).",
            tone: "success"
          });
        },
        "image/png",
        0.92
      );

      URL.revokeObjectURL(svgUrl);
    } catch (error) {
      console.error(error);
      setStatus({
        message: "Erreur pendant la conversion PNG. Réessayez.",
        tone: "error"
      });
    }
  }, []);

  return (
    <div className="section">
      <div className="download-panel">
        <button type="button" className="download-button" onClick={handleSvgDownload}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 3v14" strokeLinecap="round" />
            <path d="M7 11l5 6 5-6" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="5" y="19" width="14" height="2" rx="1" />
          </svg>
          Télécharger le SVG
        </button>
        <button
          type="button"
          className="download-button secondary"
          onClick={handlePngDownload}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path
              d="M4 8c0-2.828 0-4.243.879-5.121C5.757 2 7.172 2 10 2h4c2.828 0 4.243 0 5.121.879C20 3.757 20 5.172 20 8v8c0 2.828 0 4.243-.879 5.121C18.243 22 16.828 22 14 22h-4c-2.828 0-4.243 0-5.121-.879C4 20.243 4 18.828 4 16V8Z"
              opacity="0.5"
            />
            <path d="M7 12l3 3 3-3 4 4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15.5 8.5h.01" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Exporter en PNG
        </button>
      </div>
      <p
        style={{
          margin: 0,
          fontSize: "0.95rem",
          color:
            status.tone === "success"
              ? "#0d6b3a"
              : status.tone === "error"
              ? "#c22727"
              : status.tone === "loading"
              ? "#0a1f33"
              : "rgba(9, 31, 51, 0.7)"
        }}
      >
        {status.message}
      </p>
    </div>
  );
}
