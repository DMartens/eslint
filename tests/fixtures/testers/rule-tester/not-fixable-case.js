/**
 * @fileoverview Rule to check behavior when a case is not fixable
 * @author Daniel Martens
 */

//------------------------------------------------------------------------------
// Rule Definition
//------------------------------------------------------------------------------

"use strict";

module.exports = {
    meta: {
        fixable: "code",
        schema: []
    },
    create(context) {
        var sourceCode = context.sourceCode;

        return {
            "VariableDeclaration"(node) {
                if (node.kind === "var") {
                    context.report({
                        node: node,
                        loc: sourceCode.getFirstToken(node).loc,
                        message: "Bad var.",
                        fix(fixer) {
                            return node.declarations.length === 1 ? fixer.remove(sourceCode.getFirstToken(node)) : null;
                        }
                    })
                }
            }
        };
    }
};
