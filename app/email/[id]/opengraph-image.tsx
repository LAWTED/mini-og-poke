import { ImageResponse } from 'next/og';
import { getEmail } from '../../lib/global-store';
import { FlightOG } from '../../components/og-cards/flight-og';
import { ActivityOG } from '../../components/og-cards/activity-og';

export const alt = 'Email Summary Card';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

interface EmailCardData {
  sender: { name: string; email: string };
  subject: string;
  summary: string;
  importance: 'urgent' | 'important' | 'normal' | 'low';
  emailType: 'work' | 'personal' | 'marketing' | 'notification' | 'system';
  actionItems: string[];
  hasAttachments: boolean;
  attachmentCount: number;
  estimatedReadTime: number;
}


async function getEmailData(id: string): Promise<EmailCardData | null> {
  try {
    // Try to get email from global store first
    const emailData = getEmail(id);

    if (emailData) {
      // Convert OGCardData to EmailCardData format
      return {
        sender: emailData.sender,
        subject: emailData.subject,
        summary: emailData.summary,
        importance: emailData.importance,
        emailType: emailData.emailType,
        actionItems: emailData.actionItems,
        hasAttachments: emailData.hasAttachments,
        attachmentCount: emailData.attachmentCount,
        estimatedReadTime: emailData.estimatedReadTime,
      };
    }

    // Fallback to sample data for testing if no email found
    return {
      sender: { name: 'United Airlines', email: 'noreply@united.com' },
      subject: 'Flight Confirmation - UA 1234 San Francisco to New York',
      summary: 'Your flight is confirmed! UA 1234 departing SFO at 8:30 AM on March 15, 2024. Check-in opens 24 hours before departure.',
      importance: 'important' as const,
      emailType: 'notification' as const,
      actionItems: ['Check-in online 24 hours before departure', 'Arrive at airport 2 hours early'],
      hasAttachments: true,
      attachmentCount: 1,
      estimatedReadTime: 2,
    };
  } catch (error) {
    console.error('Error fetching email data:', error);
    return null;
  }
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const emailData = await getEmailData(id);

  // Font loading - conditional based on environment
  let fontConfig: Array<{ name: string; data: ArrayBuffer; style: 'normal'; weight: 400 | 600 }> = [];

  try {
    const openRundeRegularResponse = await fetch(
      new URL('/public/fonts/OpenRunde-Regular.woff', import.meta.url)
    );
    const openRundeSemiboldResponse = await fetch(
      new URL('/public/fonts/OpenRunde-Semibold.woff', import.meta.url)
    );

    const openRundeRegular = await openRundeRegularResponse.arrayBuffer();
    const openRundeSemibold = await openRundeSemiboldResponse.arrayBuffer();

    fontConfig = [
      {
        name: 'OpenRunde',
        data: openRundeRegular,
        style: 'normal',
        weight: 400,
      },
      {
        name: 'OpenRunde',
        data: openRundeSemibold,
        style: 'normal',
        weight: 600,
      },
    ];
  } catch (error) {
    console.warn('Custom fonts not available, using system fonts:', error);
    // Empty fontConfig will use system fonts
  }



  if (!emailData) {
    // Return a default "not found" image
    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#1f2937',
            color: 'white',
            fontFamily: 'OpenRunde, system-ui, sans-serif',
          }}
        >
          <div style={{ display: 'flex', fontSize: '144px', marginBottom: '40px' }}>📧</div>
          <div style={{ display: 'flex', fontSize: '72px', fontWeight: '700', marginBottom: '20px' }}>
            Email Not Found
          </div>
          <div style={{ display: 'flex', fontSize: '36px', opacity: 0.8 }}>
            The requested email could not be loaded
          </div>
        </div>
      ),
      {
        ...size,
        fonts: fontConfig,
      }
    );
  }

  // Determine which component to use based on email type or content
  let cardComponent;

  if (emailData.emailType === 'notification' &&
      (emailData.subject.toLowerCase().includes('flight') ||
       emailData.summary.toLowerCase().includes('flight') ||
       emailData.summary.toLowerCase().includes('airline'))) {
    // Use FlightOG for flight-related emails
    cardComponent = <FlightOG emailData={emailData} size={size} />;
  } else if ((emailData.emailType === 'work' || emailData.emailType === 'notification') &&
             (emailData.subject.toLowerCase().includes('meeting') ||
              emailData.subject.toLowerCase().includes('event') ||
              emailData.subject.toLowerCase().includes('open house') ||
              emailData.subject.toLowerCase().includes('mims') ||
              emailData.summary.toLowerCase().includes('team') ||
              emailData.summary.toLowerCase().includes('activity'))) {
    // Use ActivityOG for activity/meeting emails
    cardComponent = <ActivityOG emailData={emailData} size={size} />;
  } else {
    // Default card for other types
    cardComponent = (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#0f172a',
          fontFamily: 'OpenRunde, system-ui, sans-serif',
          color: 'white',
          padding: '80px',
          gap: '60px',
        }}
      >
        {/* Email Type Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            backgroundColor: getTypeColor(emailData.emailType),
            padding: '60px',
            borderRadius: '30px',
            border: '6px solid #3b82f6',
          }}
        >
          <div style={{ display: 'flex', fontSize: '96px', marginBottom: '20px' }}>
            {emailData.emailType === 'work' ? '💼' :
             emailData.emailType === 'personal' ? '👤' :
             emailData.emailType === 'marketing' ? '📢' :
             emailData.emailType === 'notification' ? '🔔' : '⚙️'}
          </div>
          <div style={{ display: 'flex', fontSize: '48px', fontWeight: '700', textTransform: 'uppercase' }}>
            {emailData.emailType}
          </div>
          <div style={{ display: 'flex', fontSize: '36px', opacity: 0.9, marginTop: '20px' }}>
            {emailData.sender.name}
          </div>
        </div>

        {/* 4 Key Info Grid */}
        <div
          style={{
            display: 'flex',
            gap: '60px',
            flex: 1,
          }}
        >
          {/* Subject */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 2,
              backgroundColor: '#1e293b',
              padding: '60px',
              borderRadius: '30px',
              justifyContent: 'center',
            }}
          >
            <div style={{ display: 'flex', fontSize: '36px', marginBottom: '20px', opacity: 0.8 }}>
              SUBJECT
            </div>
            <div style={{ display: 'flex', fontSize: '48px', fontWeight: '700', lineHeight: 1.2 }}>
              {emailData.subject}
            </div>
          </div>

          {/* Right Column */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              gap: '30px',
            }}
          >
            {/* Importance */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: getImportanceColor(emailData.importance),
                padding: '40px',
                borderRadius: '20px',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 1,
              }}
            >
              <div style={{ display: 'flex', fontSize: '32px', marginBottom: '15px', opacity: 0.8 }}>
                PRIORITY
              </div>
              <div style={{ display: 'flex', fontSize: '64px', fontWeight: '700', textTransform: 'uppercase' }}>
                {emailData.importance}
              </div>
            </div>

            {/* Read Time */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: '#059669',
                padding: '40px',
                borderRadius: '20px',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 1,
              }}
            >
              <div style={{ display: 'flex', fontSize: '32px', marginBottom: '15px', opacity: 0.8 }}>
                READ TIME
              </div>
              <div style={{ display: 'flex', fontSize: '64px', fontWeight: '700' }}>
                {emailData.estimatedReadTime}
              </div>
              <div style={{ display: 'flex', fontSize: '24px', opacity: 0.8 }}>
                minutes
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return new ImageResponse(
    cardComponent,
    {
      ...size,
      fonts: fontConfig,
    }
  );
}

// Helper function for type colors
function getTypeColor(type: string) {
  switch (type) {
    case 'work': return '#1e40af';
    case 'personal': return '#7c3aed';
    case 'marketing': return '#dc2626';
    case 'notification': return '#059669';
    case 'system': return '#6b7280';
    default: return '#1e40af';
  }
}

// Helper function for importance colors
function getImportanceColor(importance: string) {
  switch (importance) {
    case 'urgent': return '#dc2626';
    case 'important': return '#f59e0b';
    case 'normal': return '#059669';
    case 'low': return '#6b7280';
    default: return '#059669';
  }
}