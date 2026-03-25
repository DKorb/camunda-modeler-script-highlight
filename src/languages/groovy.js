import {LanguageSupport} from '@codemirror/language';
import {javaLanguage} from '@codemirror/lang-java';
import {createCompletionSource} from './camunda-completions.js';

const GROOVY_COMPLETIONS = [
    {label: 'def', type: 'keyword'},
    {label: 'in', type: 'keyword'},
    {label: 'as', type: 'keyword'},
    {label: 'trait', type: 'keyword'},
    {label: 'with', type: 'keyword'},
    {label: 'it', type: 'keyword'},
    {label: 'BigDecimal', type: 'class'},
    {label: 'println', type: 'function'},
    {label: 'collect', type: 'method', info: 'Groovy collection method'},
    {label: 'findAll', type: 'method', info: 'Groovy collection method'},
    {label: 'each', type: 'method', info: 'Groovy collection method'},
    {label: 'inject', type: 'method', info: 'Groovy collection method (reduce)'},
    {label: 'groupBy', type: 'method', info: 'Groovy collection method'},
    {label: 'sort', type: 'method', info: 'Groovy collection method'},
    {label: 'sum', type: 'method', info: 'Groovy collection method'},
    {label: 'any', type: 'method', info: 'Groovy collection method'},
    {label: 'every', type: 'method', info: 'Groovy collection method'},
    {label: 'collectEntries', type: 'method', info: 'Groovy collection method'},
    {label: 'unique', type: 'method', info: 'Groovy collection method'},
    {label: 'flatten', type: 'method', info: 'Groovy collection method'},
    {label: 'spread', type: 'method', info: 'Groovy spread operator'},
];

export function groovy() {
    return new LanguageSupport(javaLanguage, [
        javaLanguage.data.of({
            autocomplete: createCompletionSource(GROOVY_COMPLETIONS),
        }),
    ]);
}
