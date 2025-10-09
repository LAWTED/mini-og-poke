import OpenAI from 'openai';
import { ExtractedEmailInfo } from '../../types/email';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function extractEmailInfo(emailContent: {
  subject: string;
  content: string;
  sender: { name: string; email: string; domain: string };
  attachments: { count: number; files: string[] };
}): Promise<ExtractedEmailInfo> {
  const prompt = `
Please analyze the following email content and return structured information in JSON format:

From: ${emailContent.sender.name} (${emailContent.sender.email})
Subject: ${emailContent.subject}
Content: ${emailContent.content}
Attachment Count: ${emailContent.attachments.count}
Attachment Files: ${emailContent.attachments.files.join(', ')}

Please extract the following information and return in JSON format. For flight emails, include flight-specific fields:

{
  "importance": "urgent|important|normal|low",
  "summary": "Brief summary of the email's core content (max 150 characters)",
  "actionItems": ["Specific action items that need to be executed"],
  "emailType": "work|personal|marketing|notification|system",
  "senderImportance": "high|medium|low",
  "hasAttachments": boolean,
  "attachmentCount": number,
  "estimatedReadTime": number,
  
  // Flight-specific fields (only include if this is a flight-related email)
  "flightNumber": "Flight number (e.g., UA28, AA123)",
  "departure": {
    "airport": "3-letter departure airport code (e.g., SIN, LAX)",
    "time": "Departure time (e.g., 21:28, 8:30 AM)",
    "date": "Departure date (e.g., 2024-10-06, March 15)"
  },
  "arrival": {
    "airport": "3-letter arrival airport code (e.g., SFO, JFK)", 
    "time": "Arrival time",
    "date": "Arrival date"
  },
  
  // Activity/Event-specific fields (only include if this is an event invitation)
  "eventDetails": {
    "eventName": "Name of the event (e.g., MIMS Open House, Conference)",
    "eventDate": "Event date (YYYY-MM-DD format)",
    "startTime": "Start time (e.g., 9:00, 9:00am)",
    "endTime": "End time (e.g., 11:30, 11:30am)",
    "timezone": "Timezone (e.g., PST, EST)",
    "location": "Event location",
    "rsvpRequired": boolean
  }
}

Evaluation Criteria:
- importance: urgent (requires immediate action), important (important but not urgent), normal (general), low (not important)
- emailType: work (work-related), personal (personal), marketing (promotional), notification (system notifications), system (system emails)
- senderImportance: Judge importance based on sender domain and content
- actionItems: Extract specific tasks that the recipient needs to perform
- summary: Concisely summarize the email's key points in English

For flight emails:
- Extract flight numbers in format like "UA28", "AA123" (airline code + number)
- Airport codes should be 3-letter IATA codes in uppercase (SIN, SFO, JFK, LAX, etc.)
- Times should be in 24-hour format when possible, or include AM/PM
- Dates should be parseable (prefer YYYY-MM-DD format when possible)

For activity/event emails:
- Extract event names, dates, times, and RSVP requirements
- Format times consistently (e.g., "9:00", "11:30am")
- Include timezone information when available
`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 500,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    // 尝试解析JSON响应
    let extractedInfo: ExtractedEmailInfo;
    try {
      extractedInfo = JSON.parse(content);
    } catch (_parseError) {
      // 如果JSON解析失败，返回默认值
      console.error('Failed to parse OpenAI response:', content);
      extractedInfo = {
        importance: 'normal',
        summary: emailContent.content.slice(0, 100) + '...',
        actionItems: [],
        emailType: 'work',
        senderImportance: 'medium',
        hasAttachments: emailContent.attachments.count > 0,
        attachmentCount: emailContent.attachments.count,
        estimatedReadTime: Math.max(1, Math.ceil(emailContent.content.split(' ').length / 200)),
      };
    }

    // 确保必要字段存在
    const result: ExtractedEmailInfo = {
      importance: extractedInfo.importance || 'normal',
      summary: extractedInfo.summary || emailContent.content.slice(0, 100) + '...',
      actionItems: extractedInfo.actionItems || [],
      emailType: extractedInfo.emailType || 'work',
      senderImportance: extractedInfo.senderImportance || 'medium',
      hasAttachments: emailContent.attachments.count > 0,
      attachmentCount: emailContent.attachments.count,
      estimatedReadTime: extractedInfo.estimatedReadTime || Math.max(1, Math.ceil(emailContent.content.split(' ').length / 200)),
    };
    
    // 添加可选的飞行信息
    if (extractedInfo.flightNumber) {
      result.flightNumber = extractedInfo.flightNumber;
    }
    if (extractedInfo.departure) {
      result.departure = extractedInfo.departure;
    }
    if (extractedInfo.arrival) {
      result.arrival = extractedInfo.arrival;
    }
    
    // 添加可选的活动信息
    if (extractedInfo.eventDetails) {
      result.eventDetails = extractedInfo.eventDetails;
    }
    
    return result;
  } catch (error) {
    console.error('OpenAI API error:', error);
    
    // 返回默认的提取信息
    return {
      importance: 'normal',
      summary: emailContent.content.slice(0, 100) + '...',
      actionItems: [],
      emailType: 'work',
      senderImportance: 'medium',
      hasAttachments: emailContent.attachments.count > 0,
      attachmentCount: emailContent.attachments.count,
      estimatedReadTime: Math.max(1, Math.ceil(emailContent.content.split(' ').length / 200)),
    };
  }
}