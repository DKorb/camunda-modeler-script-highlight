import {EditorView, keymap, lineNumbers, highlightActiveLine, drawSelection} from '@codemirror/view';
import {EditorState, Compartment} from '@codemirror/state';
import {defaultKeymap, history, historyKeymap, indentWithTab} from '@codemirror/commands';
import {bracketMatching, foldGutter, indentOnInput} from '@codemirror/language';
import {closeBrackets, closeBracketsKeymap, autocompletion} from '@codemirror/autocomplete';
import {searchKeymap, highlightSelectionMatches} from '@codemirror/search';
import {buildThemeExtensions, applyThemeBarCSS} from '../themes/engine.js';
import {detectScriptFormat, createLanguageCompartment} from '../languages';
import {createToolbar} from '../toolbar/toolbar.js';
import {createResizeHandle} from './resize.js';
import {rainbowBrackets} from './rainbow-brackets.js';
import {
    getStoredTheme,
    getStoredHeight,
    storeHeight,
    getStoredWordWrap,
    MARKER_ATTR,
} from '../core/storage.js';

const activeEditors = [];

export function getActiveEditors() {
    return activeEditors;
}

export function cleanupOrphanedEditors() {
    for (let i = activeEditors.length - 1; i >= 0; i--) {
        if (!document.body.contains(activeEditors[i].wrapper)) {
            activeEditors[i].view.destroy();
            activeEditors.splice(i, 1);
        }
    }
}

export function updateAllEditorThemes(themeId) {
    activeEditors.forEach(entry => {
        entry.view.dispatch({
            effects: entry.themeCompartment.reconfigure(buildThemeExtensions(themeId)),
        });
        applyThemeBarCSS(entry.wrapper, themeId);
    });
    document.querySelectorAll('.cm-theme-select').forEach(s => {
        s.value = themeId;
    });
}

function updateAllEditorHeights(height) {
    document.querySelectorAll('.cm-editor-container').forEach(c => {
        c.style.height = height + 'px';
    });
}

export function createEditor(textarea) {
    const themeCompartment = new Compartment();
    const wrapCompartment = new Compartment();
    const currentTheme = getStoredTheme();
    const scriptFormat = detectScriptFormat(textarea);
    const {compartment: langCompartment, extension: langExtension} = createLanguageCompartment(scriptFormat);
    const wordWrapEnabled = getStoredWordWrap();

    const extensions = [
        lineNumbers(),
        highlightActiveLine(),
        drawSelection(),
        indentOnInput(),
        bracketMatching(),
        closeBrackets(),
        foldGutter(),
        history(),
        highlightSelectionMatches(),
        autocompletion(),
        langExtension,
        rainbowBrackets(),
        themeCompartment.of(buildThemeExtensions(currentTheme)),
        wrapCompartment.of(wordWrapEnabled ? EditorView.lineWrapping : []),
        keymap.of([
            ...defaultKeymap,
            ...historyKeymap,
            ...closeBracketsKeymap,
            ...searchKeymap,
            indentWithTab,
            {
                key: 'Mod-s',
                run: () => {
                    document.dispatchEvent(new KeyboardEvent('keydown', {
                        key: 's',
                        code: 'KeyS',
                        ctrlKey: true,
                        bubbles: true,
                    }));
                    return true;
                },
            },
        ]),
        EditorView.updateListener.of((update) => {
            if (update.docChanged) {
                const value = update.state.doc.toString();
                const nativeSetter = Object.getOwnPropertyDescriptor(
                    HTMLTextAreaElement.prototype, 'value'
                ).set;
                nativeSetter.call(textarea, value);
                textarea.dispatchEvent(new Event('input', {bubbles: true}));
            }
        }),
    ];

    const state = EditorState.create({
        doc: textarea.value || '',
        extensions,
    });

    const wrapper = document.createElement('div');
    wrapper.className = 'cm-script-editor-wrapper';

    const editorContainer = document.createElement('div');
    editorContainer.className = 'cm-editor-container';
    editorContainer.style.height = getStoredHeight() + 'px';

    const view = new EditorView({state, parent: editorContainer});

    wrapper.appendChild(editorContainer);
    wrapper.appendChild(createResizeHandle(editorContainer, (finalHeight) => {
        storeHeight(finalHeight);
        updateAllEditorHeights(finalHeight);
    }));

    const editorEntry = {
        view,
        wrapper,
        themeCompartment,
        wrapCompartment,
        langCompartment,
        scriptFormat,
    };

    activeEditors.push(editorEntry);

    createToolbar(wrapper, {
        view,
        themeCompartment,
        wrapCompartment,
        scriptFormat,
        getActiveEditors,
    });

    applyThemeBarCSS(wrapper, currentTheme);

    textarea.style.display = 'none';
    textarea.parentNode.insertBefore(wrapper, textarea.nextSibling);
    textarea.setAttribute(MARKER_ATTR, 'true');

    return editorEntry;
}
