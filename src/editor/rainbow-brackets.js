import {ViewPlugin, Decoration} from '@codemirror/view';
import {syntaxTree} from '@codemirror/language';
import {RangeSetBuilder} from '@codemirror/state';

const BRACKET_COLORS = [
    '#ffd700',
    '#da70d6',
    '#179fff',
    '#00cc96',
    '#ff6b6b',
    '#ff9f43',
];

const bracketStyles = BRACKET_COLORS.map((color, i) =>
    Decoration.mark({class: `cm-rb-${i}`})
);

const OPEN_BRACKETS = new Set(['(', '[', '{']);
const CLOSE_BRACKETS = new Set([')', ']', '}']);

function buildDecorations(view) {
    const builder = new RangeSetBuilder();
    const doc = view.state.doc;
    const tree = syntaxTree(view.state);
    const stack = [];
    const decorations = [];

    tree.iterate({
        enter(node) {
            const text = doc.sliceString(node.from, node.to);
            if (node.from === node.to) return;

            if (text.length === 1 && OPEN_BRACKETS.has(text)) {
                const depth = stack.length % BRACKET_COLORS.length;
                stack.push({char: text, depth});
                decorations.push({from: node.from, to: node.to, depth});
            } else if (text.length === 1 && CLOSE_BRACKETS.has(text)) {
                const last = stack.pop();
                const depth = last ? last.depth : 0;
                decorations.push({from: node.from, to: node.to, depth});
            }
        },
    });

    decorations.sort((a, b) => a.from - b.from || a.to - b.to);

    for (const dec of decorations) {
        builder.add(dec.from, dec.to, bracketStyles[dec.depth]);
    }

    return builder.finish();
}

const rainbowBracketsPlugin = ViewPlugin.define(view => {
    const plugin = {
        decorations: buildDecorations(view),
        update(update) {
            if (update.docChanged || update.viewportChanged) {
                plugin.decorations = buildDecorations(update.view);
            }
        },
    };
    return plugin;
}, {decorations: v => v.decorations});

export function rainbowBrackets() {
    return rainbowBracketsPlugin;
}
