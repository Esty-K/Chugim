import React from 'react';
import { Link } from 'react-router-dom';
import { Menubar } from 'primereact/menubar';

export default function Navbar() {
    const items = [
        { label: 'דף הבית', icon: 'pi pi-home', to: '/' },
        { label: 'ייבוא Excel', icon: 'pi pi-upload', to: '/excel-import' }, // <-- הפריט החדש
        { label: 'חוגים', icon: 'pi pi-book', to: '/courses' },
        { label: 'מורות', icon: 'pi pi-user', to: '/teachers' },
        { label: 'רישום', icon: 'pi pi-users', to: '/families' },
        // ניתן להוסיף כאן עוד עמודים
    ];

    const start = <img alt="logo" src="../../logo.png" height="40" className="mr-2" />;

    return (
        <Menubar model={items.map(i => ({ ...i, command: () => window.location.href = i.to }))} start={start} />
    );
}
