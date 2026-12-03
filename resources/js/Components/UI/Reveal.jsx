import { m } from 'framer-motion';
import { fadeUp, VIEWPORT } from './motion';

/** Seksi/kartu besar muncul halus sekali saat masuk viewport (§6.2). `as` = tag HTML (div, section, …). */
export default function Reveal({ as = 'div', className = '', children, ...rest }) {
    const Tag = m[as];

    return (
        <Tag
            className={className}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            {...rest}
        >
            {children}
        </Tag>
    );
}
