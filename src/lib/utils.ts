import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateProfileCompletion(userProfile: any): number {
  if (!userProfile) return 0;

  const requiredFields = [
    'username',
    'name',
    'age',
    'gender',
    'country',
    'location',
    'pincode',
    'occupation',
    'categories'
  ];

  let completedFields = 0;

  requiredFields.forEach(field => {
    const value = userProfile[field];
    if (Array.isArray(value)) {
      if (value.length > 0) completedFields++;
    } else if (value) {
      completedFields++;
    }
  });
  
  const completionPercentage = Math.round((completedFields / requiredFields.length) * 100);
  return completionPercentage;
}

    