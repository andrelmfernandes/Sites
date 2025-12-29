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

        const formData = new FormData(event.currentTarget);
        const name = formData.get("name") as string;
        const email = formData.get("email") as string;
        const message = formData.get("message") as string;

        // Create mailto link
        const subject = encodeURIComponent(`Contato de ${name} pelo site`);
        const body = encodeURIComponent(`${message}\n\nDe: ${name}\nEmail: ${email}`);
        const mailtoUrl = `mailto:contato@pray-tech.com?subject=${subject}&body=${body}`;

        // Open email client
        window.location.href = mailtoUrl;

        setIsLoading(false);
        toast({
            title: "Abrindo seu cliente de e-mail",
            description: "Sua mensagem está pronta para ser enviada.",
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
              <p><strong>Email:</strong> contato@pray-tech.com</p>
              <p><strong>Telefone:</strong> (11) 99645-1315</p>
            </div>
          </div>
          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input type="text" name="name" placeholder="Seu nome" required className="bg-background"/>
              <Input type="email" name="email" placeholder="Seu email" required className="bg-background"/>
              <Textarea name="message" placeholder="Sua mensagem" required className="bg-background"/>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                {isLoading ? 'Aguarde...' : 'Enviar Mensagem'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
