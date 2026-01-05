'use client';

import { useState } from 'react';
import { QuoteForm } from './quote-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lock } from 'lucide-react';

const CORRECT_PASSWORD = '200516';

export default function QuoteGeneratorPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Senha incorreta. Tente novamente.');
    }
  };

  if (!isAuthenticated) {
    return (
      <section className="py-20 md:py-28">
        <div className="container mx-auto flex justify-center items-center">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit mb-4">
                 <Lock className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Acesso Restrito</CardTitle>
              <CardDescription>
                Esta página é para uso interno. Por favor, insira a senha para continuar.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite a senha"
                  className="text-center"
                />
                {error && <p className="text-sm font-medium text-destructive">{error}</p>}
                <Button type="submit" className="w-full">
                  Acessar
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Gerador de Orçamentos</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80">
            Crie e personalize orçamentos para seus clientes de forma rápida e profissional.
          </p>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
