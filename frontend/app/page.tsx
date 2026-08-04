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

  const percentage1 = (sensor.value1 / 1023) * 100;
  const percentage2 = (sensor.value2 / 1023) * 100;

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl">
        <div className="bg-white rounded-3xl shadow-xl p-8 border">
          <h1 className="text-4xl font-bold text-center text-slate-800 mb-2">
            Arduino Live Dashboard
          </h1>

          <p className="text-center text-slate-500 mb-10">
            Real-time potentiometer monitoring
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Potentiometer 1 */}
            <div className="bg-slate-50 rounded-2xl p-6 border">
              <h2 className="text-lg font-semibold text-slate-600 mb-4">
                Potentiometer 1
              </h2>

              <div className="text-5xl font-bold text-blue-600 mb-4">
                {sensor.value1}
              </div>

              <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 transition-all duration-300"
                  style={{ width: `${percentage1}%` }}
                />
              </div>

              <p className="mt-3 text-slate-500">
                {percentage1.toFixed(1)}%
              </p>
            </div>

            {/* Potentiometer 2 */}
            <div className="bg-slate-50 rounded-2xl p-6 border">
              <h2 className="text-lg font-semibold text-slate-600 mb-4">
                Potentiometer 2
              </h2>

              <div className="text-5xl font-bold text-emerald-600 mb-4">
                {sensor.value2}
              </div>

              <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${percentage2}%` }}
                />
              </div>

              <p className="mt-3 text-slate-500">
                {percentage2.toFixed(1)}%
              </p>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <p className="text-sm text-slate-500">Sensor 1 Voltage</p>
              <p className="text-2xl font-bold text-blue-600">
                {((sensor.value1 / 1023) * 5).toFixed(2)}V
              </p>
            </div>

            <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
              <p className="text-sm text-slate-500">Sensor 2 Voltage</p>
              <p className="text-2xl font-bold text-emerald-600">
                {((sensor.value2 / 1023) * 5).toFixed(2)}V
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}