import { aslGestures } from '../gestures';
import type { Gesture } from '../types';

// Augment the window object with types for the loaded scripts
declare global {
    interface Window {
        tf: any;
        handpose: any;
        fp: any;
    }
}

class GestureService {
    private model: any = null;
    private gestureEstimator: any = null;

    async init() {
        if (this.model) return;

        // Wait for scripts to be loaded
        await this.waitForScripts();
        
        // Load the Handpose model
        this.model = await window.handpose.load();

        // Create a new GestureEstimator
        this.gestureEstimator = new window.fp.GestureEstimator(aslGestures);
        console.log("Handpose model and Fingerpose gestures loaded.");
    }

    private waitForScripts(): Promise<void> {
        return new Promise((resolve) => {
            const checkScripts = () => {
                if (window.tf && window.handpose && window.fp) {
                    resolve();
                } else {
                    setTimeout(checkScripts, 100);
                }
            };
            checkScripts();
        });
    }

    async estimate(videoElement: HTMLVideoElement): Promise<{ predictions: any[], gesture: Gesture | null }> {
        if (!this.model || !this.gestureEstimator) {
            console.error("Model or estimator not initialized.");
            return { predictions: [], gesture: null };
        }

        const predictions = await this.model.estimateHands(videoElement);

        if (predictions.length > 0) {
            const estimatedGestures = this.gestureEstimator.estimate(predictions[0].landmarks, 8.0); // Confidence threshold lowered to 8.0
            
            if (estimatedGestures.gestures.length > 0) {
                // Find the gesture with the highest score
                const bestGesture = estimatedGestures.gestures.reduce((prev: any, current: any) => 
                    (prev.score > current.score) ? prev : current
                );
                return { predictions, gesture: bestGesture };
            }
        }
        return { predictions, gesture: null };
    }
}

export const estimateGesture = new GestureService();


// --- Drawing Utilities ---

const fingerJoints: { [key: string]: number[] } = {
    thumb: [0, 1, 2, 3, 4],
    indexFinger: [0, 5, 6, 7, 8],
    middleFinger: [0, 9, 10, 11, 12],
    ringFinger: [0, 13, 14, 15, 16],
    pinky: [0, 17, 18, 19, 20],
};

const style: { [key: string]: string } = {
    '0': 'yellow', '1': 'gold', '2': 'gold', '3': 'gold', '4': 'gold',
    '5': 'plum', '6': 'plum', '7': 'plum', '8': 'plum',
    '9': 'red', '10': 'red', '11': 'red', '12': 'red',
    '13': 'green', '14': 'green', '15': 'green', '16': 'green',
    '17': 'blue', '18': 'blue', '19': 'blue', '20': 'blue'
}


export const drawHand = (predictions: any[], canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < predictions.length; i++) {
        const landmarks = predictions[i].landmarks;

        // Draw connections
        for (const finger in fingerJoints) {
            const joints = fingerJoints[finger];
            for (let j = 0; j < joints.length - 1; j++) {
                const p1 = landmarks[joints[j]];
                const p2 = landmarks[joints[j + 1]];
                ctx.beginPath();
                ctx.moveTo(p1[0], p1[1]);
                ctx.lineTo(p2[0], p2[1]);
                ctx.strokeStyle = "cyan";
                ctx.lineWidth = 2;
                ctx.stroke();
            }
        }

        // Draw landmarks
        for (let j = 0; j < landmarks.length; j++) {
            const [x, y] = landmarks[j];
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, 2 * Math.PI);
            ctx.fillStyle = style[j] || 'white';
            ctx.fill();
        }
    }
};