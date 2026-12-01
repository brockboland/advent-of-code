// Day 11 solution stubs (ES6 modules)
import { assert } from "console";

/**
 * part1 - solve part 1
 * @param {string[]} input - input lines (array) or raw string
 */
export const part1 = (input) => {
  const devices = parseDevices(input)
  const knownPathsToEnd = new Map()
  const actualPaths = actualPathsOutForDevices('you', devices, knownPathsToEnd)
  return actualPaths.length
};

/**
 * part2 - solve part 2
 * @param {string[]} input - input lines (array) or raw string
 */
export const part2 = (input) => {
  const devices = parseDevices(input)
  const knownPathsToEnd = new Map()
  console.log(`Starting pathfinding from from 'svr' to 'out'`)
  const actualPaths = actualPathsOutForDevices('svr', devices, knownPathsToEnd)
  const allPathsCount = actualPaths.length
  console.log(`Found a total of ${allPathsCount} paths`)
  let pathsVisitingParticularDevices = 0
  
  // for (let i = 0; i < actualPaths.length; i++) {
  //   const path = actualPaths[i];
  //   console.log(`Checking path ${i + 1} of ${allPathsCount}`)
  //   if (path.includes('dac') && path.includes('fft')) {
  //     pathsVisitingParticularDevices++
  //   } 
  // }
  
  return pathsVisitingParticularDevices
};



/**
 * Parse the input for a problem into device data
 * 
 * @param {string[]} input 
 * @returns Map of devices. The key is the device ID, and the value is an array of the devices that this one outputs to
 */
const parseDevices = (input) => {
  const devices = new Map()
  input.forEach(line => {
    const [deviceID, outputs] = line.trim().split(':');
    const outputDeices = outputs.trim().split(' ').map(output => output.trim());
    devices.set(deviceID.trim(), outputDeices)
  })
  return devices;
}

const actualPathsOutForDevices = (deviceID, devices, pathCache) => {
  if (deviceID == 'out') {
    return [['out']]
  } else if(pathCache.has(deviceID)) {
    return pathCache.get(deviceID)
  } else {
    const thisDevicesOutputs = devices.get(deviceID)
    assert(Array.isArray(thisDevicesOutputs), `Device ID ${deviceID} not found in devices map`)
    
    let totalPathsOut = [];
    thisDevicesOutputs.forEach(outputDeviceID => {
      const deviceSubpaths = actualPathsOutForDevices(outputDeviceID, devices, pathCache)
      deviceSubpaths.forEach(subpath => {
        const newRow = [deviceID, ...subpath]
        totalPathsOut.push(newRow)
      })
    });
    pathCache.set(deviceID, totalPathsOut)
    return totalPathsOut;
  }
}
