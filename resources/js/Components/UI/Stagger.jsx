import { m } from 'framer-motion';
import { Children, cloneElement, isValidElement } from 'react';
import { DUR, EASE, MAX_STAGGER, OFFSET_Y, STAGGER, VIEWPORT } from './motion';

const item = {
    hidden: { opacity: 0, y: OFFSET_Y },
    // Indeks dibatasi MAX_STAGGER: anak ke-9 dst. muncul bersama anak ke-8.
    show: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: DUR.base, ease: EASE.out, delay: Math.min(i, MAX_STAGGER - 1) * STAGGER },
    }),
};

/**
 * Pembungkus daftar (baris KPI, grid kartu): anak <Stagger.Item> muncul berurutan sekali saat terlihat (§6.2).
 * Kelas grid diteruskan lewat className agar Stagger bisa langsung menjadi elemen grid.
 */
export default function Stagger({ as = 'div', className = '', children, ...rest }) {
    const Tag = m[as];
    let index = 0;

    return (
        <Tag className={className} initial="hidden" whileInView="show" viewport={VIEWPORT} {...rest}>
            {Children.map(children, (child) =>
                isValidElement(child) && child.type === StaggerItem ? cloneElement(child, { custom: index++ }) : child,
            )}
        </Tag>
    );
}

function StaggerItem({ as = 'div', className = '', children, ...rest }) {
    const Tag = m[as];

    return (
        <Tag className={className} variants={item} {...rest}>
            {children}
        </Tag>
    );
}

Stagger.Item = StaggerItem;
