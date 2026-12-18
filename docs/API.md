# Longevity Ranges public MCP and API

Reference for the two public, read-only surfaces that serve the open
[`longevity-ranges`](https://github.com/Biokub/longevity-ranges) dataset:

| Surface | Base URL |
| :-- | :-- |
| MCP server (Streamable HTTP) | `https://api.biokub.com/api/longevity-ranges/mcp` |
| REST API | `https://api.biokub.com/api/longevity-ranges` |

> [!WARNING]
> **Not medical advice.** The classifier and the ranges are an educational reference, never a diagnosis. The disclaimer ships in the metadata response and every range carries its source citation and URLs.

## Contents

- [Overview](#overview)
- [Authentication](#authentication)
- [Conventions](#conventions)
- [Profile resolution](#profile-resolution)
- [REST endpoints](#rest-endpoints)
- [MCP server](#mcp-server)
- [Errors](#errors)
- [Rate limits and caching](#rate-limits-and-caching)
- [Versioning](#versioning)
- [Implementation notes](#implementation-notes)

## Overview

The API serves the npm package [`longevity-ranges`](https://www.npmjs.com/package/longevity-ranges)
(data CC BY 4.0, code MIT) as installed in Biokub's backend. It adds no
persistence, no schema and no migration: every answer is computed from the
package version currently deployed.

## Authentication

None. No credentials are accepted or required, and no cookie or session is
read. CORS on `/api/longevity-ranges*` is a bare wildcard
(`Access-Control-Allow-Origin: *`) without `Access-Control-Allow-Credentials`,
so the API can be called directly from any browser page.

## Conventions

- All responses are JSON.
- `:id` accepts either the kebab `id` or the UPPER_SNAKE `code` of an entry,
  case-insensitively: `apob` or `APO_B`, `homa-ir` or `HOMA_INDEX`.
- Profile query parameters, where accepted:

  | Parameter | Type | Values |
  | :-- | :-- | :-- |
  | `sex` | string | `male`, `female` |
  | `age` | integer | Age in years, 0 to 120 |
  | `ancestry` | string | One of the dataset's declared populations (see `GET /api/longevity-ranges`) |

## Profile resolution

When several ranges exist for one entry, the most specific match for the
profile wins:

1. a sex-specific row overrides a unisex row;
2. an age-bounded row overrides an unbounded row;
3. an ancestry-specific row overrides `all`.

A missing `sex`, `age` or `ancestry` only matches unisex, unbounded or default
rows: the API never guesses. An unknown ancestry or a non-integer age returns
`400`.

## REST endpoints

| Method | Path | Returns |
| :-- | :-- | :-- |
| `GET` | [`/api/longevity-ranges`](#get-metadata) | Dataset metadata |
| `GET` | [`/api/longevity-ranges/dataset`](#get-dataset) | The complete raw package JSON |
| `GET` | [`/api/longevity-ranges/biomarkers`](#list-biomarkers) | Biomarker and longevity-metric summaries |
| `GET` | [`/api/longevity-ranges/biomarkers/:id`](#get-a-biomarker) | One entry and its resolved range |
| `GET` | [`/api/longevity-ranges/biomarkers/:id/classify`](#classify-a-value) | Classification of a measured value |
| `GET` | [`/api/longevity-ranges/calculations`](#list-calculations) | Derived-calculation summaries |
| `GET` | [`/api/longevity-ranges/calculations/:id`](#get-a-calculation) | One calculation and its resolved range |
| `POST` | [`/api/longevity-ranges/calculations/:id/evaluate`](#evaluate-a-calculation) | Result of a calculation for supplied inputs |

The OpenAPI document of the backend includes every REST route and DTO.

### Get metadata

```http
GET /api/longevity-ranges
```

Name, version, license, disclaimer, counts, categories, populations and
discovery links. Use it to read the served dataset version and the valid
`category` and `ancestry` values.

### Get dataset

```http
GET /api/longevity-ranges/dataset
```

The complete raw package JSON: `biomarkers`, `calculations`, `categories` and
`populations`, in the format described in the
[README](../README.md#use-the-data) and the [JSON schemas](../schema).

### List biomarkers

```http
GET /api/longevity-ranges/biomarkers?category=&q=
```

| Query | Required | Description |
| :-- | :-- | :-- |
| `category` | no | Filter by category id |
| `q` | no | Free-text search |

Returns biomarker and longevity-metric summaries.

### Get a biomarker

```http
GET /api/longevity-ranges/biomarkers/:id?sex=&age=&ancestry=
```

Returns the entry plus `resolvedRange`, the most specific range matching the
profile (see [Profile resolution](#profile-resolution)).

```sh
curl 'https://api.biokub.com/api/longevity-ranges/biomarkers/vo2max?sex=female&age=25'
# -> resolvedRange.optimal = { min: 50.05, max: null }
```

`null` bounds are open-ended.

### Classify a value

```http
GET /api/longevity-ranges/biomarkers/:id/classify?value=&sex=&age=&ancestry=
```

| Query | Required | Description |
| :-- | :-- | :-- |
| `value` | yes | Measured value, in the entry's unit |
| `sex`, `age`, `ancestry` | no | Profile used to resolve the range |

Returns one of:

| Status | Meaning |
| :-- | :-- |
| `optimal` | Inside the published optimal bounds |
| `abnormal` | Crosses a clinical-guideline abnormal threshold carried by the range |
| `borderline` | Outside optimal on a side that has an abnormal threshold, but not past it |
| `outside_optimal` | Outside optimal on a side where no guideline threshold decides |
| `unresolved` | No range matches the profile |

### List calculations

```http
GET /api/longevity-ranges/calculations?category=&q=
```

Same filters as [List biomarkers](#list-biomarkers). Returns derived-calculation
summaries.

### Get a calculation

```http
GET /api/longevity-ranges/calculations/:id?sex=&age=&ancestry=
```

Returns the calculation with its inputs, formula, sources and resolved range.

### Evaluate a calculation

```http
POST /api/longevity-ranges/calculations/:id/evaluate
Content-Type: application/json
```

Runs the package's generated formula (the same code as
`longevity-ranges/calculations`) for the supplied inputs. The response carries
the computed value and, when a range matches the profile, its classification
with the same statuses as [Classify a value](#classify-a-value).

| Body field | Required | Description |
| :-- | :-- | :-- |
| `inputs` | yes | Object keyed by each input's `as` variable name, as listed by [Get a calculation](#get-a-calculation) |
| `sex` | if declared | Required when the calculation declares `demographics` with sex |
| `age` | if declared | Required when the calculation declares `demographics` with age |

```sh
curl -X POST 'https://api.biokub.com/api/longevity-ranges/calculations/homa-ir/evaluate' \
  -H 'Content-Type: application/json' \
  -d '{"inputs":{"glucose":90,"insulin":10}}'
```

## MCP server

```http
POST /api/longevity-ranges/mcp
```

A stateless [MCP](https://modelcontextprotocol.io) Streamable HTTP server: JSON
responses, no session, no authentication.

### Client configuration

No headers are needed:

```json
{
  "mcpServers": {
    "biokub-longevity-ranges": {
      "type": "http",
      "url": "https://api.biokub.com/api/longevity-ranges/mcp"
    }
  }
}
```

### Tools

All tools are read-only and mirror the REST endpoints:

| Tool | REST equivalent |
| :-- | :-- |
| `get_dataset_info` | `GET /api/longevity-ranges` |
| `list_biomarkers` | `GET /api/longevity-ranges/biomarkers` |
| `get_biomarker` | `GET /api/longevity-ranges/biomarkers/:id` |
| `classify_biomarker_value` | `GET /api/longevity-ranges/biomarkers/:id/classify` |
| `list_calculations` | `GET /api/longevity-ranges/calculations` |
| `get_calculation` | `GET /api/longevity-ranges/calculations/:id` |
| `evaluate_calculation` | `POST /api/longevity-ranges/calculations/:id/evaluate` |

### Transport limits

- `GET` and `DELETE` on the MCP path return `405` with `Allow: POST`.
- Requests over 32 KB return `413`.

## Errors

Error bodies are JSON objects with an `error` message, for example
`{ "error": "Biomarker not found" }`.

| Status | When |
| :-- | :-- |
| `400` | Invalid parameters: unknown sex or ancestry, age not an integer from 0 to 120, missing or non-numeric `value`, malformed or missing calculation `inputs` |
| `404` | Unknown biomarker or calculation id |
| `405` | `GET` or `DELETE` on the MCP path |
| `413` | MCP request body over 32 KB |
| `429` | Per-IP rate limit exceeded |

## Rate limits and caching

| Surface | Limit |
| :-- | :-- |
| REST | 120 requests per minute per IP |
| MCP | 60 requests per minute per IP |

Read responses carry `Cache-Control: public, max-age=300`.

## Versioning

The served dataset version changes only when the backend is deployed with a new
package version. `GET /api/longevity-ranges` reports the version currently
served. To pin values, use the [npm package or a release tag](../README.md#use-the-data)
instead.

## Implementation notes

These routes live in `biokub-backend`:

- The handlers carry explicit `NEST_PUBLIC_HANDLERS` entries in
  `scripts/ci/check-route-auth.mjs`, with the reasoning recorded there.
- Rate limiting uses `PerIpRateLimitGuard`, keyed on the platform-appended
  client IP.
- Tests: `src/__tests__/longevity-ranges-public.test.ts` (catalog, resolution,
  classification, calculation evaluation) and
  `apps/nest/test/longevity-ranges.e2e.spec.ts` (HTTP, CORS, validation, MCP
  JSON-RPC, size and method bounds).
