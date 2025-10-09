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
请分析以下邮件内容，并以JSON格式返回结构化信息：

发件人: ${emailContent.sender.name} (${emailContent.sender.email})
主题: ${emailContent.subject}
内容: ${emailContent.content}
附件数量: ${emailContent.attachments.count}
附件文件: ${emailContent.attachments.files.join(', ')}

请提取以下信息并返回JSON格式：
{
  "importance": "urgent|important|normal|low",
  "summary": "邮件核心内容的简洁摘要（不超过100字）",
  "actionItems": ["需要执行的具体行动项"],
  "emailType": "work|personal|marketing|notification|system",
  "senderImportance": "high|medium|low",
  "hasAttachments": boolean,
  "attachmentCount": number,
  "estimatedReadTime": number
}

判断标准：
- importance: urgent(需立即处理), important(重要但不紧急), normal(一般), low(不重要)
- emailType: work(工作相关), personal(个人), marketing(营销), notification(通知), system(系统)
- senderImportance: 根据发件人域名和内容判断重要性
- actionItems: 提取邮件中明确需要收件人执行的任务
- summary: 用中文简洁概括邮件要点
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
    } catch (parseError) {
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
    return {
      importance: extractedInfo.importance || 'normal',
      summary: extractedInfo.summary || emailContent.content.slice(0, 100) + '...',
      actionItems: extractedInfo.actionItems || [],
      emailType: extractedInfo.emailType || 'work',
      senderImportance: extractedInfo.senderImportance || 'medium',
      hasAttachments: emailContent.attachments.count > 0,
      attachmentCount: emailContent.attachments.count,
      estimatedReadTime: extractedInfo.estimatedReadTime || Math.max(1, Math.ceil(emailContent.content.split(' ').length / 200)),
    };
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