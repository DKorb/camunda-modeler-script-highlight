import {startObserving} from './dom-observer.js';

export default function CamundaModelerScriptHighlight(eventBus) {
    console.log('[CamundaModelerScriptHighlight] Plugin loaded!');
    startObserving(eventBus);
}

CamundaModelerScriptHighlight.$inject = ['eventBus'];
