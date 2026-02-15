import React from 'react';
import { m } from 'framer-motion';

const BackgroundEffects: React.FC = () => {
    return (
        <div className="fixed inset-0 inset-0 z-0 pointer-events-none overflow-hidden">
            {/* Top Right Blob (Matches Hero) */}
            <m.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                    x: [0, 50, 0],
                    y: [0, -50, 0],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-gradient-to-b from-[#ffecd2] to-transparent rounded-full blur-[100px] opacity-40 will-change-transform"
            />

            {/* Bottom Left Blob (Complimentary) */}
            <m.div
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.2, 0.4, 0.2],
                    x: [0, -30, 0],
                    y: [0, 30, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
                className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-gradient-to-t from-[#ffecd2] via-[#fff5e6] to-transparent rounded-full blur-[120px] opacity-30 will-change-transform"
            />

            {/* mid-floating accent (very subtle) */}
            <m.div
                animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 180, 360],
                    opacity: [0.1, 0.2, 0.1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className="absolute top-[40%] left-[30%] w-[30vw] h-[30vw] bg-gradient-to-r from-white to-transparent rounded-full blur-[80px] opacity-20 will-change-transform"
            />
        </div>
    );
};

export default BackgroundEffects;
