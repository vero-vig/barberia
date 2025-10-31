import { Scissors, Users, Sparkles, MessageCircle, MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import heroImage from "@assets/generated_images/Modern_barber_shop_interior_e4e8f1a2.png";
import transformImage1 from "@assets/generated_images/Before_after_haircut_transformation_031768ba.png";
import confidentManImage from "@assets/generated_images/Confident_man_after_haircut_b522f094.png";
import toolsImage from "@assets/generated_images/Professional_barber_tools_closeup_8a21e7b0.png";
import beardTransform from "@assets/generated_images/Beard_transformation_before_after_018b9fb4.png";
import matureTransform from "@assets/generated_images/Complete_makeover_transformation_mature_man_0b1ecbaa.png";
import marcosPhoto from "@assets/generated_images/Marcos_35_years_headshot_0dea6914.png";
import lucianoPhoto from "@assets/generated_images/Luciano_28_years_headshot_30ec5865.png";
import diegoPhoto from "@assets/generated_images/Diego_42_years_headshot_40e8c2a1.png";

const WHATSAPP_NUMBER = "5491112345678";
const WHATSAPP_MESSAGE = encodeURIComponent("Hola! Me gustaría reservar un turno para un corte y visagismo.");
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

const contactFormSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Ingresá un email válido"),
  telefono: z.string().min(8, "Ingresá un teléfono válido"),
  comentario: z.string().min(10, "El comentario debe tener al menos 10 caracteres"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function Home() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      nombre: "",
      email: "",
      telefono: "",
      comentario: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    // Simulación de envío - en producción conectarías con un backend o servicio de email
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "¡Mensaje enviado!",
      description: "Te contactaremos pronto. Gracias por tu interés.",
    });
    
    form.reset();
    setIsSubmitting(false);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Scissors className="w-6 h-6 text-primary" />
              <span className="font-heading font-bold text-lg">Barber Shop Visagismo</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("servicios")}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-servicios"
              >
                Servicios
              </button>
              <button
                onClick={() => scrollToSection("testimonios")}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-testimonios"
              >
                Testimonios
              </button>
              <button
                onClick={() => scrollToSection("galeria")}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-galeria"
              >
                Galería
              </button>
              <Button asChild size="sm" data-testid="button-nav-reserva">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  Reservar Turno
                </a>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Modern barber shop interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/85 to-background/75"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20 text-center">
          <h1
            className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight"
            data-testid="text-hero-title"
          >
            Transformá tu imagen.
            <br />
            <span className="text-primary">Sentite seguro y auténtico.</span>
          </h1>
          <p
            className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed"
            data-testid="text-hero-subtitle"
          >
            Soy visagista certificado. Te ayudo a potenciar tu mejor versión con un corte de cabello y barba diseñado para vos.
          </p>
          <Button
            asChild
            size="lg"
            className="text-lg px-8 py-6 h-auto"
            data-testid="button-hero-cta"
          >
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              Reservá tu turno ahora
            </a>
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-32 bg-card" id="sobre-mi">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src={confidentManImage}
                alt="Confident man after professional haircut"
                className="rounded-md w-full h-auto shadow-xl"
                data-testid="img-about"
              />
            </div>
            <div>
              <h2
                className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl mb-6"
                data-testid="text-about-title"
              >
                No es solo un corte.
                <br />
                <span className="text-primary">Es una transformación personal.</span>
              </h2>
              <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
                <p data-testid="text-about-p1">
                  Soy barbero y visagista certificado. Mi misión es ayudarte a que te veas y te sientas increíble, con un estilo que encaje con tu rostro, tu personalidad y tu estilo de vida.
                </p>
                <p data-testid="text-about-p2">
                  Trabajo con hombres reales, como vos: profesionales, estudiantes, papás, emprendedores... Todos con algo en común: quieren verse bien y transmitir confianza.
                </p>
                <p data-testid="text-about-p3" className="font-medium text-foreground">
                  Porque cuando te gusta lo que ves en el espejo, todo cambia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-32" id="servicios">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl mb-4"
              data-testid="text-services-title"
            >
              Servicios personalizados para tu mejor versión
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-services-subtitle">
              Cada rostro es único, por eso cada servicio está pensado para resaltar lo mejor de vos
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 hover-elevate" data-testid="card-service-corte">
              <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center mb-4">
                <Scissors className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Corte masculino con visagismo</h3>
              <p className="text-muted-foreground">Adaptado a tu rostro y estilo</p>
            </Card>

            <Card className="p-6 hover-elevate" data-testid="card-service-barba">
              <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Diseño y arreglo de barba</h3>
              <p className="text-muted-foreground">Precisión y forma profesional</p>
            </Card>

            <Card className="p-6 hover-elevate" data-testid="card-service-asesoria">
              <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Asesoría personalizada de imagen</h3>
              <p className="text-muted-foreground">Tips para cuidar tu estilo</p>
            </Card>

            <Card className="p-6 hover-elevate" data-testid="card-service-pack">
              <div className="w-12 h-12 bg-accent/20 rounded-md flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">Pack cambio de look completo</h3>
              <p className="text-muted-foreground">Corte + barba + asesoría</p>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg" data-testid="button-consultar-combos">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                Consultá por combos y promociones
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Tools Image Section */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <img
            src={toolsImage}
            alt="Professional barber tools"
            className="rounded-md w-full h-auto max-h-96 object-cover"
          />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32" id="testimonios">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl mb-4"
              data-testid="text-testimonials-title"
            >
              Lo que dicen mis clientes
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8" data-testid="card-testimonial-marcos">
              <div className="mb-6">
                <MessageCircle className="w-10 h-10 text-primary/50" />
              </div>
              <p className="text-lg mb-6 leading-relaxed">
                "Nunca pensé que un corte de pelo podía hacerme sentir tan seguro en el trabajo. ¡Gracias por tanto detalle!"
              </p>
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={marcosPhoto} alt="Marcos" className="object-cover" />
                  <AvatarFallback>M</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">Marcos</p>
                  <p className="text-sm text-muted-foreground">35 años</p>
                </div>
              </div>
            </Card>

            <Card className="p-8" data-testid="card-testimonial-luciano">
              <div className="mb-6">
                <MessageCircle className="w-10 h-10 text-primary/50" />
              </div>
              <p className="text-lg mb-6 leading-relaxed">
                "Me encantó la experiencia. No es como cualquier barbería, se nota el enfoque profesional."
              </p>
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={lucianoPhoto} alt="Luciano" className="object-cover" />
                  <AvatarFallback>L</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">Luciano</p>
                  <p className="text-sm text-muted-foreground">28 años</p>
                </div>
              </div>
            </Card>

            <Card className="p-8" data-testid="card-testimonial-diego">
              <div className="mb-6">
                <MessageCircle className="w-10 h-10 text-primary/50" />
              </div>
              <p className="text-lg mb-6 leading-relaxed">
                "Salí renovado. Es mucho más que un corte, es autoestima."
              </p>
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={diegoPhoto} alt="Diego" className="object-cover" />
                  <AvatarFallback>D</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">Diego</p>
                  <p className="text-sm text-muted-foreground">42 años</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 md:py-32 bg-card" id="galeria">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl mb-4"
              data-testid="text-gallery-title"
            >
              Mirá los resultados reales
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-gallery-subtitle">
              Antes y después que hablan por sí solos. Cambios sutiles o radicales, pero siempre con el mismo objetivo: que te veas increíble y te sientas aún mejor.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="group relative overflow-hidden rounded-md" data-testid="gallery-item-2">
              <img
                src={beardTransform}
                alt="Beard transformation before and after"
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="group relative overflow-hidden rounded-md" data-testid="gallery-item-3">
              <img
                src={matureTransform}
                alt="Complete makeover transformation"
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 md:py-32 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2
            className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl mb-6"
            data-testid="text-final-cta-title"
          >
            Tu mejor versión empieza con un corte.
          </h2>
          <p className="text-lg mb-10 opacity-90" data-testid="text-final-cta-subtitle">
            No postergues más, reservá ahora tu turno y empezá a verte como querés.
          </p>
          <Button
            asChild
            size="lg"
            className="text-lg px-8 py-6 h-auto bg-accent text-accent-foreground border-accent-border overflow-visible hover-elevate active-elevate-2"
            data-testid="button-final-cta"
          >
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              ¡Reservá tu lugar ahora!
            </a>
          </Button>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-32 bg-card" id="contacto">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl mb-4"
              data-testid="text-contact-title"
            >
              Contacto
            </h2>
            <p className="text-lg text-muted-foreground">
              Visitanos, escribinos o reservá tu turno
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="font-heading font-semibold text-2xl mb-6">
                  Información de contacto
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4" data-testid="contact-address">
                    <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Dirección</h4>
                      <p className="text-muted-foreground">
                        Av. Santa Fe 2845, Piso 3
                        <br />
                        Palermo, CABA
                        <br />
                        Buenos Aires, Argentina
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4" data-testid="contact-phone">
                    <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">WhatsApp</h4>
                      <a
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        +54 9 11 1234-5678
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4" data-testid="contact-email">
                    <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Email</h4>
                      <a
                        href="mailto:contacto@visagismo.com.ar"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        contacto@visagismo.com.ar
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-border">
                <h4 className="font-semibold mb-3">Horarios de atención</h4>
                <div className="space-y-2 text-muted-foreground">
                  <p>Lunes a Viernes: 10:00 - 20:00</p>
                  <p>Sábados: 9:00 - 18:00</p>
                  <p className="text-sm">Domingos cerrado</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="p-8">
                <h3 className="font-heading font-semibold text-2xl mb-6">
                  Envianos un mensaje
                </h3>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="nombre"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nombre completo</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Juan Pérez"
                              data-testid="input-nombre"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="juan@ejemplo.com"
                              data-testid="input-email"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="telefono"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Teléfono</FormLabel>
                          <FormControl>
                            <Input
                              type="tel"
                              placeholder="+54 9 11 1234-5678"
                              data-testid="input-telefono"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="comentario"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Comentario</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Contanos qué servicio te interesa o dejanos tu consulta..."
                              className="min-h-32 resize-none"
                              data-testid="input-comentario"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full"
                      size="lg"
                      disabled={isSubmitting}
                      data-testid="button-enviar-mensaje"
                    >
                      {isSubmitting ? "Enviando..." : "Enviar mensaje"}
                    </Button>
                  </form>
                </Form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Scissors className="w-5 h-5 text-primary" />
            <span className="font-heading font-bold">Barber Shop Visagismo</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Transformando imágenes, elevando autoestimas
          </p>
        </div>
      </footer>
    </div>
  );
}
