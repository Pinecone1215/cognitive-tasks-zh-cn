# cognitive-tasks-zh-cn

An integrated web-based assessment workflow in Simplified Chinese, featuring STAI, LABT, N-back, and PAL.

## workflow

1. Pre-experiment environment check
2. State-Trait Anxiety Inventory: state anxiety questionnaire (STAI)
3. LABT
4. 2-back practice and formal task
5. 3-back practice and formal task
6. PAL

All stages are integrated into a single-page workflow. LABT presentation duration is adjusted adaptively according to recent response accuracy.

## test links

The following links are intended for testing after GitHub Pages is deployed. Each link uses a test participant ID.

| Group | LABT difficulty | Test link |
| --- | --- | --- |
| Younger | Easy | [Start test](https://pinecone1215.github.io/cognitive-tasks-zh-cn/?id=test001&group=younger&level=easy) |
| Younger | Difficult | [Start test](https://pinecone1215.github.io/cognitive-tasks-zh-cn/?id=test002&group=younger&level=difficult) |
| Older | Easy | [Start test](https://pinecone1215.github.io/cognitive-tasks-zh-cn/?id=test003&group=older&level=easy) |
| Older | Difficult | [Start test](https://pinecone1215.github.io/cognitive-tasks-zh-cn/?id=test004&group=older&level=difficult) |

Please use a desktop or laptop computer with a keyboard.

## url parameters

| Parameter | Description | Accepted values |
| --- | --- | --- |
| `id` | Participant ID | Any non-empty string |
| `group` | LABT age-group configuration | `younger`, `older` |
| `level` | LABT difficulty | `easy`, `difficult` |

All three parameters are required. The `group` and `level` parameters configure LABT; both N-back conditions and PAL remain part of every workflow.

## development status

This project is under development. Complete scoring, consolidated response records, persistent data storage, and uploads are not yet implemented.
