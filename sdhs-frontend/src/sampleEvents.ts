import type { PublicEvent } from './api';

// Sample events for the local dev preview only (used when the API has none). Never bundled into the
// production build: App.tsx guards it with import.meta.env.DEV, so no made-up events reach sdhs.in.
export const SAMPLE_EVENTS: PublicEvent[] = [
  { id: 'sample-1', title: 'Blood Donation Camp', description: 'Donate blood and save lives alongside SDHS volunteers.', startDate: '2027-01-17', endDate: '2027-01-17', city: 'Secunderabad', imageUrl: '/photos/02.jpg' },
  { id: 'sample-2', title: 'Free Medical Camp', description: 'Health check-ups and medicines for the community.', startDate: '2027-02-07', endDate: '2027-02-08', city: 'Hyderabad', imageUrl: null },
  { id: 'sample-3', title: 'Tree Plantation Drive', description: 'Plant saplings with volunteers from across SDHS centres.', startDate: '2027-02-21', endDate: '2027-02-21', city: 'Secunderabad', imageUrl: null },
];
