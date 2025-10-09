'use client';

import { useState } from 'react';
import { EmailData, OGCardData } from '../types/email';

export default function Home() {
  const [emailData, setEmailData] = useState<EmailData | null>(null);
  const [extractedInfo, setExtractedInfo] = useState<OGCardData | null>(null);
  const [ogImageUrl, setOgImageUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailId, setEmailId] = useState<string | null>(null);

  const loadEmailData = async (path: string) => {
    try {
      const response = await fetch(path);
      const data = await response.json();
      setEmailData(data);
    } catch (error) {
      console.error('Failed to load email data:', error);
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
      
      const data = await response.json();
      setEmailId(data.id);
      setExtractedInfo(data);
    } catch (error) {
      console.error('Failed to extract info:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateOGImage = () => {
    if (!extractedInfo || !emailId) return;
    
    // 使用动态的邮件 opengraph-image 路径
    const url = `/email/${emailId}/opengraph-image`;
    setOgImageUrl(url);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-16">
          <h1 className="text-4xl font-bold mb-4">Mini-OG-Poke</h1>
          <p className="text-neutral-400 text-lg max-w-2xl">
            Intelligent Email Analysis & OG Card Generation Tool. Create stunning 
            large-font social media cards from your emails.
          </p>
          <p className="text-neutral-500 text-sm max-w-3xl mt-4">
            Transform your email content into beautiful, shareable cards optimized for 
            iMessage, Twitter, LinkedIn, and other social platforms with AI-powered analysis.
          </p>
        </header>

        <div className="mb-12 space-y-8">
          {/* Getting Started Section */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* For Email Analysis */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">🧠</span>
                <h3 className="text-lg font-semibold">Smart Analysis</h3>
              </div>
              <p className="text-neutral-400 text-sm">
                Upload your emails and let AI extract key information, categorize content, and generate optimized social cards.
              </p>
              <div className="inline-flex items-center bg-neutral-800 px-4 py-2 rounded-lg text-sm border border-neutral-700">
                <span className="text-white hover:text-neutral-300 transition-colors font-medium">
                  Start with Email Analysis Below ↓
                </span>
              </div>
              <p className="text-neutral-500 text-xs">
                → Supports flight confirmations, events, and more
              </p>
            </div>

            {/* For Designers */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">🎨</span>
                <h3 className="text-lg font-semibold">Design Studio</h3>
              </div>
              <p className="text-neutral-400 text-sm">
                Use our interactive studio to customize card designs, experiment with layouts, and see real-time previews.
              </p>
              <div className="inline-flex items-center bg-neutral-800 px-4 py-2 rounded-lg text-sm border border-neutral-700">
                <a
                  href="/dashboard"
                  target="_blank"
                  className="text-white hover:text-neutral-300 transition-colors font-medium"
                >
                  Open Design Studio
                </a>
              </div>
              <p className="text-neutral-500 text-xs">
                → Live preview with large fonts
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-20">
          {/* Step 1: Load Email Data */}
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold mb-2">Step 1: Load Email Data</h2>
              <p className="text-neutral-400">Choose a sample email to analyze or upload your own</p>
            </div>

            <div className="border bg-neutral-900 border-neutral-800 rounded-lg p-6">
              <div className="flex gap-3 mb-6">
                <button
                  onClick={() => loadEmailData('/flight-email.json')}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Load Flight Email
                </button>
                <button
                  onClick={() => loadEmailData('/activity-email.json')}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  Load Activity Email
                </button>
              </div>
              
              {emailData && (
                <div className="p-4 bg-neutral-800 rounded-lg border border-neutral-700">
                  <h3 className="font-semibold text-white mb-3">Email Information:</h3>
                  <div className="space-y-2 text-sm">
                    <p className="text-neutral-300"><strong className="text-white">From:</strong> {emailData.sender.name} ({emailData.sender.email})</p>
                    <p className="text-neutral-300"><strong className="text-white">Subject:</strong> {emailData.subject}</p>
                    <p className="text-neutral-300"><strong className="text-white">Preview:</strong> {emailData.snippet}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Step 2: AI Information Extraction */}
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold mb-2">Step 2: AI Information Extraction</h2>
              <p className="text-neutral-400">Analyze email content with OpenAI to extract key information</p>
            </div>

            <div className="border bg-neutral-900 border-neutral-800 rounded-lg p-6">
              <button
                onClick={extractInfo}
                disabled={!emailData || isLoading}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:bg-neutral-600 disabled:cursor-not-allowed font-medium"
              >
                {isLoading ? 'Analyzing...' : 'Analyze with OpenAI'}
              </button>
            
            {extractedInfo && (
              <div className="mt-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-neutral-800 rounded-lg border border-neutral-700">
                    <h3 className="font-semibold mb-3 text-white">Basic Information</h3>
                    <div className="space-y-2 text-sm">
                      <p className="text-neutral-300"><strong className="text-white">Importance:</strong> <span className={`px-2 py-1 rounded text-white text-xs font-medium ${
                        extractedInfo.importance === 'urgent' ? 'bg-red-600' :
                        extractedInfo.importance === 'important' ? 'bg-yellow-600' :
                        extractedInfo.importance === 'normal' ? 'bg-green-600' : 'bg-neutral-600'
                      }`}>{extractedInfo.importance}</span></p>
                      <p className="text-neutral-300"><strong className="text-white">Type:</strong> {extractedInfo.emailType}</p>
                      <p className="text-neutral-300"><strong className="text-white">Sender Importance:</strong> {extractedInfo.senderImportance}</p>
                      <p className="text-neutral-300"><strong className="text-white">Estimated Reading Time:</strong> {extractedInfo.estimatedReadTime} min</p>
                      {extractedInfo.hasAttachments && (
                        <p className="text-neutral-300"><strong className="text-white">Attachments:</strong> {extractedInfo.attachmentCount}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="p-4 bg-neutral-800 rounded-lg border border-neutral-700">
                    <h3 className="font-semibold mb-3 text-white">Content Summary</h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">{extractedInfo.summary}</p>
                    
                    {extractedInfo.actionItems.length > 0 && (
                      <div className="mt-4">
                        <h4 className="font-semibold text-sm text-white mb-2">Action Items:</h4>
                        <ul className="text-sm text-neutral-300 space-y-1">
                          {extractedInfo.actionItems.map((item, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-green-400 mt-0.5">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Email Link */}
                {emailId && (
                  <div className="p-4 bg-blue-900/30 border border-blue-800 rounded-lg">
                    <h3 className="font-semibold text-blue-300 mb-2">🔗 Shareable Email Link</h3>
                    <p className="text-sm text-blue-400 mb-3">
                      This link can be shared on social platforms and will display the email summary as an OG card:
                    </p>
                    <div className="bg-neutral-800 p-3 rounded-lg border border-neutral-700">
                      <code className="text-sm break-all text-neutral-300 font-mono">
                        {typeof window !== 'undefined' ? `${window.location.origin}/email/${emailId}` : `/email/${emailId}`}
                      </code>
                    </div>
                    <div className="mt-4 flex gap-3">
                      <a
                        href={`/email/${emailId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors font-medium"
                      >
                        View Email Page
                      </a>
                      <button
                        onClick={() => {
                          if (typeof window !== 'undefined') {
                            navigator.clipboard.writeText(`${window.location.origin}/email/${emailId}`);
                          }
                        }}
                        className="inline-block bg-neutral-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-neutral-600 transition-colors font-medium"
                      >
                        Copy Link
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
            </div>
          </div>

          {/* Step 3: View OG Card */}
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold mb-2">Step 3: Preview OG Card</h2>
              <p className="text-neutral-400">See how your email will look when shared on social platforms</p>
            </div>

            <div className="border bg-neutral-900 border-neutral-800 rounded-lg p-6">
              <p className="text-neutral-400 mb-4 text-sm">
                The project uses Next.js standard OpenGraph image generation. Cards are automatically optimized for social sharing.
              </p>
              
              <button
                onClick={generateOGImage}
                disabled={!extractedInfo || !emailId}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors disabled:bg-neutral-600 disabled:cursor-not-allowed font-medium"
              >
                Preview Dynamic OG Card
              </button>
              
              {ogImageUrl && (
                <div className="mt-6">
                  <h3 className="font-semibold mb-4 text-white">OG Card Preview:</h3>
                  <div className="border border-neutral-700 rounded-lg p-4 bg-neutral-800">
                    <img 
                      src={ogImageUrl} 
                      alt="Generated OG Card" 
                      className="w-full max-w-2xl mx-auto rounded-lg shadow-xl border border-neutral-600"
                    />
                  </div>
                  
                  <div className="mt-6 p-4 bg-blue-900/30 border border-blue-800 rounded-lg">
                    <h4 className="font-semibold text-blue-300 mb-3">OG Image URL:</h4>
                    <div className="bg-neutral-800 p-3 rounded border border-neutral-700 mb-3">
                      <code className="text-sm text-neutral-300 font-mono break-all">
                        {typeof window !== 'undefined' ? `${window.location.origin}${ogImageUrl}` : ogImageUrl}
                      </code>
                    </div>
                    <p className="text-sm text-blue-400 mb-4">
                      When this page is shared on social platforms, this OG card will be displayed automatically
                    </p>
                    <div className="p-3 bg-green-900/30 border border-green-800 rounded-lg">
                      <p className="text-sm text-green-400">
                        ✅ <strong className="text-green-300">Dynamic OG Cards:</strong> This OG image is generated dynamically based on the specific email content and will display unique information when shared on social platforms.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-12 border-t border-neutral-800">
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
            <div>
              <p className="text-neutral-400 text-sm">
                Built with Next.js, OpenAI, and optimized for social sharing.
              </p>
            </div>
            <div className="flex gap-6">
              <a
                href="/dashboard"
                className="text-sm text-neutral-400 hover:text-white transition-colors"
              >
                Design Studio
              </a>
              <span className="text-sm text-neutral-400">
                Mini-OG-Poke
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
