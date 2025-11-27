import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, DollarSign, MapPin, Car, Bell, MessageSquare, FileText, Download, TrendingUp, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

const SuccessScreen = ({ data }) => {
    useEffect(() => {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            });
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    const documents = [
        { name: 'Claim_Approval.pdf', size: '1.2 MB' },
        { name: 'Repair_Estimate_v1.pdf', size: '850 KB' },
        { name: 'Accident_Report_Zoho.pdf', size: '2.4 MB' }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '24px',
                position: 'relative',
                overflowY: 'auto',
                overflowX: 'hidden'
            }}
        >
            {/* Animated background circles */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.2, 0.1]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{
                    position: 'absolute',
                    width: '300px',
                    height: '300px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, #10b981 0%, transparent 70%)',
                    top: '-100px',
                    right: '-100px',
                    pointerEvents: 'none'
                }}
            />

            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.1, 0.15, 0.1]
                }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                style={{
                    position: 'absolute',
                    width: '250px',
                    height: '250px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)',
                    bottom: '-80px',
                    left: '-80px',
                    pointerEvents: 'none'
                }}
            />

            {/* Success Icon */}
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '16px',
                    marginTop: '20px',
                    boxShadow: '0 10px 40px rgba(16, 185, 129, 0.4)',
                    flexShrink: 0
                }}
            >
                <CheckCircle2 size={40} color="white" />
            </motion.div>

            {/* Title */}
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                style={{
                    fontSize: '24px',
                    fontWeight: 700,
                    color: 'white',
                    marginBottom: '4px',
                    textAlign: 'center'
                }}
            >
                Claim Approved!
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                style={{
                    fontSize: '14px',
                    color: '#94a3b8',
                    marginBottom: '24px',
                    textAlign: 'center'
                }}
            >
                Instant payout processed via Zoho Books
            </motion.p>

            {/* Claim Details */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="glass-panel"
                style={{
                    width: '100%',
                    maxWidth: '400px',
                    padding: '20px',
                    marginBottom: '20px',
                    background: 'rgba(30, 41, 59, 0.7)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
            >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '8px',
                            background: 'rgba(59, 130, 246, 0.2)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <DollarSign size={20} color="#3b82f6" />
                        </div>
                        <div style={{ flex: 1 }}>
                            <p style={{ fontSize: '12px', color: '#94a3b8' }}>Payout Amount</p>
                            <p style={{ fontSize: '20px', fontWeight: 700, color: '#3b82f6' }}>${data?.estimatedCost}</p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '8px',
                            background: 'rgba(16, 185, 129, 0.2)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Car size={20} color="#10b981" />
                        </div>
                        <div style={{ flex: 1 }}>
                            <p style={{ fontSize: '12px', color: '#94a3b8' }}>Damage Type</p>
                            <p style={{ fontSize: '16px', fontWeight: 600, color: 'white' }}>{data?.type}</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Generated Documents */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                style={{
                    width: '100%',
                    maxWidth: '400px',
                    marginBottom: '24px'
                }}
            >
                <h3 style={{ color: '#94a3b8', fontSize: '12px', fontWeight: 600, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Generated Documents
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {documents.map((doc, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.1)' }}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '12px',
                                background: 'rgba(255, 255, 255, 0.05)',
                                borderRadius: '12px',
                                cursor: 'pointer',
                                border: '1px solid rgba(255, 255, 255, 0.05)'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <FileText size={18} color="#94a3b8" />
                                <div>
                                    <p style={{ color: 'white', fontSize: '13px', fontWeight: 500 }}>{doc.name}</p>
                                    <p style={{ color: '#64748b', fontSize: '11px' }}>{doc.size}</p>
                                </div>
                            </div>
                            <Download size={16} color="#3b82f6" />
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                style={{
                    width: '100%',
                    maxWidth: '400px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    marginBottom: '24px'
                }}
            >
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                        width: '100%',
                        padding: '16px',
                        background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                        color: 'white',
                        borderRadius: '12px',
                        fontSize: '16px',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)',
                        border: 'none',
                        cursor: 'pointer'
                    }}
                >
                    <Car size={20} />
                    Get Uber Voucher
                </motion.button>
            </motion.div>

            {/* Impact Metrics */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                style={{
                    display: 'flex',
                    gap: '16px',
                    marginTop: 'auto',
                    paddingTop: '20px',
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    width: '100%',
                    maxWidth: '400px'
                }}
            >
                <div style={{ flex: 1, textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '4px' }}>
                        <TrendingUp size={14} color="#10b981" />
                        <span style={{ color: '#94a3b8', fontSize: '11px' }}>Avg Time</span>
                    </div>
                    <p style={{ color: 'white', fontWeight: 700, fontSize: '16px' }}>58s</p>
                </div>
                <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }} />
                <div style={{ flex: 1, textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '4px' }}>
                        <ShieldCheck size={14} color="#3b82f6" />
                        <span style={{ color: '#94a3b8', fontSize: '11px' }}>Fraud Check</span>
                    </div>
                    <p style={{ color: 'white', fontWeight: 700, fontSize: '16px' }}>100%</p>
                </div>
            </motion.div>

            {/* Alert notification */}
            <motion.div
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
                className="glass-panel"
                style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    maxWidth: '300px',
                    background: 'rgba(16, 185, 129, 0.1)',
                    border: '1px solid rgba(16, 185, 129, 0.2)',
                    borderRadius: '12px'
                }}
            >
                <Bell size={16} color="#10b981" />
                <p style={{ fontSize: '12px', color: '#94a3b8' }}>
                    Agent alerted in Zoho Cliq
                </p>
            </motion.div>
        </motion.div>
    );
};

export default SuccessScreen;
