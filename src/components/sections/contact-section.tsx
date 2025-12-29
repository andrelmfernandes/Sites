'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"
import { Loader2 } from "lucide-react"

export function ContactSection() {
    const { toast } = useToast()
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsLoading(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsLoading(false);
        toast({
            title: "Mensagem Enviada!",
            description: "Obrigado por entrar em contato. Retornaremos em breve.",
        });
        (event.target as HTMLFormElement).reset();
    }

  return (
    <section id="contact" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Vamos Conversar</h2>
            <p className="text-lg text-muted-foreground mt-2 mb-6">
              Tem um projeto em mente ou apenas quer dizer olá? Adoraríamos ouvir de você.
            </p>
            <div className="space-y-4 text-muted-foreground">
              <p><strong>Email:</strong> contato@praytech.com</p>
              <p><strong>Telefone:</strong> (11) 98765-4321</p>
              <p><strong>Endereço:</strong> Av. Digital, 123, São Paulo, SP</p>
            </div>
          </div>
          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input type="text" name="name" placeholder="Seu nome" required className="bg-background"/>
              <Input type="email" name="email" placeholder="Seu email" required className="bg-background"/>
              <Textarea name="message" placeholder="Sua mensagem" required className="bg-background"/>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                {isLoading ? 'Enviando...' : 'Enviar Mensagem'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
