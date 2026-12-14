import { removePrerenderedHeadMetadata } from './prerenderMetadata';

export const CLIENT_STARTUP_TIMEOUT_MS = 20_000;

export async function startClient(prepare: () => Promise<unknown>, mount: () => void) {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
        // Only prerendered directory pages need the handoff. Load it with their existing listing code.
        const directory = document.querySelector('#root [data-directory-field]') ? import('./directoryStartup') : null;
        const [, handoff] = await Promise.race([
            Promise.all([prepare(), directory]),
            new Promise<never>((_, reject) => {
                timer = setTimeout(() => reject(new Error('Page download timed out')), CLIENT_STARTUP_TIMEOUT_MS);
            }),
        ]);
        removePrerenderedHeadMetadata();
        if (handoff) handoff.mountDirectory(mount);
        else mount();
    } catch {
        // Preserve the readable snapshot, never report a successful interactive boot.
        if (document.documentElement.hasAttribute('data-directory-pending') && document.getElementById('directory-recovery')) {
            document.documentElement.setAttribute('data-directory-unavailable', '');
            return;
        }
        const notice = document.createElement('div');
        notice.setAttribute('role', 'alert');
        notice.className = 'startup-error';
        notice.append('Interactive features could not load. Your saved filters have not been applied. ');
        const reload = document.createElement('a');
        reload.href = window.location.href;
        reload.textContent = 'Reload this page';
        notice.append(reload);
        document.body.prepend(notice);
    } finally {
        clearTimeout(timer);
    }
}
