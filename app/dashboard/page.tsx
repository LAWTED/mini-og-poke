'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FlightOG } from '../components/og-cards/flight-og';
import { ActivityOG } from '../components/og-cards/activity-og';

export default function Dashboard() {
  const [selectedCard, setSelectedCard] = useState<string>('flight');
  
  // Editable config state
  const [flightConfig, setFlightConfig] = useState({
    sender: { name: 'United Airlines', email: 'noreply@united.com' },
    subject: 'Flight Confirmation - UA 1234 San Francisco to New York',
    summary: 'Your flight is confirmed! UA 1234 departing SFO at 8:30 AM on March 15, 2024. Gate A12, Seat 12A. Check-in opens 24 hours before departure.',
    importance: 'important' as const,
    emailType: 'notification' as const,
    actionItems: ['Check-in online 24 hours before departure', 'Arrive at airport 2 hours early'],
    hasAttachments: true,
    attachmentCount: 1,
    estimatedReadTime: 2,
    flightNumber: 'UA1234',
    departure: { airport: 'SFO', time: '21:28', date: '2024-10-06' },
    arrival: { airport: 'JFK', time: '05:45', date: '2024-10-07' }
  });

  const [activityConfig, setActivityConfig] = useState({
    sender: { name: 'Julia Sprague', email: 'julia.sprague@berkeley.edu' },
    subject: 'Virtual MIMS Open House Tomorrow - RSVP & Event Details',
    summary: 'We are excited to meet you tomorrow at our Virtual MIMS Open House! Multiple sessions including information sessions, breakout sessions, sample lecture, and diversity presentation.',
    importance: 'important' as const,
    emailType: 'notification' as const,
    actionItems: ['RSVP for the Virtual MIMS Open House', 'Test audio and video connection', 'Join the event tomorrow at 9:00am'],
    hasAttachments: false,
    attachmentCount: 0,
    estimatedReadTime: 2,
    eventDetails: {
      eventName: 'UCB MIMS',
      eventDate: '2024-10-09',
      startTime: '9:00',
      endTime: '11:30',
      timezone: 'PST',
      location: 'Virtual/Zoom',
      rsvpRequired: true
    }
  });

  const cardTypes = [
    { id: 'flight', name: 'Flight Card', icon: '✈️', color: 'bg-blue-600' },
    { id: 'activity', name: 'Activity Card', icon: '🎯', color: 'bg-orange-600' }
  ];

  const getCurrentConfig = () => {
    return selectedCard === 'flight' ? flightConfig : activityConfig;
  };

  const updateConfig = (key: string, value: string | boolean | number) => {
    if (selectedCard === 'flight') {
      setFlightConfig(prev => ({ ...prev, [key]: value }));
    } else {
      setActivityConfig(prev => ({ ...prev, [key]: value }));
    }
  };

  const updateNestedConfig = (parentKey: string, childKey: string, value: string | boolean | number) => {
    if (selectedCard === 'flight') {
      setFlightConfig(prev => {
        const parentObj = prev[parentKey as keyof typeof prev] as Record<string, string | boolean | number>;
        return {
          ...prev,
          [parentKey]: { ...parentObj, [childKey]: value }
        };
      });
    } else {
      setActivityConfig(prev => {
        const parentObj = prev[parentKey as keyof typeof prev] as Record<string, string | boolean | number>;
        return {
          ...prev,
          [parentKey]: { ...parentObj, [childKey]: value }
        };
      });
    }
  };

  const renderOGCard = () => {
    const data = getCurrentConfig();
    const size = { width: 1200, height: 630 };

    switch (selectedCard) {
      case 'flight':
        return <FlightOG emailData={data} size={size} />;
      case 'activity':
        return <ActivityOG emailData={data} size={size} />;
      default:
        return null;
    }
  };

  return (
    <div className="h-screen bg-neutral-950 text-white flex flex-col">
      {/* Header */}
      <header className="bg-neutral-900 border-b border-neutral-800">
        <div className="px-4 lg:px-6 py-4">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <div>
              <h1 className="text-xl lg:text-2xl font-bold text-white">OG Cards Studio</h1>
              <p className="text-neutral-400 text-sm">Design and preview large font email cards</p>
            </div>
            <Link
              href="/"
              className="bg-neutral-800 text-white px-4 py-2 rounded-lg hover:bg-neutral-700 transition-colors border border-neutral-700 text-sm font-medium self-start sm:self-auto"
            >
              ← Back to Main
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden flex-col lg:flex-row">
        {/* Left Panel - Configuration */}
        <div className="w-full lg:w-1/3 bg-neutral-900 border-b lg:border-b-0 lg:border-r border-neutral-800 overflow-y-auto">
          <div className="p-4 lg:p-6">
            {/* Card Type Selector */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-3">Card Type</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {cardTypes.map((card) => (
                  <button
                    key={card.id}
                    onClick={() => setSelectedCard(card.id)}
                    className={`p-4 rounded-lg border transition-all duration-200 text-left ${
                      selectedCard === card.id
                        ? `${card.color} text-white border-transparent shadow-lg`
                        : 'bg-neutral-800 text-neutral-300 border-neutral-700 hover:border-neutral-600 hover:bg-neutral-750'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{card.icon}</div>
                      <div className="font-semibold">{card.name}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Configuration Form */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-white">Configuration</h3>
              
              {/* Sender Info */}
              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-2">Sender Name</label>
                <input
                  type="text"
                  value={getCurrentConfig().sender.name}
                  onChange={(e) => updateNestedConfig('sender', 'name', e.target.value)}
                  className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-neutral-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-2">Sender Email</label>
                <input
                  type="email"
                  value={getCurrentConfig().sender.email}
                  onChange={(e) => updateNestedConfig('sender', 'email', e.target.value)}
                  className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-neutral-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-2">Subject</label>
                <input
                  type="text"
                  value={getCurrentConfig().subject}
                  onChange={(e) => updateConfig('subject', e.target.value)}
                  className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-neutral-400"
                />
              </div>

              {/* Card Specific Fields */}
              {selectedCard === 'flight' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Flight Number</label>
                    <input
                      type="text"
                      value={flightConfig.flightNumber}
                      onChange={(e) => updateConfig('flightNumber', e.target.value)}
                      className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-neutral-400"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-2">Departure Airport</label>
                      <input
                        type="text"
                        value={flightConfig.departure.airport}
                        onChange={(e) => updateNestedConfig('departure', 'airport', e.target.value)}
                        className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-neutral-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-2">Departure Time</label>
                      <input
                        type="text"
                        value={flightConfig.departure.time}
                        onChange={(e) => updateNestedConfig('departure', 'time', e.target.value)}
                        className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-neutral-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-2">Arrival Airport</label>
                      <input
                        type="text"
                        value={flightConfig.arrival.airport}
                        onChange={(e) => updateNestedConfig('arrival', 'airport', e.target.value)}
                        className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-neutral-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-2">Arrival Time</label>
                      <input
                        type="text"
                        value={flightConfig.arrival.time}
                        onChange={(e) => updateNestedConfig('arrival', 'time', e.target.value)}
                        className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-neutral-400"
                      />
                    </div>
                  </div>

                </>
              )}

              {selectedCard === 'activity' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Event Name</label>
                    <input
                      type="text"
                      value={activityConfig.eventDetails.eventName}
                      onChange={(e) => updateNestedConfig('eventDetails', 'eventName', e.target.value)}
                      className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-neutral-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Event Date (YYYY-MM-DD)</label>
                    <input
                      type="date"
                      value={activityConfig.eventDetails.eventDate}
                      onChange={(e) => updateNestedConfig('eventDetails', 'eventDate', e.target.value)}
                      className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-neutral-400"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-2">Start Time</label>
                      <input
                        type="text"
                        value={activityConfig.eventDetails.startTime}
                        onChange={(e) => updateNestedConfig('eventDetails', 'startTime', e.target.value)}
                        placeholder="9:00"
                        className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-neutral-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-300 mb-2">End Time</label>
                      <input
                        type="text"
                        value={activityConfig.eventDetails.endTime}
                        onChange={(e) => updateNestedConfig('eventDetails', 'endTime', e.target.value)}
                        placeholder="11:30"
                        className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-neutral-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Location</label>
                    <input
                      type="text"
                      value={activityConfig.eventDetails.location}
                      onChange={(e) => updateNestedConfig('eventDetails', 'location', e.target.value)}
                      className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-neutral-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">RSVP Required</label>
                    <select
                      value={activityConfig.eventDetails.rsvpRequired ? 'true' : 'false'}
                      onChange={(e) => updateNestedConfig('eventDetails', 'rsvpRequired', e.target.value === 'true')}
                      className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white"
                    >
                      <option value="true">Yes</option>
                      <option value="false">No</option>
                    </select>
                  </div>
                </>
              )}

              {/* Common Fields */}
              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-2">Importance</label>
                <select
                  value={getCurrentConfig().importance}
                  onChange={(e) => updateConfig('importance', e.target.value)}
                  className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white"
                >
                  <option value="urgent">Urgent</option>
                  <option value="important">Important</option>
                  <option value="normal">Normal</option>
                  <option value="low">Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Preview */}
        <div className="flex-1 bg-neutral-800 p-4 lg:p-6 overflow-auto">
          <div className="max-w-none">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-2">
              <h3 className="text-lg lg:text-xl font-semibold text-white">
                Live Preview - {cardTypes.find(c => c.id === selectedCard)?.name}
              </h3>
              <div className="text-sm text-neutral-400">
                Size: 1200×630px
              </div>
            </div>
            
            {/* Preview Container - Responsive scaling */}
            <div className="bg-neutral-900 rounded-lg border border-neutral-700 p-4 lg:p-6">
              <div className="flex justify-center">
                <div 
                  style={{ 
                    width: '1200px', 
                    height: '630px',
                    transform: 'scale(min(calc((100vw - 8rem) / 1200), calc((100vh - 20rem) / 630), 1))',
                    transformOrigin: 'center center'
                  }} 
                  className="border border-neutral-600 rounded-lg overflow-hidden"
                >
                  {renderOGCard()}
                </div>
              </div>
            </div>

            {/* Export Info */}
            <div className="mt-6 bg-neutral-900 border border-neutral-700 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2">Export Information</h4>
              <div className="text-sm text-neutral-400 space-y-1">
                <p>• This card will automatically display when sharing email URLs</p>
                <p>• Perfect size for Twitter, Facebook, LinkedIn, and iMessage</p>
                <p>• Large fonts ensure readability on all devices</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}