import React from 'react';
import { useTrafficLight } from '../hooks/useTrafficLight';

export default function TrafficLight() {
    const { currentLight, secondsLeft } = useTrafficLight();

    const getOpacity = (color) => (currentLight === color ? 1 : 0.3);
    const getGlow = (color) => (currentLight === color ? `0 0 20px ${color}` : 'none');

    // Custom colors for more vibrant look
    const colors = {
        red: '#ff0000',
        yellow: '#ffbf00',
        green: '#00ff00'
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900">
            <div className="bg-gray-800 p-6 rounded-3xl shadow-2xl border-4 border-gray-700 w-32 flex flex-col items-center gap-6 relative">
               
                {/* Red Light */}
                <div
                    className="w-20 h-20 rounded-full transition-all duration-300 ease-in-out bg-red-500"
                    style={{
                        opacity: getOpacity('red'),
                        boxShadow: getGlow(colors.red),
                        backgroundColor: colors.red
                    }}
                />

                {/* Yellow Light */}
                <div
                    className="w-20 h-20 rounded-full transition-all duration-300 ease-in-out bg-yellow-400"
                    style={{
                        opacity: getOpacity('yellow'),
                        boxShadow: getGlow(colors.yellow),
                        backgroundColor: colors.yellow
                    }}
                />

                {/* Green Light */}
                <div
                    className="w-20 h-20 rounded-full transition-all duration-300 ease-in-out bg-green-500"
                    style={{
                        opacity: getOpacity('green'),
                        boxShadow: getGlow(colors.green),
                        backgroundColor: colors.green
                    }}
                />
            </div>

            {/* Countdown Timer */}
            <div className="mt-8 font-mono text-4xl text-white font-bold bg-black px-6 py-2 rounded-lg border border-gray-600 shadow-lg">
                {secondsLeft}s
            </div>

            <div className="mt-4 text-gray-500 text-sm">
                Mode: {currentLight.toUpperCase()}
            </div>
        </div>
    );
}
