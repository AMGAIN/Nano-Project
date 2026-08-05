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

  // Potentiometer 1 controls theme brightness
  const brightness = sensor.value1 / 1023;

  const bgShade = Math.round(15 + brightness * 240);

  const bgColor = `rgb(${bgShade}, ${bgShade}, ${bgShade})`;

  const cardColor =
    brightness > 0.5
      ? 'rgba(255,255,255,0.75)'
      : 'rgba(20,20,20,0.75)';

  const textColor = brightness > 0.5 ? '#111827' : '#F8FAFC';

  const secondaryText = brightness > 0.5 ? '#475569' : '#CBD5E1';

  const borderColor =
    brightness > 0.5
      ? 'rgba(0,0,0,0.08)'
      : 'rgba(255,255,255,0.08)';

  const icon =
    brightness < 0.3 ? '🌙' : brightness < 0.7 ? '🌤️' : '☀️';

  return (
    <main
      className="min-h-screen flex items-center justify-center p-6 transition-all duration-500"
      style={{
        backgroundColor: bgColor,
        color: textColor,
      }}
    >
      <div className="w-full max-w-6xl">
        <div
          className="rounded-3xl shadow-2xl backdrop-blur-xl p-8 md:p-10 border transition-all duration-500"
          style={{
            backgroundColor: cardColor,
            borderColor,
          }}
        >
          {/* Header */}
          <div className="text-center mb-10">
            <div className="text-7xl mb-4">{icon}</div>

            <h1 className="text-5xl font-bold mb-3">
              Smart Theme Controller
            </h1>

            <p
              className="text-lg"
              style={{ color: secondaryText }}
            >
              Rotate Potentiometer 1 to control the website theme
              brightness in real time
            </p>
          </div>

          {/* Main Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Potentiometer 1 */}
            <div
              className="rounded-2xl p-8 border transition-all"
              style={{
                borderColor,
              }}
            >
              <h2
                className="text-xl font-semibold mb-4"
                style={{ color: secondaryText }}
              >
                Theme Brightness Controller
              </h2>

              <div className="text-7xl font-bold text-yellow-500 mb-4">
                {percentage1.toFixed(0)}%
              </div>

              <div className="w-full h-6 bg-slate-300 rounded-full overflow-hidden">
                <div
                  className="h-full bg-yellow-400 transition-all duration-300"
                  style={{
                    width: `${percentage1}%`,
                  }}
                />
              </div>

              <div className="mt-6">
                <p
                  className="text-sm"
                  style={{ color: secondaryText }}
                >
                  Raw Value
                </p>

                <p className="text-3xl font-bold">
                  {sensor.value1}
                </p>
              </div>
            </div>

            {/* Potentiometer 2 */}
            <div
              className="rounded-2xl p-8 border transition-all"
              style={{
                borderColor,
              }}
            >
              <h2
                className="text-xl font-semibold mb-4"
                style={{ color: secondaryText }}
              >
                Potentiometer 2
              </h2>

              <div className="text-7xl font-bold text-emerald-500 mb-4">
                {sensor.value2}
              </div>

              <div className="w-full h-6 bg-slate-300 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{
                    width: `${percentage2}%`,
                  }}
                />
              </div>

              <div className="mt-6">
                <p
                  className="text-sm"
                  style={{ color: secondaryText }}
                >
                  Percentage
                </p>

                <p className="text-3xl font-bold">
                  {percentage2.toFixed(1)}%
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div
              className="rounded-2xl p-6 border"
              style={{
                borderColor,
              }}
            >
              <p
                className="text-sm mb-2"
                style={{ color: secondaryText }}
              >
                Theme Voltage
              </p>

              <p className="text-3xl font-bold text-yellow-500">
                {((sensor.value1 / 1023) * 5).toFixed(2)}V
              </p>
            </div>

            <div
              className="rounded-2xl p-6 border"
              style={{
                borderColor,
              }}
            >
              <p
                className="text-sm mb-2"
                style={{ color: secondaryText }}
              >
                Sensor 2 Voltage
              </p>

              <p className="text-3xl font-bold text-emerald-500">
                {((sensor.value2 / 1023) * 5).toFixed(2)}V
              </p>
            </div>

            <div
              className="rounded-2xl p-6 border"
              style={{
                borderColor,
              }}
            >
              <p
                className="text-sm mb-2"
                style={{ color: secondaryText }}
              >
                Theme State
              </p>

              <p className="text-3xl font-bold">
                {brightness < 0.3
                  ? 'Dark'
                  : brightness < 0.7
                  ? 'Balanced'
                  : 'Light'}
              </p>
            </div>
          </div>

          {/* Theme Preview */}
          <div className="mt-10">
            <h2
              className="text-xl font-semibold mb-4 text-center"
              style={{ color: secondaryText }}
            >
              Live Theme Preview
            </h2>

            <div className="flex justify-center">
              <div
                className="w-72 h-40 rounded-2xl shadow-lg border transition-all duration-500"
                style={{
                  backgroundColor: bgColor,
                  borderColor,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}