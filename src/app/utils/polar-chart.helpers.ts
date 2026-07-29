/**
 * Builds an SVG path string for a polar distribution chart.
 * Draws the right side (0° to 90°) and mirrors it to create a symmetric shape.
 * @param verticalAngles - Array of vertical angles in degrees (0° = nadir, 90° = horizontal).
 * @param candela - Array of candela values corresponding to verticalAngles.
 * @param maxCandela - The maximum candela value used for scaling the radius.
 * @param radius - The maximum radius of the polar chart in pixels.
 * @param cx - The X coordinate of the chart center.
 * @param cy - The Y coordinate of the chart center.
 * @returns An SVG path string defining the closed distribution shape.
 */
export function calculatePolarPath(
  verticalAngles: number[],
  candela: number[],
  maxCandela: number,
  radius: number,
  cx: number,
  cy: number,
): string {
  if (candela.length === 0) return '';
  const rightPoints: { x: number; y: number }[] = [];
  for (let i = 0; i < candela.length; i++) {
    const angle = verticalAngles[i] ?? 0;
    const rad = (angle * Math.PI) / 180;
    const ratio = candela[i] / maxCandela;
    const r = radius * Math.min(ratio, 1);
    rightPoints.push({ x: cx + r * Math.sin(rad), y: cy - r * Math.cos(rad) });
  }
  const leftPoints = rightPoints.map((p) => ({ x: 2 * cx - p.x, y: p.y }));
  const allPoints = [...rightPoints, ...leftPoints.slice().reverse()];
  if (allPoints.length === 0) return '';
  return 'M ' + allPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ') + ' Z';
}

/**
 * Calculates concentric grid circles for the polar chart background.
 * @param maxCandela - The maximum candela value used for scaling labels.
 * @param radius - The maximum radius of the polar chart in pixels.
 * @returns An array of objects with radius (r) and label for each grid circle.
 */
export function calculateGridCircles(
  maxCandela: number,
  radius: number,
): { r: number; label: string }[] {
  const circles: { r: number; label: string }[] = [];
  const steps = 5;
  for (let i = 1; i <= steps; i++) {
    const ratio = i / steps;
    circles.push({
      r: radius * ratio,
      label: Math.round(maxCandela * ratio).toString(),
    });
  }
  return circles;
}

/**
 * Calculates radial lines and angle labels for the polar chart background.
 * Lines are drawn every 15° from 0° to 345°.
 * @param radius - The maximum radius of the polar chart in pixels.
 * @param cx - The X coordinate of the chart center.
 * @param cy - The Y coordinate of the chart center.
 * @returns An array of objects with line coordinates and label positions.
 */
export function calculateRadialLines(
  radius: number,
  cx: number,
  cy: number,
): {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  labelX: number;
  labelY: number;
}[] {
  const lines: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    label: string;
    labelX: number;
    labelY: number;
  }[] = [];
  for (let angle = 0; angle < 360; angle += 15) {
    const rad = (angle * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    lines.push({
      x1: cx,
      y1: cy,
      x2: cx + radius * sin,
      y2: cy - radius * cos,
      label: `${angle}\u00B0`,
      labelX: cx + (radius + 14) * sin,
      labelY: cy - (radius + 14) * cos + 3,
    });
  }
  return lines;
}

/**
 * Calculates the maximum candela scale value for the chart, rounded up to the nearest 500.
 * @param candela - Array of candela values to find the maximum from.
 * @returns The rounded maximum candela value used for chart scaling.
 */
export function calculateChartMaxCandela(candela: number[]): number {
  if (candela.length === 0) return 1000;
  const max = Math.max(...candela);
  return Math.ceil(max / 500) * 500;
}
