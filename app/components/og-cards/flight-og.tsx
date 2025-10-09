import React from "react";

interface FlightOGProps {
  emailData: {
    sender: { name: string; email: string };
    subject: string;
    summary: string;
    importance: "urgent" | "important" | "normal" | "low";
    emailType: "work" | "personal" | "marketing" | "notification" | "system";
    actionItems: string[];
    hasAttachments: boolean;
    attachmentCount: number;
    estimatedReadTime: number;
    // Flight specific data
    flightNumber?: string;
    departure?: { airport?: string; time?: string; date?: string };
    arrival?: { airport?: string; time?: string; date?: string };
  };
  size: { width: number; height: number };
  flightCardImage?: string;
}

const TIMEZONE_CODES = new Set([
  "UTC",
  "GMT",
  "PST",
  "PDT",
  "EST",
  "EDT",
  "CST",
  "CDT",
  "MST",
  "MDT",
  "AKST",
  "AKDT",
  "HST",
  "BST",
  "CET",
  "CEST",
  "IST",
  "JST",
  "SGT",
]);
const TIMEZONE_REGEX = new RegExp(
  `\\b(${Array.from(TIMEZONE_CODES).join("|")})\\b`,
  "gi"
);

export function FlightOG({ emailData, flightCardImage }: FlightOGProps) {
  const flightNumber = normalizeFlightNumber(
    emailData.flightNumber,
    emailData.subject,
    emailData.summary
  );

  const [fromCode, toCode] = resolveAirportCodes(emailData);
  const routeText = [fromCode, toCode].filter(Boolean).join("→") || "SIN→SFO";

  const departure = resolveDepartureInfo(
    emailData.summary,
    emailData.departure
  );
  const departureDisplay = formatDepartureDateTime(
    departure.date,
    departure.time
  );

  const status = extractStatusLabel(emailData.summary);
  const statusColor = status.toLowerCase().includes("confirm")
    ? "#27c840"
    : "#1f2937";

  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        backgroundColor: "#fbfbfb",
        fontFamily: "SF Pro Rounded, system-ui, sans-serif",
        color: "#000000",
        padding: "40px",
        gap: "10px",
        alignItems: "center",
        justifyContent: "flex-end",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          width: "550px",
          height: "550px",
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
          {routeText}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              fontSize: "48px",
              fontWeight: "600",
              color: "rgba(0,0,0,0.6)",
              lineHeight: "1",
              display: "flex",
              alignItems: "center",
            }}
          >
            {flightNumber || "UA28"}
          </div>
          <div
            style={{
              width: "47px",
              height: "47px",
              borderRadius: "8px",
              backgroundColor: "#000000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "6px",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              width="35"
              height="35"
              style={{ fill: "#ffffff" }}
            >
              <path d="M5.327 3.067c8.654 0 15.695 7.068 15.695 15.754c0 1.762-.298 3.515-.875 5.179H24V0H0v4.003l.019-.007a15.6 15.6 0 0 1 5.308-.929M0 10.534c.975-1.389 1.116-2.983.26-3.761a1.6 1.6 0 0 0-.26-.19zm5.027-5.057c-.863-.99-2.3-1.33-3.969-1.092l-.135.02a8 8 0 0 0-.386.077C.28 4.542.104 4.6 0 4.64v.5a9 9 0 0 1 .505-.37q.5-.106.968-.136C.99 4.91.434 5.283 0 5.627v.385l.015.009s1.224-.969 2.196-1.386q.351.026.672.099A14.6 14.6 0 0 0 .284 6.168c.15.088.285.199.303.213c.019-.012 1.427-.892 2.977-1.42c.21.096.413.216.589.351c-1.688.474-3.31 1.321-3.31 1.321q.137.16.242.344l.029-.011c1.727-.74 3.562-1.118 3.562-1.118q.216.295.352.658s-1.647.188-3.765.868c.093.292.119.512.119.515c0 0 1.997-.447 3.839-.497c.026.296.016.628-.026.969c-1.09-.058-3.69.08-3.791.089c0 0-.01.374-.107.726c0 0 1.899.061 3.626.383a8.4 8.4 0 0 1-.507 1.22c-1.15-.346-2.897-.766-3.357-.871a5.6 5.6 0 0 1-.453.88s2.134.93 2.953 1.386h.002v.001c-.356.532-1.06 1.277-1.06 1.277l-.58-.43l-1.916-1.337L0 11.68v1.765l1.107 1.292c-.364.294-.736.562-1.107.802v1.053l.041-.026a16 16 0 0 0 1.492-1.151c3.819-3.323 5.383-7.773 3.495-9.94m4.701.184C7.917 3.221 5.08 3.57 4.234 3.688c-.929.13-1.631.334-1.631.334c.207.019.49.056.694.097c.15-.036 1.454-.333 2.402-.209h.003c-.697.076-1.647.363-1.746.394h-.002a3.2 3.2 0 0 1 .663.3c.102-.026 1.392-.369 2.623-.393c0 0 .455.202.893.503c-1.59-.006-2.907.3-2.942.308c.186.165.371.364.537.603c1.744-.262 3.248-.148 3.248-.148s.204.25.296.383a5 5 0 0 1 .327.563c-1.779-.208-3.48-.059-3.482-.059q.176.455.24.968c.197-.002 1.704.001 3.623.346q.092.662.02 1.41a26 26 0 0 0-3.622-.65q-.053.646-.242 1.336c.192.045 2.317.552 3.506 1.034a12 12 0 0 1-.707 1.76c-.958-.472-3.307-1.39-3.307-1.39a13 13 0 0 1-.858 1.588s2.014 1.15 2.984 1.786a18 18 0 0 1-1.511 1.875c-.704-.63-2.464-1.994-2.597-2.097a25 25 0 0 1-1.496 1.596l2.112 2.422l-.06.053c-.458.38-.95.736-1.366 1.022c-.361.245-.66.435-.762.501a303 303 0 0 1-1.615-2.596q-.228.168-.458.326v4.539q.373-.179.745-.376a19 19 0 0 0 3.422-2.19a22 22 0 0 0 2.125-1.93a19 19 0 0 0 2.2-2.704c2.329-3.438 2.952-7.023 1.236-9.333m3.701.829a3.5 3.5 0 0 0-.4-.468a5 5 0 0 0-.4-.344c-1.502-1.133-4.268-1.7-4.268-1.7c.264.141.484.285.485.286c.013.004 1.128.283 2.117.767c0 0-.9-.204-1.476-.284c.238.21.465.45.664.703c0 0 1.835.335 2.64.776c0 0 .386.397.701 1.093c-1.257-.51-2.682-.777-2.682-.777c.19.424.325.878.408 1.35c0 0 1.566.383 2.742.948c.102.559.14 1.136.118 1.72a22 22 0 0 0-2.77-1.134a9.3 9.3 0 0 1-.287 1.865s1.898.847 2.75 1.362a13.3 13.3 0 0 1-.77 2.201c-1.299-.844-2.673-1.594-2.673-1.594c-.346.83-1.195 2.187-1.195 2.187c.022.015 1.436.986 2.52 1.847a21 21 0 0 1-1.807 2.346a304 304 0 0 0-2.312-2.068a22 22 0 0 1-2.095 2.12l2.008 2.273c-1.302 1.074-2.601 1.887-2.601 1.887L3.17 21.47s-1.18.897-3.17 1.84V24h6.537c7.297-5.52 9.886-13.415 6.892-17.511M12.967 24c1.704-1.905 3.155-4.147 4.027-6.547c.757-2.082 1.169-4.625.5-6.887a6 6 0 0 0-.155-.45a5.4 5.4 0 0 0-.794-1.415a15.2 15.2 0 0 0-2.749-2.413q.226.288.402.589s1.231.913 1.946 1.84c-.917-.652-1.436-.917-1.503-.95l-.008-.004c.348.859.453 1.57.453 1.57s1.088.568 2.067 1.416c.136.627.192 1.27.183 1.913c-.987-.869-2.13-1.547-2.13-1.547a11.7 11.7 0 0 1-.284 2.204s1.079.683 2.13 1.64c0 0-.302 1.358-.789 2.424a26 26 0 0 0-2.069-1.726s-.5 1.305-1.312 2.616a61 61 0 0 1 1.959 1.789a21.4 21.4 0 0 1-1.943 2.57v.001l-1.807-1.798a24 24 0 0 1-2.392 2.55c.04.046.404.45.553.615zm3.213 0h.902c2.567-3.792 2.696-7.153 2.696-7.797c0-1.216-.204-2.334-.546-3.219c0 0-.532-1.375-1.362-2.6a12 12 0 0 1 .377 1.413c.163.273.9 1.572.999 3.001v.004s-.52-.729-.907-1.19a12 12 0 0 1-.28 2.33s.772.894 1.117 1.47c0 0-.235 1.258-.738 2.462c-.512-.745-1.166-1.468-1.166-1.468a19 19 0 0 1-1.406 2.778s.978 1.144 1.192 1.47c-.287.484-.567.905-.878 1.346m3.27 0c.194-.525.369-1.085.512-1.654a15.2 15.2 0 0 0 .28-5.658c-.069.998-.243 1.873-.243 1.873c.041.132.114.349.147.482v.001a18 18 0 0 1-.575 2.995c-.131-.484-.307-.95-.318-.98h-.001c-.353.94-.881 2.05-1.361 2.941Z" />
            </svg>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            justifyContent: "flex-end",
            height: "358px",
            width: "100%",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: "600",
              color: "#000000",
              lineHeight: "normal",
            }}
          >
            {departureDisplay || "06 OCT 25 21:28"}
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

      <div
        style={{
          width: "550px",
          height: "550px",
          borderRadius: "40px",
          backgroundColor: "#000000",
          position: "relative",
          overflow: "hidden",
          backgroundImage: `url('data:image/svg+xml;base64,${btoa(`
            <svg viewBox="0 0 550 550" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="earth" cx="50%" cy="50%" r="45%">
                  <stop offset="0%" style="stop-color:#1e40af"/>
                  <stop offset="30%" style="stop-color:#3b82f6"/>
                  <stop offset="70%" style="stop-color:#1e3a8a"/>
                  <stop offset="100%" style="stop-color:#0f172a"/>
                </radialGradient>
                <linearGradient id="atmosphere" cx="50%" cy="50%" r="50%">
                  <stop offset="85%" style="stop-color:transparent"/>
                  <stop offset="100%" style="stop-color:#60a5fa;stop-opacity:0.3"/>
                </linearGradient>
              </defs>
              
              <!-- Space background -->
              <rect width="100%" height="100%" fill="#0f172a"/>
              
              <!-- Stars -->
              <circle cx="100" cy="80" r="1" fill="#ffffff" opacity="0.8"/>
              <circle cx="200" cy="60" r="1.5" fill="#ffffff" opacity="0.6"/>
              <circle cx="350" cy="90" r="1" fill="#ffffff" opacity="0.9"/>
              <circle cx="450" cy="70" r="1" fill="#ffffff" opacity="0.7"/>
              <circle cx="480" cy="150" r="1.5" fill="#ffffff" opacity="0.8"/>
              <circle cx="80" cy="200" r="1" fill="#ffffff" opacity="0.6"/>
              <circle cx="520" cy="400" r="1" fill="#ffffff" opacity="0.9"/>
              <circle cx="50" cy="450" r="1.5" fill="#ffffff" opacity="0.7"/>
              <circle cx="400" cy="480" r="1" fill="#ffffff" opacity="0.8"/>
              
              <!-- Earth -->
              <circle cx="275" cy="275" r="200" fill="url(#earth)"/>
              
              <!-- Continents -->
              <g opacity="0.6" fill="#22c55e">
                <!-- Australia -->
                <ellipse cx="320" cy="350" rx="40" ry="25" transform="rotate(-15 320 350)"/>
                <!-- Asia -->
                <ellipse cx="300" cy="220" rx="35" ry="45" transform="rotate(10 300 220)"/>
                <!-- North America (partial) -->
                <ellipse cx="180" cy="200" rx="25" ry="40" transform="rotate(-20 180 200)"/>
              </g>
              
              <!-- Flight path -->
              <g stroke="#60a5fa" stroke-width="3" fill="none" opacity="0.9">
                <path d="M180 280 Q275 220 360 260" stroke-dasharray="5,5"/>
              </g>
              
              <!-- Location markers -->
              <g fill="#60a5fa">
                <circle cx="180" cy="280" r="6"/>
                <circle cx="360" cy="260" r="6"/>
              </g>
              
              <!-- Location labels -->
              <g fill="#ffffff" font-family="SF Pro Rounded, sans-serif" font-size="14" font-weight="600">
                <rect x="140" y="295" width="40" height="20" rx="10" fill="#60a5fa"/>
                <text x="160" y="308" text-anchor="middle">SIN</text>
                
                <rect x="340" y="240" width="40" height="20" rx="10" fill="#60a5fa"/>
                <text x="360" y="253" text-anchor="middle">SFO</text>
              </g>
              
              <!-- Geographic labels -->
              <g fill="#ffffff" font-family="SF Pro Rounded, sans-serif" font-size="12" opacity="0.7">
                <text x="200" y="160" text-anchor="middle">North</text>
                <text x="200" y="175" text-anchor="middle">Pacific</text>
                <text x="200" y="190" text-anchor="middle">Ocean</text>
                
                <text x="280" y="400" text-anchor="middle">AUSTRALIA</text>
                
                <text x="380" y="380" text-anchor="middle">South</text>
                <text x="380" y="395" text-anchor="middle">Pacific</text>
                <text x="380" y="410" text-anchor="middle">Ocean</text>
              </g>
              
              <!-- Maps attribution -->
              <g fill="#ffffff" font-family="SF Pro Rounded, sans-serif" font-size="10" opacity="0.6">
                <text x="30" y="530">Maps</text>
                <text x="70" y="530">Legal</text>
              </g>
              
              <!-- Atmosphere glow -->
              <circle cx="275" cy="275" r="210" fill="url(#atmosphere)" opacity="0.5"/>
            </svg>
          `)}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>
    </div>
  );
}

function normalizeFlightNumber(
  provided?: string,
  subject?: string,
  summary?: string
): string {
  if (provided && provided.trim()) return provided.replace(/\s+/g, "").trim();
  const fromSubject = extractFlightNumber(subject ?? "");
  if (fromSubject) return fromSubject;
  if (summary) {
    const match = summary.match(/([A-Z]{2}\s?\d{2,4})/);
    if (match) return match[1].replace(/\s+/, "");
  }
  return "";
}

function resolveAirportCodes(
  emailData: FlightOGProps["emailData"]
): [string, string] {
  const collected: string[] = [];

  const pushCode = (code?: string) => {
    if (!code) return;
    const formatted = code.toUpperCase();
    if (!collected.includes(formatted)) {
      collected.push(formatted);
    }
  };

  // First try to get from structured data
  pushCode(emailData.departure?.airport);
  pushCode(emailData.arrival?.airport);

  // Then extract from text content with better patterns
  const textSources = [emailData.summary, emailData.subject].filter(Boolean) as string[];
  
  for (const text of textSources) {
    // Look for airport codes in parentheses like "San Francisco (SFO)"
    const parenthesesMatches = text.match(/\(([A-Z]{3})\)/g) || [];
    for (const match of parenthesesMatches) {
      const code = match.replace(/[()]/g, '');
      if (!TIMEZONE_CODES.has(code)) {
        pushCode(code);
      }
    }
    
    // Look for departure/arrival patterns
    const departureMatch = text.match(/Departure:\s*([^(]*\(([A-Z]{3})\)|([A-Z]{3}))/i);
    if (departureMatch) {
      const code = departureMatch[2] || departureMatch[3];
      if (code && !TIMEZONE_CODES.has(code)) {
        pushCode(code);
      }
    }
    
    const arrivalMatch = text.match(/Arrival:\s*([^(]*\(([A-Z]{3})\)|([A-Z]{3}))/i);
    if (arrivalMatch) {
      const code = arrivalMatch[2] || arrivalMatch[3];
      if (code && !TIMEZONE_CODES.has(code)) {
        pushCode(code);
      }
    }
    
    // Generic 3-letter code extraction as fallback
    const matches = text.match(/\b[A-Z]{3}\b/g) || [];
    for (const match of matches) {
      if (!TIMEZONE_CODES.has(match)) {
        pushCode(match);
      }
    }
  }

  // Ensure we have at least the fallback
  if (collected.length === 0) {
    return ["SIN", "SFO"];
  } else if (collected.length === 1) {
    // If we only found one code, try to determine if it's departure or arrival
    // and add a reasonable counterpart
    const singleCode = collected[0];
    if (singleCode === "JFK" || singleCode === "NYC") {
      return ["SFO", "JFK"];
    } else {
      return [singleCode, ""];
    }
  }

  return [collected[0] || "", collected[1] || ""];
}

function resolveDepartureInfo(
  summary: string,
  provided?: { airport?: string; time?: string; date?: string }
) {
  const timeFromSummary = extractDepartureTime(summary);
  const dateFromSummary = extractDepartureDate(summary);

  return {
    date: provided?.date || dateFromSummary,
    time: provided?.time || timeFromSummary,
  };
}

function extractStatusLabel(summary: string): string {
  if (/cancel/i.test(summary)) return "Cancelled";
  if (/delay/i.test(summary)) return "Delayed";
  if (/standby/i.test(summary)) return "Standby";
  if (/confirm/i.test(summary)) return "Confirmed";
  return "Confirmed";
}

function extractFlightNumber(subject: string): string {
  const match = subject.match(/([A-Z]{2})\s?(\d{2,4})/);
  if (!match) return "";
  return `${match[1]}${match[2]}`;
}

function extractDepartureTime(summary: string): string | undefined {
  const timeWithMeridiem = summary.match(/\b(\d{1,2}:\d{2})\s?(AM|PM)\b/i);
  if (timeWithMeridiem) {
    return `${timeWithMeridiem[1]} ${timeWithMeridiem[2].toUpperCase()}`;
  }

  const time24h = summary.match(/\b(\d{2}:\d{2})\b/);
  return time24h ? time24h[1] : undefined;
}

function extractDepartureDate(summary: string): string | undefined {
  const fullDate = summary.match(
    /(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},?\s+\d{4}/i
  );
  if (fullDate) return fullDate[0];

  const monthDay = summary.match(
    /(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\.?\s+\d{1,2}/i
  );
  if (monthDay) return monthDay[0];

  return undefined;
}

function formatDepartureDateTime(dateRaw?: string, timeRaw?: string): string {
  if (!dateRaw && !timeRaw) return "";

  const cleanDate = dateRaw ? removeOrdinalIndicators(dateRaw) : "";
  const cleanTime = timeRaw ? stripTimeZone(timeRaw) : "";

  const combined = `${cleanDate} ${cleanTime}`.trim();
  const parsed = combined
    ? new Date(combined)
    : dateRaw
    ? new Date(cleanDate)
    : null;

  if (parsed && !Number.isNaN(parsed.getTime())) {
    const day = parsed.getDate().toString().padStart(2, "0");
    const monthNames = [
      "JAN",
      "FEB",
      "MAR",
      "APR",
      "MAY",
      "JUN",
      "JUL",
      "AUG",
      "SEP",
      "OCT",
      "NOV",
      "DEC",
    ];
    const month = monthNames[parsed.getMonth()];
    const year = (parsed.getFullYear() % 100).toString().padStart(2, "0");

    if (cleanTime) {
      const hours = parsed.getHours().toString().padStart(2, "0");
      const minutes = parsed.getMinutes().toString().padStart(2, "0");
      return `${day} ${month} ${year} ${hours}:${minutes}`;
    }

    return `${day} ${month} ${year}`;
  }

  const datePart = cleanDate ? cleanDate.toUpperCase() : "";
  const timePart = cleanTime ? cleanTime.toUpperCase() : "";
  return `${datePart} ${timePart}`.trim();
}

function removeOrdinalIndicators(value: string): string {
  return value.replace(/(\d{1,2})(st|nd|rd|th)/gi, "$1");
}

function stripTimeZone(time: string): string {
  const meridiemMatch = time.match(/(AM|PM)/i);
  const sanitized =
    meridiemMatch && meridiemMatch.index !== undefined
      ? `${time
          .slice(0, meridiemMatch.index)
          .trim()} ${meridiemMatch[1].toUpperCase()}`
      : time;
  return sanitized.replace(TIMEZONE_REGEX, "").trim();
}
