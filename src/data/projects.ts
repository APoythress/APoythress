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
    outcome: 'ProdControl AV is in active development and serves as the foundation for a broader suite of production technology tools.',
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
    outcome: 'The project now has a defined architecture, phased hardware roadmap, and a path toward integration with the ProdControl AV ecosystem.',
    featured: true
  },
  {
    slug: 'shared-care-ios',
    name: 'Shared Care Tracker',
    eyebrow: 'iOS + CloudKit',
    summary: 'A collaborative baby-care tracking app with shared records and predictive features.',
    description: 'An iOS application that lets multiple caregivers contribute to shared feeding data while maintaining a simple, low-friction experience.',
    status: 'Active',
    year: '2025–2026',
    role: 'iOS Engineer',
    stack: ['Swift', 'SwiftUI', 'Core Data', 'CloudKit'],
    highlights: [
      'Private and shared CloudKit stores',
      'Cross-account collaboration model',
      'Real-time synchronized records',
      'Time-series based next-event prediction'
    ],
    challenge: 'The app needed to make shared data feel immediate and effortless while respecting Apple account boundaries and CloudKit sharing behavior.',
    approach: 'I designed the data model around Core Data with CloudKit synchronization, then added explicit shared-store workflows and lightweight prediction based on recent event timing patterns.',
    outcome: 'The application demonstrates mobile product design, cloud synchronization, collaborative data modeling, and practical predictive logic.',
    featured: true
  },
  {
    slug: 'weather-station',
    name: 'Expandable Weather Station',
    eyebrow: 'IoT platform',
    summary: 'A modular Raspberry Pi weather station designed for future sensor expansion.',
    description: 'A DIY environmental monitoring platform focused on maintainability, local ownership of data, and easy hardware expansion.',
    status: 'Prototype',
    year: '2026',
    role: 'Hardware / Software Engineer',
    stack: ['Raspberry Pi', 'Python', 'Sensors', 'Time-series Data'],
    highlights: [
      'Modular sensor architecture',
      'Local-first data collection',
      'Expandable enclosure and wiring design',
      'Planned dashboard integration'
    ],
    challenge: 'Most consumer weather stations are closed systems. This project explores a maintainable platform where sensing, storage, and visualization can evolve independently.',
    approach: 'The design emphasizes replaceable sensors, simple interfaces, and structured data so the station can grow from basic readings into a broader environmental platform.',
    outcome: 'The architecture provides a practical foundation for future environmental sensing and visualization projects.',
    featured: false
  }
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
