import {Compartment} from '@codemirror/state';
import {groovy} from './groovy.js';
import {javascript} from './javascript-lang.js';
import {python} from './python-lang.js';
import {java} from './java-lang.js';

const FORMAT_MAP = {
    groovy: groovy,
    javascript: javascript,
    js: javascript,
    python: python,
    java: java,
};

const FORMAT_LABELS = {
    groovy: 'Groovy',
    javascript: 'JavaScript',
    js: 'JavaScript',
    python: 'Python',
    java: 'Java',
};

function getLanguageExtension(scriptFormat) {
    const key = (scriptFormat || '').toLowerCase().trim();
    const factory = FORMAT_MAP[key] || java;
    return factory();
}

export function getLanguageLabel(scriptFormat) {
    const key = (scriptFormat || '').toLowerCase().trim();
    return FORMAT_LABELS[key] || scriptFormat || 'Java';
}

export function detectScriptFormat(textarea) {
    let container = textarea.closest('.bio-properties-panel-group')
        || textarea.closest('[data-group-id]')
        || textarea.closest('.bpp-properties-group');

    if (!container) {
        container = textarea.parentElement?.closest('.bio-properties-panel');
    }

    if (container) {
        const formatInput = container.querySelector(
            'input[name="scriptFormat"], select[name="scriptFormat"], ' +
            '[id*="scriptFormat"] input, [id*="scriptFormat"] select, ' +
            '[data-entry-id*="scriptFormat"] input, [data-entry-id*="scriptFormat"] select'
        );
        if (formatInput?.value) {
            return formatInput.value.toLowerCase().trim();
        }
    }

    const panel = textarea.closest('.bio-properties-panel') || document.querySelector('.bio-properties-panel');
    if (panel) {
        const allInputs = panel.querySelectorAll('input, select');
        for (const input of allInputs) {
            const name = input.name || input.id || '';
            if (name.toLowerCase().includes('scriptformat') && input.value) {
                return input.value.toLowerCase().trim();
            }
        }
    }

    return 'groovy';
}

export function createLanguageCompartment(scriptFormat) {
    const compartment = new Compartment();
    return {
        compartment,
        extension: compartment.of(getLanguageExtension(scriptFormat)),
    };
}
