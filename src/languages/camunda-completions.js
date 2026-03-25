const CAMUNDA_COMPLETIONS = [
    {label: 'execution', type: 'variable', info: 'DelegateExecution instance'},
    {label: 'execution.getVariable', type: 'method', detail: '(String name)'},
    {label: 'execution.setVariable', type: 'method', detail: '(String name, Object value)'},
    {label: 'execution.getProcessInstanceId', type: 'method', detail: '()'},
    {label: 'execution.getBusinessKey', type: 'method', detail: '()'},
    {label: 'execution.getProcessEngineServices', type: 'method', detail: '()'},
    {label: 'execution.getCurrentActivityId', type: 'method', detail: '()'},
    {label: 'execution.getCurrentActivityName', type: 'method', detail: '()'},
    {label: 'execution.setVariableLocal', type: 'method', detail: '(String name, Object value)'},
    {label: 'execution.getVariableLocal', type: 'method', detail: '(String name)'},
    {label: 'execution.getProcessDefinitionId', type: 'method', detail: '()'},
    {label: 'execution.getVariableNames', type: 'method', detail: '()'},
    {label: 'execution.removeVariable', type: 'method', detail: '(String name)'},
    {label: 'execution.hasVariable', type: 'method', detail: '(String name)'},
    {label: 'task', type: 'variable', info: 'DelegateTask instance'},
    {label: 'task.getAssignee', type: 'method', detail: '()'},
    {label: 'task.setAssignee', type: 'method', detail: '(String userId)'},
    {label: 'task.getCandidates', type: 'method', detail: '()'},
    {label: 'task.addCandidateUser', type: 'method', detail: '(String userId)'},
    {label: 'task.addCandidateGroup', type: 'method', detail: '(String groupId)'},
    {label: 'task.getId', type: 'method', detail: '()'},
    {label: 'task.getName', type: 'method', detail: '()'},
    {label: 'task.getEventName', type: 'method', detail: '()'},
];

export function createCompletionSource(extraCompletions) {
    const allCompletions = [...CAMUNDA_COMPLETIONS, ...extraCompletions];

    return function completionSource(context) {
        const word = context.matchBefore(/[\w.]+/);
        if (!word || (word.from === word.to && !context.explicit)) return null;

        return {
            from: word.from,
            options: allCompletions.filter(c =>
                c.label.toLowerCase().includes(word.text.toLowerCase())
            ),
        };
    };
}
