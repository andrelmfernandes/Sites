'use client';

import { useState, useRef } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

import { services, products } from '@/lib/content';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import { Loader2, Download, Trash2, PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const itemSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  price: z.number().min(0, 'O preço deve ser positivo.'),
  quantity: z.coerce.number().int().min(1, 'A quantidade mínima é 1.'),
  type: z.enum(['service', 'product']),
});

const quoteSchema = z.object({
  clientName: z.string().min(1, 'O nome do cliente é obrigatório.'),
  clientCompany: z.string().optional(),
  clientCnpj: z.string().optional(),
  items: z.array(itemSchema).min(1, 'Adicione ao menos um item ao orçamento.'),
  paymentMethod: z.string().optional(),
  notes: z.string().optional(),
  validityDays: z.coerce.number().int().min(1, 'A validade deve ser de ao menos 1 dia.'),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

const allItems = [
  ...services.map(s => ({ ...s, type: 'service' as const, id: s.title })),
  ...products.map(p => ({ ...p, type: 'product' as const, id: p.name })),
];

export function QuoteForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [praytechEmail, setPraytechEmail] = useState('contato@pray-tech.com');
  const [praytechPhone, setPraytechPhone] = useState('(11) 99645-1315');
  const { toast } = useToast();
  const quotePreviewRef = useRef<HTMLDivElement>(null);

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      clientName: '',
      clientCompany: '',
      clientCnpj: '',
      items: [],
      paymentMethod: 'A negociar',
      notes: '',
      validityDays: 15,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'items',
  });

  const watchItems = form.watch('items');
  const totalPrice = watchItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const generatePdf = async () => {
    const quoteElement = quotePreviewRef.current;
    if (!quoteElement) return;
  
    setIsLoading(true);
    
    try {
      const canvas = await html2canvas(quoteElement, {
        scale: 2, // Aumenta a resolução da captura
        useCORS: true,
      });
      const imgData = canvas.toDataURL('image/png');
  
      // A4 em mm é 210 x 297
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const canvasAspectRatio = canvasWidth / canvasHeight;
  
      // Ajustar a imagem para caber na página A4, mantendo a proporção
      const imgWidth = pdfWidth - 20; // margem de 10mm de cada lado
      const imgHeight = imgWidth / canvasAspectRatio;
  
      // Se a altura da imagem for maior que a página, pode precisar de lógica de múltiplas páginas
      // Mas para o caso de "página única", vamos nos concentrar em ajustar.
      if (imgHeight > pdfHeight - 20) {
        // Opcional: avisar o usuário ou tentar escalar para caber
        console.warn("O conteúdo do orçamento é muito longo para uma única página A4 e pode ser cortado.");
      }
      
      const yPosition = 10; // margem superior
  
      pdf.addImage(imgData, 'PNG', 10, yPosition, imgWidth, imgHeight);
  
      pdf.save(`orcamento-praytech-${form.getValues('clientName').replace(/\s/g, '_')}.pdf`);
      
      toast({
          title: 'PDF Gerado com Sucesso!',
          description: 'O download do seu orçamento foi iniciado.',
      });
  
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
      toast({
        variant: 'destructive',
        title: 'Erro ao gerar PDF',
        description: 'Ocorreu um problema ao tentar gerar o arquivo. Tente novamente.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  function handleAddItem() {
    append({ id: '', name: 'Novo Item', description: '', price: 0, quantity: 1, type: 'service' });
  }

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Configurar Orçamento</CardTitle>
            <CardDescription>Preencha os detalhes abaixo para criar um novo orçamento.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form className="space-y-6">
                {/* Client Info */}
                <FormField
                  control={form.control}
                  name="clientName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome do Cliente</FormLabel>
                      <FormControl>
                        <Input placeholder="Ex: João da Silva" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="clientCompany"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Empresa do Cliente (Opcional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Ex: Acme Inc." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="clientCnpj"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>CNPJ do Cliente (Opcional)</FormLabel>
                      <FormControl>
                        <Input placeholder="00.000.000/0000-00" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Separator />
                
                {/* Items Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Itens do Orçamento</h3>
                   {fields.map((field, index) => (
                      <Card key={field.id} className="p-4 space-y-3 bg-card">
                         <div className="flex justify-between items-start">
                             <p className="font-semibold">{form.watch(`items.${index}.name`)}</p>
                             <Button variant="ghost" size="icon" onClick={() => remove(index)} className="h-7 w-7 text-muted-foreground hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                             </Button>
                         </div>
                        <FormField
                            control={form.control}
                            name={`items.${index}.name`}
                            render={({ field: formField }) => (
                                <FormItem>
                                <FormLabel>Nome do Item/Serviço</FormLabel>
                                <FormControl>
                                    <Input {...formField} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name={`items.${index}.description`}
                            render={({ field: formField }) => (
                                <FormItem>
                                <FormLabel>Descrição</FormLabel>
                                <FormControl>
                                    <Textarea rows={2} {...formField}/>
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name={`items.${index}.quantity`}
                                render={({ field: formField }) => (
                                    <FormItem>
                                    <FormLabel>Quantidade</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...formField} onChange={e => formField.onChange(parseInt(e.target.value) || 1)}/>
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name={`items.${index}.price`}
                                render={({ field: formField }) => (
                                    <FormItem>
                                    <FormLabel>Preço Unitário (R$)</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...formField} onChange={e => formField.onChange(parseFloat(e.target.value) || 0)}/>
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                      </Card>
                   ))}
                   <Button type="button" variant="outline" className="w-full" onClick={handleAddItem}>
                       <PlusCircle className="mr-2 h-4 w-4" />
                       Adicionar Item Manual
                   </Button>
                </div>
                
                <FormField
                  name="items"
                  control={form.control}
                  render={() => (
                    <FormItem>
                      <div className="mb-4">
                        <FormLabel className="text-base">Adicionar Itens Pré-definidos</FormLabel>
                      </div>
                      <div className="space-y-2">
                        {allItems.map((item) => (
                          <FormField
                            key={item.id}
                            control={form.control}
                            name="items"
                            render={({ field }) => {
                              const isChecked = field.value?.some(v => v.id === item.id);
                              return (
                                <FormItem className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4 hover:bg-accent/50 transition-colors">
                                  <FormControl>
                                    <Checkbox
                                      checked={isChecked}
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? field.onChange([...field.value, { ...item, name: item.type === 'service' ? item.title : item.name, price: 0, quantity: 1 }])
                                          : field.onChange(
                                              field.value?.filter(
                                                (value) => value.id !== item.id
                                              )
                                            )
                                      }}
                                    />
                                  </FormControl>
                                  <div className="space-y-1 leading-none">
                                      <FormLabel className="font-normal">{item.type === 'service' ? item.title : item.name}</FormLabel>
                                      <p className="text-xs text-muted-foreground">{item.description}</p>
                                  </div>
                                </FormItem>
                              )
                            }}
                          />
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Separator />
                
                {/* Notes and Validity */}
                <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Forma de Pagamento</FormLabel>
                        <FormControl>
                            <Input {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Observações Adicionais</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Ex: Prazos de entrega, etc." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="validityDays"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Validade da Proposta (dias)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div>
        <div className="sticky top-24">
            <Card>
                <CardHeader>
                    <CardTitle>Pré-visualização do Orçamento</CardTitle>
                    <CardDescription>É assim que o seu orçamento será exibido no PDF.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div ref={quotePreviewRef} className="bg-white text-black p-8 rounded-lg shadow-none border border-gray-200 relative pb-20">
                        {/* Quote Header */}
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <Image src="/logo.png" alt="PrayTech Logo" width={60} height={60} />
                                <h2 className="font-bold text-2xl mt-2">PrayTech Digital Solutions</h2>
                                <Input 
                                    value={praytechEmail}
                                    onChange={(e) => setPraytechEmail(e.target.value)}
                                    className="text-sm text-gray-600 border-none bg-transparent p-0 h-auto focus-visible:ring-0"
                                />
                                <Input 
                                    value={praytechPhone}
                                    onChange={(e) => setPraytechPhone(e.target.value)}
                                    className="text-sm text-gray-600 border-none bg-transparent p-0 h-auto focus-visible:ring-0"
                                />
                            </div>
                            <div className="text-right">
                                <h1 className="text-4xl font-bold text-gray-800">ORÇAMENTO</h1>
                                <p className="text-sm text-gray-600">Data: {new Date().toLocaleDateString('pt-BR')}</p>
                            </div>
                        </div>

                        {/* Client Info */}
                        <div className="mb-8 p-4 bg-gray-50 rounded-md">
                            <h3 className="font-semibold text-gray-700 mb-2">Para:</h3>
                            <p className="font-bold text-lg">{form.watch('clientName') || 'Nome do Cliente'}</p>
                            {form.watch('clientCompany') && <p className="text-gray-600">{form.watch('clientCompany')}</p>}
                            {form.watch('clientCnpj') && <p className="text-gray-600">CNPJ: {form.watch('clientCnpj')}</p>}
                        </div>

                        {/* Items Table */}
                        <table className="w-full mb-8 text-sm">
                            <thead className="border-b-2 border-gray-300">
                            <tr className="text-left text-gray-600">
                                <th className="py-2 pr-2 font-semibold">Item</th>
                                <th className="py-2 px-2 font-semibold text-center">Qtd.</th>
                                <th className="py-2 px-2 font-semibold text-right">Preço Unit.</th>
                                <th className="py-2 pl-2 font-semibold text-right">Subtotal</th>
                            </tr>
                            </thead>
                            <tbody>
                            {watchItems.length > 0 ? (
                                watchItems.map((item, index) => (
                                <tr key={index} className="border-b border-gray-200">
                                    <td className="py-3 pr-2 font-medium">
                                        {item.name}
                                        <p className="text-xs text-gray-500 font-normal md:hidden">{item.description}</p>
                                    </td>
                                    <td className="py-3 px-2 text-center">{item.quantity}</td>
                                    <td className="py-3 px-2 text-right">R$ {item.price.toFixed(2).replace('.', ',')}</td>
                                    <td className="py-3 pl-2 text-right font-medium">R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</td>
                                </tr>
                                ))
                            ) : (
                                <tr>
                                <td colSpan={4} className="text-center py-8 text-gray-500">Nenhum item adicionado.</td>
                                </tr>
                            )}
                            </tbody>
                        </table>

                        {/* Total */}
                        <div className="flex justify-end mb-8">
                            <div className="text-right">
                                <p className="text-gray-600">Total</p>
                                <p className="text-3xl font-bold">R$ {totalPrice.toFixed(2).replace('.', ',')}</p>
                            </div>
                        </div>
                        
                        <Separator className="my-8" />

                        {/* Conditions */}
                        <div className="text-sm text-gray-600">
                             <div>
                                <h4 className="font-semibold mb-2">Condições:</h4>
                                <p>Forma de Pagamento: {form.watch('paymentMethod')}</p>
                                <p>Validade da proposta: {form.watch('validityDays')} dias.</p>
                             </div>
                             {form.watch('notes') && (
                                <div className="mt-4">
                                    <h4 className="font-semibold mb-2">Observações:</h4>
                                    <p className="whitespace-pre-wrap">{form.watch('notes')}</p>
                                </div>
                            )}
                             <p className="mt-4">Obrigado pela sua confiança!</p>
                        </div>

                         {/* PDF Footer */}
                        <div className="absolute bottom-8 left-8 right-8 text-center text-xs text-gray-500 border-t pt-4 mt-8">
                            <p>PrayTech Digital Solutions - www.pray-tech.com</p>
                            <p>&copy; {new Date().getFullYear()} Todos os direitos reservados.</p>
                        </div>
                    </div>

                    <Button onClick={generatePdf} disabled={isLoading || !form.formState.isValid} className="w-full mt-6">
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
                        {isLoading ? 'Gerando PDF...' : 'Baixar Orçamento em PDF'}
                    </Button>
                    {!form.formState.isValid && watchItems.length === 0 && (
                        <p className="text-sm text-destructive mt-2 text-center">
                            Preencha os dados do cliente e adicione itens para gerar o PDF.
                        </p>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
