# Task 19-FIX: L5/L6 exact-docs mismatch fixes & checklist

## Change Reviewer TNLD PR #10 Gap Checklist (Added 2026-12-17)
- non-destructive migration from old key (`tnld.rows.v1`) to new store (`tnld-round19-documents`) with automatic backup;
- XLSX preview before import, backup of existing records, and explicit merge/replace options;
- build TNLD Transit strictly from originals with no invented fields;
- render invoice VAT label dynamically from selected rate (avoiding hardcoded 10%);
- print-check current branch for all documents (A4 portrait/landscape as per original, Lao Phetsarath font, correct signature fields).
- Sigma v1.1.8 live audit note: Service-worker registration 404 for root `/sw.js` noted as evidence for active Sigma audit.
