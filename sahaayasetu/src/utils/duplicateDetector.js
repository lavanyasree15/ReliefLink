/**
 * Detects potential duplicate community needs using multi-factor rules:
 * - Need Category
 * - Approximate Area / Service Area
 * - Quantity similarity (within 25%)
 * - Household / Group Size Band
 * - Existing Request Status (ignores already confirmed duplicates or cancelled records)
 */
export function findSimilarNeeds(candidate, existingNeeds = []) {
  if (!candidate || !candidate.category) return [];

  const candidateQty = Number(candidate.requiredQuantity) || 0;
  const candidateArea = (candidate.approximateArea || candidate.serviceArea || '').toLowerCase().trim();

  return existingNeeds
    .filter((need) => {
      if (need.id === candidate.id) return false;
      if (need.status === 'Confirmed Duplicate' || need.status === 'Cancelled') return false;
      if (need.category !== candidate.category) return false;

      const existingArea = `${need.approximateArea || ''} ${need.serviceArea || ''}`.toLowerCase();
      const areaMatches =
        candidateArea &&
        (existingArea.includes(candidateArea) ||
          (candidate.serviceArea && need.serviceArea === candidate.serviceArea));

      if (!areaMatches) return false;

      const matchedCriteria = ['Need Category', 'Approximate Area'];

      if (need.householdSizeBand && candidate.householdSizeBand === need.householdSizeBand) {
        matchedCriteria.push('Household / Group Size');
      }

      if (candidateQty > 0 && need.requiredQuantity > 0) {
        const ratio = Math.abs(need.requiredQuantity - candidateQty) / Math.max(need.requiredQuantity, candidateQty);
        if (ratio <= 0.25) {
          matchedCriteria.push(ratio === 0 ? 'Exact Quantity' : 'Similar Quantity');
        }
      }

      if (need.status === 'Open' || need.status === 'Partial Fulfilment') {
        matchedCriteria.push('Active Existing Request');
      }

      return matchedCriteria.length >= 3;
    })
    .map((need) => {
      const matchedCriteria = ['Need Category', 'Approximate Area'];
      if (need.householdSizeBand === candidate.householdSizeBand) matchedCriteria.push('Household / Group Size');
      const ratio =
        candidateQty > 0 && need.requiredQuantity > 0
          ? Math.abs(need.requiredQuantity - candidateQty) / Math.max(need.requiredQuantity, candidateQty)
          : 1;
      if (ratio <= 0.25) matchedCriteria.push(ratio === 0 ? 'Exact Quantity' : 'Similar Quantity');
      if (need.status === 'Open' || need.status === 'Partial Fulfilment') {
        matchedCriteria.push('Existing Active Status');
      }
      return {
        need,
        matchedCriteria,
      };
    });
}
