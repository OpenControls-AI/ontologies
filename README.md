# OpenControls ontologies

Ontologies published by OpenControls. Each one names the things that matter in a subject, says how they relate, and states the rules its source documents set.

## Ontologies

| Name | ID | Latest version | Subject |
|---|---|---|---|
| None published here yet | | | |

## Where things are

Each ontology has one folder, named by its ID. Each published version has a folder inside it.

```
README.md                 this list
template/                 copy this to add an ontology
<id>/
  README.md               name, subject, versions and changes
  <version>/              the files of one published version
```

The folder uses the ID and not the name because a name can change and the ID can't. The same ID is in the ontology's web address, `https://opencontrols.ai/ontology/<id>`. Those addresses are the permanent names of the terms. They don't open as web pages yet.

## Files in a version

File names start with the ontology's name and version, shown here as `<name>`.

| File | What it is |
|---|---|
| `<name>-model.html` | The information model: the main ideas, how they connect, and the rules |
| `<name>-vocabulary.html` | Every term, what it means and how it relates to the others |
| `<name>.ttl` | The ontology itself, for software (OWL, in Turtle) |
| `<name>-checks.ttl` | Checks data against the ontology (SHACL) |
| `<name>.jsonld` | The JSON-LD schema |
| `<name>.schema.json` | The same fields, laid out for comparing with grcschema.org |
| `<name>-diagram.svg` | The diagram from the model document, if there is one |
| `...-checks.html` | The questions the ontology was tested with, and the results |
| `...-use-cases.html` | The use cases, if there are any |

GitHub shows the HTML files as code. Download the model and vocabulary documents into the same folder to read them, so the links between them work.

## Rules

- A published version isn't edited. A correction becomes a new version.
- Files come from the app that publishes the ontology and aren't changed by hand.
- Quotations from a document that doesn't allow them to be republished are left out.
- An ontology made from someone else's standard says so, and isn't presented as theirs.

## Questions and corrections

[Open an issue](https://github.com/OpenControls-AI/ontologies/issues). Give the ontology's ID, the version, and the term or statement.

## Editors

Dorian Cougias (dorianc@opencontrols.ai) and Michael Flanagan (Michaelf@moxywolf.com).

## License

The ontologies here are licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). The full text is in [LICENSE](LICENSE). You may share and adapt them, for any purpose, if you give credit, link to the license and say what you changed.

Credit: OpenControls, the ontology's name and version, and its web address.

Words quoted from source documents aren't covered. They stay under those documents' own terms.
