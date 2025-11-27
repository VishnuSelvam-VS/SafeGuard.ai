import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, Scan, CheckCircle2, ArrowLeft, ArrowRight, AlertCircle } from 'lucide-react';

const AssessmentInterface = ({ onComplete }) => {
    const [step, setStep] = useState('intro'); // intro, align_front, align_side, processing, complete
    const [guidance, setGuidance] = useState('Align vehicle within frame');
    const [scanProgress, setScanProgress] = useState(0);

    const handleStart = () => {
        setStep('align_front');
        setGuidance('Show the front bumper damage');
    };

    const handleCaptureFront = () => {
        setStep('align_side');
        setGuidance('Move LEFT to show side angle ⬅️');
    };

    const handleCaptureSide = () => {
        setStep('processing');
        setGuidance('Analyzing structural integrity...');

        // Simulate complex processing
        let progress = 0;
        const interval = setInterval(() => {
            progress += 5;
            setScanProgress(progress);

            if (progress === 30) setGuidance('Checking for hidden damages...');
            if (progress === 60) setGuidance('Calculating repair costs...');
            if (progress === 90) setGuidance('Finalizing report...');

            if (progress >= 100) {
                clearInterval(interval);
                setStep('complete');
                setGuidance('Assessment Complete');

                // Auto proceed
                setTimeout(() => {
                    onComplete({
                        type: 'Bumper + Fender',
                        severity: 'Major',
                        estimatedCost: 1250,
                        location: '123 Main St, Downtown'
                    });
                }, 3000);
            }
        }, 150);
    };

    return (
        <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 20 }}
            style={{
                width: '100%',
                height: '100%',
                background: '#000',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden'
            }}
        >
            {/* Header */}
            <div style={{
                padding: '16px',
                background: 'rgba(0,0,0,0.6)',
                backdropFilter: 'blur(4px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                position: 'absolute',
                top: 0, left: 0, right: 0,
                zIndex: 20
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444', boxShadow: '0 0 10px #ef4444' }} className="animate-pulse" />
                    <h3 style={{ color: 'white', fontSize: '14px', fontWeight: 600, letterSpacing: '1px' }}>ZIA VISION AI</h3>
                </div>
                <X size={24} color="white" style={{ cursor: 'pointer' }} />
            </div>

            {/* Camera View & AR Overlay */}
            <div style={{
                flex: 1,
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
            }}>
                {/* Background Image (Simulated Feed) */}
                <motion.img
                    key={step}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    src={step === 'align_side'
                        ? "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=600&auto=format&fit=crop" // Side view
                        : "https://images.unsplash.com/photo-1599256621730-535171e28e50?q=80&w=600&auto=format&fit=crop" // Front view
                    }
                    alt="Car Feed"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: step === 'processing' ? 'grayscale(100%) contrast(1.2)' : 'none'
                    }}
                />

                {/* AR Grid Overlay */}
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                    pointerEvents: 'none'
                }} />

                {/* Guidance Overlay */}
                <AnimatePresence>
                    {step === 'align_front' && (
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 1.2, opacity: 0 }}
                            style={{
                                position: 'absolute',
                                width: '70%',
                                height: '40%',
                                border: '2px dashed rgba(255, 255, 255, 0.5)',
                                borderRadius: '20px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <div style={{ position: 'absolute', top: -10, left: -10, width: 20, height: 20, borderTop: '4px solid #3b82f6', borderLeft: '4px solid #3b82f6' }} />
                            <div style={{ position: 'absolute', top: -10, right: -10, width: 20, height: 20, borderTop: '4px solid #3b82f6', borderRight: '4px solid #3b82f6' }} />
                            <div style={{ position: 'absolute', bottom: -10, left: -10, width: 20, height: 20, borderBottom: '4px solid #3b82f6', borderLeft: '4px solid #3b82f6' }} />
                            <div style={{ position: 'absolute', bottom: -10, right: -10, width: 20, height: 20, borderBottom: '4px solid #3b82f6', borderRight: '4px solid #3b82f6' }} />
                        </motion.div>
                    )}

                    {step === 'align_side' && (
                        <motion.div
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            style={{
                                position: 'absolute',
                                right: '20px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '10px'
                            }}
                        >
                            <ArrowLeft size={48} color="#fbbf24" className="animate-bounce" style={{ transform: 'rotate(0deg)' }} />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Processing Scanner */}
                {step === 'processing' && (
                    <motion.div
                        initial={{ top: '0%' }}
                        animate={{ top: '100%' }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        style={{
                            position: 'absolute',
                            left: 0, right: 0,
                            height: '4px',
                            background: '#3b82f6',
                            boxShadow: '0 0 20px #3b82f6',
                            zIndex: 10
                        }}
                    />
                )}

                {/* AI Text Guidance */}
                <div style={{
                    position: 'absolute',
                    top: '80px',
                    left: 0, right: 0,
                    display: 'flex',
                    justifyContent: 'center'
                }}>
                    <motion.div
                        key={guidance}
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        style={{
                            background: 'rgba(15, 23, 42, 0.8)',
                            backdropFilter: 'blur(8px)',
                            padding: '12px 24px',
                            borderRadius: '30px',
                            border: '1px solid rgba(255,255,255,0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px'
                        }}
                    >
                        {step === 'processing' ? <Scan size={18} className="animate-spin" color="#3b82f6" /> : <AlertCircle size={18} color="#fbbf24" />}
                        <span style={{ color: 'white', fontWeight: 600, fontSize: '14px' }}>{guidance}</span>
                    </motion.div>
                </div>

                {/* Processing Progress */}
                {step === 'processing' && (
                    <div style={{
                        position: 'absolute',
                        bottom: '140px',
                        left: '40px',
                        right: '40px',
                        height: '4px',
                        background: 'rgba(255,255,255,0.2)',
                        borderRadius: '2px',
                        overflow: 'hidden'
                    }}>
                        <motion.div
                            style={{
                                height: '100%',
                                background: '#3b82f6',
                                width: `${scanProgress}%`
                            }}
                        />
                    </div>
                )}
            </div>

            {/* Bottom Controls */}
            <div style={{
                padding: '32px',
                background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '20px'
            }}>
                {step === 'intro' && (
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={handleStart}
                        style={{
                            background: '#3b82f6',
                            color: 'white',
                            padding: '16px 32px',
                            borderRadius: '30px',
                            border: 'none',
                            fontSize: '16px',
                            fontWeight: 600,
                            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)'
                        }}
                    >
                        Start Assessment
                    </motion.button>
                )}

                {(step === 'align_front' || step === 'align_side') && (
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={step === 'align_front' ? handleCaptureFront : handleCaptureSide}
                        style={{
                            width: '72px',
                            height: '72px',
                            borderRadius: '50%',
                            background: 'transparent',
                            border: '4px solid white',
                            padding: '4px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <div style={{
                            width: '100%',
                            height: '100%',
                            background: 'white',
                            borderRadius: '50%'
                        }} />
                    </motion.button>
                )}

                {step === 'complete' && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        style={{
                            background: '#10b981',
                            width: '72px',
                            height: '72px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 0 20px #10b981'
                        }}
                    >
                        <CheckCircle2 size={40} color="white" />
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};

export default AssessmentInterface;
