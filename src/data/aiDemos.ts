/**
 * Centralized SYNTHETIC & DETERMINISTIC simulation data for the four
 * frontend-only Interactive AI Playground demonstrations.
 *
 * Strictly separated from verified professional project records in src/data/projects.ts.
 * No live AI APIs, external webhooks, secrets, or confidential client data are used.
 */

/* -------------------------------------------------------------------------- */
/* Demo 01 — AI Business Analysis Assistant                                   */
/* -------------------------------------------------------------------------- */

export interface BaAnalysisStage {
  id: string;
  label: string;
  detail: string;
}

export interface BaTestCaseRow {
  id: string;
  title: string;
  type: 'Positive' | 'Negative' | 'Edge Case';
  expected: string;
}

export interface BaDemoScenario {
  id: string;
  label: string;
  domain: string;
  inputRequirement: string;
  summary: {
    objective: string;
    primaryActors: string[];
    inScope: string[];
    outOfScope: string[];
  };
  useCases: { id: string; actor: string; name: string; flow: string }[];
  businessRules: { id: string; rule: string; rationale: string }[];
  edgeCases: { id: string; scenario: string; handling: string }[];
  acceptanceCriteria: string[];
  testCases: BaTestCaseRow[];
}

export const baAnalysisStages: BaAnalysisStage[] = [
  { id: 'understand', label: 'Requirement understanding', detail: 'Parsing objective and operational context' },
  { id: 'actors', label: 'Actor and scope identification', detail: 'Mapping users, systems, and boundaries' },
  { id: 'use-cases', label: 'Use case analysis', detail: 'Structuring primary and alternate flows' },
  { id: 'rules', label: 'Business rule identification', detail: 'Capturing validations and constraints' },
  { id: 'edges', label: 'Edge case analysis', detail: 'Flagging exceptions and boundary states' },
  { id: 'tests', label: 'Test scenario preparation', detail: 'Drafting review-ready verification cases' },
];

