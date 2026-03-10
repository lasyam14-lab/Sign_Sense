
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="w-full max-w-7xl text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold">
                <span className="text-white">Sign</span>
                <span className="text-cyan-400">Sense</span>
            </h1>
            <p className="mt-2 text-lg sm:text-xl text-gray-400">
                Translating Hand Gestures to ASL in Real-Time
            </p>
        </header>
    );
};

export default Header;
