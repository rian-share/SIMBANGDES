/** Token motion tunggal (DESIGN-SYSTEM §5.2). Hanya opacity & transform yang dianimasikan. */
export const EASE = {
    out: [0.22, 1, 0.36, 1],
    in: [0.4, 0, 1, 1],
};

export const DUR = {
    fast: 0.15,
    base: 0.25,
    slow: 0.45,
    count: 1.2,
};

export const SPRING = {
    snappy: { type: 'spring', stiffness: 500, damping: 38 },
    soft: { type: 'spring', stiffness: 260, damping: 30 },
};

export const STAGGER = 0.05;
/** Anak ke-(MAX_STAGGER+1) dst. muncul bersamaan agar daftar panjang tidak terasa lambat. */
export const MAX_STAGGER = 8;
export const OFFSET_Y = 12;

/** Viewport reveal: sekali, begitu bagian mana pun terlihat. Ambang persentase gagal untuk grid yang lebih tinggi dari layar (tabel panjang tidak pernah muncul). */
export const VIEWPORT = { once: true, amount: 'some' };

export const fadeUp = {
    hidden: { opacity: 0, y: OFFSET_Y },
    show: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE.out } },
};

/** Tap tombol & kartu klik (§6.3). */
export const tapButton = { scale: 0.97 };
export const tapIcon = { scale: 0.92 };
export const hoverLift = { y: -2 };
