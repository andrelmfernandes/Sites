'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { techTrendAnalyzer, type TechTrendAnalyzerOutput } from '@/ai/flows/tech-trend-analyzer';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Zap, DollarSign } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  industry: z.string().min(3, { message: 'Por favor, insira uma indústria.' }),
  currentTechnologies: z.string().min(10, { message: 'Por favor, descreva as tecnologias atuais.' }),
  investmentLevel: z.string({ required_error: 'Por favor, selecione um nível de investimento.' }),
});

export function AnalyzerForm() {
  const [result, setResult] = useState<TechTrendAnalyzerOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      industry: '',
      currentTechnologies: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);

    try {
      const analysis = await techTrendAnalyzer(values);
      setResult(analysis);
    } catch (error) {
      console.error('Error analyzing trends:', error);
      toast({
        variant: 'destructive',
        title: 'Ocorreu um erro',
        description: 'Não foi possível analisar as tendências. Por favor, tente novamente.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-12">
      <Card>
        <CardHeader>
          <CardTitle>Forneça os Detalhes para Análise</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="industry"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Indústria</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: Varejo, Saúde, Finanças" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="currentTechnologies"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tecnologias Atuais</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Ex: Usamos um sistema de PDV legado, site de e-commerce em Magento, marketing por e-mail manual." {...field} rows={4}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="investmentLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nível de Investimento Potencial</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione um nível" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Baixo">Baixo</SelectItem>
                        <SelectItem value="Médio">Médio</SelectItem>
                        <SelectItem value="Alto">Alto</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                {isLoading ? 'Analisando...' : 'Analisar Tendências'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {isLoading && (
        <div className="space-y-8">
            <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                    <Zap className="h-6 w-6 text-primary" />
                    <CardTitle>Tendências Previstas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                    <DollarSign className="h-6 w-6 text-accent" />
                    <CardTitle>Áreas de Investimento Potenciais</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </CardContent>
            </Card>
        </div>
      )}

      {result && (
        <div className="space-y-8 animate-fade-in-up">
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <Zap className="h-6 w-6 text-primary" />
              <CardTitle>Tendências Previstas</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground whitespace-pre-wrap">{result.predictedTrends}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <DollarSign className="h-6 w-6 text-accent" />
              <CardTitle>Áreas de Investimento Potenciais</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground whitespace-pre-wrap">{result.investmentAreas}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
