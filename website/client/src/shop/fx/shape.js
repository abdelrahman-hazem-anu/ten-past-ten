// Outlines that are not round, as a distance for every angle. Used by the line drawings and by the 3D models.
const TAU = Math.PI * 2;
export const soft = (sides, p = 14) => a => { let s = 0; for (const [deg, d] of sides) { const c = Math.cos(a - deg * TAU / 360); if (c > 0) s += (c / d) ** p; } return s ** (-1 / p); };
/** Four sides and four cut corners. */
export const cut = (w, h, corner, p) => soft([[0, h / 2], [90, w / 2], [180, h / 2], [270, w / 2], [45, corner], [135, corner], [225, corner], [315, corner]], p);
/** The outline of a case or of a window, the way it is written down in the catalogue. */
export const outline = e => Array.isArray(e) ? cut(...e) : e.cut ? cut(...e.cut) : soft(e.sides, e.p);
