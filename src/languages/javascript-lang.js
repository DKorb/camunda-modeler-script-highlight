import {LanguageSupport} from '@codemirror/language';
import {javascriptLanguage} from '@codemirror/lang-javascript';
import {createCompletionSource} from './camunda-completions.js';

const JS_COMPLETIONS = [
    {label: 'Java.type', type: 'function', info: 'GraalJS/Nashorn: load Java class', detail: '(String className)'},
    {label: 'Java.from', type: 'function', info: 'Convert Java collection to JS array'},
    {label: 'Java.to', type: 'function', info: 'Convert JS array to Java collection'},
    {label: 'new java.util.HashMap()', type: 'text', info: 'Create Java HashMap'},
    {label: 'new java.util.ArrayList()', type: 'text', info: 'Create Java ArrayList'},
    {label: 'java.util.UUID.randomUUID()', type: 'text', info: 'Generate random UUID'},
    {label: 'java.util.HashMap', type: 'class', info: 'Java HashMap'},
    {label: 'java.util.ArrayList', type: 'class', info: 'Java ArrayList'},
    {label: 'java.util.Arrays', type: 'class', info: 'Java Arrays utility'},
    {label: 'java.util.Collections', type: 'class', info: 'Java Collections utility'},
    {label: 'java.util.UUID', type: 'class', info: 'Java UUID'},
    {label: 'java.util.Date', type: 'class', info: 'Java Date'},
    {label: 'java.lang.System', type: 'class', info: 'Java System'},
    {label: 'java.lang.Integer', type: 'class', info: 'Java Integer'},
    {label: 'java.lang.Long', type: 'class', info: 'Java Long'},
    {label: 'java.lang.String', type: 'class', info: 'Java String'},
    {label: 'java.text.SimpleDateFormat', type: 'class', info: 'Java date formatter'},
    {label: 'java.net.URL', type: 'class', info: 'Java URL'},
    {label: 'java.net.HttpURLConnection', type: 'class', info: 'Java HTTP connection'},
    {label: 'java.io.BufferedReader', type: 'class', info: 'Java buffered reader'},
    {label: 'java.io.InputStreamReader', type: 'class', info: 'Java input stream reader'},
    {label: 'java.util.logging.Logger', type: 'class', info: 'Java logging'},
    {label: 'org.camunda.bpm.engine.delegate.BpmnError', type: 'class', info: 'BPMN Error'},
    {label: 'org.camunda.bpm.engine.variable.Variables', type: 'class', info: 'Camunda Variables factory'},
    {label: 'JSON.stringify', type: 'function', info: 'Convert to JSON string'},
    {label: 'JSON.parse', type: 'function', info: 'Parse JSON string'},
    {label: 'parseInt', type: 'function'},
    {label: 'parseFloat', type: 'function'},
    {label: 'print', type: 'function', info: 'Nashorn print to stdout'},
    {label: 'Math.round', type: 'function'},
    {label: 'Math.floor', type: 'function'},
    {label: 'Math.ceil', type: 'function'},
    {label: 'Math.abs', type: 'function'},
    {label: 'Math.max', type: 'function'},
    {label: 'Math.min', type: 'function'},
    {label: 'Math.random', type: 'function'},
];

export function javascript() {
    return new LanguageSupport(javascriptLanguage, [
        javascriptLanguage.data.of({
            autocomplete: createCompletionSource(JS_COMPLETIONS),
        }),
    ]);
}
