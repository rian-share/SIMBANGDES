import '../css/app.css';
import { createInertiaApp } from '@inertiajs/react';
import { LazyMotion, MotionConfig } from 'framer-motion';
import { LucideProvider } from 'lucide-react';
import { createRoot } from 'react-dom/client';
import { DUR, EASE } from './Components/UI/motion';

const pages = import.meta.glob('./Pages/**/*.jsx');
const loadMotionFeatures = () => import('./motionFeatures').then((mod) => mod.default);

createInertiaApp({
    title: (title) => (title ? `${title} - SIMBANGDES` : 'SIMBANGDES'),
    resolve: (name) => {
        const page = pages[`./Pages/${name}.jsx`];
        if (!page) throw new Error(`Halaman tidak ditemukan: ${name}`);
        return page();
    },
    setup({ el, App, props }) {
        // reducedMotion="user": transform/layout dimatikan otomatis bila OS meminta kurangi gerak.
        // domMax dibutuhkan untuk layoutId (indikator aktif); strict memaksa pemakaian m.* (DESIGN-SYSTEM §5.1).
        createRoot(el).render(
            <MotionConfig reducedMotion="user" transition={{ duration: DUR.base, ease: EASE.out }}>
                <LazyMotion features={loadMotionFeatures} strict>
                    <LucideProvider strokeWidth={1.75}>
                        <App {...props} />
                    </LucideProvider>
                </LazyMotion>
            </MotionConfig>,
        );
    },
});
