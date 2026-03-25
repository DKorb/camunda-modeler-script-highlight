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

    wrapper.insertBefore(bar, wrapper.firstChild);
    return bar;
}
