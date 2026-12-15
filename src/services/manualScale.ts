/**
 * Re-measuring an automatic outline against a scale the clinician set by hand.
 *
 * The pipeline measures in pixels and divides by its own pixels-per-cm. When
 * no marker was found that divisor is zero and every centimetre is reported
 * as 0 rather than guessed, so the centimetre figures cannot simply be
 * rescaled. The pixel figures are kept instead, and converted again here
 * with the scale the clinician drew along the ruler or marker.
 */
export interface PixelMeasurements {
  pixelLength: number;
  pixelWidth: number;
  pixelArea: number;
  pixelPerimeter: number;
}

export interface Point { x: number; y: number }

export interface ScaledMeasurement {
  areaCm2: number;
  perimeterCm: number;
  lengthCm: number;
  widthCm: number;
  /** The outline in cm, centred on its centroid, as the healing map expects. */
  contourCm: Point[];
}

const round = (n: number, d: number) => {
  const k = 10 ** d;
  return Math.round(n * k) / k;
};

export function measurementAtScale(
  px: PixelMeasurements,
  contourPx: Point[],
  centroid: Point,
  pixelsPerCm: number,
): ScaledMeasurement | null {
  if (!(pixelsPerCm > 0) || !Number.isFinite(pixelsPerCm)) return null;
  return {
    areaCm2: round(px.pixelArea / (pixelsPerCm * pixelsPerCm), 2),
    perimeterCm: round(px.pixelPerimeter / pixelsPerCm, 2),
    lengthCm: round(px.pixelLength / pixelsPerCm, 2),
    widthCm: round(px.pixelWidth / pixelsPerCm, 2),
    contourCm: contourPx.map((p) => ({
      x: round((p.x - centroid.x) / pixelsPerCm, 3),
      y: round((p.y - centroid.y) / pixelsPerCm, 3),
    })),
  };
}
