const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export interface SubmitEvidenceData {
    category: string;
    description: string;
    date: string;
    urgency: string;
    contact?: string;
    walletAddress?: string;
    fee?: string;
    files: File[];
}

export interface SubmissionListItem {
    id: string;
    title: string;
    description: string;
    category: string;
    date: string;
    status: 'Verified' | 'Pending';
    score: number;
}

export interface Submission {
    id: string;
    category: string;
    description: string;
    date: string;
    urgency: string;
    contact?: string;
    walletAddress?: string;
    fee?: string;
    files: { id: string; name: string; size: number; ipfsHash: string }[];
    evaluation?: {
        authenticity: number;
        urgency: number;
        risk: number;
        routing_confidence: number;
        category: string;
        recommended_action: string;
        reasoning: string;
        finalScore: number;
    };
    createdAt: number;
    status: string;
}

/**
 * Submit evidence to the agent API
 */
export async function submitEvidence(data: SubmitEvidenceData): Promise<{ id: string; status: string; files: { name: string; ipfsHash: string }[] }> {
    const formData = new FormData();
    
    formData.append('category', data.category);
    formData.append('description', data.description);
    formData.append('date', data.date);
    formData.append('urgency', data.urgency);
    
    if (data.contact) formData.append('contact', data.contact);
    if (data.walletAddress) formData.append('walletAddress', data.walletAddress);
    if (data.fee) formData.append('fee', data.fee);
    
    data.files.forEach(file => formData.append('files', file));

    const response = await fetch(`${API_BASE}/api/submit`, {
        method: 'POST',
        body: formData
    });

    if (!response.ok) {
        throw new Error('Failed to submit evidence');
    }

    const result = await response.json();
    return result.data;
}

/**
 * Get all submissions
 */
export async function getSubmissions(): Promise<SubmissionListItem[]> {
    const response = await fetch(`${API_BASE}/api/submissions`);
    
    if (!response.ok) {
        throw new Error('Failed to fetch submissions');
    }

    const result = await response.json();
    return result.data;
}

/**
 * Get a single submission by ID
 */
export async function getSubmission(id: string): Promise<Submission> {
    const response = await fetch(`${API_BASE}/api/submissions/${id}`);
    
    if (!response.ok) {
        throw new Error('Submission not found');
    }

    const result = await response.json();
    return result.data;
}

/**
 * Confirm submission on-chain to trigger evaluation
 */
export async function confirmSubmissionOnChain(id: string, onChainId: string): Promise<void> {
    const response = await fetch(`${API_BASE}/api/confirm-on-chain`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id, onChainId })
    });

    if (!response.ok) {
        throw new Error('Failed to confirm submission on-chain');
    }
}
