/**
 * @file Tree-sitter grammar for OverpassQL (Overpass API query language)
 * @author Edwin Kortman <edwin.kortman@pm.me>
 * @license MIT
 */

/* eslint-disable arrow-parens */
/* eslint-disable camelcase */

module.exports = grammar({
  name: 'overpassql',

  word: $ => $.identifier,

  extras: $ => [/\s/, $.comment],

  rules: {
    source_file: $ => repeat($._statement),

    _statement: $ => choice(
      $.setting_block,
      seq(
        choice(
          $.query_statement,
          $.union_statement,
          $.difference_statement,
          $.recurse_statement,
          $.output_statement,
          $.block_statement,
          $.standalone_input_set,
        ),
        optional($.assign_set),
        ';',
      ),
    ),

    // -- Settings: [out:json][timeout:25][bbox:...]; ---------------------
    setting_block: $ => seq(repeat1($.setting), ';'),

    setting: $ => seq(
      '[',
      field('name', $.identifier),
      ':',
      field('value', $._setting_value),
      repeat(seq(',', $._setting_value)),
      ']',
    ),

    _setting_value: $ => choice($._signed_number, $.identifier, $.string),

    bbox: $ => seq(
      $._signed_number, ',', $._signed_number, ',',
      $._signed_number, ',', $._signed_number,
    ),

    // -- Query statements: node[...](...); ------------------------------
    query_statement: $ => seq(
      field('type', $.query_type),
      repeat(choice($.tag_filter, $.spatial_filter, $.input_set)),
    ),

    query_type: _ => choice(
      'node', 'way', 'relation', 'rel', 'nwr', 'nw', 'nr', 'wr',
      'area', 'derived', 'is_in', 'timeline',
    ),

    // Tag filters: [k], [k=v], [k!=v], [k~"re"], [!k], ["k"="v"], [~"k"~"v"]
    tag_filter: $ => seq(
      '[',
      optional('!'),
      choice(
        seq(
          field('key', $._key),
          optional(seq(
            field('operator', $.comparison_operator),
            field('value', $._value),
          )),
        ),
        // regex key match: [~"key_re"~"val_re"]
        seq(
          '~', field('key', $.string),
          '~', field('value', $.string),
        ),
      ),
      ']',
    ),

    comparison_operator: _ => choice('=', '!=', '~', '!~'),

    _key: $ => choice($.string, $.identifier),
    _value: $ => choice($.string, $.identifier, $.number),

    // Spatial / set filters in parentheses
    spatial_filter: $ => seq(
      '(',
      choice(
        $.bbox,
        $.around_filter,
        $.area_filter,
        $.poly_filter,
        $.id_filter,
        $.pivot_filter,
        $.newer_filter,
        $.user_filter,
      ),
      ')',
    ),

    around_filter: $ => seq(
      'around',
      optional(seq('.', $.identifier)),
      ':',
      $.number,
      optional(seq(',', $._signed_number, ',', $._signed_number)),
    ),

    area_filter: $ => seq('area', optional(seq('.', $.identifier)),
      optional(seq(':', $.number))),

    pivot_filter: $ => seq('pivot', optional(seq('.', $.identifier))),

    poly_filter: $ => seq('poly', ':', $.string),

    id_filter: $ => seq(
      'id', ':', $.number, repeat(seq(',', $.number)),
    ),

    newer_filter: $ => seq('newer', ':', $.string),

    user_filter: $ => seq(
      choice('user', 'uid'), ':', choice($.string, $.number),
    ),

    // -- Union: ( stmt; stmt; ); ----------------------------------------
    union_statement: $ => seq(
      '(',
      repeat($._statement),
      ')',
    ),

    // -- Difference: ( stmt; - stmt; ); ---------------------------------
    difference_statement: $ => seq(
      '(',
      $._statement,
      '-',
      $._statement,
      ')',
    ),

    // -- Recursion: >, <, >>, << ----------------------------------------
    recurse_statement: $ => seq(
      optional($.input_set),
      choice('>', '<', '>>', '<<'),
    ),

    // -- Output: .set out body geom qt 100; -----------------------------
    output_statement: $ => seq(
      optional($.input_set),
      'out',
      repeat($.output_modifier),
    ),

    output_modifier: $ => choice(
      'ids', 'skel', 'body', 'tags', 'meta', 'geom', 'bb', 'center',
      'asc', 'qt', 'noids', 'count',
      $.number,
      seq('(', $.bbox, ')'),
    ),

    // -- Block statements: foreach / if / for / complete / etc. ---------
    block_statement: $ => seq(
      field('keyword', $.block_keyword),
      optional($.input_set),
      optional(seq('(', repeat($._block_arg), ')')),
      optional(seq('{', repeat($._statement), '}')),
    ),

    block_keyword: _ => choice(
      'foreach', 'if', 'for', 'complete', 'retro', 'compare',
      'convert', 'make',
    ),

    _block_arg: $ => choice($.string, $.identifier, $.number, ',', ':', '='),

    // -- Set handling: .name and ->.name --------------------------------
    input_set: $ => seq('.', $.identifier),
    standalone_input_set: $ => seq('.', $.identifier),
    assign_set: $ => seq('->', '.', $.identifier),

    // -- Terminals ------------------------------------------------------
    _signed_number: $ => seq(optional('-'), $.number),

    number: _ => /\d+(\.\d+)?([eE][+-]?\d+)?/,

    identifier: _ => /[A-Za-z_][A-Za-z0-9_]*/,

    string: $ => choice(
      seq('"', repeat(choice($._string_content_dq, $.escape_sequence)), '"'),
      seq("'", repeat(choice($._string_content_sq, $.escape_sequence)), "'"),
    ),

    _string_content_dq: _ => token.immediate(prec(1, /[^"\\]+/)),
    _string_content_sq: _ => token.immediate(prec(1, /[^'\\]+/)),
    escape_sequence: _ => token.immediate(seq('\\', /./)),

    comment: _ => token(choice(
      seq('//', /[^\n]*/),
      seq('/*', /[^*]*\*+([^/*][^*]*\*+)*/, '/'),
    )),
  },
});
