'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

interface EmailData {
  id: string;
  sender: { name: string; email: string };
  subject: string;
  summary: string;
  importance: 'urgent' | 'important' | 'normal' | 'low';
  emailType: 'work' | 'personal' | 'marketing' | 'notification' | 'system';
  actionItems: string[];
  hasAttachments: boolean;
  attachmentCount: number;
  estimatedReadTime: number;
  timestamp: string;
}

export default function EmailPage() {
  const params = useParams();
  const [emailData, setEmailData] = useState<EmailData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEmail = async () => {
      try {
        const response = await fetch(`/api/email/${params.id}`);
        if (!response.ok) {
          throw new Error('Email not found');
        }
        const data = await response.json();
        setEmailData({ id: params.id as string, ...data });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load email');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchEmail();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading email...</p>
        </div>
      </div>
    );
  }

  if (error || !emailData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📧</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Email Not Found</h1>
          <p className="text-gray-600 mb-4">{error || 'The requested email could not be found.'}</p>
          <Link
            href="/"
            className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case 'urgent': return 'bg-red-500';
      case 'important': return 'bg-yellow-500';
      case 'normal': return 'bg-green-500';
      case 'low': return 'bg-gray-500';
      default: return 'bg-green-500';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'work': return '💼';
      case 'personal': return '👤';
      case 'marketing': return '📢';
      case 'notification': return '🔔';
      case 'system': return '⚙️';
      default: return '📧';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4"
          >
            ← Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Email Summary</h1>
          <p className="text-gray-600">AI-generated analysis and summary</p>
        </div>

        {/* Email Card */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 text-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{getTypeIcon(emailData.emailType)}</span>
                <div>
                  <h2 className="text-xl font-semibold">{emailData.subject}</h2>
                  <p className="text-blue-100">From: {emailData.sender.name}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getImportanceColor(emailData.importance)} text-white`}>
                {emailData.importance.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Summary</h3>
                  <p className="text-gray-700 leading-relaxed">{emailData.summary}</p>
                </div>

                {emailData.actionItems.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">🎯 Action Items</h3>
                    <ul className="list-disc list-inside space-y-1">
                      {emailData.actionItems.map((item, index) => (
                        <li key={index} className="text-gray-700">{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Sender Info */}
                <div className="border-t pt-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Sender Information</h3>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                      {emailData.sender.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{emailData.sender.name}</p>
                      <p className="text-gray-600">{emailData.sender.email}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Quick Info</h4>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-600">Type:</span>
                      <p className="font-medium capitalize">{emailData.emailType}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Reading Time:</span>
                      <p className="font-medium">{emailData.estimatedReadTime} min</p>
                    </div>
                    {emailData.hasAttachments && (
                      <div>
                        <span className="text-sm text-gray-600">Attachments:</span>
                        <p className="font-medium">{emailData.attachmentCount} files</p>
                      </div>
                    )}
                    <div>
                      <span className="text-sm text-gray-600">Analyzed:</span>
                      <p className="font-medium">{new Date(emailData.timestamp).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>

                {/* Share Card */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Share This Email</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Share this link to show the email summary as an OG card on social platforms.
                  </p>
                  <div className="bg-white p-2 rounded border text-sm font-mono break-all">
                    {typeof window !== 'undefined' ? window.location.href : ''}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* OG Preview */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">OG Card Preview</h3>
          <p className="text-gray-600 mb-4">
            This is how the email will appear when shared on social platforms:
          </p>
          <div className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50">
            <img
              src={`/email/${emailData.id}/opengraph-image`}
              alt="OG Card Preview"
              className="w-full max-w-2xl mx-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}