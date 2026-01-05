import React from 'react';
import { Truck, MapPin, Clock, Package, Shield, CreditCard } from 'lucide-react';
import { Badge } from '../components/ui/badge';

const Envios = () => {
  const deliveryZones = [
    { zone: 'Zona 1 - Ciudad de Guatemala', time: '15 mins - 2 horas', price: 'GRATIS en compras +Q299' },
    { zone: 'Zona 2-10 - Ciudad de Guatemala', time: '2 - 4 horas', price: 'GRATIS en compras +Q299' },
    { zone: 'Municipios cercanos', time: '1 - 2 días', price: 'Q25' },
    { zone: 'Departamentos', time: '2 - 5 días', price: 'Q50 - Q100' },
  ];

  const benefits = [
    {
      icon: <Truck className="h-8 w-8" />,
      title: 'Envío rápido',
      description: 'Entregas en 15 minutos en zonas select as de la ciudad',
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Envío seguro',
      description: 'Todos nuestros envíos están asegurados y rastreables',
    },
    {
      icon: <Package className="h-8 w-8" />,
      title: 'Empaque protegido',
      description: 'Empacamos tus productos con el máximo cuidado',
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: 'Horarios flexibles',
      description: 'Programa tu entrega en el horario que prefieras',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <Truck className="h-20 w-20 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-4">Envíos a toda Guatemala</h1>
            <p className="text-xl">
              Entrega rápida, segura y confiable hasta la puerta de tu casa
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Free Shipping Banner */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl p-8 mb-12 text-center">
          <h2 className="text-3xl font-bold mb-2">¡Envío GRATIS!</h2>
          <p className="text-xl">
            En compras mayores a <span className="font-bold text-2xl">Q299</span> en la ciudad de Guatemala
          </p>
        </div>

        {/* Delivery Zones */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            <MapPin className="inline h-8 w-8 mr-2 text-orange-600" />
            Zonas de entrega
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {deliveryZones.map((zone, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{zone.zone}</h3>
                  <Badge className="bg-green-600 text-white">
                    <Clock className="h-3 w-3 mr-1" />
                    {zone.time}
                  </Badge>
                </div>
                <div className="flex items-center text-orange-600 font-semibold">
                  <CreditCard className="h-4 w-4 mr-2" />
                  {zone.price}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits Grid */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Beneficios de nuestros envíos</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="bg-white rounded-lg border border-gray-200 p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            ¿Cómo funciona?
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="font-semibold mb-2">Realiza tu pedido</h3>
              <p className="text-gray-600 text-sm">
                Selecciona tus productos y completa tu compra
              </p>
            </div>
            <div className="text-center">
              <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="font-semibold mb-2">Empacamos tu pedido</h3>
              <p className="text-gray-600 text-sm">
                Preparamos tu orden con el máximo cuidado
              </p>
            </div>
            <div className="text-center">
              <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="font-semibold mb-2">Enviamos a tu dirección</h3>
              <p className="text-gray-600 text-sm">
                Nuestro repartidor lleva tu pedido hasta tu puerta
              </p>
            </div>
            <div className="text-center">
              <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="font-semibold mb-2">¡Disfruta tu compra!</h3>
              <p className="text-gray-600 text-sm">
                Recibe y disfruta tus productos
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-lg border border-gray-200 p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Preguntas frecuentes</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">
                ¿Cuánto tiempo tarda mi pedido?
              </h3>
              <p className="text-gray-600">
                El tiempo de entrega depende de tu ubicación. En la Ciudad de Guatemala
                puedes recibirlo desde 15 minutos hasta 4 horas. Para otros departamentos,
                el tiempo es de 2 a 5 días hábiles.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">¿Puedo rastrear mi pedido?</h3>
              <p className="text-gray-600">
                Sí, una vez que tu pedido sea despachado recibirás un código de rastreo
                para que puedas seguir tu envío en tiempo real.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">
                ¿Qué hago si no estoy en casa cuando llegue el pedido?
              </h3>
              <p className="text-gray-600">
                Nuestro repartidor intentará contactarte. También puedes coordinar un
                horario de entrega específico o indicar que lo dejen con alguien de
                confianza.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">
                ¿Los envíos están asegurados?
              </h3>
              <p className="text-gray-600">
                Sí, todos nuestros envíos están asegurados. Si tu paquete llega dañado o
                no llega, nos hacemos cargo completamente.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Envios;