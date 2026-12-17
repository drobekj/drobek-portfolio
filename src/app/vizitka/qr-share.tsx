"use client";
import { useT } from "./switches";
import { useId, useRef } from "react";

type QrData = { targetUrl: string; path: string; size: number };

function QrGraphic({ path, size }: Pick<QrData, "path" | "size">) {
  return <svg className="vz-qr-graphic" viewBox={`0 0 ${size + 8} ${size + 8}`}
    shapeRendering="crispEdges" aria-hidden="true" focusable="false">
    <rect width={size + 8} height={size + 8} fill="#ffffff"/>
    <path d={path} transform="translate(4 4)" fill="#051321"/>
  </svg>;
}

export function QrShare({ targetUrl, path, size }: QrData) {
  const t=useT();
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return <>
    <button type="button" className="vz-qr-trigger" aria-label={t("Zvětšit QR kód vizitky")}
      aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      <QrGraphic path={path} size={size}/>
    </button>
    <dialog ref={dialog} className="vz-qr-dialog" aria-labelledby={titleId}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="vz-qr-panel">
        <div className="vz-qr-header">
          <h2 id={titleId}>{t("QR kód vizitky")}</h2>
          <button type="button" className="vz-qr-close" aria-label={t("Zavřít QR kód")}
            onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div className="vz-qr-large" role="img" aria-label={t(`QR kód pro ${targetUrl}`)}>
          <QrGraphic path={path} size={size}/>
        </div>
        <a className="vz-qr-url" href={targetUrl}>{targetUrl}</a>
        <p>{t("Naskenujte fotoaparátem telefonu.")}</p>
      </div>
    </dialog>
  </>;
}
