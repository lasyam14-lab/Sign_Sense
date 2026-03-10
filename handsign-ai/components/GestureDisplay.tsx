
import React from 'react';
import type { Gesture } from '../types';

interface GestureDisplayProps {
    gesture: Gesture | null;
}

const GestureDisplay: React.FC<GestureDisplayProps> = ({ gesture }) => {
    const hasGesture = gesture && gesture.name;

    return (
        <div className="w-full lg:w-1/3 flex flex-col items-center justify-center p-8 bg-gray-800 rounded-2xl shadow-lg border-2 border-gray-700">
            <h2 className="text-2xl font-bold text-gray-400 mb-4">Detected Gesture</h2>
            <div className="w-48 h-48 sm:w-56 sm:h-56 bg-gray-900 rounded-full flex items-center justify-center border-4 border-cyan-400 transition-all duration-300 ease-in-out">
                {hasGesture ? (
                    <span className="text-7xl sm:text-8xl font-black text-cyan-300">
                        {gesture.name}
                    </span>
                ) : (
                    <span className="text-6xl sm:text-7xl font-bold text-gray-500">?</span>
                )}
            </div>
            <div className="mt-6 text-center">
                <p className="text-lg text-white">
                    {hasGesture ? `Gesture: "${gesture.name}"` : 'Show a hand gesture'}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                    {hasGesture ? `Confidence: ${(gesture.score * 10).toFixed(1)}%` : 'No gesture detected'}
                </p>
            </div>
        </div>
    );
};

export default GestureDisplay;
