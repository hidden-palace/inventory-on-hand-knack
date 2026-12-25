// Offline release checklist. This does not authenticate callers or authorize
// writes. Only record a check as true after observing it in isolated Knack.
export const nativeChecks = Object.freeze({
  intake: Object.freeze([
    'ownerStampedByKnack', 'ownDraftReadOnly', 'foreignParentWriteRejected',
    'nonDraftLineWriteRejected', 'cannotSetOwnerOrDecision', 'onlySubmitWithSavedLines',
    'managerDecisionOnly'
  ]),
  fulfillment: Object.freeze([
    'serverOnlyTrigger', 'quotaAndOverageAgreed', 'managerApprovedRequestOnly',
    'uniqueMovementCodeConcurrentInsert', 'sameStockKeySerialized',
    'allOverlappingWritersCoordinated', 'ambiguousPostQuarantined', 'ledgerVerifiedBeforeFulfilled'
  ]),
  printAudit: Object.freeze([
    'scannerRolesCreateOnly', 'anonymousCreateRejected', 'noReadEditDelete',
    'actorAndTimeStampedByKnack', 'invalidMetadataRejected', 'printIndependentOfAudit'
  ])
});

export function pendingNativeChecks(workflow, evidence = {}) {
  if (!Object.hasOwn(nativeChecks, workflow)) throw new Error('Unknown ORFT1 workflow.');
  return nativeChecks[workflow].filter(check => !Object.hasOwn(evidence, check) || evidence[check] !== true);
}
