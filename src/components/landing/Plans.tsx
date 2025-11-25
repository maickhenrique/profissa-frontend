
import { Button } from "@/components/ui/button";
import { Check, Sparkles, Crown, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: '0',
    description: 'Perfeito para começar',
    icon: Zap,
    color: 'bg-gray-100',
    iconColor: 'text-gray-600',
    features: [
      'Cadastro gratuito',
      'Até 2 categorias',
      '5 fotos no portfólio',
      'Perfil público'
    ],
    buttonText: 'Começar Grátis',
    buttonStyle: 'bg-gray-900 hover:bg-gray-800 text-white'
  },
  {
    name: 'Premium',
    price: '49,90',
    description: 'Para profissionais ativos',
    icon: Sparkles,
    color: 'bg-gradient-to-br from-blue-600 to-indigo-700',
    iconColor: 'text-white',
    popular: true,
    features: [
      'Tudo do Free',
      'Até 5 categorias',
      '20 fotos no portfólio',
      'Selo Premium',
      'Aparece em destaque',
      'Estatísticas avançadas'
    ],
    buttonText: 'Escolher Premium',
    buttonStyle: 'bg-gray-900 hover:bg-gray-800 text-white'
  },
  {
    name: 'Premium Plus',
    price: '99,90',
    description: 'Máxima visibilidade',
    icon: Crown,
    color: 'bg-gradient-to-br from-orange-500 to-amber-600',
    iconColor: 'text-white',
    features: [
      'Tudo do Premium',
      'Até 10 categorias',
      '50 fotos no portfólio',
      'Sempre em 1º lugar',
      'Suporte prioritário',
      'Badge "Profissional Destaque"'
    ],
    buttonText: 'Escolher Premium Plus',
    buttonStyle: 'bg-gray-900 hover:bg-gray-800 text-white'
  }
];

interface PlansProps {
  onOpenModal: () => void;
}

export default function Plans({ onOpenModal }: PlansProps) {
  return (
    <section id="planos" className="py-20 md:py-32 bg-gray-50 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            Planos Flexíveis
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Escolha o Plano Ideal
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comece grátis e faça upgrade quando quiser aumentar sua visibilidade
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-2 ${
                plan.popular ? 'md:-translate-y-4' : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-center py-2 text-sm font-semibold">
                  ⭐ Mais Popular
                </div>
              )}

              <div className={`${plan.color} ${plan.popular ? 'pt-12' : ''} p-8 h-full`}>
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl ${plan.popular || plan.name === 'Premium Plus' ? 'bg-white/20' : 'bg-white'} flex items-center justify-center mb-6`}>
                  <plan.icon className={`w-7 h-7 ${plan.popular || plan.name === 'Premium Plus' ? 'text-white' : plan.iconColor}`} />
                </div>

                {/* Plan Info */}
                <h3 className={`text-2xl font-bold mb-2 ${plan.popular || plan.name === 'Premium Plus' ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.popular || plan.name === 'Premium Plus' ? 'text-white/80' : 'text-gray-600'}`}>
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-8">
                  <span className={`text-5xl font-bold ${plan.popular || plan.name === 'Premium Plus' ? 'text-white' : 'text-gray-900'}`}>
                    R${plan.price}
                  </span>
                  <span className={`${plan.popular || plan.name === 'Premium Plus' ? 'text-white/80' : 'text-gray-500'}`}>
                    /mês
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        plan.popular || plan.name === 'Premium Plus' ? 'bg-white/20' : 'bg-green-100'
                      }`}>
                        <Check className={`w-3 h-3 ${plan.popular || plan.name === 'Premium Plus' ? 'text-white' : 'text-green-600'}`} />
                      </div>
                      <span className={`${plan.popular || plan.name === 'Premium Plus' ? 'text-white/90' : 'text-gray-700'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <Button 
                  onClick={onOpenModal}
                  className={`w-full py-6 rounded-xl font-semibold ${plan.buttonStyle}`}
                >
                  {plan.buttonText}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}