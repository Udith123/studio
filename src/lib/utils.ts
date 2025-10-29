import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { User } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateProfileCompletion(userProfile: Partial<User>): number {
  if (!userProfile) return 0;

  const fields = [
    'name',
    'age',
    'gender',
    'country',
    'location',
    'pincode',
  ];

  let completedFields = 0;
  
  fields.forEach(field => {
    if (userProfile[field as keyof User]) {
      completedFields++;
    }
  });

  let totalFields = fields.length;
  if (userProfile.country === 'IN') {
    totalFields++;
    if (userProfile.panCard) {
      completedFields++;
    }
  }

  if (totalFields === 0) return 0;

  return Math.round((completedFields / totalFields) * 100);
}
