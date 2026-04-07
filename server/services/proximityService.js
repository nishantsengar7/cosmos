/**
 * Server-side calculation measuring Euclidean distance precisely mapping vectors
 */
const calculateDistance = (x1, y1, x2, y2) => {
  return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
};

/**
 * Validates whether two users overlap beyond the configured radius globally.
 */
const checkProximity = (userA, userB, radius) => {
  if (!userA || !userB) return false;
  const distance = calculateDistance(userA.x, userA.y, userB.x, userB.y);
  return {
    isNearby: distance <= radius,
    distance
  };
};

module.exports = {
  checkProximity,
  calculateDistance
};
