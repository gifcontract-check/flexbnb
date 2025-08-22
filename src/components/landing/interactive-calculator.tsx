'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';

export function InteractiveCalculator() {
  const [rent, setRent] = useState(1200);
  const [nights, setNights] = useState(20);
  const [dailyRate, setDailyRate] = useState(120);

  const potentialRevenue = nights * dailyRate;
  const potentialProfit = potentialRevenue - rent;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value);
  };

  return (
    <section className="py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-foreground font-headline">
            Estimez Votre Potentiel
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Utilisez notre calculateur pour voir combien vous pourriez gagner chaque mois.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <Label htmlFor="rent" className="text-lg font-medium">Loyer mensuel de l'appartement</Label>
              <div className="flex items-center gap-4 mt-2">
                <Slider
                  id="rent"
                  min={500}
                  max={4000}
                  step={100}
                  value={[rent]}
                  onValueChange={(value) => setRent(value[0])}
                />
                <Input
                    className="w-32 text-lg"
                    value={formatCurrency(rent)}
                    readOnly
                />
              </div>
            </div>
            <div>
              <Label htmlFor="nights" className="text-lg font-medium">Nuits louées par mois</Label>
               <div className="flex items-center gap-4 mt-2">
                <Slider
                  id="nights"
                  min={5}
                  max={30}
                  step={1}
                  value={[nights]}
                  onValueChange={(value) => setNights(value[0])}
                />
                <Input
                    className="w-32 text-lg"
                    value={`${nights} nuits`}
                    readOnly
                />
              </div>
            </div>
            <div>
              <Label htmlFor="dailyRate" className="text-lg font-medium">Tarif par nuit</Label>
               <div className="flex items-center gap-4 mt-2">
                <Slider
                  id="dailyRate"
                  min={50}
                  max={300}
                  step={10}
                  value={[dailyRate]}
                  onValueChange={(value) => setDailyRate(value[0])}
                />
                <Input
                    className="w-32 text-lg"
                    value={formatCurrency(dailyRate)}
                    readOnly
                />
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <Card className="w-full max-w-sm text-center bg-primary text-primary-foreground shadow-2xl">
              <CardHeader>
                <CardTitle className="text-2xl">Bénéfice mensuel potentiel</CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  Basé sur vos estimations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-6xl font-bold tracking-tighter">
                  {formatCurrency(potentialProfit)}
                </p>
              </CardContent>
              <CardFooter className="flex flex-col text-sm text-primary-foreground/80">
                 <p>Revenu de sous-location: {formatCurrency(potentialRevenue)}</p>
                 <p>Loyer: {formatCurrency(rent)}</p>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
