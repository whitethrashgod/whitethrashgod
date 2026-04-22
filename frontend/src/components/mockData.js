export const MOCK_CASES = [
  {
    id: 'LC-2024-001', title: 'Property Dispute — Whitefield',
    client: 'Arjun Sharma', status: 'active',
    section: 'Section 138 NI Act', filed: '2024-01-15',
    hearing: '2024-12-20', judge: 'Hon. Justice Rao',
    court: 'City Civil Court', docs: 3,
    description: 'Dispute over property boundary at Survey No. 142, Whitefield. The plaintiff claims encroachment by the defendant on 400 sq ft of land.'
  },
  {
    id: 'LC-2024-002', title: 'Consumer Grievance — Electronics',
    client: 'Arjun Sharma', status: 'pending',
    section: 'Consumer Protection Act 2019', filed: '2024-03-08',
    hearing: '2024-12-28', judge: 'Hon. Justice Krishnan',
    court: 'District Consumer Forum', docs: 2,
    description: 'Defective product complaint against XYZ Electronics Pvt Ltd for selling a non-functional laptop and refusing replacement.'
  },
  {
    id: 'LC-2024-003', title: 'Employment Wrongful Termination',
    client: 'Sita Reddy', status: 'hearing',
    section: 'Industrial Disputes Act', filed: '2023-11-20',
    hearing: '2024-12-15', judge: 'Hon. Justice Patel',
    court: 'Labour Court', docs: 5,
    description: 'Wrongful termination claim filed by the employee citing violation of due process and denial of severance pay.'
  },
  {
    id: 'LC-2024-004', title: 'Contract Breach — Software Services',
    client: 'TechCorp Ltd', status: 'closed',
    section: 'Indian Contract Act 1872', filed: '2023-06-10',
    hearing: null, judge: 'Hon. Justice Nair',
    court: 'Commercial Court', docs: 8,
    description: 'Resolved: breach of contract in a software development agreement. Settlement reached between parties out of court.'
  },
]

export const MOCK_NOTIFICATIONS = [
  { id: 1, title: 'Hearing Reminder', desc: 'Property Dispute — Whitefield has a hearing on Dec 20, 2024 at 10:30 AM.', time: '2 hours ago', read: false },
  { id: 2, title: 'Document Uploaded', desc: '3 new documents have been added to LC-2024-003.', time: 'Yesterday', read: false },
  { id: 3, title: 'Case Status Updated', desc: 'LC-2024-004 has been marked as Closed.', time: '2 days ago', read: false },
  { id: 4, title: 'New Message from Lawyer', desc: 'Priya Mehta sent a note regarding your Consumer Grievance case.', time: '3 days ago', read: true },
]
