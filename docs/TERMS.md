# MUTHUR Terms

Status: living vocabulary

This glossary defines the shared language of Keepseek, MUTHUR, and the
MUTHUR artifact family. Terms marked **v0.1** exist in the current format or
renderer. Terms marked **direction** describe the next protocol layers and are
not claims about the v0.1 implementation.

## Naming rule

Introduce the semantic units in plain language:

```text
KNOWLEDGE BLOCK -> KNOWLEDGE DROP -> KNOWLEDGE WAD -> KNOWLEDGE LOAD
```

After introduction, technical documentation and experienced users may use the
short forms **Block**, **Drop**, **Wad**, and **Load**.

## Core names

### MUTHUR

**Multi-User Thought Harness Universal Relationship System.**

MUTHUR is the standalone, local-first application that opens, validates,
verifies, and renders MUTHURLOAD artifacts. MUTHUR is the reader and
interpreter; it is not the knowledge itself. The v0.1 application has no
accounts, uploads, editing workflow, or permanent library.

### `.muthur.load` — v0.1

The portable verified file form of one Load. The compound extension is both a
family name and a command: **MUTHUR, load this knowledge**. Legacy `.load` files
remain readable during migration. Internally, the v0.1 manifest identifies the
format as `muthurload`; a filename alone never establishes validity or trust.

In ordinary speech, **muthur.load it** means to create this portable file.

### Muthurload — direction

The book: an ordered or freely browsable collection of Loads. A Muthurload is
the knowledge object, not the act of sending it and not the name of one Load
file. It may be an index of referenced Loads or a packed offline edition.

One can **muthur.load the Muthurload** into a portable file or **MUTHUR Link the
Muthurload** when its complete payload is small enough for a browser link.

### Keepseek

The local-first bookmarking and knowledge-capture application that creates and
accepts Loads. Keepseek curates knowledge; MUTHUR is the general-purpose reader
and verifier.

```text
KEEPSEEK    captures and curates
LOAD        carries one knowledge snapshot
MUTHURLOAD  organizes the book
MUTHUR      verifies and renders
```

### SLIME — direction

**Swarm-Linked Intelligence via MUTHUR Exchange.**

SLIME is the living relationship layer formed when Loads connect to Loads and
independent intelligences exchange bounded, verifiable knowledge. Its
intelligence comes from meaningful, typed, traceable relationships—not merely
from accumulating more data or more connections.

SLIME is inspired by slime mold: useful paths strengthen while irrelevant
paths can recede. It is a protocol direction, not a claim that MUTHUR v0.1
implements swarm intelligence.

## Knowledge structure

### Knowledge Block — direction

The smallest independently content-addressed knowledge unit. A Block may be a
piece of text, an image, bookmark metadata, a note, or a relationship record.
Its SHA-256 digest provides identity and integrity.

Blocks make partial loading, verification, caching, reuse, and deduplication
possible. People open a MUTHURLOAD; MUTHUR manages Blocks internally.

A Block is a storage and transfer boundary, not necessarily a complete item a
person saved. One Drop may be encoded by several Blocks, and one reusable Block
may be referenced by more than one Load.

### Knowledge Load

A bounded, portable knowledge snapshot. A Load carries content, metadata,
provenance, and integrity records. In a block-addressed format, a Load is
composed of Blocks and identified by a Load root.

A Load is not automatically true. Verification proves that it matches its
declared cryptographic identity; provenance helps a recipient evaluate its
origin and lineage.

### Muthurload structure — direction

Multiple Loads with an index describing order, relationships, and roots. It can
be followed in a suggested sequence or explored freely.

### Knowledge Drop

One captured knowledge item or scrap, such as a bookmark or note, carried by a
Load. Drop is the human-facing semantic unit; Block is the internal
content-addressed unit. A bookmarked page may be one Drop whose metadata,
preserved text, and image are stored as separate Blocks.

### Knowledge Wad

A selected bundle of Drops. A Wad groups items without redefining their
individual identities.

### Connection Load — direction

A specialized Load that establishes an auditable exchange between people,
agents, or other intelligences. It may name the purpose, participants,
referenced Loads, requested capabilities, constraints, expiration, response
route, and signature.

### STRAND — reserved direction

A signed transport, routing, permission, or synchronization description that
carries or connects Loads. The reserved compound extension is
`.muthur.strand`; no STRAND implementation is part of v0.1.

## Integrity and trust

### SHA-256

The hash algorithm used to calculate a deterministic, lowercase hexadecimal
fingerprint over exact bytes or a canonical index. Hashes provide identity,
integrity, deduplication, and lineage. They do not encrypt content or prove it
is truthful or safe.

### Block hash — direction

The SHA-256 identity of one Block.

### Load root

The SHA-256 identity derived from a canonical ordered index of the objects or
Blocks belonging to one Load. The root is calculated from logical content, not
from ZIP bytes whose metadata may vary.

### MUTHURLOAD root — direction

The top-level SHA-256 identity derived from the ordered Load roots and the
relationships in a multi-Load MUTHURLOAD.

