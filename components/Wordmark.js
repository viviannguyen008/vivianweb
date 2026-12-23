// The "Vivian's Visuals" wordmark, with a different font per word:
//   Vivian's -> Advercase (EB Garamond stand-in)
//   Visuals  -> Coldia (Great Vibes stand-in)
//
// Pass a size via className (e.g. "text-2xl"). Set `stacked` for the big
// vertical hero treatment; default is a compact horizontal lockup for the
// nav and footer.
export default function Wordmark({ className = "", stacked = false }) {
  if (stacked) {
    return (
      <span className={`inline-flex flex-col leading-[0.9] ${className}`}>
        <span className="font-display text-rose text-[1.05em] leading-none">Vivian&apos;s</span>
        <span className="font-coldia text-grape text-[1.45em] leading-none -mt-[0.05em]">Visuals</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-baseline gap-[0.25em] ${className}`}>
      <span className="font-display text-rose">Vivian&apos;s</span>
      <span className="font-coldia text-grape">Visuals</span>
    </span>
  );
}
