// Day 09 solution stubs (ES6 modules)

/**
 * part1 - solve part 1
 * @param {string[]} input - input lines (array) or raw string
 */
export const part1 = (input) => {
  const patterns = parseFloorPattern(input);

  let biggestArea = 0

  for (let pointAIndex = 0; pointAIndex < patterns.length; pointAIndex++) {
    const pointA = patterns[pointAIndex];

    for (let pointBIndex = pointAIndex + 1; pointBIndex < patterns.length; pointBIndex++) {
      const pointB = patterns[pointBIndex];

      const area = (Math.abs(pointA.x - pointB.x)+1) * (Math.abs(pointA.y - pointB.y)+1);

      // console.log(`Area between ${pointA.x},${pointA.y} and ${pointB.x},${pointB.y}: ${area}`);
      if (area > biggestArea) {
        biggestArea = area;
      }
    }
  }

  return biggestArea
};

/**
 * part2 - solve part 2
 * @param {string[]} input - input lines (array) or raw string
 */
export const part2 = (input) => {
  // TODO: implement Part 2
};


const parseFloorPattern = (input) => {
  return input.map(line => {
    const [x, y] = line.trim().split(',')
    return { x: parseInt(x), y: parseInt(y) };
  });
}