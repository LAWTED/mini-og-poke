import { EmailData, EmailPart } from '../../types/email';

export function extractTextContent(emailData: EmailData): string {
  const { payload } = emailData;
  
  function findTextPart(parts: EmailPart[]): string {
    for (const part of parts) {
      if (part.mimeType === 'text/plain' && part.content) {
        return part.content.replace(/\r\n/g, '\n').trim();
      }
      
      if (part.mimeType === 'text/html' && part.content) {
        return part.content
          .replace(/<[^>]*>/g, ' ')
          .replace(/\s+/g, ' ')
          .replace(/\r\n/g, '\n')
          .trim();
      }
      
      if (part.parts && part.parts.length > 0) {
        const nestedText = findTextPart(part.parts);
        if (nestedText) return nestedText;
      }
    }
    return '';
  }
  
  if (payload.parts && payload.parts.length > 0) {
    const textContent = findTextPart(payload.parts);
    if (textContent) return textContent;
  }
  
  return emailData.snippet || '';
}

export function extractAttachments(emailData: EmailData): { count: number; files: string[] } {
  const { payload } = emailData;
  const attachments: string[] = [];
  
  function findAttachments(parts: EmailPart[]): void {
    for (const part of parts) {
      if (part.filename && part.filename.trim() !== '') {
        attachments.push(part.filename);
      }
      
      if (part.parts && part.parts.length > 0) {
        findAttachments(part.parts);
      }
    }
  }
  
  if (payload.parts && payload.parts.length > 0) {
    findAttachments(payload.parts);
  }
  
  return {
    count: attachments.length,
    files: attachments
  };
}

export function extractSenderInfo(emailData: EmailData) {
  return {
    name: emailData.sender.name || emailData.sender.email.split('@')[0],
    email: emailData.sender.email,
    domain: emailData.sender.email.split('@')[1] || ''
  };
}

export function estimateReadTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function parseEmailForProcessing(emailData: EmailData) {
  const textContent = extractTextContent(emailData);
  const attachments = extractAttachments(emailData);
  const senderInfo = extractSenderInfo(emailData);
  const readTime = estimateReadTime(textContent);
  
  return {
    subject: emailData.subject,
    content: textContent,
    sender: senderInfo,
    attachments,
    readTime,
    snippet: emailData.snippet
  };
}