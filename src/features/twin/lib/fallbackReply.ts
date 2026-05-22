/**
 * Offline / stub “RAG-ish” copy when `POST /twin/chat` is unavailable (EP-11 Phase 1).
 */
export function getTwinFallbackReply(userText: string): string {
  const t = userText.toLowerCase();

  if (/\b(spf|sunscreen|uv|sun)\b/.test(t)) {
    return (
      'Sun protection is the baseline for most routines. Aim for broad-spectrum SPF 30+ on exposed skin daily, ' +
      'reapply every two hours outdoors, and pair with hats or shade when UV is high. Your Home tab shows local UV ' +
      'when location is on.'
    );
  }

  if (/\b(moistur|hydrat|barrier|dry)\b/.test(t)) {
    return (
      'Dry or tight skin usually benefits from a gentle cleanser, a hydrating serum or humectant, then a cream or ' +
      'ointment to lock water in. If you use actives (retinoids, acids), introduce them slowly and watch for stinging.'
    );
  }

  if (/\b(scan|analysis|report|score|shs)\b/.test(t)) {
    return (
      'Guided scans live under the Scan tab; your latest score and concerns show on Home, and full detail opens ' +
      'from the report. Consistent lighting and framing make trends more meaningful over time.'
    );
  }

  if (/\b(product|routine|ledger|barcode)\b/.test(t)) {
    return (
      'The Routine tab tracks products you use. Barcode capture fills the code; you can edit names and categories ' +
      'so a dermatologist visit prep list stays accurate.'
    );
  }

  if (/\b(acne|breakout|blemish)\b/.test(t)) {
    return (
      'Breakouts can come from many causes. A clinician can distinguish acne, folliculitis, or other rashes. ' +
      'Until then, avoid picking, use a mild cleanser, and note whether new products or medications coincided with ' +
      'the flare.'
    );
  }

  if (/\b(derm|doctor|visit)\b/.test(t)) {
    return (
      'Settings → Dermatology has visit prep ideas and links to find board-certified dermatologists. OmniSkin does ' +
      'not replace an exam when you need one.'
    );
  }

  return (
    'When your Twin backend is connected, answers can use your history and documents (RAG). For now: keep routines ' +
    'gentle and consistent, protect from UV, and use Scan + Routine so you have context for a clinician or for ' +
    'when chat goes live server-side.'
  );
}
