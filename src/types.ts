/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PortfolioCategory =
  | "Portraits"
  | "Weddings"
  | "Headshots"
  | "Events"
  | "Commercials"
  | "Graduation";

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  client: string;
  year: string;
  imageUrl: string;
  description: string;
  details?: string[];
}

export interface ServiceTier {
  id: string;
  title: string;
  category: string;
  priceStarts: string;
  description: string;
  duration: string;
  deliverables: string[];
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  imageUrl: string;
}

export interface BookingSubmission {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  serviceId: string;
  preferredDate: string;
  timeSlot: string;
  location: "studio" | "on-location";
  notes?: string;
  timestamp: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
}
