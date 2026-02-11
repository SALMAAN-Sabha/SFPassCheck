import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedSectionProps {
    children: React.ReactNode;
    id?: string;
    delay?: number;
}

const AnimatedSection: React.FC<AnimatedSectionProps> = ({ children, id, delay = 0 }) => {
    return (
        <motion.section
            id={id}
            className="section"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.2 }}
        >
            {children}
        </motion.section>
    );
};

export default AnimatedSection;
