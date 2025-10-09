import React from 'react';

interface ActivityOGProps {
  emailData: {
    sender: { name: string; email: string };
    subject: string;
    summary: string;
    importance: 'urgent' | 'important' | 'normal' | 'low';
    emailType: 'work' | 'personal' | 'marketing' | 'notification' | 'system';
    actionItems: string[];
    hasAttachments: boolean;
    attachmentCount: number;
    estimatedReadTime: number;
    // Activity specific data
    eventDetails?: {
      eventName?: string;
      eventDate?: string;
      startTime?: string;
      endTime?: string;
      timezone?: string;
      location?: string;
      rsvpRequired?: boolean;
    };
  };
  size: { width: number; height: number };
}

export function ActivityOG({ emailData }: ActivityOGProps) {
  const eventName = extractEventName(emailData.eventDetails?.eventName, emailData.subject, emailData.summary);
  const eventSubtitle = extractEventSubtitle(emailData.subject, emailData.summary);
  const dateTime = formatEventDateTime(emailData.eventDetails);
  const status = extractEventStatus(emailData.summary, emailData.eventDetails?.rsvpRequired);
  const statusColor = getStatusColor(status);

  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        backgroundColor: "#fbfbfb",
        fontFamily: "SF Pro Rounded, system-ui, sans-serif",
        padding: "40px",
        flexDirection: "column",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
    >
      {/* Header Image with Berkeley Branding */}
      <div
        style={{
          width: "1132px",
          height: "388px",
          borderRadius: "40px",
          position: "relative",
          overflow: "hidden",
          marginBottom: "10px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Berkeley Header */}
        <div
          style={{
            position: "absolute",
            top: "0",
            left: "0",
            right: "0",
            height: "80px",
            background: "linear-gradient(135deg, #1e3a8a, #3b82f6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 40px",
          }}
        >
          <div style={{ color: "#ffffff", fontSize: "28px", fontWeight: "bold", display: "flex", flexDirection: "column" }}>
            Berkeley
            <div style={{ fontSize: "14px", fontWeight: "normal", opacity: 0.9 }}>
              SCHOOL OF INFORMATION
            </div>
          </div>
          <div
            style={{
              backgroundColor: "#f59e0b",
              color: "#ffffff",
              padding: "8px 20px",
              borderRadius: "0 0 0 20px",
              fontSize: "18px",
              fontWeight: "bold",
            }}
          >
            ADMISSIONS
          </div>
        </div>

        {/* Campus Background Image */}
        <div
          style={{
            position: "absolute",
            top: "80px",
            left: "0",
            right: "0",
            bottom: "0",
            backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('data:image/svg+xml;base64,${btoa(`
              <svg viewBox="0 0 1132 308" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#60a5fa"/>
                    <stop offset="50%" style="stop-color:#34d399"/>
                    <stop offset="100%" style="stop-color:#fbbf24"/>
                  </linearGradient>
                </defs>
                <rect width="100%" height="100%" fill="url(#bg)" opacity="0.6"/>
                <g opacity="0.4">
                  <rect x="100" y="50" width="200" height="150" fill="#ffffff" rx="8"/>
                  <rect x="350" y="80" width="150" height="120" fill="#ffffff" rx="8"/>
                  <rect x="550" y="40" width="180" height="160" fill="#ffffff" rx="8"/>
                  <rect x="780" y="70" width="160" height="130" fill="#ffffff" rx="8"/>
                </g>
                <circle cx="200" cy="100" r="30" fill="#22c55e" opacity="0.6"/>
                <circle cx="500" cy="120" r="25" fill="#3b82f6" opacity="0.6"/>
                <circle cx="800" cy="90" r="35" fill="#f59e0b" opacity="0.6"/>
              </svg>
            `)}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* EVENTS Overlay Text */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: "120px",
            fontWeight: "bold",
            color: "#ffffff",
            textShadow: "0 4px 20px rgba(0,0,0,0.5)",
            letterSpacing: "8px",
          }}
        >
          EVENTS
        </div>
      </div>

      {/* Content Section */}
      <div
        style={{
          width: "100%",
          height: "176px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Left Side - Event Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "182px",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              fontSize: "96px",
              fontWeight: "bold",
              lineHeight: "normal",
              color: "#000000",
            }}
          >
            {eventName}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                fontSize: "48px",
                fontWeight: "600",
                color: "rgba(0,0,0,0.6)",
                lineHeight: "normal",
              }}
            >
              {eventSubtitle}
            </div>
          </div>
        </div>

        {/* Right Side - Date/Time and Status */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            height: "181px",
            width: "475px",
            alignItems: "flex-end",
            justifyContent: "flex-end",
          }}
        >
          <div
            style={{
              fontSize: "48px",
              fontWeight: "600",
              color: "#000000",
              lineHeight: "normal",
            }}
          >
            {dateTime}
          </div>
          <div
            style={{
              fontSize: "64px",
              fontWeight: "600",
              color: statusColor,
              lineHeight: "normal",
            }}
          >
            {status}
          </div>
        </div>
      </div>
    </div>
  );
}

function extractEventName(provided?: string, subject?: string, _summary?: string): string {
  if (provided && provided.trim()) return provided;
  
  // Try to extract from subject
  if (subject) {
    if (subject.toLowerCase().includes('mims')) return 'UCB MIMS';
    if (subject.toLowerCase().includes('berkeley')) return 'UC Berkeley';
    if (subject.toLowerCase().includes('open house')) return 'Open House';
    if (subject.toLowerCase().includes('conference')) return 'Conference';
    if (subject.toLowerCase().includes('workshop')) return 'Workshop';
    if (subject.toLowerCase().includes('seminar')) return 'Seminar';
  }
  
  return 'UCB MIMS';
}

function extractEventSubtitle(subject?: string, _summary?: string): string {
  if (subject) {
    if (subject.toLowerCase().includes('open house')) return 'open house invite';
    if (subject.toLowerCase().includes('conference')) return 'conference invite';
    if (subject.toLowerCase().includes('workshop')) return 'workshop invite';
    if (subject.toLowerCase().includes('seminar')) return 'seminar invite';
    if (subject.toLowerCase().includes('meeting')) return 'meeting invite';
  }
  
  return 'open house invite';
}

function formatEventDateTime(eventDetails?: ActivityOGProps['emailData']['eventDetails']): string {
  if (eventDetails?.eventDate && eventDetails?.startTime && eventDetails?.endTime) {
    const date = new Date(eventDetails.eventDate);
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    
    const startTime = eventDetails.startTime;
    const endTime = eventDetails.endTime;
    
    return `${day} ${month} ${startTime}-${endTime}`;
  }
  
  return '09 Oct 9:00-11:30am';
}

function extractEventStatus(summary?: string, rsvpRequired?: boolean): string {
  if (summary) {
    if (summary.toLowerCase().includes('cancelled')) return 'Cancelled';
    if (summary.toLowerCase().includes('postponed')) return 'Postponed';
    if (summary.toLowerCase().includes('confirmed')) return 'Confirmed';
    if (summary.toLowerCase().includes('scheduled')) return 'Scheduled';
  }
  
  if (rsvpRequired) return 'RSVP Required';
  
  return 'Scheduled';
}

function getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case 'confirmed':
    case 'scheduled':
      return '#27c840';
    case 'cancelled':
      return '#ef4444';
    case 'postponed':
      return '#f59e0b';
    case 'rsvp required':
      return '#3b82f6';
    default:
      return '#27c840';
  }
}