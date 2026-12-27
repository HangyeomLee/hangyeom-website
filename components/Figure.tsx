export function Figure({ src, caption, n, figLabel = "Fig.", vt }: { src: string; caption: string; n?: number; figLabel?: string; vt?: string }) {
  return (
    <figure>
      <div className="fig" style={vt ? { viewTransitionName: vt } : undefined}>
        <img src={src} alt={caption} loading="lazy" />
      </div>
      <figcaption>
        {n ? `${figLabel} ${n} — ` : ""}
        {caption}
      </figcaption>
    </figure>
  );
}
