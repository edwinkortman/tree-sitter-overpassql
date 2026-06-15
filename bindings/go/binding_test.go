package tree_sitter_overpassql_test

import (
	"testing"

	tree_sitter "github.com/smacker/go-tree-sitter"
	"github.com/tree-sitter/tree-sitter-overpassql"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_overpassql.Language())
	if language == nil {
		t.Errorf("Error loading Overpassql grammar")
	}
}
