'use client';

import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

type SensorData = {
  value1: number;
  value2: number;
};

export default function Home() {
  const [sensor, setSensor] = useState<SensorData>({
    value1: 0,
    value2: 0,
  });

  useEffect(() => {
    const socket = io('http://localhost:2000');

    socket.on('connect', () => {
      console.log('Connected to backend');
    });

    socket.on('sensor-data', (data: SensorData) => {
      setSensor(data);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="p-8 rounded-xl border shadow-lg">
        <h1 className="text-3xl font-bold mb-6">
          Arduino Live Data
        </h1>

        <div className="space-y-4">
          <h2 className="text-xl">
            Potentiometer 1: {sensor.value1}
          </h2>

          <h2 className="text-xl">
            Potentiometer 2: {sensor.value2}
          </h2>
        </div>
      </div>
    </main>
  );
}