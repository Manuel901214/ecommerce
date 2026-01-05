import React, { useState } from 'react';
import { Gift, Heart, Star, ShoppingBag, CreditCard, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const GiftCard = () => {
  const [amount, setAmount] = useState('500');
  const [customAmount, setCustomAmount] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [message, setMessage] = useState('');
  const [design, setDesign] = useState('birthday');

  const predefinedAmounts = ['100', '250', '500', '1000', '2000', 'custom'];

  const giftDesigns = [
    { id: 'birthday', name: 'Cumpleaños', emoji: '🎂', gradient: 'from-pink-500 to-purple-500' },
    { id: 'christmas', name: 'Navidad', emoji: '🎄', gradient: 'from-green-500 to-red-500' },
    { id: 'love', name: 'Amor', emoji: '❤️', gradient: 'from-red-500 to-pink-500' },
    { id: 'congratulations', name: 'Felicitaciones', emoji: '🎉', gradient: 'from-yellow-500 to-orange-500' },
    { id: 'thanks', name: 'Agradecimiento', emoji: '🙏', gradient: 'from-blue-500 to-cyan-500' },
    { id: 'general', name: 'General', emoji: '🎁', gradient: 'from-purple-500 to-blue-500' },
  ];

  const benefits = [
    {
      icon: <ShoppingBag className="h-6 w-6" />,
      title: 'Sin fecha de vencimiento',
      description: 'Pueden usarse cuando quieran',
    },
    {
      icon: <CreditCard className="h-6 w-6" />,
      title: 'Fácil de usar',
      description: 'Aplica en cualquier compra en Kemik',
    },
    {
      icon: <Gift className="h-6 w-6" />,
      title: 'Regalo perfecto',
      description: 'Ideal para cualquier ocasión',
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: 'Entrega inmediata',
      description: 'Recíbela por email al instante',
    },
  ];

  const currentAmount = amount === 'custom' ? customAmount : amount;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto text-center">
            <Gift className="h-20 w-20 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-4">Gift Cards Kemik</h1>
            <p className="text-xl">
              El regalo perfecto para cualquier ocasión. ¡Deja que elijan lo que más les guste!
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div>
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Personaliza tu Gift Card
              </h2>

              {/* Amount Selection */}
              <div className="mb-6">
                <Label className="text-lg font-semibold mb-3 block">Monto</Label>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {predefinedAmounts.map((value) => (
                    <button
                      key={value}
                      onClick={() => setAmount(value)}
                      className={`py-3 px-4 rounded-lg border-2 font-semibold transition-all ${
                        amount === value
                          ? 'border-orange-500 bg-orange-50 text-orange-600'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {value === 'custom' ? 'Otro' : `Q${value}`}
                    </button>
                  ))}
                </div>
                {amount === 'custom' && (
                  <Input
                    type="number"
                    placeholder="Ingresa el monto"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="mt-2"
                  />
                )}
              </div>

              {/* Design Selection */}
              <div className="mb-6">
                <Label className="text-lg font-semibold mb-3 block">Diseño</Label>
                <div className="grid grid-cols-3 gap-3">
                  {giftDesigns.map((giftDesign) => (
                    <button
                      key={giftDesign.id}
                      onClick={() => setDesign(giftDesign.id)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        design === giftDesign.id
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-3xl mb-2">{giftDesign.emoji}</div>
                      <div className="text-sm font-medium">{giftDesign.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recipient Info */}
              <div className="mb-6">
                <Label htmlFor="recipient-name" className="text-lg font-semibold mb-3 block">
                  Destinatario
                </Label>
                <Input
                  id="recipient-name"
                  placeholder="Nombre del destinatario"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="mb-3"
                />
                <Input
                  id="recipient-email"
                  type="email"
                  placeholder="Email del destinatario"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                />
              </div>

              {/* Message */}
              <div className="mb-6">
                <Label htmlFor="message" className="text-lg font-semibold mb-3 block">
                  Mensaje personal (opcional)
                </Label>
                <Textarea
                  id="message"
                  placeholder="Escribe un mensaje especial..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                />
              </div>

              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white text-lg py-6">
                Comprar Gift Card - Q{currentAmount || '0'}
              </Button>
            </div>
          </div>

          {/* Preview Section */}
          <div>
            <div className="bg-white rounded-lg border border-gray-200 p-8 mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Vista previa</h3>
              <div
                className={`bg-gradient-to-br ${giftDesigns.find((d) => d.id === design)?.gradient} rounded-xl p-8 text-white shadow-2xl`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="text-4xl">
                    {giftDesigns.find((d) => d.id === design)?.emoji}
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <Gift className="h-6 w-6" />
                  </div>
                </div>
                <div className="mb-8">
                  <div className="text-sm opacity-90 mb-2">KEMIK GIFT CARD</div>
                  <div className="text-4xl font-bold">Q{currentAmount || '0'}</div>
                </div>
                {recipientName && (
                  <div className="mb-4">
                    <div className="text-sm opacity-90">Para:</div>
                    <div className="font-semibold">{recipientName}</div>
                  </div>
                )}
                {message && (
                  <div className="bg-white/20 backdrop-blur-sm p-4 rounded-lg">
                    <div className="text-sm italic">"{message}"</div>
                  </div>
                )}
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Beneficios</h3>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="bg-orange-100 p-2 rounded-lg text-orange-600 flex-shrink-0">
                      {benefit.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{benefit.title}</h4>
                      <p className="text-sm text-gray-600">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* How it works */}
        <section className="mt-12 bg-white rounded-lg border border-gray-200 p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            ¿Cómo funciona?
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="font-semibold mb-2">Elige el monto</h3>
              <p className="text-gray-600 text-sm">
                Selecciona el monto que deseas regalar
              </p>
            </div>
            <div className="text-center">
              <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="font-semibold mb-2">Personaliza</h3>
              <p className="text-gray-600 text-sm">
                Escoge el diseño y agrega un mensaje
              </p>
            </div>
            <div className="text-center">
              <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="font-semibold mb-2">Envía</h3>
              <p className="text-gray-600 text-sm">
                El destinatario la recibe por email
              </p>
            </div>
            <div className="text-center">
              <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="font-semibold mb-2">¡Disfruta!</h3>
              <p className="text-gray-600 text-sm">
                Pueden usarla en cualquier producto
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default GiftCard;