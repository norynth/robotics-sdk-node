[![npm](https://img.shields.io/badge/npm-norynth--robotics-CB3837?style=flat-square&logo=npm&logoColor=white)](https://www.npmjs.com/package/norynth-robotics)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0%2B-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-Apache%202.0-red?style=flat-square)](LICENSE)

# Norynth Robotics — Node.js SDK

> Node.js/TypeScript client library for the Norynth Robotics platform.
> Fleet management, telemetry, and robot control.

## Installation

```bash
npm install norynth-robotics
```

## Quick Start

```typescript
import { NorynthRobotics } from 'norynth-robotics';

const client = new NorynthRobotics({
  apiKey: 'nr_live_xxxxxxxxxxxx',
});

// List fleet
const fleet = await client.fleet.list();
for (const robot of fleet) {
  console.log(`${robot.name}: ${robot.status}`);
}

// Get telemetry
const telemetry = await client.telemetry.get('T-8000-01');
console.log(`Battery: ${telemetry.battery}%`);

// Send command
await client.robot.command('SKYHAWK-07', 'MISSION_START');
```

## Documentation

Full API reference: [robotics.norynth.com/docs/fleet-api](https://robotics.norynth.com/docs/fleet-api)

## License

Apache 2.0