```text
BLOCK HASH -> LOAD ROOT -> MUTHURLOAD ROOT
```

Changing a covered Block changes its Block hash, its Load root, and the
enclosing MUTHURLOAD root.

### Integrity

Evidence that bytes or canonical records match their declared hashes and have
not changed.

### Identity

Evidence of which participant issued or signed an artifact. Identity normally
requires signatures or another authentication mechanism; a hash alone does
not identify an author.

### Trust

A recipient's judgment about whether to rely on a Load. Integrity, identity,
provenance, evidence, and policy inform trust, but none automatically makes a
claim true.

### Provenance

The traceable origin and transformation history of knowledge: where it came
from, when it was captured, who or what created the Load, and which source
revision informed it.

### `capturedAt`

The canonical timestamp for when source knowledge was captured into a Load.
The interface may label this **SHOT AT**, but the machine-readable field remains
`capturedAt` for clarity and interoperability.

### Source revision

An optional immutable identifier—such as a Git commit SHA—for the precise
source edition represented by a Load.

## Places and views

### Load Home — direction

The canonical online home for a Load or MUTHURLOAD, commonly a Keepseek page.
It may provide context, related Loads, newer editions, or a place to take the
Load into a local library.

### Open Load

Validate, verify, and render the preserved snapshot in MUTHUR. Once the file or
required Blocks are local, this view can work offline.

### Open Original

Visit the original live source recorded in provenance. The original may have
changed, disappeared, or require network access. It is not a substitute for
the preserved Load.

### Bare view

The safe, normalized MUTHUR rendering of preserved Load content without the
original website's scripts, trackers, interface, or current state.

## Movement and storage

### Download Load

Bring a Load or its referenced Blocks onto the current device.

### Download Complete MUTHURLOAD — direction

Fetch and verify every referenced Load and Block so the complete collection is
available offline. This is local caching or packing, not transfer to another
person.

### Pack

Collect the content needed for a complete offline MUTHURLOAD edition.

### Unload

Remove downloaded or cached Blocks from the current device while retaining the
small MUTHURLOAD map or reference. MUTHUR must never silently delete a user's
original `.muthur.load` file.

### Reload

Open a Load again or fetch missing referenced Blocks again.

### Beload

An uncommon established English verb meaning to load up, charge, or burden.
In Loaded terminology, **beload** means to equip a person or intelligence with
a Knowledge Load and its usable context.

### Beloaded

The past participle of **beload**. In Loaded terminology, a beloaded person or
intelligence carries verified knowledge together with the provenance and
relationships required to understand it.

> Do not merely receive data. Be beloaded with knowledge.

### Send Load

Transfer a user-selected Load to another person through an explicit transport.
This is distinct from MUTHUR maintaining accounts or permanent cloud storage.

### Send with Wormhole

Open the optional Wormhole transport so the user can transfer the original
Load. Wormhole uses servers for coordination and temporary encrypted transfer;
it is not MUTHUR storage, and the action is never automatic.

### Upload

Give bytes to a remote service or shared location. Because MUTHUR is local and
stateless, its primary language is **Send Load**, not silent or automatic
upload.

### Take Load

Accept a complete Load into a local Keepseek library after preview and explicit
consent. MUTHUR v0.1 renders Loads but does not maintain such a library.

## Transport

### MUTHUR Link — v0.1

An HTTPS URL whose fragment embeds one complete small `.muthur.load` package.
The browser does not send the fragment to the MUTHUR server during ordinary
navigation. MUTHUR reconstructs, verifies, and renders the Load locally. Anyone
with the complete link can read its payload, so it is public by possession.

In ordinary speech, **MUTHUR Link it** means to create this browser form.

### `.muthur.html` — direction

A self-contained browser edition named like `roadmap.muthur.html`. The
`.muthur` segment identifies the artifact family; `.html` is required so an
ordinary browser can open it. It may carry the safe renderer, content, styles,
images, fonts, hashes, and provenance in one file.

### Artifact grammar

```text
<name>.muthur.load   portable verified Load file
<name>.muthur.html   self-contained browser edition
MUTHUR Link          complete small Load carried in a URL fragment
Muthurload           book or collection of Loads
```

The object supplies the meaning. **Load** is the knowledge unit; **Muthurload**
is the book; `.muthur.load`, `.muthur.html`, and MUTHUR Link are forms in which
that knowledge travels or opens.

### Capability link — direction

A link whose URL fragment carries a decryption key, for example
`https://example/load/id#key`. The server receives the identifier and stores or
relays ciphertext; the browser uses the fragment key locally. Possession of the
complete link grants the ability to decrypt, so the link must be handled like a
secret.

### Encrypted envelope — direction

Ciphertext wrapped around an otherwise verifiable Load for private transport.
The recipient decrypts locally and then verifies the recovered Load normally.

### WebTorrent — direction

An optional peer-assisted transport for large or popular public Loads. It may
improve resilience, but it still requires peer coordination and does not
establish trust. MUTHUR must verify the expected Load root after reconstruction.

## Guiding sentence

> Encrypt the journey. Verify the Load. Preserve the provenance.
