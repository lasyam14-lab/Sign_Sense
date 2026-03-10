// This file relies on the global 'fp' object from fingerpose.min.js
declare const fp: any;

const { GestureDescription, Finger, FingerCurl, FingerDirection } = fp;

const letterA = new GestureDescription('A');
// Thumb: Stretched out, pointing up
letterA.addCurl(Finger.Thumb, FingerCurl.NoCurl, 1.0);
letterA.addDirection(Finger.Thumb, FingerDirection.VerticalUp, 1.0);
letterA.addDirection(Finger.Thumb, FingerDirection.DiagonalUpLeft, 0.9);
// Other fingers: Fully curled into a fist
for (let finger of [Finger.Index, Finger.Middle, Finger.Ring, Finger.Pinky]) {
    letterA.addCurl(finger, FingerCurl.FullCurl, 1.0);
}

const letterB = new GestureDescription('B');
// All fingers except thumb are straight and pointing up
for (let finger of [Finger.Index, Finger.Middle, Finger.Ring, Finger.Pinky]) {
    letterB.addCurl(finger, FingerCurl.NoCurl, 1.0);
    letterB.addDirection(finger, FingerDirection.VerticalUp, 1.0);
}
// Thumb: Curled and tucked in
letterB.addCurl(Finger.Thumb, FingerCurl.HalfCurl, 1.0);
letterB.addDirection(Finger.Thumb, FingerDirection.HorizontalLeft, 1.0);


const letterC = new GestureDescription('C');
// All fingers are half-curled to form a 'C' shape
for(let finger of [Finger.Thumb, Finger.Index, Finger.Middle, Finger.Ring, Finger.Pinky]) {
    letterC.addCurl(finger, FingerCurl.HalfCurl, 1.0);
    letterC.addDirection(finger, FingerDirection.DiagonalUpLeft, 0.9);
    letterC.addDirection(finger, FingerDirection.HorizontalLeft, 0.9);
}

const letterD = new GestureDescription('D');
// Index finger: pointing straight up
letterD.addCurl(Finger.Index, FingerCurl.NoCurl, 1.0);
letterD.addDirection(Finger.Index, FingerDirection.VerticalUp, 1.0);
// Other fingers (Middle, Ring, Pinky) and Thumb form a circle
for (let finger of [Finger.Middle, Finger.Ring, Finger.Pinky]) {
    letterD.addCurl(finger, FingerCurl.FullCurl, 1.0);
}
letterD.addCurl(Finger.Thumb, FingerCurl.HalfCurl, 1.0);

const letterF = new GestureDescription('F');
// Index and Thumb make a circle (like 'OK' sign)
letterF.addCurl(Finger.Index, FingerCurl.HalfCurl, 1.0);
letterF.addCurl(Finger.Thumb, FingerCurl.HalfCurl, 1.0);
// Other fingers point straight up
for(let finger of [Finger.Middle, Finger.Ring, Finger.Pinky]) {
    letterF.addCurl(finger, FingerCurl.NoCurl, 1.0);
    letterF.addDirection(finger, FingerDirection.VerticalUp, 1.0);
}


const letterL = new GestureDescription('L');
// Thumb and Index finger form an 'L' shape
letterL.addCurl(Finger.Thumb, FingerCurl.NoCurl, 1.0);
letterL.addDirection(Finger.Thumb, FingerDirection.HorizontalLeft, 1.0);
letterL.addDirection(Finger.Thumb, FingerDirection.DiagonalUpLeft, 0.8);
letterL.addCurl(Finger.Index, FingerCurl.NoCurl, 1.0);
letterL.addDirection(Finger.Index, FingerDirection.VerticalUp, 1.0);
// Other fingers are curled
for(let finger of [Finger.Middle, Finger.Ring, Finger.Pinky]) {
    letterL.addCurl(finger, FingerCurl.FullCurl, 1.0);
}

const letterO = new GestureDescription('O');
// All fingers form a circle
for(let finger of [Finger.Thumb, Finger.Index, Finger.Middle, Finger.Ring, Finger.Pinky]) {
    letterO.addCurl(finger, FingerCurl.HalfCurl, 1.0);
    letterO.addCurl(finger, FingerCurl.FullCurl, 0.8);
}

const letterV = new GestureDescription('V');
// Index and Middle fingers are straight up, forming a 'V'
letterV.addCurl(Finger.Index, FingerCurl.NoCurl, 1.0);
letterV.addDirection(Finger.Index, FingerDirection.VerticalUp, 1.0);
letterV.addCurl(Finger.Middle, FingerCurl.NoCurl, 1.0);
letterV.addDirection(Finger.Middle, FingerDirection.VerticalUp, 1.0);
// Ring, Pinky, and Thumb are curled
for(let finger of [Finger.Ring, Finger.Pinky, Finger.Thumb]) {
    letterV.addCurl(finger, FingerCurl.FullCurl, 1.0);
}

const letterW = new GestureDescription('W');
// Index, Middle, and Ring fingers are up
for(let finger of [Finger.Index, Finger.Middle, Finger.Ring]) {
    letterW.addCurl(finger, FingerCurl.NoCurl, 1.0);
    letterW.addDirection(finger, FingerDirection.VerticalUp, 1.0);
}
// Pinky and Thumb are curled/tucked
letterW.addCurl(Finger.Pinky, FingerCurl.FullCurl, 1.0);
letterW.addCurl(Finger.Thumb, FingerCurl.FullCurl, 1.0);

const letterY = new GestureDescription('Y');
// Thumb and Pinky are extended
letterY.addCurl(Finger.Thumb, FingerCurl.NoCurl, 1.0);
letterY.addCurl(Finger.Pinky, FingerCurl.NoCurl, 1.0);
// Index, Middle, and Ring fingers are curled
for(let finger of [Finger.Index, Finger.Middle, Finger.Ring]) {
    letterY.addCurl(finger, FingerCurl.FullCurl, 1.0);
}

// Add more gestures here
export const aslGestures = [
    letterA,
    letterB,
    letterC,
    letterD,
    letterF,
    letterL,
    letterO,
    letterV,
    letterW,
    letterY,
];