import {EditorView, lineNumbers, highlightActiveLine, drawSelection} from '@codemirror/view';
import {EditorState, Compartment} from '@codemirror/state';
import {bracketMatching, foldGutter, indentOnInput, syntaxHighlighting, HighlightStyle} from '@codemirror/language';
import {java} from '@codemirror/lang-java';
import {
    getAllThemes,
    registerCustomTheme,
    importThemeFromJSON,
    buildThemeFromColors,
    TAG_MAP,
    EDITOR_KEY_MAP,
} from './engine.js';
import {getStoredTheme, storeTheme} from '../core/storage.js';
import {element} from '../core/dom-utils.js';
import {updateAllEditorThemes} from '../editor/editor.js';
import {refreshAllThemeDropdowns} from '../toolbar/toolbar.js';

const PREVIEW_CODE = `def name = "hello"
int count = 42
boolean active = true

if (count > 0 && active) {
    println(name)
}`;

const EDITOR_FIELDS = [
    {key: 'background', label: 'Background'},
    {key: 'foreground', label: 'Text Color'},
    {key: 'gutterBackground', label: 'Gutter BG'},
    {key: 'gutterForeground', label: 'Gutter Text'},
    {key: 'activeLineBackground', label: 'Active Line'},
    {key: 'cursorColor', label: 'Cursor'},
    {key: 'selectionBackground', label: 'Selection'},
];

const HIGHLIGHT_FIELDS = [
    {tag: 'keyword', label: 'Keyword'},
    {tag: 'string', label: 'String'},
    {tag: 'number', label: 'Number'},
    {tag: 'comment', label: 'Comment'},
    {tag: 'typeName', label: 'Type Name'},
    {tag: 'variableName', label: 'Variable'},
    {tag: 'function', label: 'Function'},
    {tag: 'operator', label: 'Operator'},
    {tag: 'bool', label: 'Boolean'},
    {tag: 'null', label: 'Null'},
    {tag: 'definition', label: 'Definition'},
    {tag: 'propertyName', label: 'Property'},
];

function rgbaToHex(rgba) {
    if (rgba.startsWith('#')) {
        if (rgba.length === 4) {
            return '#' + rgba[1] + rgba[1] + rgba[2] + rgba[2] + rgba[3] + rgba[3];
        }
        return rgba.substring(0, 7);
    }
    const match = rgba.match(/[\d.]+/g);
    if (!match) return '#000000';
    const r = Number.parseInt(match[0], 10);
    const g = Number.parseInt(match[1], 10);
    const b = Number.parseInt(match[2], 10);
    return '#' + [r, g, b].map(c => c.toString(16).padStart(2, '0')).join('');
}

function extractEditorColors(theme) {
    const colors = {};
    Object.entries(EDITOR_KEY_MAP).forEach(([friendlyKey, [selector, prop]]) => {
        const selectorData = theme.editor[selector];
        if (selectorData && selectorData[prop]) {
            colors[friendlyKey] = rgbaToHex(selectorData[prop]);
        }
    });
    if (!colors.background) colors.background = '#282c34';
    if (!colors.foreground) colors.foreground = '#abb2bf';
    if (!colors.gutterBackground) colors.gutterBackground = colors.background;
    if (!colors.gutterForeground) colors.gutterForeground = '#636d83';
    if (!colors.activeLineBackground) colors.activeLineBackground = '#2c313c';
    if (!colors.cursorColor) colors.cursorColor = '#528bff';
    if (!colors.selectionBackground) colors.selectionBackground = '#3e4451';
    return colors;
}

function extractHighlightColors(theme) {
    const colors = {};
    theme.highlight.forEach(h => {
        colors[h.tag] = {color: h.color, fontStyle: h.fontStyle || ''};
    });
    HIGHLIGHT_FIELDS.forEach(f => {
        if (!colors[f.tag]) colors[f.tag] = {color: '#cccccc', fontStyle: ''};
    });
    return colors;
}

