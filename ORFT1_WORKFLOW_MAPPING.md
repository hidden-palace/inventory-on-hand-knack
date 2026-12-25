# ORFT1 workflow field mapping

These tables are isolated from legacy ORFT1 records and have no production workflow records. Use the existing protected pilot for reads. Do not attach write forms or add main-navigation entries until the relevant role and fixed-status rules are configured in Knack and tested. A native default create form includes Status and Approver fields; do not publish that default form to requesters.

| Table | Mapping |
|---|---|
| Transfer requests (`object_108`) | Request Code `field_1618`; Notes `field_1643`; Status `field_1644`; Source `field_1645`; Destination `field_1646`; Needed By `field_1647`; Requested By `field_1648`; Approved By `field_1649`; Rejection Reason `field_1650`; Requested Date `field_1651`; Approval Date `field_1652`; Fulfilled Date `field_1653` |
| Transfer lines (`object_111`) | Line Code `field_1633`; Request `field_1654`; OR SKU `field_1655`; Supplier SKU `field_1656`; Item Name `field_1657`; Requested `field_1658`; Availability Snapshot `field_1659`; Fulfilled `field_1660` |
| Counts (`object_109`) | Count Code `field_1623`; Location `field_1661`; Scope `field_1662`; Status `field_1663`; Scope Details `field_1672`; Notes `field_1673`; Started By `field_1674`; Blind Count `field_1675`; Started Date `field_1676`; Submitted By `field_1677`; Approved By `field_1678`; Submitted Date `field_1679`; Approved Date `field_1680` |
| Count lines (`object_112`) | Line Code `field_1638`; Count `field_1664`; OR SKU `field_1665`; Supplier SKU `field_1666`; Item Name `field_1667`; Counted `field_1668`; System Quantity Snapshot `field_1669`; Variance `field_1670`; Scanned At `field_1671` |
| Label logs (`object_110`) | Print Code `field_1628`; Source Type `field_1681`; Source Reference `field_1682`; OR SKU `field_1683`; Supplier SKU `field_1684`; Supplier Item Code `field_1685`; Item Name `field_1686`; Quantity `field_1687`; Size `field_1688`; Printer `field_1689`; Printed By `field_1690`; Printed At `field_1691`; Reprint `field_1692` |

- Transfer choices: `Draft`, `Submitted`, `Approved`, `Rejected` (shown as “Declined”), `Fulfilled`. New requests must not accept a caller-supplied approval, approver, or fulfilled timestamp. Approval and decline need manager-only Knack actions. Fulfillment must read the persisted approval status and avoid repeat ledger posts.
- Count choices: `Draft`, `In Progress`, `Submitted`, `Approved`, `Cancelled`; scopes are `All Items`, `Category`, `Selected Items`. Submission closes entry; adjustment posting, if enabled, is a separate approved action.
- Print logs describe a print attempt, not physical printer success. Do not change catalog quantity or write ledger movements when printing.

## Saved transfer pages

## Verified Classic barcode display

- The Classic `#inventory-scanner-pilot/` grid is `view_7013`; `#vase-inventory-list/` is `view_6998`. Both render the existing `OR Barcode` (`field_1543`) as Code 128 above the original text. The renderer is appended to Classic custom JavaScript as one marked block and uses Classic's injected `$` binding when available. No columns, pages, or records were created or edited. To roll back, remove only the marked block in Classic custom JavaScript.
- Verified 25 rendered rows on Scanner Pilot and 50 on Vase Inventory List, including a page change. Original cell text stayed intact and there were no duplicate SVGs. Classic Orders opened in a fresh browser tab without barcode elements or console errors.
- Next-Gen Print Labels is separate. The live preview was rechecked with supplier code `616`: selecting the `$30.39` variant produced `ORWG0616GS50000` as a 3 × 2 label. Physical Android-to-ZD421 printing and scanning are still client UAT.

### Stock-workflow boundary

- The transfer planner and server-only Knack adapter are implemented and tested against local fixtures, not deployed. The adapter authorizes through the existing Manager-only view, reads the saved request and lines, and only reconciles exact prior ledger entries. Activation requires a trusted host and a coordinator shared by every stock writer, plus isolated integration tests for production field formatting and locking. Do not wire the browser directly to a general transfer create form or enable it against an unverified ledger.
- Original receipt view `view_7022` remains behind the Manager-only approvals workspace. With approval, only the receipt form was copied to `scene_4055` as `view_7037`, under the existing Manager and Inventorist scanner login. The copy exposes receipt fields only and has a fixed Receiving Transaction/date record rule. The scanner posts to the copy; adjustment, usage, damage, counts and approvals retain their original Manager-scoped views. A live Inventorist receipt and balance confirmation are still required for end-to-end acceptance.

- Manager-only approval queue `scene_4057`, grid `view_7018`. Source filter verified after reload: Status is Submitted. Registration is disabled. Its record edit child is `scene_4059`, form `view_7019`. Request identity, notes, requester, locations and deadline are read-only; decision, approver, decline reason and approval date are editable. It is not a complete fulfillment flow, and the queue filter must not be treated as authorization for the record write.
- Transfer Intake `scene_4060` is temporarily restricted to Manager during setup. Native create form `view_7021` has five writable inputs: Request Code, Notes, Source Location, Destination Location, and Needed By. Status and approver inputs were removed and verified absent from the live form. A native record action sets Status to Submitted and Requested Date to the current date; both settings were verified after a fresh Builder load. A standalone line form draft was discarded because it did not restrict selection to eligible parent requests. Next: bind line entry to an eligible parent and verify requester access before restoring Inventorist. No test records or stock movements were entered.
