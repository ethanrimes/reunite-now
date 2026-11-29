const low = [199, 222, 239];
const high = [20, 59, 94];
export const emptyRegionColor = "#f7f5ed";
const rgb = (channels: number[]) => `rgb(${channels.join(", ")})`;
export const signatureGradient = `linear-gradient(to right, ${rgb(low)}, ${rgb(high)})`;

export function signatureColor(count: number, max: number) {
  if (count <= 0) return emptyRegionColor;
  // A log scale keeps small differences visible even when one region dominates.
  const fraction = max <= 1 ? 1 : Math.min(1, Math.log(count) / Math.log(max));
  return rgb(
    low.map((start, i) => Math.round(start + (high[i] - start) * fraction)),
  );
}
