import {registerBpmnJSPlugin} from 'camunda-modeler-plugin-helpers';
import CamundaModelerScriptHighlight from './plugin.js';

registerBpmnJSPlugin({
    __init__: ['camundaModelerScriptHighlight'],
    camundaModelerScriptHighlight: ['type', CamundaModelerScriptHighlight],
});
