const COLORS = ["#F26B1D", "#66C430", "#3078C6", "#643C81", "#F03596"];

interface PixelMosaicProps {
  cols?: number;
  rows?: number;
  className?: string;
}

/** Mosaico decorativo de quadrados nas cores da marca. */
const PixelMosaic = ({ cols = 5, rows = 5, className = "" }: PixelMosaicProps) => (
  <div
    aria-hidden="true"
    className={`grid ${className}`}
    style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, aspectRatio: `${cols} / ${rows}` }}
  >
    {Array.from({ length: cols * rows }, (_, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      return <span key={i} style={{ backgroundColor: COLORS[(col + row * 2) % COLORS.length] }} />;
    })}
  </div>
);

export default PixelMosaic;
