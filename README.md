# OpenControls ontologies

Ontologies published by OpenControls. Each one names the things that matter in a subject, says how they relate, and states the rules its source documents set.

## Ontologies

<!-- list: written by the publishing job -->
| Name | ID | Latest version | Read it |
|---|---|---|---|
| [ODRL Policy Language Specifications](kah2g1/) | `kah2g1` | 1.0 | [Web pages](https://opencontrols-ai.github.io/ontologies/kah2g1/) |
| [Publishing test (will be removed)](8dt2n8/) | `8dt2n8` | 1.0 | [Web pages](https://opencontrols-ai.github.io/ontologies/8dt2n8/) |
<!-- end of list -->

## Where things are

Each ontology has one folder, named by its ID. Each published version has a folder inside it. When an editor publishes in [Passage to Axiom](https://ocontology.pplx.app), a job in this repository brings the files in, exactly as the app made them, and puts them online as web pages. It looks every few minutes. Nobody adds or edits these files by hand.

```
README.md                 this list
ontologies.json           the same list, for software
.github/                  the job that brings files in and puts them online
<id>/
  README.md               name, subject, versions and changes
  index.html              the same, as a web page
  <version>/              the files of one published version
```

The folder uses the ID and not the name because a name can change and the ID can't. The same ID is in the ontology's web address, `https://opencontrols.ai/ontology/<id>`. Those addresses are the permanent names of the terms. They don't open as web pages yet, so use the links in the list above.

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

GitHub shows the HTML files as code. To read them as pages, use the links in the list above.

## Rules

- A published version isn't edited here. A correction is made in the app, as a new version or by unpublishing and publishing again. The history of this repository keeps what was there before.
- Files come from the app and aren't changed by hand.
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
