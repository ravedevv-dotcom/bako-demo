/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CarCondition = 'Brand New' | 'Tokunbo (Foreign Used)' | 'Locally Used';

export type CarType = 'SUV' | 'Sedan' | 'Coupe' | 'Truck' | 'Luxury';

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number; // in Naira (NGN)
  mileage?: number; // in km
  transmission: 'Automatic' | 'Manual';
  engine: string;
  fuel: 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric';
  condition: CarCondition;
  type: CarType;
  exteriorColor: string;
  interiorColor: string;
  location: string;
  features: string[];
  image: string;
  images?: string[];
  videoUrl?: string;
  isFeatured: boolean;
  instagramUrl?: string;
  description?: string;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  likes: number;
  comments: number;
  caption: string;
  date: string;
  url: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}
