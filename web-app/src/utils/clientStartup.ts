import { removePrerenderedHeadMetadata } from './prerenderMetadata';

export async function startClient(prepare: () => Promise<unknown>, mount: () => void) {
    try {
        await prepare();
        removePrerenderedHeadMetadata();
        mount();
    } catch {
        // Preserve the readable snapshot, never report a successful interactive boot.
        const notice = document.createElement('div');
        notice.setAttribute('role', 'alert');
        notice.className = 'startup-error';
        notice.append('Interactive features could not load. Your saved filters have not been applied. ');
        const reload = document.createElement('a');
        reload.href = window.location.href;
        reload.textContent = 'Reload this page';
        notice.append(reload);
        document.body.prepend(notice);
    }
}
