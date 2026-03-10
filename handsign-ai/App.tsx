
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { estimateGesture } from './services/gestureService';
import { Gesture } from './types';
import WebcamFeed from './components/WebcamFeed';
import GestureDisplay from './components/GestureDisplay';
import Header from './components/Header';
import Loader from './components/Loader';
import CameraError from './components/CameraError';

const App: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [detectedGesture, setDetectedGesture] = useState<Gesture | null>(null);
    const [cameraError, setCameraError] = useState<string | null>(null);
    const [isModelReady, setIsModelReady] = useState(false);

    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const handleGestureDetection = useCallback((gesture: Gesture | null) => {
        setDetectedGesture(gesture);
    }, []);

    const handleCameraError = useCallback((error: string) => {
        setCameraError(error);
        setIsLoading(false);
    }, []);
    
    useEffect(() => {
        const init = async () => {
            try {
                await estimateGesture.init();
                setIsModelReady(true);
                setIsLoading(false);
            } catch (error) {
                console.error("Initialization error:", error);
                setCameraError("Failed to initialize AI model.");
                setIsLoading(false);
            }
        };
        init();
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
            <Header />
            <main className="w-full max-w-7xl flex flex-col lg:flex-row items-center justify-center gap-8 mt-6 flex-grow">
                {isLoading && <Loader message="Initializing AI model..." />}
                {cameraError && !isLoading && <CameraError message={cameraError} />}
                {!isLoading && !cameraError && (
                    <>
                        <div className="relative w-full max-w-2xl lg:w-2/3 aspect-video rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/20 border-2 border-cyan-400">
                           <WebcamFeed
                                onGestureDetect={handleGestureDetection}
                                onCameraError={handleCameraError}
                                isModelReady={isModelReady}
                                videoRef={videoRef}
                                canvasRef={canvasRef}
                            />
                        </div>
                        <GestureDisplay gesture={detectedGesture} />
                    </>
                )}
            </main>
             <footer className="w-full text-center p-4 mt-8 text-gray-500 text-sm">
                <p>Powered by TensorFlow.js & Fingerpose. A project exploring AI in accessibility.</p>
            </footer>
        </div>
    );
};

export default App;
