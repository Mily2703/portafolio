'use client';

import { useState } from 'react';
import {
  generateDesignVariations,
  type GenerateDesignVariationsInput,
  type GenerateDesignVariationsOutput,
} from '@/ai/flows/generate-design-variations';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type LayoutGeneratorProps = {
  projects: GenerateDesignVariationsInput['projects'];
};

export function LayoutGenerator({ projects }: LayoutGeneratorProps) {
  const [stylePreferences, setStylePreferences] = useState('');
  const [variations, setVariations] =
    useState<GenerateDesignVariationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setVariations(null);

    try {
      const result = await generateDesignVariations({
        projects,
        stylePreferences,
      });
      setVariations(result);
    } catch (err) {
      console.error(err);
      toast({
        title: 'Error',
        description: 'Failed to generate design variations. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full flex-col">
      <div className="border-b p-6">
        <h2 className="font-headline flex items-center gap-2 text-2xl font-semibold">
          <Wand2 className="h-6 w-6" />
          Dynamic Layout Tool
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Generate portfolio design ideas using AI based on your projects.
        </p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="stylePreferences"
                className="mb-1 block text-sm font-medium"
              >
                Style Preferences (optional)
              </label>
              <Textarea
                id="stylePreferences"
                value={stylePreferences}
                onChange={(e) => setStylePreferences(e.target.value)}
                placeholder="e.g., minimalist, dark mode, brutalist..."
                className="min-h-[100px]"
                disabled={isLoading}
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Generate Variations
            </Button>
          </form>

          <div className="mt-8 space-y-4">
            {isLoading && (
              <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin" />
                <p>Generating ideas...</p>
              </div>
            )}
            {variations?.designVariations.map((variation, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>Variation {index + 1}</CardTitle>
                  <CardDescription>{variation.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div>
                    <h4 className="font-semibold">Layout:</h4>
                    <p className="text-muted-foreground">
                      {variation.layoutDescription}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold">Style:</h4>
                    <p className="text-muted-foreground">
                      {variation.styleDescription}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
