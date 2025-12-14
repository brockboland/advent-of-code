// Day 11 solution stubs (ES6 modules)

/**
 * part1 - solve part 1
 * @param {string[]} input - input lines (array) or raw string
 */
export const part1 = (input) => {
    const devices = parseDevices(input)
    return pathsOutForDevice("you", devices)
};

/**
 * part2 - solve part 2
 * @param {string[]} input - input lines (array) or raw string
 */
export const part2 = (input) => {
  // TODO: implement Part 2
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

const pathsOutForDevice = (deviceID, devices) => {
  const thisDevicesOutputs = devices.get(deviceID)
  if (thisDevicesOutputs === undefined) {
    return 0
  } else if (thisDevicesOutputs.includes('out')) {
    return 1;
  } else {
    let totalPathsOut = 0;
    thisDevicesOutputs.forEach(outputDeviceID => {
      totalPathsOut += pathsOutForDevice(outputDeviceID, devices);
    });
    return totalPathsOut;
  }
}