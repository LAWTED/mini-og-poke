import { NextRequest, NextResponse } from 'next/server';
import { EmailData } from '../../../types/email';
import { parseEmailForProcessing } from '../../lib/email-parser';
import { extractEmailInfo } from '../../lib/openai';
import { generateEmailId, storeEmail } from '../../lib/email-store';

export async function POST(request: NextRequest) {
  try {
    const emailData: EmailData = await request.json();
    
    if (!emailData || !emailData.subject || !emailData.sender) {
      return NextResponse.json(
        { error: 'Invalid email data' },
        { status: 400 }
      );
    }

    // 解析邮件数据
    const parsedEmail = parseEmailForProcessing(emailData);
    
    // 使用 OpenAI 提取信息
    const extractedInfo = await extractEmailInfo(parsedEmail);
    
    // 生成唯一 ID
    const emailId = generateEmailId(emailData.subject, emailData.sender.email);
    
    // 组合完整的卡片数据
    const cardData = {
      ...extractedInfo,
      sender: emailData.sender,
      subject: emailData.subject,
      snippet: emailData.snippet,
      timestamp: new Date().toISOString(),
    };

    // 存储邮件数据
    storeEmail(emailId, cardData);

    // 返回数据包含 ID
    return NextResponse.json({
      id: emailId,
      ...cardData,
    });
  } catch (error) {
    console.error('Error extracting email info:', error);
    return NextResponse.json(
      { error: 'Failed to extract email information' },
      { status: 500 }
    );
  }
}