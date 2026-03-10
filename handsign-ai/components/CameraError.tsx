
import React from 'react';

interface CameraErrorProps {
    message: string;
}

const CameraError: React.FC<CameraErrorProps> = ({ message }) => {
    return (
        <div className="w-full max-w-2xl bg-red-900/50 border-2 border-red-500 text-red-200 px-6 py-8 rounded-2xl text-center shadow-lg">
            <h2 className="text-3xl font-bold mb-3">Camera Error</h2>
            <p className="text-lg">{message}</p>
            <p className="mt-4 text-red-300">Please check your browser settings and permissions to grant camera access, then refresh the page.</p>
        </div>
    );
};

export default CameraError;
