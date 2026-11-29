export interface SweepRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface SweepViewport {
  width: number;
  height: number;
}

export interface SweepGeometry {
  x: number;
  y: number;
  radius: number;
}

export function computeSweepGeometry(
  rect: SweepRect | null | undefined,
  viewport: SweepViewport,
): SweepGeometry {
  const safeWidth = Math.max(1, viewport.width);
  const safeHeight = Math.max(1, viewport.height);

  const x = rect ? rect.left + rect.width / 2 : safeWidth - 36;
  const y = rect ? rect.top + rect.height / 2 : 30;

  const maxDx = Math.max(Math.abs(x), Math.abs(safeWidth - x));
  const maxDy = Math.max(Math.abs(y), Math.abs(safeHeight - y));
  const radius = Math.ceil(Math.hypot(maxDx, maxDy));

  return {x, y, radius};
}
