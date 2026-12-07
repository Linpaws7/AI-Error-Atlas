/* Searchable catalog. Keep entries ordered by platform. See CONTRIBUTING.md. */
export default [
  {
    "id": "anthropic-invalid-request",
    "platform": "anthropic",
    "topic": "inputs",
    "signatureType": "status",
    "title": "Claude request failed validation",
    "message": "400 invalid_request_error",
    "scope": "First-party Claude Messages API",
    "causes": [
      "The message body has invalid fields, roles, or content block order."
    ],
    "solutions": [
      "Read the response message for the first failing field.",
      "Start with one user message and restore optional blocks one at a time."
    ],
    "confirm": "The minimal request succeeds and the first invalid change is reproducible.",
    "sources": [
      {
        "label": "Claude API errors",
        "url": "https://platform.claude.com/docs/en/api/errors"
      },
      {
        "label": "Claude tool results",
        "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls"
      }
    ],
    "aliases": [
      "bad request",
      "invalid messages",
      "content block"
    ]
  },
  {
    "id": "anthropic-authentication",
    "platform": "anthropic",
    "topic": "authentication",
    "signatureType": "status",
    "title": "Claude API key was rejected",
    "message": "401 authentication_error",
    "scope": "First-party Claude API",
    "causes": [
      "The key is invalid, revoked or absent from the process environment."
    ],
    "solutions": [
      "Verify the runtime receives the secret without printing it.",
      "Replace a revoked or incorrect key and restart the affected runtime."
    ],
    "confirm": "A request with the intended API key authenticates successfully.",
    "sources": [
      {
        "label": "Claude API errors",
        "url": "https://platform.claude.com/docs/en/api/errors"
      }
    ],
    "aliases": [
      "invalid x-api-key",
      "unauthorized",
      "missing key"
    ],
    "example": {
      "language": "python",
      "code": "import os\nassert os.environ.get(\"ANTHROPIC_API_KEY\"), \"Key is missing from this process\""
    }
  },
  {
    "id": "anthropic-billing",
    "platform": "anthropic",
    "topic": "limits",
    "signatureType": "status",
    "title": "Claude API has a billing problem",
    "message": "402 billing_error",
    "scope": "Claude API billing",
    "causes": [
      "The API account has a payment or billing issue."
    ],
    "solutions": [
      "Check the active workspace's billing details in the Claude Console or the marketplace for the documented AWS integration.",
      "Resolve billing before retrying."
    ],
    "confirm": "A minimal request succeeds once the workspace can make billable calls.",
    "sources": [
      {
        "label": "Claude API errors",
        "url": "https://platform.claude.com/docs/en/api/errors"
      }
    ],
    "aliases": [
      "payment required",
      "credit balance",
      "billing"
    ]
  },
  {
    "id": "anthropic-permission",
    "platform": "anthropic",
    "topic": "authentication",
    "signatureType": "status",
    "title": "Claude API key cannot use the requested resource",
    "message": "403 permission_error",
    "scope": "Claude API workspace permissions",
    "causes": [
      "The key is valid but lacks access to the requested resource or feature."
    ],
    "solutions": [
      "Confirm which workspace owns the key and the resource.",
      "Use a credential approved for that feature and workspace."
    ],
    "confirm": "The resource is accessible under the intended workspace key.",
    "sources": [
      {
        "label": "Claude API errors",
        "url": "https://platform.claude.com/docs/en/api/errors"
      }
    ],
    "aliases": [
      "forbidden",
      "permission denied",
      "workspace"
    ]
  },
  {
    "id": "anthropic-not-found",
    "platform": "anthropic",
    "topic": "configuration",
    "signatureType": "status",
    "title": "Claude resource or model cannot be found",
    "message": "404 not_found_error",
    "scope": "First-party Claude API",
    "causes": [
      "The requested model or resource ID does not resolve for this API key or endpoint."
    ],
    "solutions": [
      "Compare the ID with the model or resource listing available to the same key.",
      "Correct stale identifiers and verify the selected endpoint."
    ],
    "confirm": "The exact resource ID resolves from the same client.",
    "sources": [
      {
        "label": "Claude API errors",
        "url": "https://platform.claude.com/docs/en/api/errors"
      }
    ],
    "aliases": [
      "model not found",
      "resource not found"
    ]
  },
  {
    "id": "anthropic-request-too-large",
    "platform": "anthropic",
    "topic": "inputs",
    "signatureType": "status",
    "title": "Claude request exceeds the byte limit",
    "message": "413 request_too_large",
    "scope": "First-party Claude API request size limits",
    "causes": [
      "The serialized request exceeds the endpoint's byte limit.",
      "Base64 images or documents can dominate request size."
    ],
    "solutions": [
      "Measure the serialized request in bytes, including attachments.",
      "Reduce payload volume or use an available file-reference workflow supported by the endpoint."
    ],
    "confirm": "The body stays below the endpoint's size limit and is accepted.",
    "sources": [
      {
        "label": "Claude API errors",
        "url": "https://platform.claude.com/docs/en/api/errors"
      }
    ],
    "aliases": [
      "413 payload too large",
      "request bytes",
      "attachments"
    ],
    "example": {
      "language": "python",
      "code": "import json\n# request_body is the dictionary you plan to send.\nprint(len(json.dumps(request_body, ensure_ascii=False).encode(\"utf-8\")))"
    }
  },
  {
    "id": "anthropic-rate-limit",
    "platform": "anthropic",
    "topic": "limits",
    "signatureType": "status",
    "title": "Claude rate or acceleration limit exceeded",
    "message": "429 rate_limit_error",
    "scope": "Claude API account and model limits",
    "causes": [
      "Request or token usage exceeds a limit.",
      "A sharp traffic increase can trigger acceleration limits."
    ],
    "solutions": [
      "Read retry-after when present and reduce concurrency.",
      "Ramp traffic gradually and coordinate rate limits across workers."
    ],
    "confirm": "429s stop once measured traffic stays within the relevant limit.",
    "sources": [
      {
        "label": "Claude API errors",
        "url": "https://platform.claude.com/docs/en/api/errors"
      },
      {
        "label": "Claude API rate limits",
        "url": "https://platform.claude.com/docs/en/api/rate-limits"
      }
    ],
    "aliases": [
      "retry-after",
      "acceleration limit",
      "too many requests"
    ]
  },
  {
    "id": "anthropic-api-error",
    "platform": "anthropic",
    "topic": "connectivity",
    "signatureType": "status",
    "title": "Claude API reports an internal failure",
    "message": "500 api_error",
    "scope": "Claude API service errors",
    "causes": [
      "A transient failure occurred in Anthropic's systems."
    ],
    "solutions": [
      "Honor x-should-retry if supplied and retry safe requests within a bounded budget.",
      "Save the request ID if repeated minimal attempts still fail."
    ],
    "confirm": "The request recovers or an actionable request ID is recorded.",
    "sources": [
      {
        "label": "Claude API errors",
        "url": "https://platform.claude.com/docs/en/api/errors"
      }
    ],
    "aliases": [
      "internal server error",
      "request-id",
      "5xx"
    ]
  },
  {
    "id": "anthropic-timeout",
    "platform": "anthropic",
    "topic": "connectivity",
    "signatureType": "status",
    "title": "Claude service exceeded its processing time",
    "message": "504 timeout_error",
    "scope": "Claude API, may also occur with another HTTP status",
    "causes": [
      "A request reaches a server processing deadline, particularly during long generations."
    ],
    "solutions": [
      "Inspect the error type even if the HTTP status differs.",
      "Use the streaming Messages API for long responses and reduce the work per request if needed."
    ],
    "confirm": "The stream completes within the chosen client deadline.",
    "sources": [
      {
        "label": "Claude API errors",
        "url": "https://platform.claude.com/docs/en/api/errors"
      }
    ],
    "aliases": [
      "504 gateway timeout",
      "long requests",
      "500 timeout_error"
    ]
  },
  {
    "id": "anthropic-overloaded",
    "platform": "anthropic",
    "topic": "limits",
    "signatureType": "status",
    "title": "Claude API is temporarily overloaded",
    "message": "529 overloaded_error",
    "scope": "Claude API, including overload events during streaming",
    "causes": [
      "Service-side demand temporarily exceeds capacity."
    ],
    "solutions": [
      "Use bounded backoff for safe retries and preserve any usable partial output separately.",
      "Track the request ID and prevent repeated side effects when resuming."
    ],
    "confirm": "A later attempt completes once demand drops without repeating tool actions.",
    "sources": [
      {
        "label": "Claude API errors",
        "url": "https://platform.claude.com/docs/en/api/errors"
      }
    ],
    "aliases": [
      "529",
      "service overloaded",
      "retry"
    ]
  },
  {
    "id": "anthropic-truncated",
    "platform": "anthropic",
    "topic": "limits",
    "signatureType": "identifier",
    "title": "Claude reached the maximum output length",
    "message": "stop_reason: max_tokens",
    "scope": "Claude Messages API, successful but incomplete response",
    "causes": [
      "The generation budget was exhausted before the output or tool arguments were complete."
    ],
    "solutions": [
      "Inspect stop_reason before consuming output.",
      "Increase max_tokens within the supported model limit or split the task and regenerate incomplete structured output."
    ],
    "confirm": "The response ends cleanly and any structured output passes validation.",
    "sources": [
      {
        "label": "Claude stop reasons",
        "url": "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"
      }
    ],
    "aliases": [
      "truncated tool call",
      "incomplete json",
      "stop reason"
    ]
  },
  {
    "id": "anthropic-tool-result-order",
    "platform": "anthropic",
    "topic": "inputs",
    "signatureType": "excerpt",
    "title": "Claude tool results are missing or out of order",
    "message": "tool_use ids were found without tool_result blocks immediately after",
    "scope": "Claude Messages API with client tools",
    "causes": [
      "A tool call ID lacks a matching result in the next user message.",
      "Other content precedes tool results or a mismatched ID was used."
    ],
    "solutions": [
      "Emit a tool_result for every client tool_use ID in the very next user message.",
      "Put tool results ahead of any text and preserve the original IDs."
    ],
    "confirm": "The API accepts the resumed conversation, including parallel tool calls.",
    "sources": [
      {
        "label": "Claude API errors",
        "url": "https://platform.claude.com/docs/en/api/errors"
      },
      {
        "label": "Claude tool results",
        "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls"
      }
    ],
    "aliases": [
      "tool_use_id",
      "missing tool_result",
      "400 tool use"
    ],
    "example": {
      "language": "python",
      "code": "result = {\"type\": \"tool_result\", \"tool_use_id\": tool_use.id, \"content\": text}\nmessages.append({\"role\": \"user\", \"content\": [result]})\n# For parallel calls, put every result in this same content list."
    }
  },
  {
    "id": "chromadb-embedding-dimension",
    "platform": "chromadb",
    "topic": "inputs",
    "signatureType": "excerpt",
    "title": "Embedding width does not match the collection",
    "message": "Embedding dimension <actual> does not match collection dimensionality <expected>",
    "scope": "Chroma collection adds or queries with embeddings",
    "causes": [
      "The collection was initialized with a different embedding dimensionality.",
      "The indexing and query pipelines use different models or configuration."
    ],
    "solutions": [
      "Use the same embedding model and settings at indexing and query time.",
      "When changing models, create a new collection and re-embed original content before switching reads."
    ],
    "confirm": "A test document indexes and is retrieved with a query from the same embedding pipeline.",
    "sources": [
      {
        "label": "Chroma FAQ and known issues",
        "url": "https://cookbook.chromadb.dev/faq/"
      },
      {
        "label": "Chroma collection writes",
        "url": "https://docs.trychroma.com/docs/collections/add-data"
      }
    ],
    "aliases": [
      "InvalidDimensionException",
      "InvalidArgumentError",
      "embedding dimension mismatch",
      "RAG"
    ]
  },
  {
    "id": "chromadb-legacy-topic-column",
    "platform": "chromadb",
    "topic": "compatibility",
    "signatureType": "excerpt",
    "title": "Older Chroma worker expects a migrated SQLite column",
    "message": "OperationalError: no such column: collections.topic",
    "scope": "Chroma SQLite persistence around the 0.5 migration",
    "causes": [
      "A newer Chroma client migrated the persistent store while an older reader still expects the old schema."
    ],
    "solutions": [
      "Back up the data and identify every process using the store.",
      "Upgrade all relevant clients to a compatible version and follow the documented migration approach."
    ],
    "confirm": "Every client opens the backup-tested store without the legacy column error.",
    "sources": [
      {
        "label": "Chroma FAQ and known issues",
        "url": "https://cookbook.chromadb.dev/faq/"
      },
      {
        "label": "Chroma migrations",
        "url": "https://docs.trychroma.com/docs/overview/migration"
      }
    ],
    "aliases": [
      "collections.topic",
      "sqlite migration",
      "downgrade"
    ]
  },
  {
    "id": "chromadb-disk-full",
    "platform": "chromadb",
    "topic": "hardware",
    "signatureType": "excerpt",
    "title": "Chroma SQLite cannot write to disk",
    "message": "sqlite3.OperationalError: database or disk is full",
    "scope": "Local Chroma or self-hosted Chroma server",
    "causes": [
      "The data volume is out of space.",
      "SQLite's temporary directory may be on a different full volume."
    ],
    "solutions": [
      "Check free space for the persistence path and temporary directory on the actual host.",
      "Free or provision space safely, or configure a writable temporary directory with sufficient capacity."
    ],
    "confirm": "A small write persists and remains readable after restarting the process.",
    "sources": [
      {
        "label": "Chroma FAQ and known issues",
        "url": "https://cookbook.chromadb.dev/faq/"
      }
    ],
    "aliases": [
      "SQLITE_FULL",
      "TMPDIR",
      "no space left"
    ]
  },
  {
    "id": "chromadb-http-only-client",
    "platform": "chromadb",
    "topic": "compatibility",
    "signatureType": "excerpt",
    "title": "Thin Chroma client cannot run a local persistent database",
    "message": "Chroma is running in http-only client mode",
    "scope": "Chroma Python client and chromadb-client thin distribution",
    "causes": [
      "A local PersistentClient call runs with only the HTTP client package, or incompatible packages overlap in one environment."
    ],
    "solutions": [
      "For local persistence, use the full chromadb package in an isolated environment.",
      "For a remote server, use HttpClient with the correct host and port."
    ],
    "confirm": "The chosen client type opens the expected local store or connects to the intended server.",
    "sources": [
      {
        "label": "Chroma FAQ and known issues",
        "url": "https://cookbook.chromadb.dev/faq/"
      },
      {
        "label": "Chroma client types",
        "url": "https://cookbook.chromadb.dev/core/clients/"
      }
    ],
    "aliases": [
      "RuntimeError",
      "chromadb-client",
      "PersistentClient",
      "FastAPI"
    ]
  },
  {
    "id": "chromadb-duplicate-ids",
    "platform": "chromadb",
    "topic": "inputs",
    "signatureType": "identifier",
    "title": "One Chroma request contains duplicate IDs",
    "message": "DuplicateIDError",
    "scope": "Chroma Python input validation",
    "causes": [
      "The same ID appears more than once in the submitted batch, often after combining chunks or retries."
    ],
    "solutions": [
      "Deduplicate the pending batch and keep exactly one intended record per stable ID.",
      "Use upsert when updating records by ID and still keep the submitted IDs unique."
    ],
    "confirm": "The deduplicated request adds or updates the expected number of distinct records.",
    "sources": [
      {
        "label": "Chroma collection writes",
        "url": "https://docs.trychroma.com/docs/collections/add-data"
      },
      {
        "label": "Chroma Python input validation",
        "url": "https://github.com/chroma-core/chroma/blob/main/chromadb/api/types.py"
      },
      {
        "label": "Chroma Python error types",
        "url": "https://github.com/chroma-core/chroma/blob/main/chromadb/errors.py"
      }
    ],
    "aliases": [
      "Expected IDs to be unique",
      "duplicate id",
      "upsert"
    ],
    "example": {
      "language": "python",
      "code": "ids = [record[\"id\"] for record in records]\nassert len(ids) == len(set(ids)), \"Resolve duplicate IDs before submitting\""
    }
  },
  {
    "id": "chromadb-collection-not-found",
    "platform": "chromadb",
    "topic": "configuration",
    "signatureType": "identifier",
    "title": "Chroma collection does not exist in the selected database",
    "message": "NotFoundError",
    "scope": "Chroma get_collection or operations on a removed collection",
    "causes": [
      "The name is wrong, the collection was removed, or the client uses a different tenant, database or local directory."
    ],
    "solutions": [
      "List collections with the same client and verify its storage path or tenant and database.",
      "Use get_or_create_collection only when an empty collection is an intended outcome."
    ],
    "confirm": "The selected client sees the expected collection and known records.",
    "sources": [
      {
        "label": "Chroma collection management",
        "url": "https://docs.trychroma.com/docs/collections/manage-collections"
      },
      {
        "label": "Chroma client types",
        "url": "https://cookbook.chromadb.dev/core/clients/"
      },
      {
        "label": "Chroma Python error types",
        "url": "https://github.com/chroma-core/chroma/blob/main/chromadb/errors.py"
      }
    ],
    "aliases": [
      "collection does not exist",
      "InvalidCollectionException",
      "tenant"
    ]
  },
  {
    "id": "chromadb-empty-embeddings",
    "platform": "chromadb",
    "topic": "inputs",
    "signatureType": "excerpt",
    "title": "Chroma received an empty embeddings payload",
    "message": "Expected Embeddings to be non-empty list or numpy array",
    "scope": "Chroma Python embedding input normalization",
    "causes": [
      "An upstream filter removed every item or an embedding step returned zero vectors."
    ],
    "solutions": [
      "Skip empty batches before writing or querying.",
      "Validate the embedding pipeline output and send one vector for each intended record."
    ],
    "confirm": "Empty inputs are handled explicitly and nonempty batches have consistent vector counts.",
    "sources": [
      {
        "label": "Chroma collection writes",
        "url": "https://docs.trychroma.com/docs/collections/add-data"
      },
      {
        "label": "Chroma Python input validation",
        "url": "https://github.com/chroma-core/chroma/blob/main/chromadb/api/types.py"
      }
    ],
    "aliases": [
      "embeddings empty list",
      "no vectors",
      "empty batch"
    ]
  },
  {
    "id": "chromadb-invalid-filter",
    "platform": "chromadb",
    "topic": "inputs",
    "signatureType": "excerpt",
    "title": "Chroma metadata filter has an invalid expression",
    "message": "Expected where to have exactly one operator",
    "scope": "Chroma Python metadata filter validation",
    "causes": [
      "Several conditions were supplied as peer keys where a single operator or expression was expected."
    ],
    "solutions": [
      "Combine independent predicates under an explicit $and or $or following the supported filter syntax.",
      "Check field value types and operators."
    ],
    "confirm": "The query returns only records matching the expected filter.",
    "sources": [
      {
        "label": "Chroma metadata filtering",
        "url": "https://docs.trychroma.com/docs/querying-collections/metadata-filtering"
      },
      {
        "label": "Chroma Python input validation",
        "url": "https://github.com/chroma-core/chroma/blob/main/chromadb/api/types.py"
      }
    ],
    "aliases": [
      "where filter",
      "$and",
      "$or",
      "metadata filter"
    ],
    "example": {
      "language": "python",
      "code": "where = {\"$and\": [{\"source\": \"manual\"}, {\"page\": {\"$gte\": 2}}]}\nrows = collection.get(where=where)"
    }
  },
  {
    "id": "chromadb-batch-size",
    "platform": "chromadb",
    "topic": "limits",
    "signatureType": "excerpt",
    "title": "Chroma request exceeds the supported batch size",
    "message": "exceeds maximum batch size",
    "scope": "Chroma writes against a version with an enforced batch limit",
    "causes": [
      "A batch has too many records for the active Chroma client or server; local SQLite can impose related limits."
    ],
    "solutions": [
      "Read the limit exposed by your client version and split the write into smaller aligned slices.",
      "Keep IDs, vectors and metadata aligned per chunk and use stable IDs for retryable writes."
    ],
    "confirm": "Each chunk succeeds and the desired record set is present once.",
    "sources": [
      {
        "label": "Chroma client types",
        "url": "https://cookbook.chromadb.dev/core/clients/"
      },
      {
        "label": "Chroma batching",
        "url": "https://cookbook.chromadb.dev/strategies/batching/"
      }
    ],
    "aliases": [
      "max_batch_size",
      "get_max_batch_size",
      "sqlite variables",
      "large batch"
    ]
  },
  {
    "id": "chromadb-browser-cors",
    "platform": "chromadb",
    "topic": "connectivity",
    "signatureType": "excerpt",
    "title": "Browser blocks a cross-origin Chroma request",
    "message": "blocked by CORS policy",
    "scope": "Browser app talking directly to a self-hosted Chroma server",
    "causes": [
      "The frontend origin is not permitted by the server.",
      "A proxy mishandles preflight requests."
    ],
    "solutions": [
      "Configure the server or reverse proxy to allow the application's exact origin.",
      "Check OPTIONS responses and keep the server behind appropriate access controls."
    ],
    "confirm": "The browser preflight and authenticated request complete from the intended origin.",
    "sources": [
      {
        "label": "Chroma client types",
        "url": "https://cookbook.chromadb.dev/core/clients/"
      },
      {
        "label": "Chroma CORS configuration",
        "url": "https://cookbook.chromadb.dev/strategies/cors/"
      }
    ],
    "aliases": [
      "Access-Control-Allow-Origin",
      "preflight",
      "OPTIONS"
    ]
  },
  {
    "id": "chromadb-deprecated-client",
    "platform": "chromadb",
    "topic": "compatibility",
    "signatureType": "excerpt",
    "title": "Chroma rejected a deprecated client configuration",
    "message": "You are using a deprecated configuration of Chroma.",
    "scope": "Chroma Python clients migrating older persistence configurations",
    "causes": [
      "Old Settings code still requests an obsolete backend or persistence setup."
    ],
    "solutions": [
      "Back up persistent data and follow migration guidance for the installed versions.",
      "Replace legacy configuration with the documented PersistentClient or HttpClient as appropriate."
    ],
    "confirm": "The new client opens the intended migrated data and expected records are present.",
    "sources": [
      {
        "label": "Chroma migrations",
        "url": "https://docs.trychroma.com/docs/overview/migration"
      },
      {
        "label": "Chroma client types",
        "url": "https://cookbook.chromadb.dev/core/clients/"
      },
      {
        "label": "Chroma Python configuration",
        "url": "https://github.com/chroma-core/chroma/blob/main/chromadb/config.py"
      }
    ],
    "aliases": [
      "duckdb+parquet",
      "chroma_db_impl",
      "migration"
    ]
  },
  {
    "id": "cuda-out-of-memory",
    "platform": "cuda",
    "topic": "hardware",
    "signatureType": "identifier",
    "title": "CUDA device memory allocation failed",
    "message": "cudaErrorMemoryAllocation",
    "scope": "CUDA Runtime API return code 2",
    "causes": [
      "The requested allocation cannot fit in available device memory.",
      "Other processes or live application allocations may occupy the GPU."
    ],
    "solutions": [
      "Inspect allocations and device usage.",
      "Reduce peak buffers, batch size or simultaneous jobs, and release buffers when they are no longer needed."
    ],
    "confirm": "The same allocation sequence succeeds with measured headroom.",
    "sources": [
      {
        "label": "CUDA Runtime error code reference",
        "url": "https://docs.nvidia.com/cuda/cuda-runtime-api/cuda_runtime_api/group__CUDART__TYPES.html"
      }
    ],
    "aliases": [
      "out of memory",
      "cuda malloc",
      "OOM",
      "error 2"
    ],
    "example": {
      "language": "shell",
      "code": "nvidia-smi"
    }
  },
  {
    "id": "cuda-invalid-value",
    "platform": "cuda",
    "topic": "inputs",
    "signatureType": "identifier",
    "title": "CUDA API argument is outside its accepted range",
    "message": "cudaErrorInvalidValue",
    "scope": "CUDA Runtime API return code 1",
    "causes": [
      "A call received an invalid argument such as a size, flag or pointer value."
    ],
    "solutions": [
      "Check the first non-success return and the exact function's parameter contract.",
      "Validate dimensions and buffer arguments before calling it."
    ],
    "confirm": "The corrected call returns cudaSuccess.",
    "sources": [
      {
        "label": "CUDA Runtime error code reference",
        "url": "https://docs.nvidia.com/cuda/cuda-runtime-api/cuda_runtime_api/group__CUDART__TYPES.html"
      }
    ],
    "aliases": [
      "invalid argument",
      "error 1"
    ],
    "example": {
      "language": "cpp",
      "code": "cudaError_t status = cudaGetLastError();\nif (status != cudaSuccess) {\n    fprintf(stderr, \"%s: %s\\n\", cudaGetErrorName(status), cudaGetErrorString(status));\n}"
    }
  },
  {
    "id": "cuda-invalid-device",
    "platform": "cuda",
    "topic": "hardware",
    "signatureType": "identifier",
    "title": "CUDA device index is invalid",
    "message": "cudaErrorInvalidDevice",
    "scope": "CUDA Runtime API return code 101",
    "causes": [
      "The ordinal is outside the devices visible to this process.",
      "A visibility mask changed device numbering."
    ],
    "solutions": [
      "Query cudaGetDeviceCount before selecting an index.",
      "Use a process-local ordinal inside the visible range and verify container masks."
    ],
    "confirm": "The selected cudaSetDevice call returns cudaSuccess.",
    "sources": [
      {
        "label": "CUDA Runtime error code reference",
        "url": "https://docs.nvidia.com/cuda/cuda-runtime-api/cuda_runtime_api/group__CUDART__TYPES.html"
      }
    ],
    "aliases": [
      "invalid device ordinal",
      "CUDA_VISIBLE_DEVICES",
      "error 101"
    ],
    "example": {
      "language": "cpp",
      "code": "int visible = 0;\ncudaError_t status = cudaGetDeviceCount(&visible);\nif (status == cudaSuccess) {\n    printf(\"Visible CUDA devices: %d\\n\", visible);\n}"
    }
  },
  {
    "id": "cuda-no-device",
    "platform": "cuda",
    "topic": "hardware",
    "signatureType": "identifier",
    "title": "CUDA runtime does not see a compatible device",
    "message": "cudaErrorNoDevice",
    "scope": "CUDA Runtime API return code 100",
    "causes": [
      "No CUDA-capable device is visible to the process.",
      "The container or job was launched without GPU access."
    ],
    "solutions": [
      "Check GPU visibility on the host and in the application runtime.",
      "Enable authorised GPU access or use the application's supported CPU path."
    ],
    "confirm": "The runtime sees the assigned device, or the CPU fallback runs explicitly.",
    "sources": [
      {
        "label": "CUDA Runtime error code reference",
        "url": "https://docs.nvidia.com/cuda/cuda-runtime-api/cuda_runtime_api/group__CUDART__TYPES.html"
      },
      {
        "label": "NVIDIA CUDA compatibility",
        "url": "https://docs.nvidia.com/deploy/cuda-compatibility/latest/"
      }
    ],
    "aliases": [
      "no CUDA-capable device is detected",
      "error 100",
      "device count"
    ]
  },
  {
    "id": "cuda-insufficient-driver",
    "platform": "cuda",
    "topic": "compatibility",
    "signatureType": "identifier",
    "title": "Installed NVIDIA driver is too old for the CUDA runtime",
    "message": "cudaErrorInsufficientDriver",
    "scope": "CUDA Runtime API return code 35",
    "causes": [
      "The installed driver cannot support the CUDA runtime in use."
    ],
    "solutions": [
      "Compare the actual host driver and the runtime build against NVIDIA's compatibility tables.",
      "Install a supported driver or use a supported runtime build in this environment."
    ],
    "confirm": "CUDA initialization succeeds with the compatible pair.",
    "sources": [
      {
        "label": "CUDA Runtime error code reference",
        "url": "https://docs.nvidia.com/cuda/cuda-runtime-api/cuda_runtime_api/group__CUDART__TYPES.html"
      },
      {
        "label": "NVIDIA CUDA compatibility",
        "url": "https://docs.nvidia.com/deploy/cuda-compatibility/latest/"
      }
    ],
    "aliases": [
      "CUDA driver version is insufficient for CUDA runtime version",
      "driver mismatch",
      "error 35"
    ]
  },
  {
    "id": "cuda-no-kernel-image",
    "platform": "cuda",
    "topic": "compatibility",
    "signatureType": "identifier",
    "title": "CUDA kernel binary does not target this GPU",
    "message": "cudaErrorNoKernelImageForDevice",
    "scope": "CUDA Runtime API return code 209",
    "causes": [
      "The application binary has no compatible device image for the GPU, and no suitable PTX is available for JIT."
    ],
    "solutions": [
      "Identify the GPU compute capability and the architectures in the package.",
      "Install a compatible build or rebuild the extension for the target architecture using supported code generation options."
    ],
    "confirm": "A minimal invocation successfully launches the affected kernel.",
    "sources": [
      {
        "label": "CUDA Runtime error code reference",
        "url": "https://docs.nvidia.com/cuda/cuda-runtime-api/cuda_runtime_api/group__CUDART__TYPES.html"
      },
      {
        "label": "NVIDIA CUDA compatibility",
        "url": "https://docs.nvidia.com/deploy/cuda-compatibility/latest/"
      }
    ],
    "aliases": [
      "no kernel image is available for execution on the device",
      "compute capability",
      "error 209"
    ]
  },
  {
    "id": "cuda-invalid-configuration",
    "platform": "cuda",
    "topic": "inputs",
    "signatureType": "identifier",
    "title": "CUDA kernel launch exceeds launch constraints",
    "message": "cudaErrorInvalidConfiguration",
    "scope": "CUDA Runtime API return code 9",
    "causes": [
      "Grid, block or dynamic shared-memory parameters exceed device or kernel limits."
    ],
    "solutions": [
      "Compare launch dimensions and shared-memory size with the device attributes and kernel requirements.",
      "Test a smaller valid configuration."
    ],
    "confirm": "The launch succeeds with a valid grid and block size.",
    "sources": [
      {
        "label": "CUDA Runtime error code reference",
        "url": "https://docs.nvidia.com/cuda/cuda-runtime-api/cuda_runtime_api/group__CUDART__TYPES.html"
      }
    ],
    "aliases": [
      "invalid configuration argument",
      "block size",
      "error 9"
    ]
  },
  {
    "id": "cuda-launch-out-of-resources",
    "platform": "cuda",
    "topic": "hardware",
    "signatureType": "identifier",
    "title": "CUDA kernel does not have enough launch resources",
    "message": "cudaErrorLaunchOutOfResources",
    "scope": "CUDA Runtime API return code 701",
    "causes": [
      "The block size, register demand or launch arguments exceed the resources available for this kernel."
    ],
    "solutions": [
      "Try fewer threads per block and inspect compiler resource reporting and the kernel signature.",
      "Verify arguments and keep any tuning covered by correctness tests."
    ],
    "confirm": "The same computation launches and returns the expected result.",
    "sources": [
      {
        "label": "CUDA Runtime error code reference",
        "url": "https://docs.nvidia.com/cuda/cuda-runtime-api/cuda_runtime_api/group__CUDART__TYPES.html"
      }
    ],
    "aliases": [
      "too many resources requested for launch",
      "registers",
      "error 701"
    ]
  },
  {
    "id": "cuda-illegal-address",
    "platform": "cuda",
    "topic": "hardware",
    "signatureType": "identifier",
    "title": "CUDA kernel accessed an illegal device address",
    "message": "cudaErrorIllegalAddress",
    "scope": "CUDA Runtime API return code 700",
    "causes": [
      "A kernel read or wrote outside valid device memory.",
      "The reported call may merely be where an earlier asynchronous fault surfaced."
    ],
    "solutions": [
      "Reproduce on a small input under Compute Sanitizer memcheck.",
      "Correct bounds and buffer lifetimes, then restart the affected process before rerunning."
    ],
    "confirm": "The corrected case completes and memcheck reports no access violation.",
    "sources": [
      {
        "label": "CUDA Runtime error code reference",
        "url": "https://docs.nvidia.com/cuda/cuda-runtime-api/cuda_runtime_api/group__CUDART__TYPES.html"
      },
      {
        "label": "NVIDIA Compute Sanitizer",
        "url": "https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html"
      }
    ],
    "aliases": [
      "an illegal memory access was encountered",
      "out of bounds",
      "error 700"
    ],
    "example": {
      "language": "shell",
      "code": "compute-sanitizer --tool memcheck ./your_cuda_program"
    }
  },
  {
    "id": "cuda-device-assert",
    "platform": "cuda",
    "topic": "inputs",
    "signatureType": "identifier",
    "title": "CUDA device-side assertion failed",
    "message": "cudaErrorAssert",
    "scope": "CUDA Runtime API return code 710",
    "causes": [
      "A device assertion failed, for example from an out-of-range label or a kernel precondition."
    ],
    "solutions": [
      "Use a small reproducer and inspect the kernel or retry on CPU when supported for better indexing diagnostics.",
      "Restart the process after this fault and rerun with valid input."
    ],
    "confirm": "The input meets the failing precondition and a fresh run completes.",
    "sources": [
      {
        "label": "CUDA Runtime error code reference",
        "url": "https://docs.nvidia.com/cuda/cuda-runtime-api/cuda_runtime_api/group__CUDART__TYPES.html"
      },
      {
        "label": "NVIDIA Compute Sanitizer",
        "url": "https://docs.nvidia.com/compute-sanitizer/ComputeSanitizer/index.html"
      }
    ],
    "aliases": [
      "device-side assert triggered",
      "label out of range",
      "error 710"
    ]
  },
  {
    "id": "cuda-unsupported-ptx",
    "platform": "cuda",
    "topic": "compatibility",
    "signatureType": "identifier",
    "title": "Installed driver cannot JIT this PTX version",
    "message": "cudaErrorUnsupportedPtxVersion",
    "scope": "CUDA Runtime API return code 222",
    "causes": [
      "PTX was produced by a toolchain newer than the installed CUDA driver JIT supports."
    ],
    "solutions": [
      "Update to a supported driver or rebuild with a compatible toolkit and GPU target.",
      "Compare your runtime and driver against the official compatibility table."
    ],
    "confirm": "The driver loads and launches the kernel without a PTX version error.",
    "sources": [
      {
        "label": "CUDA Runtime error code reference",
        "url": "https://docs.nvidia.com/cuda/cuda-runtime-api/cuda_runtime_api/group__CUDART__TYPES.html"
      },
      {
        "label": "NVIDIA CUDA compatibility",
        "url": "https://docs.nvidia.com/deploy/cuda-compatibility/latest/"
      }
    ],
    "aliases": [
      "the provided PTX was compiled with an unsupported toolchain",
      "PTX JIT",
      "error 222"
    ]
  },
  {
    "id": "cuda-initialization-error",
    "platform": "cuda",
    "topic": "hardware",
    "signatureType": "identifier",
    "title": "CUDA runtime or driver failed to initialize",
    "message": "cudaErrorInitializationError",
    "scope": "CUDA Runtime API return code 3",
    "causes": [
      "Runtime initialization failed on first use due to driver or runtime setup problems."
    ],
    "solutions": [
      "Check that the operating system and container can see the NVIDIA device.",
      "Verify the driver and runtime pair and try a minimal program from the same environment."
    ],
    "confirm": "A standalone device-count test initializes the runtime successfully.",
    "sources": [
      {
        "label": "CUDA Runtime error code reference",
        "url": "https://docs.nvidia.com/cuda/cuda-runtime-api/cuda_runtime_api/group__CUDART__TYPES.html"
      },
      {
        "label": "NVIDIA CUDA compatibility",
        "url": "https://docs.nvidia.com/deploy/cuda-compatibility/latest/"
      }
    ],
    "aliases": [
      "initialization error",
      "driver setup",
      "error 3"
    ]
  },
  {
    "id": "gemini-invalid-argument",
    "platform": "gemini",
    "topic": "inputs",
    "signatureType": "status",
    "title": "Gemini request has invalid arguments",
    "message": "400 INVALID_ARGUMENT",
    "scope": "Gemini Developer API GenerateContent",
    "causes": [
      "The payload uses the wrong field shape or a feature not supported by the selected API version or model."
    ],
    "solutions": [
      "Read the field violation in the error details.",
      "Start with a minimal GenerateContent body and follow the schema for the selected endpoint."
    ],
    "confirm": "The minimal request works and the offending field is isolated.",
    "sources": [
      {
        "label": "Gemini API troubleshooting",
        "url": "https://aistudio.google.com/docs/troubleshooting"
      },
      {
        "label": "Gemini GenerateContent API reference",
        "url": "https://aistudio.google.com/api-reference/generate-content"
      },
      {
        "label": "Gemini Interactions API error codes",
        "url": "https://aistudio.google.com/docs/api-errors"
      },
      {
        "label": "Google RPC canonical status codes",
        "url": "https://github.com/googleapis/googleapis/blob/master/google/rpc/code.proto"
      }
    ],
    "aliases": [
      "bad request",
      "unsupported feature",
      "request schema",
      "invalid_request"
    ]
  },
  {
    "id": "gemini-failed-precondition",
    "platform": "gemini",
    "topic": "authentication",
    "signatureType": "status",
    "title": "Project or region fails an API prerequisite",
    "message": "400 FAILED_PRECONDITION",
    "scope": "Gemini Developer API",
    "causes": [
      "The requested service tier is unavailable in the current region or a documented project prerequisite is missing."
    ],
    "solutions": [
      "Read the explanatory message and confirm that the project and requested tier are supported.",
      "Enable the required supported billing or project configuration where applicable."
    ],
    "confirm": "A minimal request succeeds from the supported configuration.",
    "sources": [
      {
        "label": "Gemini API troubleshooting",
        "url": "https://aistudio.google.com/docs/troubleshooting"
      },
      {
        "label": "Gemini Interactions API error codes",
        "url": "https://aistudio.google.com/docs/api-errors"
      },
      {
        "label": "Google RPC canonical status codes",
        "url": "https://github.com/googleapis/googleapis/blob/master/google/rpc/code.proto"
      }
    ],
    "aliases": [
      "free tier not available",
      "billing required",
      "region",
      "failed_precondition"
    ]
  },
  {
    "id": "gemini-permission-denied",
    "platform": "gemini",
    "topic": "authentication",
    "signatureType": "status",
    "title": "Gemini API permission denied",
    "message": "403 PERMISSION_DENIED",
    "scope": "Gemini Developer API",
    "causes": [
      "The active key or project lacks access to the selected API or feature.",
      "A key restriction blocks this application."
    ],
    "solutions": [
      "Confirm the project associated with the runtime key and the API and feature access for that project.",
      "Correct the credential or allowed key restrictions."
    ],
    "confirm": "A minimal request using the intended project succeeds.",
    "sources": [
      {
        "label": "Gemini API troubleshooting",
        "url": "https://aistudio.google.com/docs/troubleshooting"
      },
      {
        "label": "Gemini Interactions API error codes",
        "url": "https://aistudio.google.com/docs/api-errors"
      },
      {
        "label": "Google RPC canonical status codes",
        "url": "https://github.com/googleapis/googleapis/blob/master/google/rpc/code.proto"
      }
    ],
    "aliases": [
      "api key",
      "forbidden",
      "wrong key restriction",
      "permission_denied"
    ]
  },
  {
    "id": "gemini-resource-not-found",
    "platform": "gemini",
    "topic": "configuration",
    "signatureType": "status",
    "title": "Gemini model or input file was not found",
    "message": "404 NOT_FOUND",
    "scope": "Gemini Developer API",
    "causes": [
      "The model ID is wrong or unavailable for this API version.",
      "A referenced file ID no longer exists."
    ],
    "solutions": [
      "Check that the selected model supports the method, and verify the exact API version.",
      "For a file request, confirm the file resource exists in the same project or upload it again if appropriate."
    ],
    "confirm": "The model or file resolves with the same project and endpoint.",
    "sources": [
      {
        "label": "Gemini API troubleshooting",
        "url": "https://aistudio.google.com/docs/troubleshooting"
      },
      {
        "label": "Gemini model catalog",
        "url": "https://aistudio.google.com/docs/models"
      },
      {
        "label": "Gemini Interactions API error codes",
        "url": "https://aistudio.google.com/docs/api-errors"
      },
      {
        "label": "Google RPC canonical status codes",
        "url": "https://github.com/googleapis/googleapis/blob/master/google/rpc/code.proto"
      }
    ],
    "aliases": [
      "models not found for api version",
      "file not found",
      "generateContent",
      "model_not_found"
    ]
  },
  {
    "id": "gemini-quota-exhausted",
    "platform": "gemini",
    "topic": "limits",
    "signatureType": "status",
    "title": "Gemini project rate limit or quota exceeded",
    "message": "429 RESOURCE_EXHAUSTED",
    "scope": "Gemini Developer API project limits",
    "causes": [
      "Request, input-token or daily quotas are exhausted for that model and project."
    ],
    "solutions": [
      "Identify the specific quota in the error details.",
      "Throttle and use bounded backoff for short-window limits. For daily limits, wait for reset or change the applicable usage tier."
    ],
    "confirm": "Usage remains below the specific limit that triggered the error.",
    "sources": [
      {
        "label": "Gemini API troubleshooting",
        "url": "https://aistudio.google.com/docs/troubleshooting"
      },
      {
        "label": "Gemini API rate limits",
        "url": "https://aistudio.google.com/docs/rate-limits"
      },
      {
        "label": "Gemini Interactions API error codes",
        "url": "https://aistudio.google.com/docs/api-errors"
      },
      {
        "label": "Google RPC canonical status codes",
        "url": "https://github.com/googleapis/googleapis/blob/master/google/rpc/code.proto"
      }
    ],
    "aliases": [
      "quota exceeded",
      "rpm",
      "tpm",
      "rpd",
      "quota_exceeded"
    ]
  },
  {
    "id": "gemini-cancelled",
    "platform": "gemini",
    "topic": "connectivity",
    "signatureType": "status",
    "title": "Gemini request cancelled by client",
    "message": "499 CANCELLED",
    "scope": "Gemini Developer API",
    "causes": [
      "The caller disconnected or aborted before completion.",
      "A proxy or job cancellation closed the request."
    ],
    "solutions": [
      "Inspect the caller and proxy logs for the earliest cancel or disconnect.",
      "Fix an unintended cancellation and retry only when the operation is safe to repeat."
    ],
    "confirm": "The client remains connected until the response finishes.",
    "sources": [
      {
        "label": "Gemini API troubleshooting",
        "url": "https://aistudio.google.com/docs/troubleshooting"
      },
      {
        "label": "Gemini Interactions API error codes",
        "url": "https://aistudio.google.com/docs/api-errors"
      },
      {
        "label": "Google RPC canonical status codes",
        "url": "https://github.com/googleapis/googleapis/blob/master/google/rpc/code.proto"
      }
    ],
    "aliases": [
      "client cancelled",
      "client closed request",
      "aborted"
    ]
  },
  {
    "id": "gemini-internal",
    "platform": "gemini",
    "topic": "connectivity",
    "signatureType": "status",
    "title": "Gemini returned an internal error",
    "message": "500 INTERNAL",
    "scope": "Gemini Developer API",
    "causes": [
      "A transient service error occurred.",
      "The input may exceed what the selected model handles, as noted in the troubleshooting guidance."
    ],
    "solutions": [
      "Try a small request using the same model and endpoint.",
      "If it works, lower input size. If even small requests fail, use bounded retries and check service health."
    ],
    "confirm": "A small request distinguishes request-specific failures from broader service failures.",
    "sources": [
      {
        "label": "Gemini API troubleshooting",
        "url": "https://aistudio.google.com/docs/troubleshooting"
      },
      {
        "label": "Gemini model catalog",
        "url": "https://aistudio.google.com/docs/models"
      },
      {
        "label": "Gemini Interactions API error codes",
        "url": "https://aistudio.google.com/docs/api-errors"
      },
      {
        "label": "Google RPC canonical status codes",
        "url": "https://github.com/googleapis/googleapis/blob/master/google/rpc/code.proto"
      }
    ],
    "aliases": [
      "internal server error",
      "long context",
      "api_error"
    ]
  },
  {
    "id": "gemini-unavailable",
    "platform": "gemini",
    "topic": "limits",
    "signatureType": "status",
    "title": "Gemini model capacity temporarily unavailable",
    "message": "503 UNAVAILABLE",
    "scope": "Gemini Developer API",
    "causes": [
      "The service is temporarily unavailable or the model is under high demand."
    ],
    "solutions": [
      "Retry with bounded exponential backoff and jitter.",
      "If an approved alternative model is appropriate, verify it supports the same input and output capabilities."
    ],
    "confirm": "A small request succeeds without sustained retries.",
    "sources": [
      {
        "label": "Gemini API troubleshooting",
        "url": "https://aistudio.google.com/docs/troubleshooting"
      },
      {
        "label": "Gemini model catalog",
        "url": "https://aistudio.google.com/docs/models"
      },
      {
        "label": "Gemini Interactions API error codes",
        "url": "https://aistudio.google.com/docs/api-errors"
      },
      {
        "label": "Google RPC canonical status codes",
        "url": "https://github.com/googleapis/googleapis/blob/master/google/rpc/code.proto"
      }
    ],
    "aliases": [
      "high demand",
      "overloaded",
      "service unavailable",
      "service_unavailable"
    ]
  },
  {
    "id": "gemini-deadline-exceeded",
    "platform": "gemini",
    "topic": "connectivity",
    "signatureType": "status",
    "title": "Gemini generation exceeded a deadline",
    "message": "504 DEADLINE_EXCEEDED",
    "scope": "Gemini Developer API",
    "causes": [
      "Long inputs or generation exceeded the deadline.",
      "A caller timeout may be shorter than the backend processing time."
    ],
    "solutions": [
      "Reduce the request size and inspect the configured request deadline.",
      "For appropriate long requests, use streaming and configure a suitable client timeout."
    ],
    "confirm": "The same workload completes within the revised budget.",
    "sources": [
      {
        "label": "Gemini API troubleshooting",
        "url": "https://aistudio.google.com/docs/troubleshooting"
      },
      {
        "label": "Gemini GenerateContent API reference",
        "url": "https://aistudio.google.com/api-reference/generate-content"
      },
      {
        "label": "Gemini Interactions API error codes",
        "url": "https://aistudio.google.com/docs/api-errors"
      },
      {
        "label": "Google RPC canonical status codes",
        "url": "https://github.com/googleapis/googleapis/blob/master/google/rpc/code.proto"
      }
    ],
    "aliases": [
      "gateway timeout",
      "deadline exceeded",
      "deadline_exceeded"
    ]
  },
  {
    "id": "gemini-safety-finish",
    "platform": "gemini",
    "topic": "inputs",
    "signatureType": "identifier",
    "title": "Gemini candidate blocked by safety filter",
    "message": "finishReason: SAFETY",
    "scope": "Gemini GenerateContent candidate, including HTTP 200 responses",
    "causes": [
      "Candidate generation was stopped by safety filtering.",
      "A blocked prompt may instead have no candidates and a promptFeedback reason."
    ],
    "solutions": [
      "Inspect candidates, finish reasons and prompt feedback before accessing text.",
      "Return a safe application fallback and review the legitimate request against the service policy."
    ],
    "confirm": "Blocked responses are handled without assuming that text exists.",
    "sources": [
      {
        "label": "Gemini GenerateContent API reference",
        "url": "https://aistudio.google.com/api-reference/generate-content"
      }
    ],
    "aliases": [
      "promptFeedback",
      "safetyRatings",
      "candidate empty"
    ]
  },
  {
    "id": "gemini-max-tokens",
    "platform": "gemini",
    "topic": "limits",
    "signatureType": "identifier",
    "title": "Gemini output hit its token limit",
    "message": "finishReason: MAX_TOKENS",
    "scope": "Gemini GenerateContent candidate",
    "causes": [
      "Generation exhausted its allowed output tokens.",
      "Reasoning can consume part of the configured budget on applicable models."
    ],
    "solutions": [
      "Check the candidate finish reason before parsing results.",
      "Adjust maxOutputTokens within the model limit or split the task into smaller outputs."
    ],
    "confirm": "The candidate finishes without MAX_TOKENS and passes output validation.",
    "sources": [
      {
        "label": "Gemini GenerateContent API reference",
        "url": "https://aistudio.google.com/api-reference/generate-content"
      },
      {
        "label": "Gemini model catalog",
        "url": "https://aistudio.google.com/docs/models"
      }
    ],
    "aliases": [
      "truncated output",
      "maxOutputTokens",
      "incomplete json"
    ],
    "example": {
      "language": "json",
      "code": "{\"generationConfig\":{\"maxOutputTokens\":2048}}"
    }
  },
  {
    "id": "gemini-malformed-function-call",
    "platform": "gemini",
    "topic": "inputs",
    "signatureType": "identifier",
    "title": "Gemini generated an invalid function call",
    "message": "finishReason: MALFORMED_FUNCTION_CALL",
    "scope": "Gemini GenerateContent with function tools",
    "causes": [
      "The generated call could not be parsed as a valid function call."
    ],
    "solutions": [
      "Do not execute incomplete tool arguments.",
      "Reduce and clarify the function declarations, then validate a newly generated call against the declared schema."
    ],
    "confirm": "The candidate returns a parseable call with validated arguments.",
    "sources": [
      {
        "label": "Gemini GenerateContent API reference",
        "url": "https://aistudio.google.com/api-reference/generate-content"
      }
    ],
    "aliases": [
      "functionCall",
      "invalid tool call"
    ]
  },
  {
    "id": "huggingface-repository-not-found",
    "platform": "huggingface",
    "topic": "authentication",
    "signatureType": "identifier",
    "title": "Hub repository could not be resolved",
    "message": "RepositoryNotFoundError",
    "scope": "huggingface_hub downloads and API calls",
    "causes": [
      "The repository ID or type is wrong.",
      "A private repository is hidden from credentials that lack access."
    ],
    "solutions": [
      "Confirm the namespace, repository name and repo_type.",
      "Authenticate with a token permitted to read that repository if it is private."
    ],
    "confirm": "The exact ID resolves using the same account and repo_type.",
    "sources": [
      {
        "label": "Hugging Face Hub error utilities",
        "url": "https://huggingface.co/docs/huggingface_hub/en/package_reference/utilities"
      }
    ],
    "aliases": [
      "401 repository not found",
      "private model",
      "repo_id"
    ]
  },
  {
    "id": "huggingface-gated-repository",
    "platform": "huggingface",
    "topic": "authentication",
    "signatureType": "identifier",
    "title": "Gated Hub model access denied",
    "message": "GatedRepoError",
    "scope": "Hugging Face Hub gated model repositories",
    "causes": [
      "The token owner has not accepted the gating terms or approval is pending.",
      "The runtime uses a token from a different account."
    ],
    "solutions": [
      "Open the model page while signed in as the token owner and complete the access process.",
      "Use a token with permission to read the approved model."
    ],
    "confirm": "The same authenticated runtime can download a known file from the repository.",
    "sources": [
      {
        "label": "Hugging Face Hub error utilities",
        "url": "https://huggingface.co/docs/huggingface_hub/en/package_reference/utilities"
      },
      {
        "label": "Hugging Face gated models",
        "url": "https://huggingface.co/docs/hub/en/models-gated"
      }
    ],
    "aliases": [
      "cannot access gated repo",
      "403",
      "access restricted"
    ]
  },
  {
    "id": "huggingface-revision-not-found",
    "platform": "huggingface",
    "topic": "configuration",
    "signatureType": "identifier",
    "title": "Hub branch, tag or commit is invalid",
    "message": "RevisionNotFoundError",
    "scope": "huggingface_hub file downloads with a revision",
    "causes": [
      "The named tag, branch or commit does not exist in that repository."
    ],
    "solutions": [
      "Check the repository's history or refs for a valid revision.",
      "Pin a known commit when reproducibility matters."
    ],
    "confirm": "The file resolves at the intended revision.",
    "sources": [
      {
        "label": "Hugging Face Hub error utilities",
        "url": "https://huggingface.co/docs/huggingface_hub/en/package_reference/utilities"
      }
    ],
    "aliases": [
      "invalid rev id",
      "snapshot_download",
      "branch not found"
    ]
  },
  {
    "id": "huggingface-remote-entry-not-found",
    "platform": "huggingface",
    "topic": "configuration",
    "signatureType": "identifier",
    "title": "File is absent from the selected Hub revision",
    "message": "RemoteEntryNotFoundError",
    "scope": "huggingface_hub download errors, class name in v1",
    "causes": [
      "The repo and revision exist but the requested filename or subfolder is absent."
    ],
    "solutions": [
      "Inspect the repository file tree at that revision.",
      "Use the exact case-sensitive path and pass the right subfolder or filename."
    ],
    "confirm": "The request retrieves the expected file from that revision.",
    "sources": [
      {
        "label": "Hugging Face Hub error utilities",
        "url": "https://huggingface.co/docs/huggingface_hub/en/package_reference/utilities"
      }
    ],
    "aliases": [
      "EntryNotFoundError",
      "404 entry not found",
      "hf_hub_download"
    ]
  },
  {
    "id": "huggingface-local-entry-not-found",
    "platform": "huggingface",
    "topic": "configuration",
    "signatureType": "identifier",
    "title": "Requested Hub file is missing from the local cache",
    "message": "LocalEntryNotFoundError",
    "scope": "huggingface_hub with offline or local-only loading",
    "causes": [
      "The selected revision has not been cached in this environment.",
      "The process is using another cache directory."
    ],
    "solutions": [
      "Populate the cache in a connected environment, or copy a complete local model directory.",
      "Confirm the cache path and exact revision before running offline again."
    ],
    "confirm": "With networking disabled the same model files still load.",
    "sources": [
      {
        "label": "Hugging Face Hub error utilities",
        "url": "https://huggingface.co/docs/huggingface_hub/en/package_reference/utilities"
      },
      {
        "label": "Hugging Face Hub environment variables",
        "url": "https://huggingface.co/docs/huggingface_hub/en/package_reference/environment_variables"
      }
    ],
    "aliases": [
      "cache miss",
      "local_files_only",
      "offline mode"
    ]
  },
  {
    "id": "huggingface-invalid-repo-id",
    "platform": "huggingface",
    "topic": "inputs",
    "signatureType": "identifier",
    "title": "Hub repository ID fails validation",
    "message": "HFValidationError",
    "scope": "huggingface_hub repository ID validation",
    "causes": [
      "A malformed ID, a URL, or an unrecognised local path was passed as a Hub repository ID."
    ],
    "solutions": [
      "Provide a valid repo_name or namespace/repo_name.",
      "For local loads, use an existing directory and confirm the relevant model files are present."
    ],
    "confirm": "The loader resolves the intended local directory or Hub identifier.",
    "sources": [
      {
        "label": "Hugging Face Hub error utilities",
        "url": "https://huggingface.co/docs/huggingface_hub/en/package_reference/utilities"
      }
    ],
    "aliases": [
      "repo id must be in the form",
      "invalid repo name",
      "namespace"
    ]
  },
  {
    "id": "huggingface-offline-mode",
    "platform": "huggingface",
    "topic": "connectivity",
    "signatureType": "identifier",
    "title": "Hub API call is disabled by offline mode",
    "message": "OfflineModeIsEnabled",
    "scope": "huggingface_hub HfApi calls",
    "causes": [
      "HF_HUB_OFFLINE is enabled in the runtime and the call requires network access."
    ],
    "solutions": [
      "Use local or cached files for an intentional offline job.",
      "If the job should be online, unset the variable before launching it and validate connectivity."
    ],
    "confirm": "The offline workflow completes from local files or the online API call reaches the Hub.",
    "sources": [
      {
        "label": "Hugging Face Hub error utilities",
        "url": "https://huggingface.co/docs/huggingface_hub/en/package_reference/utilities"
      },
      {
        "label": "Hugging Face Hub environment variables",
        "url": "https://huggingface.co/docs/huggingface_hub/en/package_reference/environment_variables"
      }
    ],
    "aliases": [
      "HF_HUB_OFFLINE",
      "offline api",
      "HfApi"
    ]
  },
  {
    "id": "huggingface-model-import",
    "platform": "huggingface",
    "topic": "compatibility",
    "signatureType": "excerpt",
    "title": "Transformers model class is unavailable",
    "message": "ImportError: cannot import name",
    "scope": "Transformers when importing a model class",
    "causes": [
      "The installed Transformers version predates the model or the symbol moved.",
      "The wrong interpreter is importing a different installation."
    ],
    "solutions": [
      "Print the installed version in the same interpreter and check the model documentation for required versions.",
      "Install a supported release in the project environment."
    ],
    "confirm": "The same interpreter imports the model class it actually needs.",
    "sources": [
      {
        "label": "Transformers troubleshooting",
        "url": "https://huggingface.co/docs/transformers/main/troubleshooting"
      }
    ],
    "aliases": [
      "cannot import name ImageGPTImageProcessor",
      "version mismatch",
      "transformers import"
    ],
    "example": {
      "language": "shell",
      "code": "python -c \"import transformers; print(transformers.__version__, transformers.__file__)\""
    }
  },
  {
    "id": "huggingface-missing-chat-template",
    "platform": "huggingface",
    "topic": "configuration",
    "signatureType": "excerpt",
    "title": "Tokenizer has no chat template",
    "message": "tokenizer.chat_template is not set",
    "scope": "Transformers apply_chat_template",
    "causes": [
      "A base tokenizer lacks chat formatting or the tokenizer came from a different checkpoint."
    ],
    "solutions": [
      "Load the tokenizer from the intended chat or instruction checkpoint.",
      "If you maintain a custom model, configure the exact template used by that model."
    ],
    "confirm": "Rendering a minimal conversation produces the expected role delimiters.",
    "sources": [
      {
        "label": "Transformers chat templates",
        "url": "https://huggingface.co/docs/transformers/main/en/chat_templating"
      }
    ],
    "aliases": [
      "Cannot use chat template functions",
      "apply_chat_template",
      "base model"
    ]
  },
  {
    "id": "huggingface-missing-padding-token",
    "platform": "huggingface",
    "topic": "inputs",
    "signatureType": "excerpt",
    "title": "Tokenizer cannot pad without a padding token",
    "message": "Asking to pad but the tokenizer does not have a padding token",
    "scope": "Transformers tokenization with padding enabled",
    "causes": [
      "The checkpoint has no configured pad token and batching requested padding."
    ],
    "solutions": [
      "Use the checkpoint's documented padding convention.",
      "For suitable decoder-only inference, reuse EOS only when appropriate and pass the attention mask explicitly."
    ],
    "confirm": "A batch encodes with the intended pad ID and attention mask.",
    "sources": [
      {
        "label": "Transformers padding and truncation",
        "url": "https://huggingface.co/docs/transformers/main/en/pad_truncation"
      }
    ],
    "aliases": [
      "pad_token",
      "pad_token_id",
      "tokenizer padding"
    ],
    "example": {
      "language": "python",
      "code": "# Only for a checkpoint whose inference setup permits EOS as padding.\nassert tokenizer.eos_token is not None\ntokenizer.pad_token = tokenizer.eos_token\nbatch = tokenizer([\"short\", \"a longer example\"], padding=True, return_tensors=\"pt\")"
    }
  },
  {
    "id": "huggingface-quantization-dependency",
    "platform": "huggingface",
    "topic": "compatibility",
    "signatureType": "identifier",
    "title": "bitsandbytes quantization backend could not be loaded",
    "message": "bitsandbytes ImportError",
    "scope": "Transformers with bitsandbytes 4-bit or 8-bit loading",
    "causes": [
      "The package is missing, incompatible with the host, or installed in a different environment."
    ],
    "solutions": [
      "Check the supported hardware and package requirements in the current quantization guide.",
      "Install compatible bitsandbytes and required integration packages into the active interpreter, or load without this backend."
    ],
    "confirm": "The intended quantized model loads on a supported device.",
    "sources": [
      {
        "label": "Transformers bitsandbytes integration",
        "url": "https://huggingface.co/docs/transformers/main/en/quantization/bitsandbytes"
      }
    ],
    "aliases": [
      "load_in_4bit",
      "load_in_8bit",
      "BitsAndBytesConfig",
      "accelerate"
    ]
  },
  {
    "id": "langchain-invalid-prompt-input",
    "platform": "langchain",
    "topic": "inputs",
    "signatureType": "identifier",
    "title": "Prompt template input is missing or malformed",
    "message": "INVALID_PROMPT_INPUT",
    "scope": "LangChain prompt templates",
    "causes": [
      "Required template keys are missing.",
      "Literal braces in a prompt are interpreted as placeholders."
    ],
    "solutions": [
      "Compare the inputs with the prompt's expected variables.",
      "Escape literal braces in f-string-style templates with doubled braces."
    ],
    "confirm": "Formatting succeeds and preserves the intended literal JSON.",
    "sources": [
      {
        "label": "INVALID_PROMPT_INPUT - Docs by LangChain",
        "url": "https://docs.langchain.com/oss/python/langchain/errors/INVALID_PROMPT_INPUT"
      }
    ],
    "aliases": [
      "missing variables",
      "KeyError",
      "braces"
    ],
    "example": {
      "language": "python",
      "code": "from langchain_core.prompts import PromptTemplate\nprompt = PromptTemplate.from_template('Example: {{\"ok\": true}}\\nQuestion: {question}')\nprint(prompt.format(question=\"What changed?\"))"
    }
  },
  {
    "id": "langchain-output-parsing-failure",
    "platform": "langchain",
    "topic": "inputs",
    "signatureType": "identifier",
    "title": "Model output failed parser validation",
    "message": "OUTPUT_PARSING_FAILURE",
    "scope": "LangChain output parsers",
    "causes": [
      "The raw response does not match the expected syntax or schema.",
      "The response was truncated or included extra prose."
    ],
    "solutions": [
      "Inspect the raw output and model finish reason.",
      "Prefer model-native structured output where supported and validate it against the expected schema."
    ],
    "confirm": "Expected outputs parse and malformed responses are handled explicitly.",
    "sources": [
      {
        "label": "OUTPUT_PARSING_FAILURE - Docs by LangChain",
        "url": "https://docs.langchain.com/oss/python/langchain/errors/OUTPUT_PARSING_FAILURE"
      }
    ],
    "aliases": [
      "OutputParserException",
      "Invalid json output",
      "structured output"
    ]
  },
  {
    "id": "langchain-invalid-tool-results",
    "platform": "langchain",
    "topic": "inputs",
    "signatureType": "identifier",
    "title": "Tool responses do not match the model's calls",
    "message": "INVALID_TOOL_RESULTS",
    "scope": "LangChain tool-message workflow; the named error is documented for JavaScript",
    "causes": [
      "One or more tool calls received no matching response, or tool results used duplicate or unmatched call IDs."
    ],
    "solutions": [
      "Emit exactly one tool result per call ID.",
      "Keep tool results immediately after the model message that requested the calls."
    ],
    "confirm": "The next model call accepts the full tool result set.",
    "sources": [
      {
        "label": "INVALID_TOOL_RESULTS - Docs by LangChain",
        "url": "https://docs.langchain.com/oss/python/langchain/errors/INVALID_TOOL_RESULTS"
      }
    ],
    "aliases": [
      "ToolMessage",
      "tool_call_id",
      "unmatched tool calls"
    ],
    "example": {
      "language": "python",
      "code": "from langchain_core.messages import ToolMessage\n# Run once per tool call from the preceding model message.\nreply = ToolMessage(content=result_text, tool_call_id=tool_call[\"id\"])"
    }
  },
  {
    "id": "langchain-model-authentication",
    "platform": "langchain",
    "topic": "authentication",
    "signatureType": "identifier",
    "title": "LangChain provider credentials were rejected",
    "message": "MODEL_AUTHENTICATION",
    "scope": "LangChain chat model integrations",
    "causes": [
      "The provider key is missing, expired or read from the wrong environment.",
      "The configured endpoint expects another provider."
    ],
    "solutions": [
      "Check which integration and environment variable the client actually uses.",
      "Test those credentials directly with the provider before retrying the chain."
    ],
    "confirm": "A direct provider request and the same LangChain invocation authenticate.",
    "sources": [
      {
        "label": "MODEL_AUTHENTICATION - Docs by LangChain",
        "url": "https://docs.langchain.com/oss/python/langchain/errors/MODEL_AUTHENTICATION"
      }
    ],
    "aliases": [
      "401",
      "invalid_api_key",
      "AuthenticationError"
    ]
  },
  {
    "id": "langchain-model-not-found",
    "platform": "langchain",
    "topic": "configuration",
    "signatureType": "identifier",
    "title": "LangChain model identifier could not be resolved",
    "message": "MODEL_NOT_FOUND",
    "scope": "LangChain chat model integrations",
    "causes": [
      "The model name is invalid, withdrawn or unavailable to the active credentials or base URL."
    ],
    "solutions": [
      "Use the provider's model listing for the same credentials and endpoint.",
      "Store the exact supported identifier in the integration configuration."
    ],
    "confirm": "The configured model works in a minimal invocation.",
    "sources": [
      {
        "label": "MODEL_NOT_FOUND - Docs by LangChain",
        "url": "https://docs.langchain.com/oss/python/langchain/errors/MODEL_NOT_FOUND"
      }
    ],
    "aliases": [
      "404",
      "NotFoundError",
      "model_name"
    ]
  },
  {
    "id": "langchain-model-rate-limit",
    "platform": "langchain",
    "topic": "limits",
    "signatureType": "identifier",
    "title": "LangChain integration hit a provider limit",
    "message": "MODEL_RATE_LIMIT",
    "scope": "LangChain model calls and batch workflows",
    "causes": [
      "Parallel chain calls exceeded request or token limits for the upstream provider."
    ],
    "solutions": [
      "Inspect the provider error to distinguish burst limits from exhausted quota.",
      "Reduce runnable concurrency and retry only temporary limits within a bounded budget."
    ],
    "confirm": "Requests stay inside the provider quota during a representative batch.",
    "sources": [
      {
        "label": "MODEL_RATE_LIMIT - Docs by LangChain",
        "url": "https://docs.langchain.com/oss/python/langchain/errors/MODEL_RATE_LIMIT"
      }
    ],
    "aliases": [
      "429",
      "max_concurrency",
      "rate_limit_exceeded"
    ],
    "example": {
      "language": "python",
      "code": "results = chain.batch(inputs, config={\"max_concurrency\": 2})"
    }
  },
  {
    "id": "langchain-graph-recursion-limit",
    "platform": "langchain",
    "topic": "configuration",
    "signatureType": "identifier",
    "title": "LangGraph reached its step limit",
    "message": "GRAPH_RECURSION_LIMIT",
    "scope": "LangGraph graph execution",
    "causes": [
      "The graph has a cycle or its stop condition never triggers.",
      "A legitimately long graph may exceed the configured step budget."
    ],
    "solutions": [
      "Inspect the routing transitions and make sure the graph can reach END.",
      "Increase recursion_limit only for a graph with a known upper bound."
    ],
    "confirm": "The graph reaches END within its expected maximum steps.",
    "sources": [
      {
        "label": "GRAPH_RECURSION_LIMIT - Docs by LangChain",
        "url": "https://docs.langchain.com/oss/python/langgraph/errors/GRAPH_RECURSION_LIMIT"
      }
    ],
    "aliases": [
      "GraphRecursionError",
      "recursion_limit",
      "infinite loop"
    ],
    "example": {
      "language": "python",
      "code": "# Use after confirming that routing terminates.\nresult = graph.invoke(initial_state, config={\"recursion_limit\": 50})"
    }
  },
  {
    "id": "langchain-concurrent-graph-update",
    "platform": "langchain",
    "topic": "configuration",
    "signatureType": "identifier",
    "title": "Parallel graph nodes write to the same state field",
    "message": "INVALID_CONCURRENT_GRAPH_UPDATE",
    "scope": "LangGraph fan-out and state updates",
    "causes": [
      "Multiple nodes emit a value for one state key during the same step without a merge rule."
    ],
    "solutions": [
      "Use independent keys or define an appropriate reducer for intentional concurrent writes.",
      "Choose a reducer whose merge behaviour matches the data."
    ],
    "confirm": "Parallel execution preserves all intended updates without InvalidUpdateError.",
    "sources": [
      {
        "label": "INVALID_CONCURRENT_GRAPH_UPDATE - Docs by LangChain",
        "url": "https://docs.langchain.com/oss/python/langgraph/errors/INVALID_CONCURRENT_GRAPH_UPDATE"
      }
    ],
    "aliases": [
      "Can receive only one value per step",
      "Annotated",
      "reducer"
    ],
    "example": {
      "language": "python",
      "code": "from operator import add\nfrom typing import Annotated, TypedDict\n\nclass State(TypedDict):\n    notes: Annotated[list[str], add]"
    }
  },
  {
    "id": "langchain-invalid-node-return",
    "platform": "langchain",
    "topic": "inputs",
    "signatureType": "identifier",
    "title": "Graph node returned the wrong state-update type",
    "message": "INVALID_GRAPH_NODE_RETURN_VALUE",
    "scope": "LangGraph StateGraph node with dictionary state",
    "causes": [
      "A node returns a list, string or other value instead of a state-update mapping."
    ],
    "solutions": [
      "Return a dictionary containing the relevant state keys on each applicable path.",
      "Check conditional branches for return-type differences."
    ],
    "confirm": "All path variants return valid state updates.",
    "sources": [
      {
        "label": "INVALID_GRAPH_NODE_RETURN_VALUE - Docs by LangChain",
        "url": "https://docs.langchain.com/oss/python/langgraph/errors/INVALID_GRAPH_NODE_RETURN_VALUE"
      }
    ],
    "aliases": [
      "Expected dict",
      "InvalidUpdateError",
      "state update"
    ],
    "example": {
      "language": "python",
      "code": "def collect(state):\n    return {\"notes\": state[\"notes\"] + [\"checked\"]}"
    }
  },
  {
    "id": "langchain-missing-checkpointer",
    "platform": "langchain",
    "topic": "configuration",
    "signatureType": "identifier",
    "title": "LangGraph persistence operation needs a checkpointer",
    "message": "MISSING_CHECKPOINTER",
    "scope": "LangGraph persistence, state and resume features",
    "causes": [
      "The graph was compiled without a checkpointer, or the invocation lacks required thread configuration."
    ],
    "solutions": [
      "Compile the graph with an appropriate checkpointer.",
      "Supply a thread ID when invoking persistent operations and keep it consistent when resuming."
    ],
    "confirm": "State can be saved and retrieved using the same thread ID.",
    "sources": [
      {
        "label": "MISSING_CHECKPOINTER - Docs by LangChain",
        "url": "https://docs.langchain.com/oss/python/langgraph/errors/MISSING_CHECKPOINTER"
      }
    ],
    "aliases": [
      "checkpointer",
      "thread_id",
      "graph persistence"
    ],
    "example": {
      "language": "python",
      "code": "from langgraph.checkpoint.memory import InMemorySaver\ngraph = builder.compile(checkpointer=InMemorySaver())\nconfig = {\"configurable\": {\"thread_id\": \"local-dev-session\"}}"
    }
  },
  {
    "id": "langchain-invalid-chat-history",
    "platform": "langchain",
    "topic": "inputs",
    "signatureType": "identifier",
    "title": "Graph chat history has unanswered tool calls",
    "message": "INVALID_CHAT_HISTORY",
    "scope": "LangGraph prebuilt agent message validation",
    "causes": [
      "An AI message has tool calls without matching ToolMessages.",
      "An interrupted graph was resumed with malformed history."
    ],
    "solutions": [
      "Match tool messages to outstanding call IDs.",
      "If resuming from an interrupt, follow the documented state-update and resume procedure."
    ],
    "confirm": "The restored conversation passes message validation before the next LLM invocation.",
    "sources": [
      {
        "label": "INVALID_CHAT_HISTORY - Docs by LangChain",
        "url": "https://docs.langchain.com/oss/python/langgraph/errors/INVALID_CHAT_HISTORY"
      }
    ],
    "aliases": [
      "malformed message history",
      "unanswered tools",
      "prebuilt agent"
    ]
  },
  {
    "id": "ollama-connection-refused",
    "platform": "ollama",
    "topic": "connectivity",
    "signatureType": "excerpt",
    "title": "Local Ollama server is not reachable",
    "message": "connect: connection refused",
    "scope": "Ollama CLI or HTTP client at the configured host",
    "causes": [
      "The Ollama service is stopped.",
      "The client is in a container or VM where localhost resolves somewhere else."
    ],
    "solutions": [
      "Start the installed service or use ollama serve if you run it manually.",
      "Check /api/tags from the same environment as the client and correct its base URL."
    ],
    "confirm": "The endpoint returns the local model list.",
    "sources": [
      {
        "label": "Ollama local FAQ",
        "url": "https://docs.ollama.com/faq"
      },
      {
        "label": "Ollama troubleshooting",
        "url": "https://docs.ollama.com/troubleshooting"
      },
      {
        "label": "Ollama model listing API",
        "url": "https://docs.ollama.com/api/tags"
      }
    ],
    "aliases": [
      "could not connect to ollama app",
      "failed to connect",
      "localhost 11434"
    ],
    "example": {
      "language": "shell",
      "code": "curl --fail --show-error http://127.0.0.1:11434/api/tags"
    }
  },
  {
    "id": "ollama-missing-model",
    "platform": "ollama",
    "topic": "configuration",
    "signatureType": "excerpt",
    "title": "Model is not installed on this Ollama server",
    "message": "model '<name>' not found",
    "scope": "Ollama local inference API",
    "causes": [
      "The exact name or tag is missing from the local model store.",
      "The client points to a different Ollama instance."
    ],
    "solutions": [
      "List models on the target instance and verify the full name and tag.",
      "Pull the required model into that instance before generating."
    ],
    "confirm": "The exact model appears in /api/tags and a short request succeeds.",
    "sources": [
      {
        "label": "Ollama API errors",
        "url": "https://docs.ollama.com/api/errors"
      },
      {
        "label": "Ollama model pull API",
        "url": "https://docs.ollama.com/api/pull"
      },
      {
        "label": "Ollama server request handling",
        "url": "https://github.com/ollama/ollama/blob/main/server/routes.go"
      },
      {
        "label": "Ollama model listing API",
        "url": "https://docs.ollama.com/api/tags"
      }
    ],
    "aliases": [
      "404",
      "model not found",
      "model tag"
    ],
    "example": {
      "language": "shell",
      "code": "ollama list\nollama pull llama3.2"
    }
  },
  {
    "id": "ollama-bad-json",
    "platform": "ollama",
    "topic": "inputs",
    "signatureType": "status",
    "title": "Ollama rejected a malformed request",
    "message": "400 Bad Request",
    "scope": "Ollama native API",
    "causes": [
      "The JSON cannot be parsed or a required field is missing.",
      "The client mixes native Ollama and OpenAI-compatible schemas."
    ],
    "solutions": [
      "Check the raw error payload and the contract for that endpoint.",
      "Send valid JSON with the correct fields and Content-Type before adding optional parameters."
    ],
    "confirm": "A minimal request on the intended endpoint returns data.",
    "sources": [
      {
        "label": "Ollama API errors",
        "url": "https://docs.ollama.com/api/errors"
      },
      {
        "label": "Ollama server request handling",
        "url": "https://github.com/ollama/ollama/blob/main/server/routes.go"
      }
    ],
    "aliases": [
      "invalid json",
      "missing parameter",
      "schema"
    ]
  },
  {
    "id": "ollama-not-generative",
    "platform": "ollama",
    "topic": "configuration",
    "signatureType": "excerpt",
    "title": "Ollama model does not support generation",
    "message": "does not support generate",
    "scope": "Ollama /api/generate",
    "causes": [
      "An embedding-only model or another model lacking generation capability was sent to the generation endpoint."
    ],
    "solutions": [
      "Choose a text-generation-capable model for /api/generate.",
      "Use /api/embed for an embedding model."
    ],
    "confirm": "The selected model works with the matching endpoint.",
    "sources": [
      {
        "label": "Ollama server request handling",
        "url": "https://github.com/ollama/ollama/blob/main/server/routes.go"
      },
      {
        "label": "Ollama embeddings API",
        "url": "https://docs.ollama.com/api/embed"
      }
    ],
    "aliases": [
      "embedding model",
      "model capability",
      "generate"
    ]
  },
  {
    "id": "ollama-raw-conflict",
    "platform": "ollama",
    "topic": "inputs",
    "signatureType": "excerpt",
    "title": "Ollama raw mode conflicts with templating options",
    "message": "raw mode does not support template, system, or context",
    "scope": "Ollama /api/generate",
    "causes": [
      "A request sets raw mode while also sending a template, system instruction or context field."
    ],
    "solutions": [
      "When sending a fully formatted prompt, keep raw mode and remove those fields.",
      "When using server formatting, omit raw mode."
    ],
    "confirm": "The server accepts the selected formatting mode.",
    "sources": [
      {
        "label": "Ollama server request handling",
        "url": "https://github.com/ollama/ollama/blob/main/server/routes.go"
      }
    ],
    "aliases": [
      "raw true",
      "modelfile",
      "system prompt"
    ]
  },
  {
    "id": "ollama-thinking-not-supported",
    "platform": "ollama",
    "topic": "configuration",
    "signatureType": "excerpt",
    "title": "Ollama model does not support thinking",
    "message": "does not support thinking",
    "scope": "Ollama inference request with a think option",
    "causes": [
      "The model selected for generation lacks thinking support."
    ],
    "solutions": [
      "Omit the think option when using this model.",
      "If thinking is required, select a model and tag that supports it."
    ],
    "confirm": "The request uses only features advertised by the selected model.",
    "sources": [
      {
        "label": "Ollama server request handling",
        "url": "https://github.com/ollama/ollama/blob/main/server/routes.go"
      }
    ],
    "aliases": [
      "think true",
      "reasoning model",
      "model capability"
    ]
  },
  {
    "id": "ollama-queue-full",
    "platform": "ollama",
    "topic": "limits",
    "signatureType": "status",
    "title": "Ollama queue cannot accept more requests",
    "message": "503 Service Unavailable",
    "scope": "Local Ollama server under load",
    "causes": [
      "The configured request queue is full.",
      "Concurrency or long generations are keeping runners busy."
    ],
    "solutions": [
      "Cap client concurrency and retry later with bounded backoff.",
      "Tune queue and parallelism settings only after measuring memory and throughput."
    ],
    "confirm": "Requests succeed under sustained load without a growing queue.",
    "sources": [
      {
        "label": "Ollama API errors",
        "url": "https://docs.ollama.com/api/errors"
      },
      {
        "label": "Ollama local FAQ",
        "url": "https://docs.ollama.com/faq"
      }
    ],
    "aliases": [
      "server overloaded",
      "OLLAMA_MAX_QUEUE",
      "backpressure"
    ]
  },
  {
    "id": "ollama-runner-error",
    "platform": "ollama",
    "topic": "configuration",
    "signatureType": "status",
    "title": "Ollama reports an internal runner error",
    "message": "500 Internal Server Error",
    "scope": "Ollama local server",
    "causes": [
      "The server accepted the request but loading or running the model failed.",
      "The logs may show memory, backend or file problems."
    ],
    "solutions": [
      "Read the Ollama server log at the request timestamp.",
      "Try a small installed model to isolate model-specific failures before changing the host."
    ],
    "confirm": "A minimal request runs successfully and the original runner cause is identifiable.",
    "sources": [
      {
        "label": "Ollama API errors",
        "url": "https://docs.ollama.com/api/errors"
      },
      {
        "label": "Ollama troubleshooting",
        "url": "https://docs.ollama.com/troubleshooting"
      }
    ],
    "aliases": [
      "runner process",
      "ollama logs",
      "server error"
    ]
  },
  {
    "id": "ollama-stream-error",
    "platform": "ollama",
    "topic": "connectivity",
    "signatureType": "identifier",
    "title": "Ollama stream includes an error object after HTTP 200",
    "message": "error property in application/x-ndjson",
    "scope": "Streaming Ollama native API response",
    "causes": [
      "Processing failed after stream headers were sent."
    ],
    "solutions": [
      "Check each parsed JSON record for an error property.",
      "Treat a stream that ends without a successful completion event as incomplete."
    ],
    "confirm": "The client reports the error even though the initial HTTP status was 200.",
    "sources": [
      {
        "label": "Ollama API errors",
        "url": "https://docs.ollama.com/api/errors"
      }
    ],
    "aliases": [
      "ndjson",
      "mid-stream error",
      "done false"
    ],
    "example": {
      "language": "python",
      "code": "import json\n# lines contains one bytes or str item per NDJSON record.\nfor line in lines:\n    if line.strip():\n        event = json.loads(line)\n        if \"error\" in event:\n            raise RuntimeError(event[\"error\"])"
    }
  },
  {
    "id": "ollama-embed-context",
    "platform": "ollama",
    "topic": "limits",
    "signatureType": "excerpt",
    "title": "Input is longer than the Ollama embedding model allows",
    "message": "the input length exceeds the context length",
    "scope": "Ollama /api/embed with truncate disabled",
    "causes": [
      "An input is larger than the model context window and automatic truncation is disabled."
    ],
    "solutions": [
      "Split documents into token-aware chunks before embedding.",
      "Enable truncation only if dropping the tail is acceptable for the retrieval task."
    ],
    "confirm": "Each stored chunk is fully accounted for and the embedding request succeeds.",
    "sources": [
      {
        "label": "Ollama server request handling",
        "url": "https://github.com/ollama/ollama/blob/main/server/routes.go"
      },
      {
        "label": "Ollama embeddings API",
        "url": "https://docs.ollama.com/api/embed"
      }
    ],
    "aliases": [
      "truncate false",
      "embeddings",
      "input length",
      "chunking"
    ]
  },
  {
    "id": "openai-incorrect-api-key",
    "platform": "openai",
    "topic": "authentication",
    "signatureType": "excerpt",
    "title": "API key rejected",
    "message": "401 Incorrect API key provided",
    "scope": "OpenAI API, first-party endpoint",
    "causes": [
      "The process is reading a revoked, mistyped or stale key.",
      "A key from another environment was deployed."
    ],
    "solutions": [
      "Verify that the running process reads the expected secret without printing it.",
      "Store a valid key for the intended project and restart the affected process."
    ],
    "confirm": "A small authenticated request from that process succeeds.",
    "sources": [
      {
        "label": "OpenAI API error codes",
        "url": "https://developers.openai.com/api/docs/guides/error-codes"
      },
      {
        "label": "OpenAI Python SDK",
        "url": "https://github.com/openai/openai-python"
      }
    ],
    "aliases": [
      "invalid_api_key",
      "AuthenticationError",
      "wrong key"
    ],
    "example": {
      "language": "python",
      "code": "import os\nassert os.environ.get(\"OPENAI_API_KEY\"), \"Key is missing from this process\""
    }
  },
  {
    "id": "openai-ip-allowlist",
    "platform": "openai",
    "topic": "authentication",
    "signatureType": "excerpt",
    "title": "Request IP is outside the allowlist",
    "message": "401 IP not authorized",
    "scope": "OpenAI API with project or organization IP controls",
    "causes": [
      "The outbound NAT or proxy IP has changed.",
      "Traffic is leaving through an unapproved network."
    ],
    "solutions": [
      "Identify the application's public egress IP through your infrastructure configuration.",
      "Route traffic through approved egress or have the administrator update the applicable allowlist."
    ],
    "confirm": "The same request succeeds from approved egress.",
    "sources": [
      {
        "label": "OpenAI API error codes",
        "url": "https://developers.openai.com/api/docs/guides/error-codes"
      }
    ],
    "aliases": [
      "ip allowlist",
      "forbidden ip",
      "NAT"
    ]
  },
  {
    "id": "openai-request-rate-limit",
    "platform": "openai",
    "topic": "limits",
    "signatureType": "excerpt",
    "title": "Request or token rate limit exceeded",
    "message": "429 Rate limit reached for requests",
    "scope": "OpenAI API, short-window rate limits",
    "causes": [
      "Requests or tokens arrive faster than the project's model-specific allowance.",
      "Concurrent workers consume a shared limit."
    ],
    "solutions": [
      "Check the response error code and relevant rate-limit headers.",
      "Use a shared concurrency limit and capped exponential backoff with jitter for transient 429s."
    ],
    "confirm": "429s stop under sustained traffic and the rate-limit counters recover.",
    "sources": [
      {
        "label": "OpenAI API error codes",
        "url": "https://developers.openai.com/api/docs/guides/error-codes"
      },
      {
        "label": "OpenAI API rate limits",
        "url": "https://developers.openai.com/api/docs/guides/rate-limits"
      }
    ],
    "aliases": [
      "rate_limit_exceeded",
      "rpm",
      "tpm",
      "too many requests"
    ]
  },
  {
    "id": "openai-insufficient-quota",
    "platform": "openai",
    "topic": "limits",
    "signatureType": "identifier",
    "title": "API quota or billing exhausted",
    "message": "429 insufficient_quota",
    "scope": "OpenAI API billing and spend limits",
    "causes": [
      "The organization has exhausted credits or hit a spend limit.",
      "The key belongs to a different project than expected."
    ],
    "solutions": [
      "Check the organization, project, balance and usage limit associated with the key.",
      "Resolve the billing or limit issue before resuming requests."
    ],
    "confirm": "A small request succeeds after quota becomes available.",
    "sources": [
      {
        "label": "OpenAI API error codes",
        "url": "https://developers.openai.com/api/docs/guides/error-codes"
      },
      {
        "label": "OpenAI API rate limits",
        "url": "https://developers.openai.com/api/docs/guides/rate-limits"
      }
    ],
    "aliases": [
      "exceeded your current quota",
      "check your plan and billing details",
      "billing"
    ]
  },
  {
    "id": "openai-permission-denied",
    "platform": "openai",
    "topic": "authentication",
    "signatureType": "status",
    "title": "API key lacks resource permissions",
    "message": "403 PermissionDeniedError",
    "scope": "OpenAI Python SDK and API project permissions",
    "causes": [
      "The key is valid but restricted from the endpoint or resource.",
      "The resource belongs to a different project."
    ],
    "solutions": [
      "Confirm the key's project and endpoint permissions.",
      "Use credentials with the required scope for that resource."
    ],
    "confirm": "The same request works with a suitably scoped key.",
    "sources": [
      {
        "label": "OpenAI API error codes",
        "url": "https://developers.openai.com/api/docs/guides/error-codes"
      },
      {
        "label": "OpenAI Python SDK",
        "url": "https://github.com/openai/openai-python"
      }
    ],
    "aliases": [
      "forbidden",
      "project permissions",
      "restricted key"
    ]
  },
  {
    "id": "openai-model-not-found",
    "platform": "openai",
    "topic": "configuration",
    "signatureType": "status",
    "title": "Requested model or resource was not found",
    "message": "404 NotFoundError",
    "scope": "OpenAI API model requests",
    "causes": [
      "The model ID is wrong, retired or unavailable to the active project.",
      "The endpoint points at another environment."
    ],
    "solutions": [
      "List models using the same credentials and confirm the exact ID.",
      "Select a model supported by both the project's access and the requested endpoint."
    ],
    "confirm": "The same authenticated client can list and use the chosen model.",
    "sources": [
      {
        "label": "OpenAI API error codes",
        "url": "https://developers.openai.com/api/docs/guides/error-codes"
      },
      {
        "label": "OpenAI Python SDK",
        "url": "https://github.com/openai/openai-python"
      },
      {
        "label": "OpenAI models API",
        "url": "https://developers.openai.com/api/reference/resources/models/methods/list"
      }
    ],
    "aliases": [
      "model_not_found",
      "does not exist",
      "model ID"
    ],
    "example": {
      "language": "python",
      "code": "from openai import OpenAI\nfor model in OpenAI().models.list():\n    print(model.id)"
    }
  },
  {
    "id": "openai-malformed-request",
    "platform": "openai",
    "topic": "inputs",
    "signatureType": "status",
    "title": "API request is invalid",
    "message": "400 BadRequestError",
    "scope": "OpenAI API request validation",
    "causes": [
      "The body omits a required field, has the wrong type, or uses parameters unsupported by the model."
    ],
    "solutions": [
      "Read the field and error code in the response.",
      "Reduce to a documented minimal request, then add back optional fields one at a time."
    ],
    "confirm": "The first added field that reintroduces the error identifies the mismatch.",
    "sources": [
      {
        "label": "OpenAI API error codes",
        "url": "https://developers.openai.com/api/docs/guides/error-codes"
      },
      {
        "label": "OpenAI Python SDK",
        "url": "https://github.com/openai/openai-python"
      }
    ],
    "aliases": [
      "invalid_request_error",
      "unsupported_parameter",
      "bad request"
    ]
  },
  {
    "id": "openai-connection-error",
    "platform": "openai",
    "topic": "connectivity",
    "signatureType": "identifier",
    "title": "SDK cannot reach the API",
    "message": "APIConnectionError",
    "scope": "OpenAI Python SDK transport",
    "causes": [
      "A firewall, DNS failure, proxy configuration or certificate trust problem prevented connection."
    ],
    "solutions": [
      "Inspect the chained cause for the transport failure.",
      "Test resolution and HTTPS reachability from the same runtime, then correct the network or trusted CA configuration."
    ],
    "confirm": "The SDK reaches the endpoint and receives an HTTP response.",
    "sources": [
      {
        "label": "OpenAI API error codes",
        "url": "https://developers.openai.com/api/docs/guides/error-codes"
      },
      {
        "label": "OpenAI Python SDK",
        "url": "https://github.com/openai/openai-python"
      }
    ],
    "aliases": [
      "connection error",
      "certificate verify failed",
      "proxy"
    ]
  },
  {
    "id": "openai-timeout",
    "platform": "openai",
    "topic": "connectivity",
    "signatureType": "identifier",
    "title": "SDK request timed out",
    "message": "APITimeoutError",
    "scope": "OpenAI Python SDK request timeout",
    "causes": [
      "The client deadline is too short for the request or the network stalls.",
      "Long generations delay full responses."
    ],
    "solutions": [
      "Try a smaller request and measure time to first response.",
      "Use streaming for long generation where supported and explicitly set a suitable client timeout."
    ],
    "confirm": "The smaller request works and expected requests fit the chosen deadline.",
    "sources": [
      {
        "label": "OpenAI API error codes",
        "url": "https://developers.openai.com/api/docs/guides/error-codes"
      },
      {
        "label": "OpenAI Python SDK",
        "url": "https://github.com/openai/openai-python"
      }
    ],
    "aliases": [
      "read timeout",
      "request timed out",
      "streaming"
    ],
    "example": {
      "language": "python",
      "code": "from openai import OpenAI\nclient = OpenAI(timeout=45.0, max_retries=1)"
    }
  },
  {
    "id": "openai-conflict",
    "platform": "openai",
    "topic": "configuration",
    "signatureType": "status",
    "title": "Concurrent resource update conflicts",
    "message": "409 ConflictError",
    "scope": "OpenAI API endpoints exposing mutable resources",
    "causes": [
      "Another request changed the resource before this update completed."
    ],
    "solutions": [
      "Read the latest state and reconcile the intended change.",
      "Resubmit only if safe for that endpoint and coordinate concurrent writes to the same resource."
    ],
    "confirm": "One coordinated write completes without a 409.",
    "sources": [
      {
        "label": "OpenAI API error codes",
        "url": "https://developers.openai.com/api/docs/guides/error-codes"
      },
      {
        "label": "OpenAI Python SDK",
        "url": "https://github.com/openai/openai-python"
      }
    ],
    "aliases": [
      "conflict",
      "concurrent update",
      "resource updated"
    ]
  },
  {
    "id": "openai-unprocessable",
    "platform": "openai",
    "topic": "inputs",
    "signatureType": "status",
    "title": "Request cannot be processed",
    "message": "422 UnprocessableEntityError",
    "scope": "OpenAI Python SDK",
    "causes": [
      "The API could parse the request but could not process its content."
    ],
    "solutions": [
      "Inspect the response details and check value constraints and combinations for the endpoint.",
      "Reproduce with a minimal valid payload before retrying the original workflow."
    ],
    "confirm": "The request succeeds once the invalid value or combination is removed.",
    "sources": [
      {
        "label": "OpenAI API error codes",
        "url": "https://developers.openai.com/api/docs/guides/error-codes"
      },
      {
        "label": "OpenAI Python SDK",
        "url": "https://github.com/openai/openai-python"
      }
    ],
    "aliases": [
      "unprocessable entity",
      "semantic validation"
    ]
  },
  {
    "id": "openai-server-error",
    "platform": "openai",
    "topic": "connectivity",
    "signatureType": "status",
    "title": "Internal OpenAI service error",
    "message": "500 InternalServerError",
    "scope": "OpenAI API, HTTP 500",
    "causes": [
      "A transient internal failure occurred while serving the request."
    ],
    "solutions": [
      "Check service health and retry recoverable requests with bounded backoff.",
      "Preserve the request ID for a report if the same small request keeps failing."
    ],
    "confirm": "A fresh attempt completes or the request ID is available for escalation.",
    "sources": [
      {
        "label": "OpenAI API error codes",
        "url": "https://developers.openai.com/api/docs/guides/error-codes"
      },
      {
        "label": "OpenAI Python SDK",
        "url": "https://github.com/openai/openai-python"
      }
    ],
    "aliases": [
      "internal server error",
      "5xx",
      "request id"
    ]
  },
  {
    "id": "openai-model-overloaded",
    "platform": "openai",
    "topic": "limits",
    "signatureType": "identifier",
    "title": "Requested model is temporarily overloaded",
    "message": "503 server_is_overloaded",
    "scope": "OpenAI API, endpoints returning model overload",
    "causes": [
      "The requested model currently lacks capacity to serve the request."
    ],
    "solutions": [
      "Check error.code and give transient overload a bounded retry budget.",
      "Use an explicitly approved equivalent model if the application supports fallback."
    ],
    "confirm": "Requests recover or the approved fallback passes the same response validation.",
    "sources": [
      {
        "label": "OpenAI API error codes",
        "url": "https://developers.openai.com/api/docs/guides/error-codes"
      },
      {
        "label": "OpenAI Python SDK",
        "url": "https://github.com/openai/openai-python"
      }
    ],
    "aliases": [
      "service_unavailable_error",
      "503 overloaded",
      "capacity"
    ]
  },
  {
    "id": "openai-removed-python-api",
    "platform": "openai",
    "topic": "compatibility",
    "signatureType": "identifier",
    "title": "Old Python SDK entry point has been removed",
    "message": "APIRemovedInV1",
    "scope": "openai Python package v1 and later",
    "causes": [
      "The project still calls module-level symbols such as openai.ChatCompletion from the pre-v1 SDK."
    ],
    "solutions": [
      "Migrate legacy calls to an instantiated OpenAI client and adjust response parsing.",
      "Check all code paths for remaining references to removed symbols."
    ],
    "confirm": "The migrated client call no longer raises APIRemovedInV1.",
    "sources": [
      {
        "label": "OpenAI Python SDK",
        "url": "https://github.com/openai/openai-python"
      },
      {
        "label": "Legacy API removal in OpenAI Python SDK",
        "url": "https://raw.githubusercontent.com/openai/openai-python/main/src/openai/lib/_old_api.py"
      }
    ],
    "aliases": [
      "openai.ChatCompletion",
      "openai.Completion",
      "migrate"
    ],
    "example": {
      "language": "python",
      "code": "from openai import OpenAI\nclient = OpenAI()\n# Use client.chat.completions.create(...) for migrated chat calls."
    }
  },
  {
    "id": "pytorch-cuda-out-of-memory",
    "platform": "pytorch",
    "topic": "hardware",
    "signatureType": "excerpt",
    "title": "PyTorch ran out of GPU memory",
    "message": "CUDA out of memory. Tried to allocate",
    "scope": "PyTorch CUDA training or inference",
    "causes": [
      "Parameters, activations, optimizer state or concurrent processes use the available GPU memory.",
      "Live references can retain tensors across steps."
    ],
    "solutions": [
      "Reduce the microbatch, input length or resolution and inspect allocated versus reserved GPU memory.",
      "For training, use appropriate accumulation or activation checkpointing if needed. Release references to tensors the application no longer uses."
    ],
    "confirm": "The original workload completes with measured memory headroom over multiple steps.",
    "sources": [
      {
        "label": "PyTorch CUDA semantics",
        "url": "https://docs.pytorch.org/docs/stable/notes/cuda.html"
      }
    ],
    "aliases": [
      "torch.OutOfMemoryError",
      "CUDA OOM",
      "VRAM"
    ],
    "example": {
      "language": "python",
      "code": "import torch\nif torch.cuda.is_available():\n    print(torch.cuda.memory_summary())"
    }
  },
  {
    "id": "pytorch-mixed-devices",
    "platform": "pytorch",
    "topic": "hardware",
    "signatureType": "excerpt",
    "title": "Tensor operation mixes CPU and CUDA devices",
    "message": "Expected all tensors to be on the same device",
    "scope": "PyTorch tensor operations and model forward passes",
    "causes": [
      "Model weights, inputs, targets or newly created tensors live on different devices."
    ],
    "solutions": [
      "Move participating tensors and the model to the intended device.",
      "Create auxiliary tensors using the input's device or use registered buffers for model state."
    ],
    "confirm": "All operands are on the expected device and the original operation succeeds.",
    "sources": [
      {
        "label": "PyTorch CUDA semantics",
        "url": "https://docs.pytorch.org/docs/stable/notes/cuda.html"
      }
    ],
    "aliases": [
      "cpu and cuda:0",
      "device mismatch",
      "found at least two devices"
    ],
    "example": {
      "language": "python",
      "code": "device = next(model.parameters()).device\ninputs = inputs.to(device)\ntargets = targets.to(device)"
    }
  },
  {
    "id": "pytorch-linear-shape",
    "platform": "pytorch",
    "topic": "inputs",
    "signatureType": "excerpt",
    "title": "Linear layer input feature size does not match",
    "message": "mat1 and mat2 shapes cannot be multiplied",
    "scope": "PyTorch nn.Linear or matrix multiplication",
    "causes": [
      "The last input dimension differs from Linear.in_features.",
      "Flattening, packing or transposing changed the feature axis."
    ],
    "solutions": [
      "Print input and weight shapes immediately before the failing layer.",
      "Restore the intended feature layout or match in_features to the design."
    ],
    "confirm": "The final input dimension equals in_features and the layer returns the expected output shape.",
    "sources": [
      {
        "label": "PyTorch Linear",
        "url": "https://docs.pytorch.org/docs/stable/generated/torch.nn.Linear.html"
      }
    ],
    "aliases": [
      "matrix multiplication",
      "nn.Linear",
      "in_features",
      "shape mismatch"
    ],
    "example": {
      "language": "python",
      "code": "print(inputs.shape, layer.weight.shape)\nassert inputs.shape[-1] == layer.in_features"
    }
  },
  {
    "id": "pytorch-linear-dtype",
    "platform": "pytorch",
    "topic": "inputs",
    "signatureType": "excerpt",
    "title": "Linear layer input and weights use different dtypes",
    "message": "mat1 and mat2 must have the same dtype",
    "scope": "PyTorch dense Linear inputs",
    "causes": [
      "An input arrived as float64, float16 or another type while the layer weights use a different dtype outside managed autocast."
    ],
    "solutions": [
      "Check the input and layer weight dtypes.",
      "Align input device and dtype with the weights for this ordinary dense layer, or use the intended autocast policy."
    ],
    "confirm": "The layer runs in the expected precision.",
    "sources": [
      {
        "label": "PyTorch CUDA semantics",
        "url": "https://docs.pytorch.org/docs/stable/notes/cuda.html"
      },
      {
        "label": "PyTorch Linear",
        "url": "https://docs.pytorch.org/docs/stable/generated/torch.nn.Linear.html"
      }
    ],
    "aliases": [
      "Double and Float",
      "dtype mismatch",
      "mixed precision"
    ],
    "example": {
      "language": "python",
      "code": "inputs = inputs.to(device=layer.weight.device, dtype=layer.weight.dtype)"
    }
  },
  {
    "id": "pytorch-target-out-of-bounds",
    "platform": "pytorch",
    "topic": "inputs",
    "signatureType": "excerpt",
    "title": "Classification target index is outside the class range",
    "message": "Target <index> is out of bounds.",
    "scope": "PyTorch CrossEntropyLoss with integer indices",
    "causes": [
      "A label is negative or greater than or equal to the number of classes, excluding the configured ignore index.",
      "The model head has the wrong number of classes."
    ],
    "solutions": [
      "Confirm the class count and remap labels to the expected contiguous indices.",
      "Check ignore_index intentionally where masked targets are used."
    ],
    "confirm": "Every unmasked target is in [0, C) and the loss runs.",
    "sources": [
      {
        "label": "PyTorch CrossEntropyLoss",
        "url": "https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html"
      }
    ],
    "aliases": [
      "IndexError",
      "class labels",
      "device-side assert triggered",
      "CrossEntropyLoss"
    ]
  },
  {
    "id": "pytorch-target-dtype",
    "platform": "pytorch",
    "topic": "inputs",
    "signatureType": "excerpt",
    "title": "Cross-entropy class indices have the wrong dtype",
    "message": "expected scalar type Long but found Float",
    "scope": "PyTorch CrossEntropyLoss, integer-label mode",
    "causes": [
      "Integral class labels are stored as floating-point values.",
      "Probability targets were supplied with an index-shaped tensor."
    ],
    "solutions": [
      "For verified integer labels, make the target torch.long before the loss.",
      "For genuine soft labels, pass probability tensors with the same shape as the logits instead."
    ],
    "confirm": "Target dtype and shape match the selected mode, and loss is finite for valid inputs.",
    "sources": [
      {
        "label": "PyTorch CrossEntropyLoss",
        "url": "https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html"
      }
    ],
    "aliases": [
      "expected Long",
      "target dtype",
      "float labels"
    ],
    "example": {
      "language": "python",
      "code": "# Apply only after confirming these values are integer class indices.\nloss = criterion(logits, class_ids.to(dtype=torch.long))"
    }
  },
  {
    "id": "pytorch-numpy-grad",
    "platform": "pytorch",
    "topic": "inputs",
    "signatureType": "excerpt",
    "title": "Tensor tracked by autograd cannot be converted directly to NumPy",
    "message": "Can't call numpy() on Tensor that requires grad",
    "scope": "PyTorch Tensor.numpy in evaluation or logging",
    "causes": [
      "The tensor has requires_grad enabled.",
      "NumPy operations are outside PyTorch autograd."
    ],
    "solutions": [
      "For logging or export, detach the tensor and move it to CPU first.",
      "Keep computations in PyTorch when gradients are required."
    ],
    "confirm": "The exported array is available and the training path still uses PyTorch tensors.",
    "sources": [
      {
        "label": "PyTorch Tensor.numpy",
        "url": "https://docs.pytorch.org/docs/stable/generated/torch.Tensor.numpy.html"
      }
    ],
    "aliases": [
      "detach",
      "numpy conversion",
      "requires_grad"
    ],
    "example": {
      "language": "python",
      "code": "array = tensor.detach().cpu().numpy()"
    }
  },
  {
    "id": "pytorch-numpy-device",
    "platform": "pytorch",
    "topic": "hardware",
    "signatureType": "excerpt",
    "title": "CUDA tensor cannot be converted directly to NumPy",
    "message": "can't convert cuda:0 device type tensor to numpy",
    "scope": "PyTorch Tensor.numpy with a CUDA tensor",
    "causes": [
      "NumPy needs a host tensor and the value still lives on a CUDA device."
    ],
    "solutions": [
      "Move the tensor to CPU before conversion.",
      "Detach it too if the conversion is for logging and the value is tracked by autograd."
    ],
    "confirm": "The conversion occurs on a CPU tensor and returns a NumPy array.",
    "sources": [
      {
        "label": "PyTorch CUDA semantics",
        "url": "https://docs.pytorch.org/docs/stable/notes/cuda.html"
      },
      {
        "label": "PyTorch Tensor.numpy",
        "url": "https://docs.pytorch.org/docs/stable/generated/torch.Tensor.numpy.html"
      }
    ],
    "aliases": [
      "Use Tensor.cpu",
      "cuda numpy",
      "gpu tensor"
    ]
  },
  {
    "id": "pytorch-backward-twice",
    "platform": "pytorch",
    "topic": "configuration",
    "signatureType": "excerpt",
    "title": "Backward was called on a freed computation graph",
    "message": "Trying to backward through the graph a second time",
    "scope": "PyTorch autograd backward",
    "causes": [
      "A previous backward freed intermediates.",
      "Recurrent state still references a prior graph across iterations."
    ],
    "solutions": [
      "Combine related losses into one backward, or recompute the forward graph.",
      "Detach carried state for truncated backpropagation. Retain a graph only when reusing it is intentional and affordable."
    ],
    "confirm": "Each step computes the intended gradients without retaining old graphs unnecessarily.",
    "sources": [
      {
        "label": "PyTorch autograd mechanics",
        "url": "https://docs.pytorch.org/docs/stable/notes/autograd.html"
      },
      {
        "label": "TorchRL common PyTorch errors",
        "url": "https://docs.pytorch.org/rl/0.12/reference/generated/knowledge_base/PRO-TIPS.html"
      },
      {
        "label": "PyTorch Tensor.backward",
        "url": "https://docs.pytorch.org/docs/stable/generated/torch.Tensor.backward.html"
      }
    ],
    "aliases": [
      "backward twice",
      "retain_graph",
      "freed tensors"
    ],
    "example": {
      "language": "python",
      "code": "(task_loss + regularizer).backward()"
    }
  },
  {
    "id": "pytorch-inplace-autograd",
    "platform": "pytorch",
    "topic": "configuration",
    "signatureType": "excerpt",
    "title": "In-place write invalidated a tensor saved for backward",
    "message": "one of the variables needed for gradient computation has been modified by an inplace operation",
    "scope": "PyTorch autograd version checks",
    "causes": [
      "A saved value or view was mutated after the forward operation."
    ],
    "solutions": [
      "Enable anomaly detection for a small reproduction and find the write.",
      "Replace the mutation with an out-of-place operation when the saved value must be preserved."
    ],
    "confirm": "Backward completes and the corrected gradients are checked on the reproducer.",
    "sources": [
      {
        "label": "PyTorch autograd mechanics",
        "url": "https://docs.pytorch.org/docs/stable/notes/autograd.html"
      },
      {
        "label": "TorchRL common PyTorch errors",
        "url": "https://docs.pytorch.org/rl/0.12/reference/generated/knowledge_base/PRO-TIPS.html"
      }
    ],
    "aliases": [
      "inplace operation",
      "version counter",
      "detect_anomaly"
    ],
    "example": {
      "language": "python",
      "code": "with torch.autograd.detect_anomaly():\n    loss = loss_fn(model(inputs), targets)\n    loss.backward()"
    }
  },
  {
    "id": "pytorch-non-scalar-backward",
    "platform": "pytorch",
    "topic": "inputs",
    "signatureType": "excerpt",
    "title": "Backward needs a gradient for a non-scalar output",
    "message": "grad can be implicitly created only for scalar outputs",
    "scope": "PyTorch Tensor.backward without an explicit gradient",
    "causes": [
      "The loss was returned per element, often due to reduction='none'."
    ],
    "solutions": [
      "Reduce the loss with the intended sum or mean, or pass the explicit vector of upstream gradients."
    ],
    "confirm": "Backward computes gradients of the intended objective.",
    "sources": [
      {
        "label": "PyTorch Tensor.backward",
        "url": "https://docs.pytorch.org/docs/stable/generated/torch.Tensor.backward.html"
      }
    ],
    "aliases": [
      "non scalar loss",
      "reduction none",
      "gradient argument"
    ],
    "example": {
      "language": "python",
      "code": "per_example_loss.mean().backward()"
    }
  },
  {
    "id": "pytorch-batchnorm-small-batch",
    "platform": "pytorch",
    "topic": "inputs",
    "signatureType": "excerpt",
    "title": "BatchNorm training received too few values per channel",
    "message": "Expected more than 1 value per channel when training",
    "scope": "PyTorch batch normalization in training mode",
    "causes": [
      "A batch or relevant spatial input yields one value per channel, often in the last training batch."
    ],
    "solutions": [
      "Check the actual input shape at the failing layer.",
      "For a singleton final training batch, use drop_last if appropriate or change batching. For inference, use eval mode with working running statistics."
    ],
    "confirm": "Training batches have enough values per channel or inference uses evaluation statistics.",
    "sources": [
      {
        "label": "PyTorch BatchNorm1d",
        "url": "https://docs.pytorch.org/docs/stable/generated/torch.nn.BatchNorm1d.html"
      },
      {
        "label": "PyTorch data loading",
        "url": "https://docs.pytorch.org/docs/stable/data.html"
      }
    ],
    "aliases": [
      "BatchNorm1d",
      "singleton batch",
      "batch size 1",
      "drop_last"
    ]
  },
  {
    "id": "pytorch-stack-different-shapes",
    "platform": "pytorch",
    "topic": "inputs",
    "signatureType": "excerpt",
    "title": "Stacked tensors have inconsistent shapes",
    "message": "stack expects each tensor to be equal size",
    "scope": "PyTorch torch.stack or default DataLoader collation",
    "causes": [
      "Samples have variable token lengths or image sizes.",
      "The default collator attempts to stack them."
    ],
    "solutions": [
      "Pad variable-length samples to a common length and carry a mask, or batch samples of the same shape together.",
      "Reshape only when the element count and intended layout already match; reshaping cannot add missing values.",
      "If batching is unnecessary, preserve a list and process samples individually."
    ],
    "confirm": "The resulting batch tensors and masks have the intended shapes.",
    "sources": [
      {
        "label": "PyTorch stack",
        "url": "https://docs.pytorch.org/docs/stable/generated/torch.stack.html"
      },
      {
        "label": "PyTorch pad_sequence",
        "url": "https://docs.pytorch.org/docs/stable/generated/torch.nn.utils.rnn.pad_sequence.html"
      },
      {
        "label": "PyTorch data loading",
        "url": "https://docs.pytorch.org/docs/stable/data.html"
      }
    ],
    "example": {
      "language": "python",
      "code": "import torch\nfrom torch.nn.utils.rnn import pad_sequence\n\nsamples = [torch.tensor([1, 2]), torch.tensor([3, 4, 5])]\ntry:\n    torch.stack(samples)\nexcept RuntimeError as error:\n    assert \"equal size\" in str(error)\n    print(error)\nelse:\n    raise AssertionError(\"Unequal-length tensors should not stack\")\n\n# Padding supplies the missing positions; reshape does not.\nbatch = pad_sequence(samples, batch_first=True, padding_value=0)\nlengths = torch.tensor([sample.numel() for sample in samples])\nmask = torch.arange(batch.size(1)) < lengths[:, None]\nassert batch.tolist() == [[1, 2, 0], [3, 4, 5]]\nassert mask.tolist() == [[True, True, False], [True, True, True]]\nprint(batch, mask)"
    },
    "aliases": [
      "collate_fn",
      "ragged batch",
      "stack equal size"
    ]
  },
  {
    "id": "pytorch-noncontiguous-view",
    "platform": "pytorch",
    "topic": "inputs",
    "signatureType": "excerpt",
    "title": "Requested tensor view is incompatible with strides",
    "message": "view size is not compatible with input tensor's size and stride",
    "scope": "PyTorch Tensor.view after slicing or transposition",
    "causes": [
      "The requested shape cannot be represented with the existing strides."
    ],
    "solutions": [
      "Use reshape when a copy is acceptable, or call contiguous before view when a dense copy is intentional.",
      "Check that the requested shape preserves the element count."
    ],
    "confirm": "The reshaped tensor has the intended dimensions and element order.",
    "sources": [
      {
        "label": "PyTorch Tensor.view",
        "url": "https://docs.pytorch.org/docs/stable/generated/torch.Tensor.view.html"
      }
    ],
    "aliases": [
      "Use .reshape",
      "non-contiguous",
      "tensor stride"
    ],
    "example": {
      "language": "python",
      "code": "flattened = tensor.reshape(tensor.shape[0], -1)"
    }
  },
  {
    "id": "pytorch-cpu-only-build",
    "platform": "pytorch",
    "topic": "compatibility",
    "signatureType": "excerpt",
    "title": "Current PyTorch install has no CUDA support",
    "message": "Torch not compiled with CUDA enabled",
    "scope": "PyTorch CUDA calls against a CPU-only build",
    "causes": [
      "The active interpreter installed a CPU-only PyTorch wheel.",
      "A different virtual environment was expected."
    ],
    "solutions": [
      "Check torch.version.cuda and which interpreter imports torch.",
      "Follow the official installer instructions for a supported CUDA build, or select CPU deliberately."
    ],
    "confirm": "The intended install reports CUDA support and detects the GPU when the host is correctly configured.",
    "sources": [
      {
        "label": "PyTorch CUDA semantics",
        "url": "https://docs.pytorch.org/docs/stable/notes/cuda.html"
      },
      {
        "label": "PyTorch installation selector",
        "url": "https://pytorch.org/get-started/locally/"
      }
    ],
    "aliases": [
      "torch.version.cuda None",
      "CPU only",
      "CUDA unavailable"
    ],
    "example": {
      "language": "shell",
      "code": "python -c \"import torch; print(torch.__version__, torch.version.cuda, torch.cuda.is_available())\""
    }
  }
];
