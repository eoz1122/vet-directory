import { flushSync } from 'react-dom';
import { cityFilterPatch, patchDirectoryParams, type DirectoryPatch } from './directoryFilters';

type Control = HTMLInputElement | HTMLSelectElement;

function readEdits(fields: Control[]) {
    const patch: DirectoryPatch = {};
    for (const field of fields) {
        if (!field.hasAttribute('data-directory-edited')) continue;
        if (field instanceof HTMLSelectElement && field.selectedIndex < 0) continue;
        switch (field.dataset.directoryField) {
            case 'city': Object.assign(patch, cityFilterPatch(field.value)); break;
            case 'district': patch.district = field.value === 'all' ? null : field.value; break;
            case 'evidence': patch.evidence = field.value === 'all' ? null : field.value; break;
            case 'mobile':
            case 'verified':
                if (field instanceof HTMLInputElement) patch[field.dataset.directoryField] = field.checked ? '1' : null;
                break;
            case 's': patch.s = field.value; break;
        }
    }
    return patch;
}

export function mountDirectory(mount: () => void) {
    const selector = '#root [data-directory-field]';
    const fields = Array.from(document.querySelectorAll<Control>(selector));
    const focused = fields.find(field => field === document.activeElement);
    const selection = focused instanceof HTMLInputElement ? [focused.selectionStart, focused.selectionEnd] : null;
    const edits = readEdits(fields);
    if (Object.keys(edits).length) {
        const url = new URL(window.location.href);
        url.search = patchDirectoryParams(url.searchParams, edits).toString();
        window.history.replaceState(window.history.state, '', url);
    }

    // Replace the snapshot in the same turn so a keystroke cannot land between capture and mount.
    flushSync(mount);
    if (!focused) return;
    const replacement = Array.from(document.querySelectorAll<Control>(selector))
        .find(field => field.dataset.directoryField === focused.dataset.directoryField);
    replacement?.focus({ preventScroll: true });
    if (selection && replacement instanceof HTMLInputElement) {
        replacement.setSelectionRange(selection[0], selection[1]);
    }
}
