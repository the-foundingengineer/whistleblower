# Whistleblower Smart Contract Specification

## Overview

Solidity contract for the Whistleblower protocol on Cronos Testnet. Handles anonymous submissions, encrypted evidence storage via IPFS, and payment flows between sources and journalists.

---

## Data Structures

```solidity
struct Submission {
    uint256 id;
    bytes32 ipfsCIDHash;        // keccak256 of encrypted IPFS CID
    bytes32 categoryHash;       // keccak256 of category string
    address payable source;     // can be zero for anonymous
    uint256 accessFee;          // in wei
    uint256 createdAt;
    SubmissionStatus status;
}

enum SubmissionStatus {
    Pending,     // Awaiting agent evaluation
    Verified,    // Agent scored >= 70
    Accessed,    // Journalist paid and accessed
    Disputed     // Under review
}

struct Evaluation {
    uint256 submissionId;
    uint8 finalScore;           // 0-100
    string recommendedAction;   // "grant_access" | "manual_review" | "defer"
    uint256 evaluatedAt;
}
```

---

## Events

```solidity
event SubmissionCreated(
    uint256 indexed id,
    address indexed whistleblower,
    bytes32 ipfsCIDHash,
    uint256 accessFee,
    uint256 timestamp
);

event SubmissionEvaluated(
    uint256 indexed id,
    uint8 finalScore,
    string recommendedAction
);

event SubmissionAccessed(
    uint256 indexed id,
    address indexed journalist,
    uint256 amount,
    uint256 timestamp
);

event FundsWithdrawn(
    address indexed to,
    uint256 amount
);
```

---

## Functions

### Whistleblower Functions

```solidity
// Create a new submission
function createSubmission(
    bytes32 ipfsCIDHash,
    bytes32 categoryHash,
    uint256 accessFee
) external returns (uint256 submissionId);

// Withdraw earnings (requires wallet connected at submission time)
function withdrawFunds() external;
```

### Agent Functions (Restricted to agent address)

```solidity
// Record evaluation result from AI agent
function recordEvaluation(
    uint256 submissionId,
    uint8 finalScore,
    string calldata recommendedAction
) external onlyAgent;
```

### Journalist Functions

```solidity
// Pay to access a submission (returns decryption key share endpoint)
function accessSubmission(uint256 submissionId) 
    external 
    payable 
    returns (bytes32 accessToken);

// Get submission metadata (public)
function getSubmission(uint256 submissionId) 
    external 
    view 
    returns (Submission memory);
```

### Admin Functions

```solidity
// Update agent address
function setAgent(address newAgent) external onlyOwner;

// Emergency pause
function pause() external onlyOwner;
function unpause() external onlyOwner;
```

---

## Access Control

| Role | Permissions |
|------|-------------|
| **Owner** | Set agent address, pause/unpause contract |
| **Agent** | Record evaluations, update submission status |
| **Whistleblower** | Create submissions, withdraw earned funds |
| **Journalist** | Access submissions (pay), view metadata |

---

## Payment Flow

```
┌─────────────────┐          ┌──────────────────┐         ┌────────────────┐
│   Whistleblower │          │   Smart Contract │         │   Journalist   │
└────────┬────────┘          └────────┬─────────┘         └───────┬────────┘
         │                            │                           │
         │  createSubmission()        │                           │
         │ ─────────────────────────> │                           │
         │                            │                           │
         │                            │   accessSubmission()      │
         │                            │ <─────────────────────────│
         │                            │   (sends accessFee)       │
         │                            │                           │
         │                            │   accessToken             │
         │                            │ ─────────────────────────>│
         │                            │                           │
         │   withdrawFunds()          │                           │
         │ ─────────────────────────> │                           │
         │                            │                           │
         │   (receives accessFee)     │                           │
         │ <───────────────────────── │                           │
```

---

## Security Requirements

1. **Anonymity**: Source address is optional. If zero address, funds go to contract for manual claim via signature.

2. **Access Control**: Only verified submissions (score >= 70) can be accessed. Others require manual review.

3. **Payment Protection**: 
   - Use `ReentrancyGuard` for all payment functions
   - Implement pull pattern for withdrawals
   - Cap maximum access fee

4. **Upgradability**: Consider using UUPS proxy pattern for future upgrades.

5. **Emergency Controls**: Pausable with owner override.

---

## Deployment Checklist

- [ ] Deploy to Cronos Testnet
- [ ] Set agent address (from `AGENT_PRIVATE_KEY`)
- [ ] Verify contract on Explorer
- [ ] Update frontend `VITE_CONTRACT_ADDRESS`
- [ ] Test end-to-end flow
