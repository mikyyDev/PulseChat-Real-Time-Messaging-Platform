const WIDTH = 384;
const HEIGHT = 328;

/** PulseChat brand mark. `size` is the rendered width in pixels. */
export default function PulseLogo({ size = 34 }) {
  return (
    <img
      src="/logo-icon.png"
      alt=""
      width={size}
      height={Math.round((size * HEIGHT) / WIDTH)}
      draggable={false}
      className="shrink-0 select-none"
    />
  );
}
