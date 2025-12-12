import React from 'react';

export interface Residence {
  id: string;
  type: string;
  price: string;
  area: string;
  floor: number;
  status: 'Available' | 'Booked';
  image: string;
}

export interface Amenity {
  name: string;
  icon: React.ReactNode;
}