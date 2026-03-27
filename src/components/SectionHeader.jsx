import { motion } from 'framer-motion'

export default function SectionHeader({ badge, title, titleAccent, subtitle, align = 'center' }) {
    return (
        <div className={`${align === 'center' ? 'text-center' : 'text-left'} mb-4`}>
            {badge && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-sm font-medium mb-4`}
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                    {badge}
                </motion.div>
            )}
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl md:text-5xl font-bold text-white mb-4"
            >
                {title}
                {titleAccent && <span className="text-gradient">{titleAccent}</span>}
            </motion.h2>
            {subtitle && (
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className={`text-slate-400 text-base md:text-lg ${align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}
                >
                    {subtitle}
                </motion.p>
            )}
        </div>
    )
}
