export interface EmailHeader {
  key: string;
  value: string;
}

export interface EmailPart {
  partId: string;
  mimeType: string;
  filename: string;
  content: string;
  headers: string[];
  parts?: EmailPart[];
  attachmentLink?: string;
}

export interface EmailPayload {
  partId: string;
  mimeType: string;
  filename: string;
  content: string;
  headers: string[];
  parts: EmailPart[];
}

export interface EmailSender {
  name: string;
  email: string;
}

export interface EmailData {
  id: string;
  sender: EmailSender;
  recipients: string[];
  cc: string[];
  subject: string;
  snippet: string;
  payload: EmailPayload;
}

export interface ExtractedEmailInfo {
  importance: 'urgent' | 'important' | 'normal' | 'low';
  summary: string;
  actionItems: string[];
  emailType: 'work' | 'personal' | 'marketing' | 'notification' | 'system';
  senderImportance: 'high' | 'medium' | 'low';
  hasAttachments: boolean;
  attachmentCount: number;
  estimatedReadTime: number;
}

export interface OGCardData extends ExtractedEmailInfo {
  sender: EmailSender;
  subject: string;
  snippet: string;
  timestamp: string;
}