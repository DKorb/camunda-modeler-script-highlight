import {MIN_HEIGHT, MAX_HEIGHT} from '../core/storage.js';

export function createResizeHandle(editorContainer, onResizeEnd) {
    const handle = document.createElement('div');
    handle.className = 'cm-resize-handle';

    let startY = 0;
    let startH = 0;

    function onMouseMove(e) {
        const newH = Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, startH + (e.clientY - startY)));
        editorContainer.style.height = newH + 'px';
    }

    function onMouseUp() {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        onResizeEnd(Number.parseInt(editorContainer.style.height, 10));
    }

    handle.addEventListener('mousedown', (e) => {
        e.preventDefault();
        startY = e.clientY;
        startH = editorContainer.offsetHeight;
        document.body.style.cursor = 'ns-resize';
        document.body.style.userSelect = 'none';
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    });

    return handle;
}
