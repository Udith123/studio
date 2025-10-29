
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { countries } from '@/lib/countries';
import { useToast } from '@/hooks/use-toast';

const onboardingSchema = z
  .object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
    country: z.string().nonempty({ message: 'Please select a country.' }),
    location: z.string().min(2, { message: 'Location is required.' }),
    panCard: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.country === 'IN') {
        return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(data.panCard || '');
      }
      return true;
    },
    {
      message: 'Invalid PAN card format.',
      path: ['panCard'],
    }
  );

type OnboardingFormValues = z.infer<typeof onboardingSchema>;

export default function OnboardingPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      name: user?.displayName || '',
      country: '',
      location: '',
      panCard: '',
    },
  });

  const selectedCountry = watch('country');

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const onSubmit = async (data: OnboardingFormValues) => {
    if (!user || !firestore) return;

    try {
      const userRef = doc(firestore, 'users', user.uid);
      await updateDoc(userRef, {
        name: data.name,
        country: data.country,
        location: data.location,
        panCard: data.panCard || '',
        onboardingCompleted: true,
      });

      toast({
        title: 'Profile updated!',
        description: 'Welcome to Skiller!',
      });
      router.push('/dashboard');
    } catch (error) {
      console.error('Error updating user profile:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'Could not update your profile. Please try again.',
      });
    }
  };

  if (isUserLoading || !user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-br from-purple-900 via-background to-blue-900">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Complete Your Profile</CardTitle>
          <CardDescription>
            Just a few more details to get you started.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                {...register('name')}
                placeholder="Your full name"
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>
            
            <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Controller
                    name="country"
                    control={control}
                    render={({ field }) => (
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger id="country">
                        <SelectValue placeholder="Select your country" />
                        </SelectTrigger>
                        <SelectContent>
                        {countries.map((c) => (
                            <SelectItem key={c.code} value={c.code}>
                            {c.name}
                            </SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                    )}
                />
                {errors.country && <p className="text-sm text-destructive">{errors.country.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">City / Location</Label>
              <Input
                id="location"
                {...register('location')}
                placeholder="e.g., Mumbai"
              />
              {errors.location && (
                <p className="text-sm text-destructive">{errors.location.message}</p>
              )}
            </div>

            {selectedCountry === 'IN' && (
              <div className="space-y-2">
                <Label htmlFor="panCard">PAN Card</Label>
                <Input
                  id="panCard"
                  {...register('panCard')}
                  placeholder="Your 10-digit PAN"
                />
                {errors.panCard && (
                  <p className="text-sm text-destructive">{errors.panCard.message}</p>
                )}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Complete Profile'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
