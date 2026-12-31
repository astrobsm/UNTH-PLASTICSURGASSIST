/** Donor site Phase 4: what a graft photograph sends for its area. */
/**
 * What is sent for the area: a measurement only when the scale is reliable or
 * the clinician traced against a scale. Otherwise the photograph is saved as a
 * visual record with no area — an uncalibrated "0 cm²" used to read as healed.
 */
export function areaFieldsFor(
  measurement: { areaCm2: number; perimeterCm: number; lengthCm: number; widthCm: number; scaleReliable: boolean; pixelsPerCm: number },
  trace: { pixelsPerCm: number } | null,
) {
  const measured = measurement.scaleReliable || !!trace;
  if (!measured) {
    return { visualOnly: true, area_cm2: undefined, perimeter_cm: undefined, length_cm: undefined, width_cm: undefined, pixels_per_cm: undefined };
  }
  const ppc = trace?.pixelsPerCm ?? measurement.pixelsPerCm;
  return {
    visualOnly: false,
    area_cm2: measurement.areaCm2,
    perimeter_cm: measurement.perimeterCm,
    length_cm: measurement.lengthCm,
    width_cm: measurement.widthCm,
    // Kept so two photographs can be shown side by side at the same scale.
    pixels_per_cm: Number.isFinite(ppc) && ppc > 0 ? ppc : undefined,
  };
}
