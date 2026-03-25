import {foldAll, unfoldAll} from '@codemirror/language';
import {indentSelection} from '@codemirror/commands';
import {EditorView} from '@codemirror/view';
import {
    getAllThemes,
    buildThemeExtensions,
    applyThemeBarCSS,
} from '../themes/engine.js';
import {
    getStoredTheme,
    storeTheme,
    getStoredWordWrap,
    storeWordWrap,
} from '../core/storage.js';
import {getLanguageLabel} from '../languages';
import {openThemeCreator} from '../themes/creator.js';
import {element} from '../core/dom-utils.js';

const REPO_URL = 'https://github.com/DKorb/camunda-modeler-script-highlight';
const VERSION = '1.0.0';

const GITHUB_ICON_SVG = '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">'
    + '<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38'
    + ' 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15'
    + '-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51'
    + '-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0'
    + ' 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2'
    + '-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29'
    + '.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8'
    + 'c0-4.42-3.58-8-8-8z"/></svg>';

function separator() {
    return element('span', 'cm-toolbar-separator');
}

function createThemeDropdown(onThemeChange) {
    const select = element('select', 'cm-theme-select');
    refreshThemeOptions(select);
    select.value = getStoredTheme();

    select.addEventListener('change', () => {
        const themeId = select.value;
        storeTheme(themeId);
        onThemeChange(themeId);
    });

    return select;
}

export function refreshThemeOptions(select) {
    const current = select.value || getStoredTheme();
    select.innerHTML = '';
    const themes = getAllThemes();
    Object.entries(themes).forEach(([id, theme]) => {
        const opt = element('option');
        opt.value = id;
        opt.textContent = theme.label;
        opt.selected = id === current;
        select.appendChild(opt);
    });
}

export function refreshAllThemeDropdowns() {
    const current = getStoredTheme();
    document.querySelectorAll('.cm-theme-select').forEach(select => {
        refreshThemeOptions(select);
        select.value = current;
    });
}

function createFormatBadge(scriptFormat) {
    return element('span', 'cm-format-badge', getLanguageLabel(scriptFormat));
}

function createButton(label, title, onClick) {
    const btn = element('button', 'cm-toolbar-btn', label);
    btn.title = title;
    btn.addEventListener('click', onClick);
    return btn;
}

export function createToolbar(wrapper, config) {
    const {
        view,
        scriptFormat,
        getActiveEditors,
    } = config;

    const bar = element('div', 'cm-theme-bar');

    bar.appendChild(element('span', 'cm-theme-label', 'Theme:'));

    const themeSelect = createThemeDropdown((themeId) => {
        const editors = getActiveEditors();
        editors.forEach(entry => {
            entry.view.dispatch({
                effects: entry.themeCompartment.reconfigure(buildThemeExtensions(themeId)),
            });
            applyThemeBarCSS(entry.wrapper, themeId);
        });
        document.querySelectorAll('.cm-theme-select').forEach(s => {
            s.value = themeId;
        });
    });
    bar.appendChild(themeSelect);

    bar.appendChild(createFormatBadge(scriptFormat));

    bar.appendChild(separator());

    bar.appendChild(createButton('Format', 'Auto-indent code', () => {
        view.focus();
        view.dispatch({
            selection: {anchor: 0, head: view.state.doc.length},
        });
        indentSelection(view);
    }));

    bar.appendChild(createButton('Copy', 'Copy code to clipboard', () => {
        const text = view.state.doc.toString();
        navigator.clipboard.writeText(text).catch(() => {
        });
    }));

    bar.appendChild(createButton('Fold', 'Fold all code blocks', () => {
        foldAll(view);
    }));

    bar.appendChild(createButton('Unfold', 'Unfold all code blocks', () => {
        unfoldAll(view);
    }));

    let wordWrapEnabled = getStoredWordWrap();
    const wrapBtn = createButton(
        wordWrapEnabled ? 'Wrap: On' : 'Wrap: Off',
        'Toggle word wrap',
        () => {
            wordWrapEnabled = !wordWrapEnabled;
            storeWordWrap(wordWrapEnabled);
            wrapBtn.textContent = wordWrapEnabled ? 'Wrap: On' : 'Wrap: Off';
            const editors = getActiveEditors();
            editors.forEach(entry => {
                entry.view.dispatch({
                    effects: entry.wrapCompartment.reconfigure(
                        wordWrapEnabled ? EditorView.lineWrapping : []
                    ),
                });
            });
            document.querySelectorAll('.cm-toolbar-btn').forEach(btn => {
                if (btn.title === 'Toggle word wrap') {
                    btn.textContent = wordWrapEnabled ? 'Wrap: On' : 'Wrap: Off';
                }
            });
        }
    );
    bar.appendChild(wrapBtn);

    bar.appendChild(separator());

    bar.appendChild(createButton('Theme Creator', 'Create or import custom theme', () => {
        openThemeCreator();
    }));

    const repoLink = element('a', 'cm-toolbar-repo-link');
    repoLink.href = REPO_URL;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.title = 'View on GitHub';
    repoLink.innerHTML = GITHUB_ICON_SVG + ' v' + VERSION;
    repoLink.addEventListener('click', (e) => {
        e.preventDefault();
        try {
            window.require('electron').shell.openExternal(REPO_URL);
        } catch {
            window.open(REPO_URL, '_blank');
        }
    });
    bar.appendChild(repoLink);

    wrapper.insertBefore(bar, wrapper.firstChild);
    return bar;
}
