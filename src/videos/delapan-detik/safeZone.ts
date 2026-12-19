// Kanvas landscape 16:9. (safeZone.ts bawaan kit itu 9:16, jadi video ini punya versinya sendiri.)
export const CANVAS = {width: 1920, height: 1080} as const;

// Margin aman untuk teks penting. Konsep: teks di tengah-bawah dan di dalam area aman.
export const SAFE = {
  top: 72,
  bottom: 84,
  left: 96,
  right: 96,
} as const;

export const SAFE_BOX = {
  x: SAFE.left,
  y: SAFE.top,
  width: CANVAS.width - SAFE.left - SAFE.right,
  height: CANVAS.height - SAFE.top - SAFE.bottom,
} as const;
