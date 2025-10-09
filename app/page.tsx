'use client';

import { useState } from 'react';
import { EmailData, OGCardData } from '../types/email';

export default function Home() {
  const [emailData, setEmailData] = useState<EmailData | null>(null);
  const [extractedInfo, setExtractedInfo] = useState<OGCardData | null>(null);
  const [ogImageUrl, setOgImageUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const loadTemplateData = async () => {
    try {
      const response = await fetch('/template.json');
      const data = await response.json();
      setEmailData(data);
    } catch (error) {
      console.error('Failed to load template data:', error);
    }
  };

  const extractInfo = async () => {
    if (!emailData) return;
    
    setIsLoading(true);
    try {
      const response = await fetch('/api/extract-info', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to extract info');
      }
      
      const data: OGCardData = await response.json();
      setExtractedInfo(data);
    } catch (error) {
      console.error('Failed to extract info:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateOGImage = () => {
    if (!extractedInfo) return;
    
    // 使用标准的 opengraph-image 路径
    const url = `/opengraph-image`;
    setOgImageUrl(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Mini-OG-Poke
          </h1>
          <p className="text-lg text-gray-600">
            邮件智能分析与 OG 卡片生成工具
          </p>
        </header>

        <div className="grid gap-6">
          {/* 步骤 1: 加载邮件数据 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">步骤 1: 加载邮件数据</h2>
            <button
              onClick={loadTemplateData}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              加载示例邮件
            </button>
            
            {emailData && (
              <div className="mt-4 p-4 bg-gray-50 rounded-md">
                <h3 className="font-semibold">邮件信息:</h3>
                <p><strong>发件人:</strong> {emailData.sender.name} ({emailData.sender.email})</p>
                <p><strong>主题:</strong> {emailData.subject}</p>
                <p><strong>摘要:</strong> {emailData.snippet}</p>
              </div>
            )}
          </div>

          {/* 步骤 2: AI 信息提取 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">步骤 2: AI 信息提取</h2>
            <button
              onClick={extractInfo}
              disabled={!emailData || isLoading}
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors disabled:bg-gray-400"
            >
              {isLoading ? '分析中...' : '使用 OpenAI 分析'}
            </button>
            
            {extractedInfo && (
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-md">
                  <h3 className="font-semibold mb-2">基本信息</h3>
                  <p><strong>重要性:</strong> <span className={`px-2 py-1 rounded text-white ${
                    extractedInfo.importance === 'urgent' ? 'bg-red-500' :
                    extractedInfo.importance === 'important' ? 'bg-yellow-500' :
                    extractedInfo.importance === 'normal' ? 'bg-green-500' : 'bg-gray-500'
                  }`}>{extractedInfo.importance}</span></p>
                  <p><strong>类型:</strong> {extractedInfo.emailType}</p>
                  <p><strong>发件人重要性:</strong> {extractedInfo.senderImportance}</p>
                  <p><strong>预估阅读时间:</strong> {extractedInfo.estimatedReadTime} 分钟</p>
                  {extractedInfo.hasAttachments && (
                    <p><strong>附件:</strong> {extractedInfo.attachmentCount} 个</p>
                  )}
                </div>
                
                <div className="p-4 bg-gray-50 rounded-md">
                  <h3 className="font-semibold mb-2">内容摘要</h3>
                  <p className="text-sm">{extractedInfo.summary}</p>
                  
                  {extractedInfo.actionItems.length > 0 && (
                    <div className="mt-3">
                      <h4 className="font-semibold text-sm">行动项:</h4>
                      <ul className="text-sm list-disc list-inside">
                        {extractedInfo.actionItems.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 步骤 3: 查看 OG 卡片 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">步骤 3: 查看 OG 卡片</h2>
            <p className="text-gray-600 mb-4">
              项目现在使用 Next.js 标准的 OpenGraph 图片生成。页面会自动包含 OG meta 标签。
            </p>
            
            <button
              onClick={generateOGImage}
              className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors"
            >
              查看 OG 卡片预览
            </button>
            
            {ogImageUrl && (
              <div className="mt-6">
                <h3 className="font-semibold mb-3">OG 卡片预览:</h3>
                <div className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50">
                  <img 
                    src={ogImageUrl} 
                    alt="Generated OG Card" 
                    className="w-full max-w-2xl mx-auto rounded-lg shadow-lg"
                  />
                </div>
                
                <div className="mt-4 p-4 bg-blue-50 rounded-md">
                  <h4 className="font-semibold text-blue-800 mb-2">OG 图片 URL:</h4>
                  <code className="text-sm bg-white p-2 rounded border break-all block">
                    {window.location.origin}{ogImageUrl}
                  </code>
                  <p className="text-sm text-blue-600 mt-2">
                    当这个页面在社交平台分享时，会自动显示这个 OG 卡片
                  </p>
                  <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded">
                    <p className="text-sm text-yellow-700">
                      💡 <strong>提示:</strong> OG 图片现在是静态生成的。要实现动态邮件卡片，需要创建动态路由来传递邮件数据。
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <footer className="text-center mt-12 text-gray-500">
          <p>Mini-OG-Poke - 智能邮件分析与卡片生成</p>
        </footer>
      </div>
    </div>
  );
}
