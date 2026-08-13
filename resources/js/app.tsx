import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import type { ComponentType } from 'react';

createInertiaApp({
    resolve: (name) => {
        const pages = import.meta.glob<{ default: ComponentType<Record<string, unknown>> }>('./Pages/**/*.tsx');
        return pages[`./Pages/${name}.tsx`]().then((module) => module.default);
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
});
