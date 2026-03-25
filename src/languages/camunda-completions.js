const CAMUNDA_COMPLETIONS = [
    {label: 'execution', type: 'variable', info: 'DelegateExecution instance'},
    {label: 'execution.getVariable', type: 'method', detail: '(String name)', info: 'Get process variable'},
    {label: 'execution.setVariable', type: 'method', detail: '(String name, Object value)', info: 'Set process variable'},
    {label: 'execution.getVariableLocal', type: 'method', detail: '(String name)', info: 'Get local variable'},
    {label: 'execution.setVariableLocal', type: 'method', detail: '(String name, Object value)', info: 'Set local variable'},
    {label: 'execution.getVariables', type: 'method', detail: '()', info: 'Get all variables as Map'},
    {label: 'execution.getVariableNames', type: 'method', detail: '()', info: 'Get all variable names'},
    {label: 'execution.hasVariable', type: 'method', detail: '(String name)', info: 'Check if variable exists'},
    {label: 'execution.removeVariable', type: 'method', detail: '(String name)', info: 'Remove process variable'},
    {label: 'execution.getProcessInstanceId', type: 'method', detail: '()', info: 'Current process instance ID'},
    {label: 'execution.getProcessDefinitionId', type: 'method', detail: '()', info: 'Process definition ID'},
    {label: 'execution.getBusinessKey', type: 'method', detail: '()', info: 'Process business key'},
    {label: 'execution.setBusinessKey', type: 'method', detail: '(String businessKey)', info: 'Set business key'},
    {label: 'execution.getCurrentActivityId', type: 'method', detail: '()', info: 'Current BPMN element ID'},
    {label: 'execution.getCurrentActivityName', type: 'method', detail: '()', info: 'Current BPMN element name'},
    {label: 'execution.getActivityInstanceId', type: 'method', detail: '()', info: 'Activity instance ID'},
    {label: 'execution.getParentActivityInstanceId', type: 'method', detail: '()', info: 'Parent activity instance ID'},
    {label: 'execution.getProcessEngineServices', type: 'method', detail: '()', info: 'Access engine services'},
    {label: 'execution.getTenantId', type: 'method', detail: '()', info: 'Tenant ID'},
    {label: 'execution.getSuperExecution', type: 'method', detail: '()', info: 'Parent execution (call activity)'},
    {label: 'execution.getParentId', type: 'method', detail: '()', info: 'Parent execution ID'},
    {label: 'execution.getId', type: 'method', detail: '()', info: 'Execution ID'},
    {label: 'execution.createIncident', type: 'method', detail: '(String type, String config)', info: 'Create an incident'},
    {label: 'task', type: 'variable', info: 'DelegateTask instance'},
    {label: 'task.getId', type: 'method', detail: '()', info: 'Task ID'},
    {label: 'task.getName', type: 'method', detail: '()', info: 'Task name'},
    {label: 'task.setName', type: 'method', detail: '(String name)', info: 'Set task name'},
    {label: 'task.getAssignee', type: 'method', detail: '()', info: 'Current assignee'},
    {label: 'task.setAssignee', type: 'method', detail: '(String userId)', info: 'Set assignee'},
    {label: 'task.getOwner', type: 'method', detail: '()', info: 'Task owner'},
    {label: 'task.setOwner', type: 'method', detail: '(String userId)', info: 'Set task owner'},
    {label: 'task.addCandidateUser', type: 'method', detail: '(String userId)', info: 'Add candidate user'},
    {label: 'task.addCandidateGroup', type: 'method', detail: '(String groupId)', info: 'Add candidate group'},
    {label: 'task.deleteCandidateUser', type: 'method', detail: '(String userId)', info: 'Remove candidate user'},
    {label: 'task.deleteCandidateGroup', type: 'method', detail: '(String groupId)', info: 'Remove candidate group'},
    {label: 'task.getCandidates', type: 'method', detail: '()', info: 'All identity links'},
    {label: 'task.getDescription', type: 'method', detail: '()', info: 'Task description'},
    {label: 'task.setDescription', type: 'method', detail: '(String desc)', info: 'Set description'},
    {label: 'task.getPriority', type: 'method', detail: '()', info: 'Task priority'},
    {label: 'task.setPriority', type: 'method', detail: '(int priority)', info: 'Set priority'},
    {label: 'task.getDueDate', type: 'method', detail: '()', info: 'Task due date'},
    {label: 'task.setDueDate', type: 'method', detail: '(Date dueDate)', info: 'Set due date'},
    {label: 'task.getFollowUpDate', type: 'method', detail: '()', info: 'Follow-up date'},
    {label: 'task.setFollowUpDate', type: 'method', detail: '(Date date)', info: 'Set follow-up date'},
    {label: 'task.getVariable', type: 'method', detail: '(String name)', info: 'Get task variable'},
    {label: 'task.setVariable', type: 'method', detail: '(String name, Object value)', info: 'Set task variable'},
    {label: 'task.getEventName', type: 'method', detail: '()', info: 'Lifecycle event (create/assign/complete/delete)'},
    {label: 'task.getExecution', type: 'method', detail: '()', info: 'Associated execution'},
    {label: 'task.getProcessInstanceId', type: 'method', detail: '()', info: 'Process instance ID'},
    {label: 'task.getTaskDefinitionKey', type: 'method', detail: '()', info: 'BPMN task definition key'},
    {label: 'task.getTenantId', type: 'method', detail: '()', info: 'Tenant ID'},
    {label: 'task.complete', type: 'method', detail: '()', info: 'Complete the task'},
    {label: 'connector', type: 'variable', info: 'ConnectorRequest instance (HTTP connector)'},
    {label: 'connector.getRequestUrl', type: 'method', detail: '()'},
    {label: 'connector.setRequestUrl', type: 'method', detail: '(String url)'},
    {label: 'connector.getRequestMethod', type: 'method', detail: '()'},
    {label: 'connector.setRequestMethod', type: 'method', detail: '(String method)'},
    {label: 'connector.getRequestParameter', type: 'method', detail: '(String name)'},
    {label: 'connector.setRequestParameter', type: 'method', detail: '(String name, Object value)'},
    {label: 'throw new BpmnError', type: 'keyword', info: 'Throw BPMN error to trigger error boundary event'},
    {label: 'S()', type: 'function', info: 'Camunda Spin JSON/XML helper', detail: '(String input)'},
    {label: 'XML()', type: 'function', info: 'Camunda Spin XML helper', detail: '(String input)'},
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
