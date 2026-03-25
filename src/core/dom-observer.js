import {createEditor, cleanupOrphanedEditors} from '../editor/editor.js';
import {MARKER_ATTR} from './storage.js';

const LOG_PREFIX = '[CamundaModelerScriptHighlight]';

const SELECTORS = [
    '.bio-properties-panel textarea[name="script"]',
    '.bio-properties-panel textarea[id*="script"]',
    'textarea[name="script"]',
    'textarea[id*="script"]',
];

function tryAttach() {
    cleanupOrphanedEditors();

    for (const selector of SELECTORS) {
        document.querySelectorAll(selector).forEach((textarea) => {
            if (textarea.hasAttribute(MARKER_ATTR)) {
                if (textarea.nextElementSibling?.classList.contains('cm-script-editor-wrapper')) {
                    return;
                } else {
                    console.log(LOG_PREFIX, 'Orphaned textarea detected, re-attaching');
                    textarea.removeAttribute(MARKER_ATTR);
                    textarea.style.display = '';
                }
            }

            textarea.style.display = 'none';

            console.log(LOG_PREFIX, 'Attaching editor to textarea');
            createEditor(textarea);
        });
    }
}

export function startObserving(eventBus) {
    const observer = new MutationObserver(() => {
        requestAnimationFrame(tryAttach);
    });
    observer.observe(document.body, {childList: true, subtree: true});

    eventBus.on('selection.changed', () => {
        setTimeout(tryAttach, 200);
        setTimeout(tryAttach, 500);
    });

    document.body.addEventListener('click', (e) => {
        if (e.target.closest('.bio-properties-panel, .properties-panel, .bpp-properties-panel')) {
            setTimeout(tryAttach, 100);
            setTimeout(tryAttach, 300);
        }
    });

    tryAttach();
}
