export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  description: string;
  status: 'Active' | 'Prototype' | 'Completed';
  year: string;
  role: string;
  stack: string[];
  highlights: string[];
  challenge: string;
  approach: string;
  outcome: string;
  github?: string;
  live?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: 'prodcontrol-av',
    name: 'ProdControl AV',
    eyebrow: 'Full-stack SaaS',
    summary: 'Network monitoring and operational control for church production environments.',
    description: 'A purpose-built platform for monitoring devices, surfacing production-system health, and simplifying day-to-day operations for technical and nontechnical teams.',
    status: 'Active',
    year: '2026',
    role: 'Founder / Software Engineer',
    stack: ['C#', '.NET', 'React', 'Azure SQL', 'Raspberry Pi', 'Ubiquiti'],
    highlights: [
      'Designed custom UDP layer to communicate with production devices from web UI to embedded agents living on local networks',
      'Built for automation to reduce the need for manual intervention during live productions',
      'Real-time operational dashboard architecture with SMS and iOS notifications for critical alerts',
      'Multi-tenant SaaS architecture with per-church configuration and device management',
      'Leveraging SQL and non-SQL data stores to support speed and flexibility for time-series and relational data',
    ],
    challenge: 'Church production environments often rely on disconnected tools, and device-specific interfaces. The goal was to create one approachable operating surface that is accessible from anywhere to monitor and control production devices while keeping the system simple enough for non-technical users to understand.',
    approach: 'I structured the product around a clear device model and separation between monitoring, alerting, and future control capabilities. The system is designed to work cleanly across production networks while keeping the day-to-day interface calm and understandable.',
    outcome: 'ProdControl AV is in active development and serves as the foundation for a broader suite of production technology tools. Currently in Beta testing with a local church, the system has already been used to monitor and control devices without having to be physically present.',
    featured: true
  },
  {
    slug: 'networked-intercom',
    name: 'Networked Intercom',
    eyebrow: 'Embedded systems',
    summary: 'A low-cost, network-based intercom prototype built for live production teams.',
    description: 'A custom beltpack and host architecture exploring how inexpensive embedded hardware can deliver flexible production communications over an existing managed network.',
    status: 'Prototype',
    year: '2026',
    role: 'System Designer / Engineer',
    stack: ['Raspberry Pi', 'RP2350', 'Audio', 'Networking', '3D Printing'],
    highlights: [
      'Prototype-first hardware strategy',
      'Designed for isolated production VLANs',
      'Custom beltpack enclosure and controls',
      'Roadmap from desktop host to Pi-based appliance'
    ],
    challenge: 'Commercial intercom systems are reliable but can be expensive and rigid. I wanted to test whether a modular software-defined approach could provide practical communications for volunteer-driven production environments.',
    approach: 'The prototype separates the beltpack, transport, host, and management layers so each can evolve independently. Early testing prioritizes proving audio and control workflows before committing to final compute hardware.',
    outcome: 'The project is currently in early planning phases with prototyping to begin Q4 2026. The goal is to demonstrate a practical, low-cost intercom system that can be deployed in live production environments and integrate into the ProdControl ecosystem.',
    featured: false
  },
  {
    slug: 'shared-care-ios',
    name: 'Shared Care Tracker',
    eyebrow: 'iOS + CloudKit',
    summary: 'A collaborative baby-care tracking app with shared records and predictive features.',
    description: 'An iOS application that lets multiple caregivers contribute to shared feeding data while maintaining a simple, low-friction experience.',
    status: 'Completed',
    year: '2025–2026',
    role: 'iOS Engineer',
    stack: ['Swift', 'SwiftUI', 'Core Data', 'CloudKit'],
    highlights: [
      'Private and shared CloudKit stores',
      'Cross-account collaboration model',
      'Real-time synchronized records',
      'Time-series based next-event prediction'
    ],
    challenge: 'My wife and I had our first baby. We had a feeding app but most content was behind a pay wall. So I built one myself! The app needed to make shared data feel immediate and effortless while respecting Apple account boundaries and CloudKit sharing behavior.',
    approach: 'I designed the data model around Core Data with CloudKit synchronization, then added explicit shared-store workflows and lightweight prediction based on recent event timing patterns.',
    outcome: 'The application demonstrates mobile product design, cloud synchronization, collaborative data modeling, and practical predictive logic.',
    featured: false
  },
  {
    slug: 'sprinkler-controller',
    name: 'Sprinkler Controller',
    eyebrow: 'Custom sprinkler system with iOS app',
    summary: 'A sprinkler controller for up to 5 zones with a companion iOS app for scheduling and monitoring.',
    description: 'A custom sprinkler controller that allows users to schedule watering for up to 5 zones and monitor system status from an iOS app.',
    status: 'Active',
    year: '2026',
    role: 'Hardware / Software Engineer',
    stack: ['Raspberry Pi', 'Python', 'Sensors', 'Time-series Data', 'SwiftUI', 'Firebase'],
    highlights: [
      'Custom sprinkler controller running off a raspberry pi with GPIO control for up to 5 zones',
      'Companion iOS app for schedulding, monitoring, manual control, notifications, and zone configuration.',
      'First iOS application to be fully published on the Apple App Store!'
    ],
    challenge: 'Many sprinkler controllers are either expensive or lack flexibility. I wanted to build a system that could be easily monitored and controlled from a mobile device while also being extensible for future sensor integration (i.e. soil moisture, rain detection, etc.).',
    approach: 'Design a simple device that can toggle relays for each zone and report status back to a realtime db for mobile user interaction.',
    outcome: 'V1 of this projuct is fully feature complete and is currently being used to water my personal lawn as well as some friends. The iOS app is fully functional and available on the Apple App Store. Custom PCB design is in process with an estimated completion date of summer of 2027.',
    featured: true
  }
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
