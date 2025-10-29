
'use client';

import { useState } from 'react';
import { useForm, Controller, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { countries } from '@/lib/countries';
import { Loader2 } from 'lucide-react';
import { getCategories } from '@/lib/mock-data';
import { Checkbox } from '@/components/ui/checkbox';

const onboardingSchema = z.object({
  username: z.string().min(3, { message: 'Username must be at least 3 characters.' }).regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores.'),
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  age: z.coerce.number().min(13, { message: 'You must be at least 13 years old.' }).max(120),
  gender: z.enum(['male', 'female', 'other', 'prefer-not-to-say']),
  country: z.string().min(1, { message: 'Please select a country.' }),
  location: z.string().min(2, { message: 'Location is required.' }),
  pincode: z.string().regex(/^\d{5,6}$/, { message: 'Enter a valid 5 or 6-digit pincode.' }),
  occupation: z.string().min(2, { message: 'Occupation is required.' }),
  categories: z.array(z.string()).min(1, { message: 'Select at least one skill category.' }),
  panCard: z.string().optional(),
}).refine(data => {
    if (data.country === 'IN') {
        return z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/).safeParse(data.panCard).success;
    }
    return true;
}, {
    message: 'Please enter a valid PAN card number.',
    path: ['panCard'],
});


type OnboardingFormValues = z.infer<typeof onboardingSchema>;

export default function OnboardingPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const skillCategories = getCategories();

  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      name: user?.displayName || '',
      country: '',
      gender: 'prefer-not-to-say',
      categories: [],
    }
  });

  const selectedCountry = watch('country');
  
  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);


  const onSubmit: SubmitHandler<OnboardingFormValues> = (data) => {
    if (!userDocRef) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Cannot update profile. Not authenticated.",
        });
        return;
    }
    setIsSubmitting(true);

    const profileData = {
        username: data.username,
        name: data.name,
        age: data.age,
        gender: data.gender,
        country: data.country,
        location: data.location,
        pincode: data.pincode,
        occupation: data.occupation,
        categories: data.categories,
        panCard: data.panCard || '',
        onboardingCompleted: true,
    };

    updateDocumentNonBlocking(userDocRef, profileData);

    toast({
        title: "Profile Updated!",
        description: "Welcome to Skiller! You're all set.",
    });

    router.push('/dashboard');
  };
  
   if (isUserLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="h-16 w-16 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-3xl">
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Complete Your Profile</CardTitle>
          <CardDescription>
            Just a few more details to get you started on your Skiller journey.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input id="username" {...register('username')} placeholder="your_unique_username" />
                    {errors.username && <p className="text-sm text-destructive">{errors.username.message}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" {...register('name')} />
                    {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" {...register('age')} />
                    {errors.age && <p className="text-sm text-destructive">{errors.age.message}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Controller
                        name="gender"
                        control={control}
                        render={({ field }) => (
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger id="gender"><SelectValue placeholder="Select gender" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="male">Male</SelectItem>
                                    <SelectItem value="female">Female</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                    <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                                </SelectContent>
                            </Select>
                        )}
                    />
                    {errors.gender && <p className="text-sm text-destructive">{errors.gender.message}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                     <Controller
                        name="country"
                        control={control}
                        render={({ field }) => (
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger id="country"><SelectValue placeholder="Select your country" /></SelectTrigger>
                                <SelectContent><countries.map((c) => (<SelectItem key={c.code} value={c.code}>{c.name}</SelectItem>))}</SelectContent>
                            </Select>
                        )}
                    />
                    {errors.country && <p className="text-sm text-destructive">{errors.country.message}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="location">City / State</Label>
                    <Input id="location" {...register('location')} />
                    {errors.location && <p className="text-sm text-destructive">{errors.location.message}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="pincode">Pincode</Label>
                    <Input id="pincode" {...register('pincode')} />
                    {errors.pincode && <p className="text-sm text-destructive">{errors.pincode.message}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="occupation">Occupation</Label>
                    <Input id="occupation" {...register('occupation')} placeholder="e.g., Student, Designer" />
                    {errors.occupation && <p className="text-sm text-destructive">{errors.occupation.message}</p>}
                </div>
                {selectedCountry === 'IN' && (
                <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="panCard">PAN Card (Required for cash prizes in India)</Label>
                    <Input id="panCard" {...register('panCard')} placeholder="ABCDE1234F" />
                    {errors.panCard && <p className="text-sm text-destructive">{errors.panCard.message}</p>}
                </div>
                )}
            </div>

            <div className="space-y-4">
                <Label>Your Skills / Interests</Label>
                <Controller
                    name="categories"
                    control={control}
                    render={({ field }) => (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {skillCategories.map((item) => (
                                <div key={item.id} className="flex items-center space-x-2">
                                    <Checkbox
                                        id={item.id}
                                        checked={field.value?.includes(item.name)}
                                        onCheckedChange={(checked) => {
                                            return checked
                                                ? field.onChange([...field.value, item.name])
                                                : field.onChange(field.value?.filter((value) => value !== item.name));
                                        }}
                                    />
                                    <label htmlFor={item.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                        {item.name}
                                    </label>
                                </div>
                            ))}
                        </div>
                    )}
                />
                {errors.categories && <p className="text-sm text-destructive">{errors.categories.message}</p>}
            </div>
            
            <div>
              <Button type="submit" size="lg" className="w-full font-bold" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Save and Continue'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
