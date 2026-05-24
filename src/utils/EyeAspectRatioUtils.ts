interface Point { x: number; y: number; }

function euclideanDistance(p1: Point, p2: Point): number {
  return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
}

export function getEAR(eyePoints: Point[]): number {
  if (!eyePoints || eyePoints.length < 6) return 0;
  const v1 = euclideanDistance(eyePoints[1], eyePoints[5]);
  const v2 = euclideanDistance(eyePoints[2], eyePoints[4]);
  const h1 = euclideanDistance(eyePoints[0], eyePoints[3]);
  return h1 === 0 ? 0 : (v1 + v2) / (2.0 * h1);
}
