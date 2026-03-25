import {LanguageSupport} from '@codemirror/language';
import {pythonLanguage} from '@codemirror/lang-python';
import {createCompletionSource} from './camunda-completions.js';

const PYTHON_COMPLETIONS = [
    {label: 'import java.util.Date', type: 'text', info: 'Import Java Date'},
    {label: 'import java.util.ArrayList', type: 'text', info: 'Import Java ArrayList'},
    {label: 'import java.util.HashMap', type: 'text', info: 'Import Java HashMap'},
    {label: 'import java.util.UUID', type: 'text', info: 'Import Java UUID'},
    {label: 'import java.text.SimpleDateFormat', type: 'text', info: 'Import Java formatter'},
    {label: 'from java.lang import System', type: 'text', info: 'Import System'},
    {label: 'from org.camunda.bpm.engine.delegate import BpmnError', type: 'text', info: 'Import BpmnError'},
    {label: 'from org.camunda.bpm.engine.variable import Variables', type: 'text', info: 'Import Variables'},
    {label: 'BpmnError', type: 'class', info: 'BPMN Error for process error handling'},
    {label: 'Variables', type: 'class', info: 'Camunda Variables factory'},
    {label: 'print', type: 'function'},
    {label: 'str', type: 'function'},
    {label: 'int', type: 'function'},
    {label: 'float', type: 'function'},
    {label: 'len', type: 'function'},
    {label: 'range', type: 'function'},
    {label: 'enumerate', type: 'function'},
    {label: 'isinstance', type: 'function'},
    {label: 'round', type: 'function'},
    {label: 'sum', type: 'function'},
    {label: 'sorted', type: 'function'},
    {label: 'dict', type: 'class'},
    {label: 'list', type: 'class'},
    {label: 'tuple', type: 'class'},
    {label: 'set', type: 'class'},
];

export function python() {
    return new LanguageSupport(pythonLanguage, [
        pythonLanguage.data.of({
            autocomplete: createCompletionSource(PYTHON_COMPLETIONS),
        }),
    ]);
}
