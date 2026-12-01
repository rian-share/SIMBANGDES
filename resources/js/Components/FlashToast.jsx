import { tampilkanFlash } from '@/alert';
import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';

/**
 * Pesan flash server → SweetAlert2 (DESIGN-SYSTEM §10.9). Objek flash baru di tiap respons,
 * jadi pesan yang sama berturut-turut tetap tampil. Tidak merender apa pun.
 */
export default function FlashToast() {
    const { flash } = usePage().props;

    useEffect(() => {
        tampilkanFlash(flash);
    }, [flash]);

    return null;
}
