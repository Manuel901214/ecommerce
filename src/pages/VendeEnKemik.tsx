import React, { useState } from 'react';
import { Store, TrendingUp, Users, Package, DollarSign, Headphones, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card } from '../components/ui/card';

const VendeEnKemik = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    businessType: '',
    website: '',
    description: '',
  });

  const benefits = [
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Millones de clientes',
      description: 'Accede a nuestra gran base de clientes en toda Guatemala',
      color: 'orange',
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: 'Aumenta tus ventas',
      description: 'Incrementa tus ventas hasta un 300% con nuestra plataforma',
      color: 'green',
    },
    {
      icon: <Package className="h-8 w-8" />,
      title: 'Logística incluida',
      description: 'Nosotros nos encargamos del almacenamiento y envíos',
      color: 'blue',
    },
    {
      icon: <DollarSign className="h-8 w-8" />,
      title: 'Sin comisiones ocultas',
      description: 'Tarifas transparentes y justas para tu negocio',
      color: 'purple',
    },
    {
      icon: <Headphones className="h-8 w-8" />,
      title: 'Soporte dedicado',
      description: 'Equipo de soporte disponible para ayudarte siempre',
      color: 'pink',
    },
    {
      icon: <Store className="h-8 w-8" />,
      title: 'Tu propia tienda',
      description: 'Crea tu tienda personalizada en minutos',
      color: 'indigo',
    },
  ];

  const steps = [
    {
      number: '1',
      title: 'Regístrate',
      description: 'Completa el formulario con tus datos y los de tu negocio',
    },
    {
      number: '2',
      title: 'Sube tus productos',
      description: 'Añade tus productos con fotos, descripciones y precios',
    },
    {
      number: '3',
      title: 'Empieza a vender',
      description: '¡Listo! Tus productos estarán disponibles para miles de clientes',
    },
    {
      number: '4',
      title: 'Recibe tus pagos',
      description: 'Recibe tus ganancias de forma rápida y segura',
    },
  ];

  const testimonials = [
    {
      name: 'María González',
      business: 'Electrónicos GT',
      text: 'Gracias a Kemik mis ventas se triplicaron en sólo 3 meses. La plataforma es fácil de usar y el soporte es excelente.',
      rating: 5,
    },
    {
      name: 'Carlos Morales',
      business: 'Fashion Store',
      text: 'La mejor decisión para mi negocio. La logística es impecable y no tengo que preocuparme por los envíos.',
      rating: 5,
    },
    {
      name: 'Ana López',
      business: 'Belleza Total',
      text: 'Vender en Kemik me permitió llegar a clientes en todo el país. ¡Lo recomiendo totalmente!',
      rating: 5,
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Here you would send the data to your backend
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <Store className="h-24 w-24 mx-auto mb-6" />
            <h1 className="text-6xl font-bold mb-6">Vende en Kemik</h1>
            <p className="text-2xl mb-8">
              Únete a miles de vendedores exitosos y haz crecer tu negocio
            </p>
            <div className="flex items-center justify-center space-x-6 text-lg">
              <div className="flex items-center">
                <CheckCircle className="h-6 w-6 mr-2" />
                <span>Sin costo inicial</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-6 w-6 mr-2" />
                <span>Comisión competitiva</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-6 w-6 mr-2" />
                <span>Soporte 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Stats Section */}
        <section className="mb-16">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">10,000+</div>
              <div className="text-gray-600">Vendedores activos</div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">2M+</div>
              <div className="text-gray-600">Clientes registrados</div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">500K+</div>
              <div className="text-gray-600">Productos vendidos/mes</div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">98%</div>
              <div className="text-gray-600">Satisfacción vendedores</div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            ¿Por qué vender en Kemik?
          </h2>
          <p className="text-xl text-gray-600 mb-12 text-center">
            Te ofrecemos todas las herramientas para hacer crecer tu negocio
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow"
              >
                <div className={`bg-${benefit.color}-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-${benefit.color}-600`}>
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it Works Section */}
        <section className="mb-16 bg-white rounded-lg border border-gray-200 p-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Cómo empezar a vender
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
                {index < steps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute top-8 -right-4 text-gray-300 h-8 w-8" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            Lo que dicen nuestros vendedores
          </h2>
          <p className="text-xl text-gray-600 mb-12 text-center">
            Miles de vendedores confían en nosotros
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.business}</div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Registration Form */}
        <section className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">
              Únete ahora
            </h2>
            <p className="text-gray-600 mb-8 text-center">
              Completa el formulario y nos pondremos en contacto contigo
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Nombre completo *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="tu@email.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Teléfono *</Label>
                  <Input
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="5555-5555"
                  />
                </div>
                <div>
                  <Label htmlFor="businessName">Nombre del negocio *</Label>
                  <Input
                    id="businessName"
                    required
                    value={formData.businessName}
                    onChange={(e) => handleChange('businessName', e.target.value)}
                    placeholder="Mi Negocio S.A."
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="businessType">Tipo de negocio *</Label>
                <Select
                  value={formData.businessType}
                  onValueChange={(value) => handleChange('businessType', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona una categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="electronics">Electrónica</SelectItem>
                    <SelectItem value="fashion">Moda y ropa</SelectItem>
                    <SelectItem value="home">Hogar</SelectItem>
                    <SelectItem value="beauty">Belleza y cuidado personal</SelectItem>
                    <SelectItem value="sports">Deportes</SelectItem>
                    <SelectItem value="food">Alimentos y bebidas</SelectItem>
                    <SelectItem value="other">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="website">Sitio web (opcional)</Label>
                <Input
                  id="website"
                  value={formData.website}
                  onChange={(e) => handleChange('website', e.target.value)}
                  placeholder="www.minegocio.com"
                />
              </div>

              <div>
                <Label htmlFor="description">Cuéntanos sobre tu negocio *</Label>
                <Textarea
                  id="description"
                  required
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="Describe brevemente tu negocio y los productos que vendes..."
                  rows={5}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white text-lg py-6"
              >
                Enviar solicitud
              </Button>
            </form>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Preguntas frecuentes
          </h2>
          <div className="bg-white rounded-lg border border-gray-200 divide-y">
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-2">¿Cuánto cuesta vender en Kemik?</h3>
              <p className="text-gray-600">
                No hay costo inicial. Solo cobramos una comisión por cada venta realizada,
                que varía según la categoría del producto (entre 8% y 15%).
              </p>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-2">¿Cuánto tiempo tarda la aprobación?</h3>
              <p className="text-gray-600">
                Revisamos cada solicitud en un plazo de 24-48 horas. Te contactaremos por
                email con los siguientes pasos.
              </p>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-2">¿Cómo recibo mis pagos?</h3>
              <p className="text-gray-600">
                Los pagos se realizan quincenalmente a tu cuenta bancaria registrada. Puedes
                ver tus ventas y pagos en tiempo real desde tu panel de vendedor.
              </p>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-2">¿Quién se encarga de los envíos?</h3>
              <p className="text-gray-600">
                Puedes elegir entre usar nuestra red de logística o enviar tú mismo los
                productos. Si usas nuestra logística, nosotros nos encargamos de todo.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default VendeEnKemik;