function buildPreviewTheme(editorColors, highlightColors) {
    const highlightDefs = Object.entries(highlightColors)
        .filter(([tag]) => TAG_MAP[tag])
        .map(([tag, {color, fontStyle}]) => {
            const def = {tag: TAG_MAP[tag], color};
            if (fontStyle) def.fontStyle = fontStyle;
            return def;
        });

    return [
        EditorView.theme({
            '&': {
                backgroundColor: editorColors.background,
                color: editorColors.foreground,
                fontSize: '13px',
                border: 'none',
                borderRadius: '0',
            },
            '.cm-gutters': {
                backgroundColor: editorColors.gutterBackground,
                color: editorColors.gutterForeground,
                border: 'none',
            },
            '.cm-activeLine': {backgroundColor: editorColors.activeLineBackground},
            '.cm-cursor': {borderLeftColor: editorColors.cursorColor},
            '&.cm-focused .cm-selectionBackground, .cm-selectionBackground': {
                backgroundColor: editorColors.selectionBackground,
            },
            '.cm-scroller': {
                fontFamily: '"JetBrains Mono", "Fira Code", "Consolas", monospace',
                overflow: 'auto',
            },
        }),
        syntaxHighlighting(HighlightStyle.define(highlightDefs)),
    ];
}

export function openThemeCreator() {
    if (document.querySelector('.cm-theme-creator-overlay')) return;

    const allThemes = getAllThemes();
    const currentThemeId = getStoredTheme();
    const baseTheme = allThemes[currentThemeId] || allThemes.oneDark;

    let editorColors = extractEditorColors(baseTheme);
    let highlightColors = extractHighlightColors(baseTheme);

    const overlay = element('div', 'cm-theme-creator-overlay');
    const modal = element('div', 'cm-theme-creator-modal');

    const header = element('div', 'cm-theme-creator-header');
    const title = element('span', 'cm-theme-creator-title', 'Theme Creator');
    const closeBtn = element('button', 'cm-theme-creator-close', '\u00D7');
    closeBtn.addEventListener('click', () => overlay.remove());
    header.appendChild(title);
    header.appendChild(closeBtn);
    modal.appendChild(header);

    const body = element('div', 'cm-theme-creator-body');

    const leftPanel = element('div', 'cm-theme-creator-left');
    const rightPanel = element('div', 'cm-theme-creator-right');

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.className = 'cm-theme-creator-input';
    nameInput.placeholder = 'Theme name...';
    nameInput.value = 'My Custom Theme';

    const nameRow = element('div', 'cm-theme-creator-row');
    nameRow.appendChild(element('label', 'cm-theme-creator-field-label', 'Name:'));
    nameRow.appendChild(nameInput);
    leftPanel.appendChild(nameRow);

    const baseSelect = document.createElement('select');
    baseSelect.className = 'cm-theme-creator-select';
    Object.entries(allThemes).forEach(([id, theme]) => {
        const opt = element('option');
        opt.value = id;
        opt.textContent = theme.label;
        opt.selected = id === currentThemeId;
        baseSelect.appendChild(opt);
    });

    const baseRow = element('div', 'cm-theme-creator-row');
    baseRow.appendChild(element('label', 'cm-theme-creator-field-label', 'Start from:'));
    baseRow.appendChild(baseSelect);
    leftPanel.appendChild(baseRow);

    const previewCompartment = new Compartment();
    let previewView = null;

    function updatePreview() {
        if (!previewView) return;
        previewView.dispatch({
            effects: previewCompartment.reconfigure(
                buildPreviewTheme(editorColors, highlightColors)
            ),
        });
    }

    function createColorRow(label, value, onChange) {
        const row = element('div', 'cm-theme-creator-color-row');
        const lbl = element('span', 'cm-theme-creator-color-label', label);
        const colorInput = document.createElement('input');
        colorInput.type = 'color';
        colorInput.className = 'cm-theme-creator-color-input';
        colorInput.value = value;
        const hexDisplay = element('span', 'cm-theme-creator-hex', value);

        colorInput.addEventListener('input', () => {
            hexDisplay.textContent = colorInput.value;
            onChange(colorInput.value);
            updatePreview();
        });

        row.appendChild(lbl);
        row.appendChild(colorInput);
        row.appendChild(hexDisplay);
        return {row, colorInput, hexDisplay};
    }

    const editorSection = element('div', 'cm-theme-creator-section');
    editorSection.appendChild(element('div', 'cm-theme-creator-section-title', 'Editor Colors'));

    const editorColorInputs = {};
    EDITOR_FIELDS.forEach(field => {
        const {row, colorInput, hexDisplay} = createColorRow(
            field.label,
            editorColors[field.key] || '#000000',
            (val) => {
                editorColors[field.key] = val;
            }
        );
        editorColorInputs[field.key] = {colorInput, hexDisplay};
        editorSection.appendChild(row);
    });
    leftPanel.appendChild(editorSection);

    const highlightSection = element('div', 'cm-theme-creator-section');
    highlightSection.appendChild(element('div', 'cm-theme-creator-section-title', 'Syntax Colors'));

    const highlightColorInputs = {};
    HIGHLIGHT_FIELDS.forEach(field => {
        const currentColor = highlightColors[field.tag]?.color || '#cccccc';
        const {row, colorInput, hexDisplay} = createColorRow(
            field.label,
            currentColor,
            (val) => {
                if (!highlightColors[field.tag]) highlightColors[field.tag] = {};
                highlightColors[field.tag].color = val;
            }
        );
        highlightColorInputs[field.tag] = {colorInput, hexDisplay};
        highlightSection.appendChild(row);
    });
    leftPanel.appendChild(highlightSection);

    function syncColorInputs() {
        Object.entries(editorColorInputs).forEach(([key, {colorInput, hexDisplay}]) => {
            colorInput.value = editorColors[key] || '#000000';
            hexDisplay.textContent = colorInput.value;
        });
        Object.entries(highlightColorInputs).forEach(([tag, {colorInput, hexDisplay}]) => {
            const val = highlightColors[tag]?.color || '#cccccc';
            colorInput.value = val;
            hexDisplay.textContent = val;
        });
    }

    baseSelect.addEventListener('change', () => {
        const selectedTheme = allThemes[baseSelect.value];
        if (!selectedTheme) return;
        editorColors = extractEditorColors(selectedTheme);
        highlightColors = extractHighlightColors(selectedTheme);
        syncColorInputs();
        updatePreview();
    });

    body.appendChild(leftPanel);
    body.appendChild(rightPanel);
    modal.appendChild(body);

    const footer = element('div', 'cm-theme-creator-footer');

    const importBtn = element('button', 'cm-theme-creator-btn', 'Import JSON');
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.json';
    fileInput.style.display = 'none';

    fileInput.addEventListener('change', () => {
        const file = fileInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const {id, theme} = importThemeFromJSON(reader.result);
                registerCustomTheme(id, theme);
                refreshAllThemeDropdowns();
                nameInput.value = theme.label;
                editorColors = extractEditorColors(theme);
                highlightColors = extractHighlightColors(theme);
                syncColorInputs();
                updatePreview();
            } catch (err) {
                alert('Import error: ' + err.message);
            }
        };
        reader.readAsText(file);
        fileInput.value = '';
    });

    importBtn.addEventListener('click', () => fileInput.click());
    footer.appendChild(fileInput);
    footer.appendChild(importBtn);

    const exportBtn = element('button', 'cm-theme-creator-btn', 'Export JSON');
    exportBtn.addEventListener('click', () => {
        const label = nameInput.value.trim() || 'Custom Theme';
        const highlightArr = Object.entries(highlightColors).map(([tag, {color, fontStyle}]) => {
            const entry = {tag, color};
            if (fontStyle) entry.fontStyle = fontStyle;
            return entry;
        });
        const exportData = {label, editor: {...editorColors}, highlight: highlightArr};
        const json = JSON.stringify(exportData, null, 2);
        const blob = new Blob([json], {type: 'application/json'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = label.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-') + '.json';
        a.click();
        URL.revokeObjectURL(url);
    });
    footer.appendChild(exportBtn);

    const saveBtn = element('button', 'cm-theme-creator-btn cm-theme-creator-btn-primary', 'Save Theme');
    saveBtn.addEventListener('click', () => {
        const label = nameInput.value.trim();
        if (!label) {
            alert('Please enter a theme name');
            return;
        }
        const id = label.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-').replaceAll(/^-|-$/g, '');
        if (!id) {
            alert('Theme name must contain alphanumeric characters');
            return;
        }
        const highlightArr = Object.entries(highlightColors).map(([tag, {color, fontStyle}]) => {
            const entry = {tag, color};
            if (fontStyle) entry.fontStyle = fontStyle;
            return entry;
        });
        const theme = buildThemeFromColors(label, {...editorColors}, highlightArr);
        registerCustomTheme(id, theme);
        storeTheme(id);
        refreshAllThemeDropdowns();
        updateAllEditorThemes(id);
        overlay.remove();
    });
    footer.appendChild(saveBtn);

    modal.appendChild(footer);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    const previewState = EditorState.create({
        doc: PREVIEW_CODE,
        extensions: [
            lineNumbers(),
            highlightActiveLine(),
            drawSelection(),
            indentOnInput(),
            bracketMatching(),
            foldGutter(),
            java(),
            previewCompartment.of(buildPreviewTheme(editorColors, highlightColors)),
            EditorView.editable.of(false),
        ],
    });

    previewView = new EditorView({
        state: previewState,
        parent: rightPanel,
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.remove();
    });
}
