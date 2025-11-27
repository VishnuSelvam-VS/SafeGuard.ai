import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, AlertTriangle, Zap } from 'lucide-react';

const LandingScreen = ({ onStart }) => {
    const [isCrashing, setIsCrashing] = useState(false);

    const handleCrashSimulation = () => {
        setIsCrashing(true);
        // Simulate crash impact and delay before transition
        setTimeout(() => {
            onStart(true); // Pass true for isEmergency
        }, 2500);
    };

    return (
        <div style={{
            width: '100%',
            height: '100%',
            background: '#0f172a',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            {/* Background Gradient */}
            <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%)',
                zIndex: 1
            }} />

            {/* Grid Pattern Overlay */}
            <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
                zIndex: 2,
                opacity: 0.3
            }} />

            {/* Red Emergency Flash Overlay */}
            <AnimatePresence>
                {isCrashing && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.8, 0, 0.8, 0] }}
                        transition={{ duration: 0.5, repeat: 4 }}
                        style={{
                            position: 'absolute',
                            top: 0, left: 0, right: 0, bottom: 0,
                            background: 'red',
                            zIndex: 50,
                            pointerEvents: 'none'
                        }}
                    />
                )}
            </AnimatePresence>

            {/* Main Content */}
            <motion.div
                animate={isCrashing ? {
                    x: [-10, 10, -10, 10, -5, 5, 0],
                    y: [-10, 10, -10, 10, -5, 5, 0],
                    rotate: [-2, 2, -2, 2, 0]
                } : {}}
                transition={{ duration: 0.5 }}
                style={{
                    zIndex: 10,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    padding: '24px',
                    textAlign: 'center'
                }}
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', duration: 0.8 }}
                    style={{
                        width: '100px',
                        height: '100px',
                        borderRadius: '24px',
                        background: isCrashing ? '#ef4444' : 'linear-gradient(135deg, #3b82f6, #10b981)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '32px',
                        boxShadow: isCrashing ? '0 0 50px #ef4444' : '0 20px 40px rgba(59, 130, 246, 0.4)',
                        transition: 'all 0.3s ease'
                    }}
                >
                    {isCrashing ? (
                        <AlertTriangle size={48} color="white" />
                    ) : (
                        <Shield size={48} color="white" />
                    )}
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    style={{
                        fontSize: '36px',
                        fontWeight: 800,
                        color: 'white',
                        marginBottom: '12px',
                        letterSpacing: '-0.5px'
                    }}
                >
                    {isCrashing ? "CRASH DETECTED" : "SafeGuard.ai"}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    style={{
                        fontSize: '18px',
                        color: '#94a3b8',
                        marginBottom: '48px',
                        maxWidth: '320px',
                        lineHeight: '1.5'
                    }}
                >
                    {isCrashing ? "Initiating Emergency Protocols..." : "When accidents happen, we respond in 60 seconds."}
                </motion.p>

                {!isCrashing && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', maxWidth: '300px' }}>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleCrashSimulation()}
                            style={{
                                width: '100%',
                                padding: '16px',
                                background: '#ef4444',
                                borderRadius: '12px',
                                border: 'none',
                                color: 'white',
                                fontSize: '16px',
                                fontWeight: 600,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '10px',
                                boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
                            }}
                        >
                            <Zap size={20} />
                            Simulate Crash
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => onStart(false)}
                            style={{
                                width: '100%',
                                padding: '16px',
                                background: 'rgba(255, 255, 255, 0.1)',
                                borderRadius: '12px',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                color: 'white',
                                fontSize: '16px',
                                fontWeight: 600,
                                cursor: 'pointer'
                            }}
                        >
                            Regular Demo
                        </motion.button>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default LandingScreen;
