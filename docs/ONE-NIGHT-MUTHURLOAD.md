# One Night Muthurload

Status: first chapter, captured 2026-08-02

## The Load

In one night, a local-first bookmark stopped being trapped on one device.

Keepseek captured a bookmark. It formed a small verified `.muthur.load`, then
placed the complete package in a MUTHUR Link. MUTHUR opened that link, rebuilt
the package locally, verified its SHA-256 object hashes and canonical root, and
rendered the knowledge with its provenance intact.

```text
KEEPSEEK
   |
   | capture one Knowledge Drop
   v
LOAD
   |
   +-- muthur.load it --> name.muthur.load
   |
   `-- MUTHUR Link it --> https://muthur.../#load=...
                                  |
                                  v
                               MUTHUR
                                  |
                                  +-- verify
                                  +-- render bare
                                  `-- open original
```

No account was created. The Load was not permanently uploaded to MUTHUR. The
URL fragment carried the small package, and the receiving browser did the work.

## What we named

### Load

One bounded, verified knowledge snapshot.

### `.muthur.load`

The owned, portable file form of one Load. To **muthur.load it** is to create
that file.

### MUTHUR Link

The browser-link form of one small Load. To **MUTHUR Link it** is to place the
complete package in the URL fragment. Possession of the complete link grants
access to its contents.

### `.muthur.html`

The planned self-contained browser edition. The final `.html` remains necessary
for ordinary browsers and operating systems: `roadmap.muthur.html`.

### Muthurload

The book: a collection of Loads with an offered reading order and open paths.
The Muthurload is the knowledge object. It can later be muthur.loaded as a file,
MUTHUR Linked when compact enough, or packed for offline reading.

## The local-first result

```text
LOCAL-FIRST no longer means DEVICE-TRAPPED.

OWN THE FILE.
CARRY THE LINK.
VERIFY THE LOAD.
PRESERVE THE PROVENANCE.
```

## First live proof

The first production MUTHUR Link carried the Keepseek bookmark **The Future of
Small Models**. MUTHUR reported one object and a matching canonical root,
displayed `technologyreview.com` as provenance, and retained **Open Original**.

This chapter records the vocabulary and the proof. Future chapters can become
individual Loads in the first Muthurload of MUTHUR documentation.
