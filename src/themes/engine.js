import {EditorView} from '@codemirror/view';
import {syntaxHighlighting, HighlightStyle} from '@codemirror/language';
import {tags} from '@lezer/highlight';
import {BUILTIN_THEMES} from './builtin.js';
import {getCustomThemes, storeCustomThemes} from '../core/storage.js';

const TAG_MAP = {
    keyword: tags.keyword,
    string: tags.string,
    number: tags.number,
    comment: tags.comment,
    typeName: tags.typeName,
    variableName: tags.variableName,
    function: tags.function(tags.variableName),
    operator: tags.operator,
    bool: tags.bool,
    null: tags.null,
    definition: tags.definition(tags.variableName),
    propertyName: tags.propertyName,
};

const EDITOR_KEY_MAP = {
    background: ['&', 'bac' +
    'kgroundColor'],
    foreground: ['&', 'color'],
    gutterBackground: ['.cm-gutters', 'backgroundColor'],
    gutterForeground: ['.cm-gutters', 'color'],
    activeLineBackground: ['.cm-activeLine', 'backgroundColor'],
    cursorColor: ['.cm-cursor', 'borderLeftColor'],
    selectionBackground: ['&.cm-focused .cm-selectionBackground, .cm-selectionBackground', 'backgroundColor'],
};

let customThemesCache = null;

function loadCustomThemes() {
    if (!customThemesCache) {
        customThemesCache = getCustomThemes();
    }
    return customThemesCache;
}

export function getAllThemes() {
    return {...BUILTIN_THEMES, ...loadCustomThemes()};
}

function resolveHighlight(highlightArr) {
    return highlightArr
        .filter(h => TAG_MAP[h.tag])
        .map(h => {
            const entry = {tag: TAG_MAP[h.tag], color: h.color};
            if (h.fontStyle) entry.fontStyle = h.fontStyle;
            return entry;
        });
}

export function buildThemeExtensions(themeId) {
    const allThemes = getAllThemes();
    const t = allThemes[themeId] || allThemes.oneDark || Object.values(allThemes)[0];
    return [
        EditorView.theme({
            ...t.editor,
            '&': {
                ...t.editor['&'],
                fontSize: '13px',
                border: 'none',
                borderRadius: '0',
            },
            '&.cm-focused': {
                outline: '2px solid #1a73e8',
                outlineOffset: '-1px',
            },
            '.cm-scroller': {
                fontFamily: '"JetBrains Mono", "Fira Code", "Consolas", monospace',
                overflow: 'auto',
            },
            '.cm-gutters': {
                ...(t.editor['.cm-gutters'] || {}),
                border: 'none',
            },
        }),
        syntaxHighlighting(HighlightStyle.define(resolveHighlight(t.highlight))),
    ];
}

function hexToLuminance(hex) {
    const clean = hex.replaceAll('#', '');
    const r = Number.parseInt(clean.substring(0, 2), 16) / 255;
    const g = Number.parseInt(clean.substring(2, 4), 16) / 255;
    const b = Number.parseInt(clean.substring(4, 6), 16) / 255;
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function isLightTheme(themeId) {
    const allThemes = getAllThemes();
    const t = allThemes[themeId];
    if (!t) return false;
    const bg = t.editor['&']?.backgroundColor || '#000000';
    return hexToLuminance(bg) > 0.5;
}

function getThemeBarCSS(themeId) {
    if (isLightTheme(themeId)) {
        return {
            '--bar-bg': '#f0f0f0',
            '--bar-border': '#d0d0d0',
            '--bar-text': '#555',
            '--bar-select-bg': '#ffffff',
            '--bar-select-color': '#333',
            '--bar-select-border': '#c0c0c0',
            '--bar-btn-hover': 'rgba(0,0,0,0.08)',
            '--bar-badge-bg': 'rgba(0,0,0,0.08)',
            '--bar-badge-color': '#555',
        };
    }
    return {
        '--bar-bg': '#1e1e1e',
        '--bar-border': '#444',
        '--bar-text': '#999',
        '--bar-select-bg': '#2d2d2d',
        '--bar-select-color': '#ccc',
        '--bar-select-border': '#555',
        '--bar-btn-hover': 'rgba(255,255,255,0.1)',
        '--bar-badge-bg': 'rgba(255,255,255,0.1)',
        '--bar-badge-color': '#aaa',
    };
}

export function applyThemeBarCSS(wrapper, themeId) {
    const vars = getThemeBarCSS(themeId);
    Object.entries(vars).forEach(([key, value]) => {
        wrapper.style.setProperty(key, value);
    });
}

export function registerCustomTheme(id, themeData) {
    const custom = loadCustomThemes();
    custom[id] = themeData;
    customThemesCache = custom;
    storeCustomThemes(custom);
}

function importFormatToTheme(data) {
    const editorCSS = {'.cm-gutters': {border: 'none'}};
    Object.entries(EDITOR_KEY_MAP).forEach(([friendlyKey, [selector, prop]]) => {
        if (data.editor[friendlyKey]) {
            if (!editorCSS[selector]) editorCSS[selector] = {};
            editorCSS[selector][prop] = data.editor[friendlyKey];
        }
    });
    return {
        label: data.label,
        editor: editorCSS,
        highlight: data.highlight.map(h => {
            const entry = {tag: h.tag, color: h.color};
            if (h.fontStyle) entry.fontStyle = h.fontStyle;
            return entry;
        }),
    };
}

export function importThemeFromJSON(jsonString) {
    const data = JSON.parse(jsonString);

    if (!data.label || typeof data.label !== 'string') {
        throw new Error('Theme must have a "label" string');
    }
    if (!data.editor || typeof data.editor !== 'object') {
        throw new Error('Theme must have an "editor" object');
    }
    if (!Array.isArray(data.highlight)) {
        throw new TypeError('Theme must have a "highlight" array');
    }

    const validTags = Object.keys(TAG_MAP);
    for (const h of data.highlight) {
        if (!h.tag || !validTags.includes(h.tag)) {
            throw new Error(`Invalid highlight tag: "${h.tag}". Valid: ${validTags.join(', ')}`);
        }
        if (!h.color || !/^#[0-9a-fA-F]{3,8}$/.test(h.color)) {
            throw new Error(`Invalid color for tag "${h.tag}": "${h.color}"`);
        }
    }

    const id = data.label.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-').replaceAll(/^-|-$/g, '');
    if (!id) throw new Error('Theme label must contain alphanumeric characters');

    const theme = importFormatToTheme(data);
    return {id, theme};
}

export function buildThemeFromColors(label, editorColors, highlightColors) {
    const data = {label, editor: editorColors, highlight: highlightColors};
    return importFormatToTheme(data);
}

export {TAG_MAP, EDITOR_KEY_MAP};
