
import React, { useEffect, useRef, useCallback } from 'react';
import { estimateGesture, drawHand } from '../services/gestureService';
import type { Gesture } from '../types';

interface WebcamFeedProps {
    onGestureDetect: (gesture: Gesture | null) => void;
    onCameraError: (error: string) => void;
    isModelReady: boolean;
    videoRef: React.RefObject<HTMLVideoElement>;
    canvasRef: React.RefObject<HTMLCanvasElement>;
}

const WebcamFeed: React.FC<WebcamFeedProps> = ({ 
    onGestureDetect, 
    onCameraError, 
    isModelReady,
    videoRef,
    canvasRef
}) => {
    // FIX: Replaced NodeJS.Timeout with ReturnType<typeof setTimeout> for browser compatibility.
    const detectionInterval = useRef<ReturnType<typeof setTimeout> | null>(null);

    const setupCamera = useCallback(async () => {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            onCameraError("Camera access is not available on this browser.");
            return;
        }

        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { width: 640, height: 480 },
            });

            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                videoRef.current.addEventListener('loadeddata', () => {
                    if (videoRef.current) {
                        videoRef.current.play();
                    }
                });
            }
        } catch (err) {
            console.error(err);
            onCameraError("Camera access denied. Please allow camera access to use this app.");
        }
    }, [onCameraError, videoRef]);

    const runDetection = useCallback(async () => {
        if (videoRef.current && videoRef.current.readyState === 4 && isModelReady) {
            try {
                const { predictions, gesture } = await estimateGesture.estimate(videoRef.current);
                onGestureDetect(gesture);
                if (canvasRef.current) {
                    drawHand(predictions, canvasRef.current);
                }
            } catch (error) {
                console.error("Detection error:", error);
            }
        }
    }, [isModelReady, onGestureDetect, videoRef, canvasRef]);

    useEffect(() => {
        setupCamera();
        
        return () => {
            if (detectionInterval.current) {
                clearInterval(detectionInterval.current);
            }
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [setupCamera, videoRef]);

    useEffect(() => {
        if (isModelReady) {
            detectionInterval.current = setInterval(runDetection, 100); // Run every 100ms
        }
        return () => {
            if (detectionInterval.current) {
                clearInterval(detectionInterval.current);
            }
        };
    }, [isModelReady, runDetection]);


    return (
        <>
            <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover transform -scale-x-100"
                autoPlay
                playsInline
                muted
            />
            <canvas
                ref={canvasRef}
                width="640"
                height="480"
                className="absolute inset-0 w-full h-full transform -scale-x-100"
            />
            {!isModelReady && (
                 <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <p className="text-white text-lg">Waiting for model to load...</p>
                </div>
            )}
        </>
    );
};

export default WebcamFeed;