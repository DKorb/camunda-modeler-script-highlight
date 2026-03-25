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
    {label: 'assert', type: 'keyword'},
    {label: 'BigDecimal', type: 'class'},
    {label: 'GString', type: 'class'},
    {label: 'println', type: 'function'},
    {label: 'sleep', type: 'function', detail: '(long millis)'},
    {label: 'collect', type: 'method', info: 'Transform elements'},
    {label: 'findAll', type: 'method', info: 'Filter elements'},
    {label: 'find', type: 'method', info: 'Find first matching element'},
    {label: 'each', type: 'method', info: 'Iterate elements'},
    {label: 'eachWithIndex', type: 'method', info: 'Iterate with index'},
    {label: 'inject', type: 'method', info: 'Reduce/fold'},
    {label: 'groupBy', type: 'method', info: 'Group by key'},
    {label: 'countBy', type: 'method', info: 'Count by key'},
    {label: 'sort', type: 'method', info: 'Sort elements'},
    {label: 'sum', type: 'method', info: 'Sum elements'},
    {label: 'min', type: 'method', info: 'Minimum element'},
    {label: 'max', type: 'method', info: 'Maximum element'},
    {label: 'any', type: 'method', info: 'Any element matches'},
    {label: 'every', type: 'method', info: 'All elements match'},
    {label: 'collectEntries', type: 'method', info: 'Collect into map'},
    {label: 'unique', type: 'method', info: 'Remove duplicates'},
    {label: 'flatten', type: 'method', info: 'Flatten nested collections'},
    {label: 'take', type: 'method', info: 'Take first N elements'},
    {label: 'drop', type: 'method', info: 'Drop first N elements'},
    {label: 'reverse', type: 'method', info: 'Reverse collection'},
    {label: 'join', type: 'method', info: 'Join elements as string'},
    {label: 'split', type: 'method', info: 'Split string'},
    {label: 'tokenize', type: 'method', info: 'Groovy string tokenize'},
    {label: 'toInteger', type: 'method', info: 'Convert to Integer'},
    {label: 'toLong', type: 'method', info: 'Convert to Long'},
    {label: 'toBigDecimal', type: 'method', info: 'Convert to BigDecimal'},
    {label: 'withDefault', type: 'method', info: 'Map with default value'},
    {label: 'leftShift', type: 'method', info: 'Groovy << operator'},
    {label: 'spread', type: 'method', info: 'Groovy spread operator *.'},
];

export function groovy() {
    return new LanguageSupport(javaLanguage, [
        javaLanguage.data.of({
            autocomplete: createCompletionSource(GROOVY_COMPLETIONS),
        }),
    ]);
}
