const DEFAULT_HEIGHT = 250;
export const MIN_HEIGHT = 100;
export const MAX_HEIGHT = 800;
export const MARKER_ATTR = 'data-cm-attached';

const KEYS = {
    theme: 'camunda-script-highlight-theme',
    height: 'camunda-script-highlight-height',
    wordWrap: 'camunda-script-highlight-word-wrap',
    customThemes: 'camunda-script-highlight-custom-themes',
};

function get(key, fallback) {
    try {
        return localStorage.getItem(key) ?? fallback;
    } catch {
        return fallback;
    }
}

function set(key, value) {
    try {
        localStorage.setItem(key, String(value));
    } catch {
    }
}

export function getStoredTheme() {
    return get(KEYS.theme, 'oneDark');
}

export function storeTheme(id) {
    set(KEYS.theme, id);
}

export function getStoredHeight() {
    return Number.parseInt(get(KEYS.height, DEFAULT_HEIGHT), 10) || DEFAULT_HEIGHT;
}

export function storeHeight(h) {
    set(KEYS.height, h);
}

export function getStoredWordWrap() {
    return get(KEYS.wordWrap, 'false') === 'true';
}

export function storeWordWrap(enabled) {
    set(KEYS.wordWrap, enabled);
}

export function getCustomThemes() {
    try {
        const raw = localStorage.getItem(KEYS.customThemes);
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

export function storeCustomThemes(themes) {
    try {
        localStorage.setItem(KEYS.customThemes, JSON.stringify(themes));
    } catch {
    }
}
