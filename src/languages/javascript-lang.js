import {LanguageSupport} from '@codemirror/language';
import {javascriptLanguage} from '@codemirror/lang-javascript';
import {createCompletionSource} from './camunda-completions.js';

const JS_COMPLETIONS = [
    {label: 'var', type: 'keyword'},
    {label: 'function', type: 'keyword'},
    {label: 'typeof', type: 'keyword'},
    {label: 'instanceof', type: 'keyword'},
    {label: 'java.util.HashMap', type: 'class', info: 'Java HashMap for JS interop'},
    {label: 'java.util.ArrayList', type: 'class', info: 'Java ArrayList for JS interop'},
    {label: 'java.util.UUID', type: 'class', info: 'Java UUID generator'},
    {label: 'java.util.Date', type: 'class', info: 'Java Date'},
    {label: 'java.lang.System', type: 'class', info: 'Java System class'},
    {label: 'java.text.SimpleDateFormat', type: 'class', info: 'Java date formatter'},
    {label: 'java.net.URL', type: 'class', info: 'Java URL'},
    {label: 'java.net.HttpURLConnection', type: 'class', info: 'Java HTTP connection'},
    {label: 'java.io.BufferedReader', type: 'class', info: 'Java buffered reader'},
    {label: 'java.io.InputStreamReader', type: 'class', info: 'Java input stream reader'},
    {label: 'java.util.logging.Logger', type: 'class', info: 'Java logging'},
    {label: 'org.camunda.bpm.engine.delegate.BpmnError', type: 'class', info: 'BPMN Error'},
    {label: 'JSON.stringify', type: 'function', info: 'Convert to JSON string'},
    {label: 'JSON.parse', type: 'function', info: 'Parse JSON string'},
    {label: 'parseInt', type: 'function'},
    {label: 'parseFloat', type: 'function'},
    {label: 'Math.round', type: 'function'},
    {label: 'Math.floor', type: 'function'},
    {label: 'Math.ceil', type: 'function'},
    {label: 'Math.max', type: 'function'},
    {label: 'Math.min', type: 'function'},
];

export function javascript() {
    return new LanguageSupport(javascriptLanguage, [
        javascriptLanguage.data.of({
            autocomplete: createCompletionSource(JS_COMPLETIONS),
        }),
    ]);
}
