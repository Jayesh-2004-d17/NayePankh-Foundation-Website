/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Internship {
  id: string;
  title: string;
  category: string;
  duration: string;
  type: string;
  perks: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  college: string;
  quote: string;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface StatItem {
  label: string;
  value: string;
  iconName: string;
  description: string;
}

export interface VolunteerData {
  fullName: string;
  email: string;
  phone: string;
  education: string;
  interests: string[];
  availability: string;
  motivation: string;
}

export interface ContactData {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}
