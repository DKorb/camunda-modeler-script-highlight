import {LanguageSupport} from '@codemirror/language';
import {javaLanguage} from '@codemirror/lang-java';
import {createCompletionSource} from './camunda-completions.js';

const JAVA_COMPLETIONS = [
    {label: 'DelegateExecution', type: 'class', info: 'Camunda execution interface'},
    {label: 'DelegateTask', type: 'class', info: 'Camunda task interface'},
    {label: 'BpmnError', type: 'class', info: 'BPMN Error for process error handling'},
    {label: 'ProcessEngine', type: 'class', info: 'Camunda process engine'},
    {label: 'RuntimeService', type: 'class', info: 'Camunda runtime service'},
    {label: 'TaskService', type: 'class', info: 'Camunda task service'},
    {label: 'HistoryService', type: 'class', info: 'Camunda history service'},
    {label: 'RepositoryService', type: 'class', info: 'Camunda repository service'},
    {label: 'Variables', type: 'class', info: 'Camunda Variables factory'},
    {label: 'org.camunda.bpm.engine.delegate.BpmnError', type: 'class'},
    {label: 'org.camunda.bpm.engine.delegate.DelegateExecution', type: 'class'},
    {label: 'org.camunda.bpm.engine.delegate.DelegateTask', type: 'class'},
    {label: 'org.camunda.bpm.engine.delegate.JavaDelegate', type: 'class'},
    {label: 'org.camunda.bpm.engine.RuntimeService', type: 'class'},
    {label: 'org.camunda.bpm.engine.TaskService', type: 'class'},
    {label: 'org.camunda.bpm.engine.variable.Variables', type: 'class'},
    {label: '@Override', type: 'keyword'},
    {label: 'String', type: 'class'},
    {label: 'Integer', type: 'class'},
    {label: 'Long', type: 'class'},
    {label: 'Boolean', type: 'class'},
    {label: 'BigDecimal', type: 'class'},
    {label: 'HashMap', type: 'class'},
    {label: 'ArrayList', type: 'class'},
    {label: 'List', type: 'class'},
    {label: 'Map', type: 'class'},
    {label: 'Logger', type: 'class'},
    {label: 'System.out.println', type: 'function'},
    {label: 'System.currentTimeMillis', type: 'function', detail: '()'},
];

export function java() {
    return new LanguageSupport(javaLanguage, [
        javaLanguage.data.of({
            autocomplete: createCompletionSource(JAVA_COMPLETIONS),
        }),
    ]);
}
