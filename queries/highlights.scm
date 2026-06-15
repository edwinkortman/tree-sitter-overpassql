; Editor-agnostic highlights for tree-sitter-overpassql.
; Captures use the tree-sitter convention; editors map them to their themes.

(query_type) @keyword
(block_keyword) @keyword
"out" @keyword
(output_modifier) @keyword

(recurse_statement) @operator
(comparison_operator) @operator
"->" @operator
"-" @operator
"!" @operator
"~" @operator

(setting
  name: (identifier) @attribute)

[
  "around"
  "area"
  "pivot"
  "poly"
  "id"
  "newer"
  "user"
  "uid"
] @function.builtin

(tag_filter key: (identifier) @property)
(tag_filter key: (string) @property)
(tag_filter value: (identifier) @string)
(tag_filter value: (string) @string)

(input_set (identifier) @variable)
(standalone_input_set (identifier) @variable)
(assign_set (identifier) @variable)

(number) @number
(string) @string
(escape_sequence) @string.escape
(comment) @comment

[ ";" "," ":" "." ] @punctuation.delimiter
[ "(" ")" "[" "]" "{" "}" ] @punctuation.bracket