export const baDemoScenarios: BaDemoScenario[] = [
  {
    id: 'erp-packing',
    label: 'ERP Packing Request',
    domain: 'Manufacturing · WMS (Synthetic)',
    inputRequirement:
      'Allow warehouse planners to create a Packing Request from an approved Sales Order, assign carton quantities, print barcode labels, and lock order line edits once packing starts. Partial packing must remain traceable to the parent order.',
    summary: {
      objective:
        'Standardize carton-level packing preparation from approved orders while preserving quantity traceability and preventing conflicting edits during execution.',
      primaryActors: ['Warehouse Planner', 'Packing Operator', 'ERP Inventory Module'],
      inScope: [
        'Draft Packing Request creation from approved Sales Orders',
        'Carton quantity split and barcode label reference generation',
        'Read-only lock on source order lines when status becomes In Packing',
      ],
      outOfScope: [
        'Freight carrier rate booking and courier API integration',
        'Final financial invoicing and revenue recognition rules',
      ],
    },
    useCases: [
      {
        id: 'UC-01',
        actor: 'Warehouse Planner',
        name: 'Create Packing Request',
        flow: 'Select approved Sales Order → pick eligible lines → define carton split → save as Draft.',
      },
      {
        id: 'UC-02',
        actor: 'Packing Operator',
        name: 'Start Packing & Print Labels',
        flow: 'Verify stock allocation → transition request to In Packing → generate carton label IDs.',
      },
      {
        id: 'UC-03',
        actor: 'Warehouse Planner',
        name: 'Handle Partial Shipment',
        flow: 'Confirm packed carton count → leave remaining quantity open on parent order for follow-up request.',
      },
    ],
    businessRules: [
      {
        id: 'BR-01',
        rule: 'Total packed quantity across cartons cannot exceed approved open order quantity.',
        rationale: 'Prevents over-packing and downstream inventory variance.',
      },
      {
        id: 'BR-02',
        rule: 'Source order lines become locked when any linked Packing Request enters In Packing.',
        rationale: 'Protects warehouse operators from mid-shift quantity changes.',
      },
      {
        id: 'BR-03',
        rule: 'Each generated carton ID must be unique and linked back to the parent order line.',
        rationale: 'Supports traceability during dispatch verification or returns.',
      },
    ],
    edgeCases: [
      {
        id: 'EC-01',
        scenario: 'Order is modified by Sales right before Packing Operator clicks Start Packing.',
        handling: 'Perform optimistic version check; block transition and prompt operator to refresh.',
      },
      {
        id: 'EC-02',
        scenario: 'Label printer times out after carton records are created.',
        handling: 'Keep carton IDs persistent and allow idempotent label reprint without duplicating cartons.',
      },
      {
        id: 'EC-03',
        scenario: 'Zero-quantity or cancelled line item included in multi-line selection.',
        handling: 'Filter out ineligible lines automatically with an inline warning indicator.',
      },
    ],
    acceptanceCriteria: [
      'Planner can create a Draft Packing Request only from Sales Orders in Approved status.',
      'System rejects carton assignments where cumulative quantity exceeds open order balance.',
      'Order edit controls are disabled with a clear status message once packing status is In Packing.',
      'Reprinting a label returns the same carton ID without creating duplicate records.',
    ],
    testCases: [
      { id: 'TC-01', type: 'Positive', title: 'Create full packing request', expected: 'Draft created matching approved line quantities.' },
      { id: 'TC-02', type: 'Positive', title: 'Split order into partial cartons', expected: 'Remaining open qty stays available for next request.' },
      { id: 'TC-03', type: 'Negative', title: 'Exceed open order quantity', expected: 'Validation error blocks save action.' },
      { id: 'TC-04', type: 'Edge Case', title: 'Edit order line while In Packing', expected: 'Edit rejected; lock reason shown clearly.' },
    ],
  },
  {
    id: 'qc-recheck',
    label: 'Quality Control Re-check',
    domain: 'Production · QA (Synthetic)',
    inputRequirement:
      'When a production lot fails initial QC inspection, route it to a Re-check or Rework queue with a required defect code, attach corrective notes, and preserve the original failed inspection record for audit history before allowing final release.',
    summary: {
      objective:
        'Ensure failed production lots cannot bypass corrective action and keep complete audit history between initial inspection, rework, and final release decision.',
      primaryActors: ['QC Inspector', 'Production Supervisor', 'Audit Reviewer'],
      inScope: [
        'Defect classification and mandatory reason codes on inspection failure',
        'Routing failed lots into Re-check or Rework status queues',
        'Immutable audit history linking original failure to re-inspection result',
      ],
      outOfScope: [
        'Automated machine vision defect detection hardware integration',
        'Supplier chargeback financial accounting',
      ],
    },
    useCases: [
      {
        id: 'UC-01',
        actor: 'QC Inspector',
        name: 'Record Failed Inspection',
        flow: 'Select lot → mark Fail → choose defect code & add note → route to Rework or Re-check.',
      },
      {
        id: 'UC-02',
        actor: 'Production Supervisor',
        name: 'Log Corrective Rework',
        flow: 'Open Rework queue item → record action taken and timestamp → return lot for Re-check.',
      },
      {
        id: 'UC-03',
        actor: 'QC Inspector',
        name: 'Perform Re-check & Release',
        flow: 'Review prior history → record new inspection result → release lot only on Pass.',
      },
    ],
    businessRules: [
      {
        id: 'BR-01',
        rule: 'A failed inspection cannot be saved without at least one active defect code.',
        rationale: 'Ensures structured root-cause reporting and rework instructions.',
      },
      {
        id: 'BR-02',
        rule: 'Original failed inspection records are read-only and never overwritten by re-checks.',
        rationale: 'Maintains complete compliance and quality traceability.',
      },
      {
        id: 'BR-03',
        rule: 'Lots in Rework status cannot enter warehouse finished-goods receipt.',
        rationale: 'Prevents unverified units from shipping to customers.',
      },
    ],
    edgeCases: [
      {
        id: 'EC-01',
        scenario: 'Lot fails Re-check a second consecutive time.',
        handling: 'Flag escalated review requirement for Production Supervisor before further rework.',
      },
      {
        id: 'EC-02',
        scenario: 'Same user tries to mark both corrective rework completion and final QC sign-off.',
        handling: 'Optionally enforce separation-of-duties warning based on configured site policy.',
      },
      {
        id: 'EC-03',
        scenario: 'Partial lot quantity passes while subset requires rework.',
        handling: 'Require explicit lot split with distinct child batch IDs prior to release.',
      },
    ],
    acceptanceCriteria: [
      'Failed inspection form enforces mandatory defect code and corrective note.',
      'Audit trail displays chronological sequence: Initial Fail → Rework → Re-check Pass/Fail.',
      'Warehouse receipt dropdown excludes lots pending Re-check or Rework.',
      'Second consecutive failure surfaces an escalation banner.',
    ],
    testCases: [
      { id: 'TC-01', type: 'Positive', title: 'Route failed lot with defect code', expected: 'Lot enters Rework queue; original Fail preserved.' },
      { id: 'TC-02', type: 'Negative', title: 'Submit Fail without defect code', expected: 'Save blocked with required-field prompt.' },
      { id: 'TC-03', type: 'Positive', title: 'Pass re-check after rework', expected: 'Audit timeline shows both records; lot eligible for release.' },
      { id: 'TC-04', type: 'Edge Case', title: 'Attempt receipt on Rework lot', expected: 'Lot unavailable for finished-goods receipt.' },
    ],
  },
  {
    id: 'ecommerce-checkout',
    label: 'E-commerce Checkout',
    domain: 'Retail · Omnichannel (Synthetic)',
    inputRequirement:
      'Support guest and signed-in customers applying one promotional coupon during checkout, re-validating stock before payment confirmation, and preventing duplicate order submission if the customer refreshes or double-clicks Place Order.',
    summary: {
      objective:
        'Deliver a predictable, resilient checkout flow with accurate pricing, inventory verification at commit time, and idempotent order submission.',
      primaryActors: ['Customer (Guest / Registered)', 'Storefront Checkout', 'Inventory Service'],
      inScope: [
        'Single coupon eligibility validation and discount recalculation',
        'Pre-payment stock re-check for all cart line items',
        'Idempotency key enforcement to prevent duplicate orders',
      ],
      outOfScope: [
        'Multi-coupon stacking matrix and loyalty point redemption engine',
        'Custom payment gateway acquiring certification',
      ],
    },
    useCases: [
      {
        id: 'UC-01',
        actor: 'Customer',
        name: 'Apply Promo Code',
        flow: 'Enter coupon code → validate minimum spend, dates & eligibility → update order summary.',
      },
      {
        id: 'UC-02',
        actor: 'Storefront Checkout',
        name: 'Re-validate Inventory',
        flow: 'Before payment capture → check real-time SKU availability → warn if any line is short.',
      },
      {
        id: 'UC-03',
        actor: 'Customer',
        name: 'Confirm Order Safely',
        flow: 'Submit checkout with unique idempotency token → lock button → return single order confirmation.',
      },
    ],
    businessRules: [
      {
        id: 'BR-01',
        rule: 'Only one promotional coupon may be active per checkout session.',
        rationale: 'Prevents unintended compounded discounts unless configured otherwise.',
      },
      {
        id: 'BR-02',
        rule: 'Expired or ineligible coupons must explain the specific rejection reason clearly.',
        rationale: 'Improves customer clarity and lowers support tickets.',
      },
      {
        id: 'BR-03',
        rule: 'Duplicate requests sharing an idempotency key must return the original order record.',
        rationale: 'Eliminates accidental double charges or duplicate fulfillment orders.',
      },
    ],
    edgeCases: [
      {
        id: 'EC-01',
        scenario: 'Last unit sells out between Add to Cart and clicking Place Order.',
        handling: 'Pause payment capture, highlight affected SKU, and prompt cart adjustment.',
      },
      {
        id: 'EC-02',
        scenario: 'Coupon expires while customer sits on the payment step.',
        handling: 'Re-validate coupon before final total lock; require re-confirmation if total changes.',
      },
      {
        id: 'EC-03',
        scenario: 'Network drop occurs after server creates order but before browser renders receipt.',
        handling: 'Retry using same idempotency key resolves cleanly to the existing confirmation.',
      },
    ],
    acceptanceCriteria: [
      'Applying a valid second coupon prompts replacement or rejection per single-coupon rule.',
      'Out-of-stock SKU blocks final payment submission with inline resolution action.',
      'Rapid double-click on Place Order results in exactly one order record.',
      'Order confirmation displays updated total matching validated coupon and shipping.',
    ],
    testCases: [
      { id: 'TC-01', type: 'Positive', title: 'Apply valid promo code', expected: 'Subtotal and discount recalculate accurately.' },
      { id: 'TC-02', type: 'Negative', title: 'Apply expired coupon', expected: 'Inline message indicates coupon expired.' },
      { id: 'TC-03', type: 'Edge Case', title: 'Double-click Place Order rapidly', expected: 'Single order created; duplicate request ignored safely.' },
      { id: 'TC-04', type: 'Edge Case', title: 'SKU sells out before capture', expected: 'Payment halted; user prompted to update cart.' },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Demo 02 — AI Testing Assistant with n8n                                    */
/* -------------------------------------------------------------------------- */

export interface TestingWorkflowNode {
  id: string;
  step: string;
  title: string;
  nodeType: string;
  summary: string;
  inputPreview: string;
  outputPreview: string;
  logs: string[];
  accentVar: string;
}

export interface SimulatedTestFinding {
  id: string;
  caseName: string;
  status: 'Passed' | 'Failed';
  expected: string;
  actual: string;
  note: string;
}

export const testingWorkflowNodes: TestingWorkflowNode[] = [
  {
    id: 'req-input',
    step: '01',
    title: 'Requirement Input',
    nodeType: 'Manual Trigger · JSON',
    summary: 'Receive sanitized requirement text and acceptance criteria as structured workflow input.',
    inputPreview: '{ "feature": "Packing Request", "criteria": 4, "dataMode": "synthetic" }',
    outputPreview: 'Normalized input object ready for analysis node.',
    logs: ['[SIM] Trigger started with synthetic payload: "Packing Request"', '[SIM] Sanitization check passed (no confidential fields)'],
    accentVar: 'var(--pillar-tech)',
  },
  {
    id: 'ai-analysis',
    step: '02',
    title: 'AI Requirement Analysis',
    nodeType: 'Structured Prompt Node',
    summary: 'Extract actors, core validations, state transitions, and potential missing constraints.',
    inputPreview: 'Normalized requirement + prompt template v1.2 (rules & edge cases).',
    outputPreview: 'Extracted 3 actors, 3 business rules, 3 edge-case triggers.',
    logs: ['[SIM] Prompt node parsed actors: Planner, Operator, ERP Inventory', '[SIM] Flagged concurrency edge case: simultaneous order edit'],
    accentVar: 'var(--pillar-ai)',
  },
  {
    id: 'test-scenarios',
    step: '03',
    title: 'Test Scenario Generation',
    nodeType: 'Scenario Builder Node',
    summary: 'Group derived rules into positive, negative, and boundary test scenario themes.',
    inputPreview: 'Rules BR-01..BR-03 and edge cases EC-01..EC-03.',
    outputPreview: 'Generated 6 grouped scenarios (2 Positive, 2 Negative, 2 Edge Case).',
    logs: ['[SIM] Scenarios structured across Happy Path, Validation, and Locking', '[SIM] Traceability keys attached (REQ -> SCEN)'],
    accentVar: 'var(--pillar-product)',
  },
  {
    id: 'test-cases',
    step: '04',
    title: 'Test Case Generation',
    nodeType: 'Formatter Node',
    summary: 'Expand scenarios into deterministic step-by-step test cases with expected results.',
    inputPreview: '6 test scenarios + QA template schema (ID, Precondition, Steps, Expected).',
    outputPreview: 'Drafted 6 formatted test cases ready for human inspection.',
    logs: ['[SIM] Formatted 6 sample test cases (TC-01 to TC-06)', '[SIM] Output queued for mandatory validation gate'],
    accentVar: 'var(--pillar-ba)',
  },
  {
    id: 'human-validation',
    step: '05',
    title: 'Human Validation',
    nodeType: 'Wait / Review Gate',
    summary: 'BA and QA review drafted cases for accuracy, missing domain checks, and realistic test data.',
    inputPreview: '6 draft test cases + requirement baseline.',
    outputPreview: 'Approved 6 cases after clarifying expected error message wording.',
    logs: ['[SIM] Human gate paused draft pending BA/QA verification', '[SIM] Reviewer approved 6/6 sample cases for simulated run'],
    accentVar: 'var(--success)',
  },
  {
    id: 'sim-execution',
    step: '06',
    title: 'Simulated Test Execution',
    nodeType: 'Mock Runner (Synthetic)',
    summary: 'Simulate expected vs actual outcomes strictly inside this browser demo (zero live browser calls).',
    inputPreview: '6 approved sample cases + deterministic mock assertions.',
    outputPreview: 'Completed simulated run: 5 Passed, 1 Failed (sample discrepancy).',
    logs: [
      '[SIM] Running TC-01..TC-06 against local synthetic fixtures',
      '[SIM] TC-01..TC-05 matched expected assertion',
      '[SIM] TC-06 flagged warning: duplicate label ID edge case simulated',
    ],
    accentVar: 'var(--pillar-delivery)',
  },
  {
    id: 'test-report',
    step: '07',
    title: 'Test Report',
    nodeType: 'Summary Output Node',
    summary: 'Assemble human-readable QA summary highlighting pass/fail counts and follow-up review items.',
    inputPreview: 'Simulated execution results + traceability mapping.',
    outputPreview: 'Sample report generated: 5 Passed · 1 Failed · Review Recommended.',
    logs: ['[SIM] Compiled synthetic report artifact', '[SIM] Reminder: Not a production test run — manual QA required'],
    accentVar: 'var(--pillar-ai)',
  },
];

export const simulatedTestReport = {
  total: 6,
  passed: 5,
  failed: 1,
  summaryNote:
    'All numbers and execution results below are synthetic demonstration data designed solely to illustrate workflow output structure.',
  findings: [
    {
      id: 'TC-01',
      caseName: 'Create Packing Request from Approved Order',
      status: 'Passed',
      expected: 'Draft request saved with linked order line IDs.',
      actual: 'Draft request saved with linked order line IDs.',
      note: 'Happy path matched rule baseline.',
    },
    {
      id: 'TC-02',
      caseName: 'Reject Quantity Exceeding Open Balance',
      status: 'Passed',
      expected: 'Validation error displayed; save blocked.',
      actual: 'Validation error displayed; save blocked.',
      note: 'Boundary check enforced properly.',
    },
    {
      id: 'TC-03',
      caseName: 'Lock Source Order Lines When In Packing',
      status: 'Passed',
      expected: 'Edit action disabled with lock explanation.',
      actual: 'Edit action disabled with lock explanation.',
      note: 'State guard verified in sample fixture.',
    },
    {
      id: 'TC-04',
      caseName: 'Partial Carton Split Traceability',
      status: 'Passed',
      expected: 'Remaining balance stays open on parent order.',
      actual: 'Remaining balance stays open on parent order.',
      note: 'Parent-child link preserved.',
    },
    {
      id: 'TC-05',
      caseName: 'Exclude Cancelled Line From Selection',
      status: 'Passed',
      expected: 'Cancelled line hidden or marked ineligible.',
      actual: 'Cancelled line excluded automatically.',
      note: 'Status filter check passed.',
    },
    {
      id: 'TC-06',
      caseName: 'Reprint Barcode Label After Timeout',
      status: 'Failed',
      expected: 'Existing carton ID reused without creating duplicate.',
      actual: 'Simulated fixture returned new draft carton ID on retry.',
      note: 'Sample finding: enforce idempotency key check before label print.',
    },
  ] as SimulatedTestFinding[],
};

/* -------------------------------------------------------------------------- */
/* Demo 03 — ERP AI Knowledge Assistant                                       */
/* -------------------------------------------------------------------------- */

export interface ErpKnowledgeEntry {
  id: string;
  topic: string;
  question: string;
  keywords: string[];
  answer: string;
  steps: string[];
  sources: { title: string; section: string; type: string }[];
  relatedIds: string[];
}

export const erpKnowledgeEntries: ErpKnowledgeEntry[] = [
  {
    id: 'packing-request',
    topic: 'Packing Request',
    question: 'How do I prepare a Packing Request from an approved order?',
    keywords: ['packing', 'carton', 'label', 'request', 'shipment', 'order'],
    answer:
      'In this illustrative ERP workflow, a Packing Request bridges approved sales demand and physical warehouse carton prep. Confirm the parent order is approved before splitting quantities into cartons.',
    steps: [
      'Open Warehouse Operations → Packing Requests → Create New.',
      'Select an Approved order reference and verify eligible open quantities.',
      'Assign carton quantities (total packed quantity must not exceed open balance).',
      'Move status to In Packing when physical work starts to lock conflicting edits.',
    ],
    sources: [
      { title: 'Illustrative SOP: Warehouse Packing Basics', section: 'Section 2.1 · Request Creation', type: 'Synthetic Reference' },
      { title: 'Illustrative Guide: Carton Traceability', section: 'Section 1.4 · Locking Rules', type: 'Synthetic Reference' },
    ],
    relatedIds: ['qc-overview', 'erp-navigation'],
  },
  {
    id: 'efficiency-report',
    topic: 'Production Efficiency Report',
    question: 'What does the Production Efficiency Report compare?',
    keywords: ['efficiency', 'report', 'production', 'output', 'standard', 'variance'],
    answer:
      'A typical Production Efficiency Report compares standard expected production time against actual recorded working time for completed output, helping supervisors spot bottlenecks or unplanned downtime.',
    steps: [
      'Navigate to Production Reports → Efficiency Overview.',
      'Filter by date range, production line, or shift (sample illustrative filter set).',
      'Compare Standard Time vs. Actual Recorded Time to review variance trends.',
      'Inspect linked downtime or rework notes before drawing conclusions.',
    ],
    sources: [
      { title: 'Illustrative Guide: Manufacturing KPIs', section: 'Section 3.2 · Efficiency Basics', type: 'Synthetic Reference' },
      { title: 'Illustrative FAQ: Interpreting Variance', section: 'Q&A 04 · Shift Context', type: 'Synthetic Reference' },
    ],
    relatedIds: ['applied-timing', 'recheck-rework'],
  },
  {
    id: 'applied-timing',
    topic: 'Applied Timing',
    question: 'How is Applied Timing used in general production tracking?',
    keywords: ['applied', 'timing', 'time', 'duration', 'standard', 'hours'],
    answer:
      'In generic ERP terminology, Applied Timing refers to the allocated or calculated time applied to a production operation or order based on routed standards and recorded quantities—separate from raw clock-in attendance.',
    steps: [
      'Verify operation routing standard time configured for the item type.',
      'Confirm completed good output quantity for the reporting period.',
      'Review how applied time reconciles against total recorded shift hours.',
      'Escalate unusual gaps to Production Planning for routing check.',
    ],
    sources: [
      { title: 'Illustrative Glossary: Production Timing Terms', section: 'Entry: Applied Timing', type: 'Synthetic Reference' },
    ],
    relatedIds: ['efficiency-report', 'erp-navigation'],
  },
  {
    id: 'qc-overview',
    topic: 'Quality Control',
    question: 'What are the standard stages in a Quality Control check?',
    keywords: ['quality', 'control', 'qc', 'inspection', 'pass', 'fail', 'defect'],
    answer:
      'A generic ERP Quality Control flow separates inspection capture, defect classification, and release authorization so unverified batches do not move into finished inventory.',
    steps: [
      'Select pending inspection batch from the QC Queue.',
      'Verify checklist criteria and sample quantities against product standard.',
      'Record outcome: Pass (eligible for release) or Fail (requires defect code & routing).',
      'Keep original inspection timestamps immutable for audit history.',
    ],
    sources: [
      { title: 'Illustrative SOP: Quality Inspection Flow', section: 'Section 1.2 · Core Statuses', type: 'Synthetic Reference' },
    ],
    relatedIds: ['recheck-rework', 'packing-request'],
  },
  {
    id: 'recheck-rework',
    topic: 'Re-check and Rework',
    question: 'What is the difference between Re-check and Rework?',
    keywords: ['re-check', 'recheck', 'rework', 'failed', 'correction', 'audit'],
    answer:
      'Rework means performing corrective physical action to fix an identified defect. Re-check is a follow-up inspection performed after rework (or borderline hold) to verify the batch now meets quality requirements.',
    steps: [
      'On Fail, assign a required defect code and choose Rework or Re-check queue.',
      'Production logs corrective action details before returning the batch to QC.',
      'QC performs a fresh Re-check inspection without overwriting the initial Fail record.',
      'Only release to inventory after Re-check records a verified Pass.',
    ],
    sources: [
      { title: 'Illustrative SOP: Non-Conformance Handling', section: 'Section 4.1 · Rework vs Re-check', type: 'Synthetic Reference' },
      { title: 'Illustrative Policy: Audit Trail Integrity', section: 'Rule 2 · Immutable Logs', type: 'Synthetic Reference' },
    ],
    relatedIds: ['qc-overview', 'efficiency-report'],
  },
  {
    id: 'erp-navigation',
    topic: 'General ERP navigation',
    question: 'How should new users navigate core ERP modules efficiently?',
    keywords: ['navigation', 'navigate', 'module', 'menu', 'find', 'search', 'start', 'help'],
    answer:
      'This illustrative guide groups common ERP workflows into three areas: Demand & Warehouse (orders, packing), Production Tracking (timing, efficiency), and Quality Assurance (inspections, rework). Use global reference search whenever you already know an order or batch ID.',
    steps: [
      'Use module workspace menus to move between Planning, Production, QC, and Warehouse.',
      'Filter lists by Status + Date first to keep large queues readable.',
      'Bookmark frequently used reports and check status badges before editing records.',
      'Contact your functional system administrator for role permission requests.',
    ],
    sources: [
      { title: 'Illustrative Quick Start: ERP Workspace', section: 'Chapter 1 · Navigation Tips', type: 'Synthetic Reference' },
    ],
    relatedIds: ['packing-request', 'qc-overview'],
  },
];

/* -------------------------------------------------------------------------- */
/* Demo 04 — AI Workflow Orchestration                                        */
/* -------------------------------------------------------------------------- */

export interface WorkflowScenarioStage {
  id: string;
  step: string;
  title: string;
  tool: string;
  status?: 'active-practice' | 'planned' | 'human-gate';
  description: string;
  input: string;
  output: string;
  validation: string;
  accentVar: string;
}

export interface WorkflowOrchestrationScenario {
  id: string;
  label: string;
  subtitle: string;
  disclaimer: string;
  stages: WorkflowScenarioStage[];
}

export const workflowOrchestrationScenarios: WorkflowOrchestrationScenario[] = [
  {
    id: 'scenario-ba',
    label: 'Scenario A · Business Analysis',
    subtitle: 'AI-assisted Business Analysis',
    disclaimer: 'Representative professional workflow with manual human handoffs — not a live cross-tool API sync.',
    stages: [
      {
        id: 'ba-1',
        step: '01',
        title: 'Business Requirement',
        tool: 'Stakeholder Brief',
        description: 'Capture objectives, constraints, and sanitize any confidential details.',
        input: 'Meeting notes & business goals',
        output: 'Scoped requirement brief',
        validation: 'Confirm scope and exclude sensitive records.',
        accentVar: 'var(--pillar-tech)',
      },
      {
        id: 'ba-2',
        step: '02',
        title: 'Research & Discovery',
        tool: 'Google NotebookLM',
        description: 'Synthesize manuals, legacy specs, and domain terms from approved docs.',
        input: 'Sanitized reference docs',
        output: 'Grounded research summary',
        validation: 'Verify source citations and current rules.',
        accentVar: 'var(--pillar-ba)',
      },
      {
        id: 'ba-3',
        step: '03',
        title: 'Use Case Analysis',
        tool: 'ChatGPT',
        description: 'Structure actors, primary/alternate flows, business rules, and edge cases.',
        input: 'Brief + research summary',
        output: 'Use case & rule catalog',
        validation: 'Check logic feasibility with SMEs.',
        accentVar: 'var(--pillar-ai)',
      },
      {
        id: 'ba-4',
        step: '04',
        title: 'Functional Documentation',
        tool: 'ChatGPT',
        description: 'Draft BRD/FRD/SRS outlines, acceptance criteria, and stakeholder notes.',
        input: 'Reviewed use case catalog',
        output: 'Structured specification draft',
        validation: 'Review completeness and exact terminology.',
        accentVar: 'var(--pillar-tech)',
      },
      {
        id: 'ba-5',
        step: '05',
        title: 'Process Diagrams',
        tool: 'ChatGPT · Diagramming',
        description: 'Outline AS-IS/TO-BE flows, sequence steps, and system exception paths.',
        input: 'Functional specification',
        output: 'Process & sequence blueprints',
        validation: 'Verify ownership swimlanes and states.',
        accentVar: 'var(--pillar-ba)',
      },
      {
        id: 'ba-6',
        step: '06',
        title: 'UI/UX Design',
        tool: 'Google Stitch',
        description: 'Explore screen layouts and visual structure early with stakeholders.',
        input: 'User journeys & screen list',
        output: 'UI/UX concept layouts',
        validation: 'Check accessibility and usability clarity.',
        accentVar: 'var(--pillar-product)',
      },
      {
        id: 'ba-7',
        step: '07',
        title: 'Test Preparation',
        tool: 'n8n · ChatGPT',
        description: 'Draft positive, negative, and boundary test scenarios from acceptance criteria.',
        input: 'Finalized acceptance criteria',
        output: 'Draft test case sheet',
        validation: 'QA review for domain edge-case coverage.',
        accentVar: 'var(--pillar-delivery)',
      },
      {
        id: 'ba-8',
        step: '08',
        title: 'Human Validation',
        tool: 'BA / PO / QA Review',
        status: 'human-gate',
        description: 'Final cross-functional verification before handing deliverables to delivery teams.',
        input: 'Full draft package',
        output: 'Approved deliverable baseline',
        validation: 'Formal sign-off and accountability check.',
        accentVar: 'var(--success)',
      },
    ],
  },
  {
    id: 'scenario-prototyping',
    label: 'Scenario B · Prototyping',
    subtitle: 'AI-assisted Product Prototyping',
    disclaimer: 'Illustrative rapid-prototyping sequence for concept validation prior to production engineering.',
    stages: [
      {
        id: 'pt-1',
        step: '01',
        title: 'Product Concept',
        tool: 'Problem Framing',
        description: 'Define target persona, core user job, and minimum testable hypothesis.',
        input: 'Observed user pain point',
        output: 'One-page concept brief',
        validation: 'Confirm real user value worth prototyping.',
        accentVar: 'var(--pillar-ba)',
      },
      {
        id: 'pt-2',
        step: '02',
        title: 'Requirement Definition',
        tool: 'ChatGPT',
        description: 'Trim scope to essential screens, states, and synthetic sample data fields.',
        input: 'Concept brief',
        output: 'MVP screen & data outline',
        validation: 'Keep scope lightweight and focused.',
        accentVar: 'var(--pillar-tech)',
      },
      {
        id: 'pt-3',
        step: '03',
        title: 'UI/UX Design',
        tool: 'Google Stitch',
        description: 'Create visual direction, typography, color hierarchy, and layout rhythm.',
        input: 'Screen & flow outline',
        output: 'Responsive design concepts',
        validation: 'Review visual clarity on desktop & mobile.',
        accentVar: 'var(--pillar-product)',
      },
      {
        id: 'pt-4',
        step: '04',
        title: 'Vibe Coding',
        tool: 'Google AI Studio · Base44',
        description: 'Rapidly build an interactive frontend prototype using modular components.',
        input: 'Design reference + synthetic data',
        output: 'Clickable web prototype',
        validation: 'Check responsive states and build cleanliness.',
        accentVar: 'var(--pillar-ai)',
      },
      {
        id: 'pt-5',
        step: '05',
        title: 'Prototype Validation',
        tool: 'Stakeholder Walkthrough',
        status: 'human-gate',
        description: 'Gather structured feedback on flow clarity, usability, and edge-case gaps.',
        input: 'Clickable prototype',
        output: 'Prioritized feedback notes',
        validation: 'Distinguish confirmed needs from nice-to-haves.',
        accentVar: 'var(--success)',
      },
      {
        id: 'pt-6',
        step: '06',
        title: 'Iteration',
        tool: 'AI Studio · Human Review',
        description: 'Refine interaction details and finalize handoff specs for production build.',
        input: 'Validated feedback notes',
        output: 'Refined prototype / spec',
        validation: 'Re-test key paths before engineering handoff.',
        accentVar: 'var(--pillar-delivery)',
      },
    ],
  },
  {
    id: 'scenario-portfolio',
    label: 'Scenario C · TAITAIN. Portfolio',
    subtitle: 'Building the TAITAIN. Portfolio',
    disclaimer:
      'Actual static portfolio build workflow. GitHub repository management and GitHub Pages deployment are marked Planned until confirmed.',
    stages: [
      {
        id: 'pf-1',
        step: '01',
        title: 'Content Architecture & Requirements',
        tool: 'ChatGPT',
        status: 'active-practice',
        description: 'Structured information architecture, honest positioning rules, and iterative DEV briefs.',
        input: 'Verified career history & project facts',
        output: 'Structured page requirements & prompts',
        validation: 'Zero fabricated metrics, dates, or testimonials.',
        accentVar: 'var(--pillar-ba)',
      },
      {
        id: 'pf-2',
        step: '02',
        title: 'UI/UX Design',
        tool: 'Google Stitch',
        status: 'active-practice',
        description: 'Created initial desktop and mobile visual design references for all core routes.',
        input: 'Portfolio content hierarchy',
        output: 'HTML/UI design artifacts',
        validation: 'Checked visual consistency and mobile usability.',
        accentVar: 'var(--pillar-product)',
      },
      {
        id: 'pf-3',
        step: '03',
        title: 'React Application Development',
        tool: 'Google AI Studio',
        status: 'active-practice',
        description: 'Built modular React 19, TypeScript, Tailwind CSS v4, and Motion for React static app.',
        input: 'Design artifacts + structured TS data',
        output: 'Static Vite SPA with HashRouter',
        validation: 'TypeScript check and production build verification.',
        accentVar: 'var(--pillar-ai)',
      },
      {
        id: 'pf-4',
        step: '04',
        title: 'Human Review',
        tool: 'Owner Validation',
        status: 'human-gate',
        description: 'Manual functional, editorial, accuracy, and confidentiality validation of every page.',
        input: 'Running portfolio preview',
        output: 'Verified content & approved edits',
        validation: 'All official titles, dates & pending items checked.',
        accentVar: 'var(--success)',
      },
      {
        id: 'pf-5',
        step: '05',
        title: 'Source Code Management',
        tool: 'GitHub',
        status: 'planned',
        description: 'Planned version control hosting for structured portfolio releases and asset updates.',
        input: 'Validated static source code',
        output: 'Planned repository & commit history',
        validation: 'Planned — pending final confirmation.',
        accentVar: 'var(--pillar-tech)',
      },
      {
        id: 'pf-6',
        step: '06',
        title: 'Static Website Deployment',
        tool: 'GitHub Pages',
        status: 'planned',
        description: 'Planned zero-backend static hosting compatible with HashRouter and relative asset base.',
        input: 'Production Vite dist/ bundle',
        output: 'Planned public static URL',
        validation: 'Planned — pending deployment confirmation.',
        accentVar: 'var(--pillar-delivery)',
      },
    ],
  },
];
