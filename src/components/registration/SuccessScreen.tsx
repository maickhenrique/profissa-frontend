import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Sparkles, MessageCircle } from 'lucide-react';

interface SuccessScreenProps {
  onClose: () => void;
}

export default function SuccessScreen({ onClose }: SuccessScreenProps) {
  return (
    <div className="text-center p-8">
      {/* Success Animation */}
      <div className="relative w-24 h-24 mx-auto mb-6">
        <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-20" />
        <div className="relative w-full h-full bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30">
          <CheckCircle className="w-12 h-12 text-white" />
        </div>
        <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-yellow-400" />
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Cadastro Realizado com Sucesso! 🎉
      </h2>
      
      <p className="text-gray-600 mb-8 max-w-sm mx-auto">
        Seu perfil já está ativo! Em breve clientes poderão te encontrar pelo WhatsApp.
      </p>

      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 mb-6 border border-blue-100">
        <div className="flex items-center justify-center gap-3 text-blue-700 mb-3">
          <MessageCircle className="w-5 h-5" />
          <span className="font-semibold">Próximos passos</span>
        </div>
        <ul className="text-sm text-gray-600 space-y-2 text-left">
          <li className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-3 h-3 text-green-600" />
            </div>
            Complete seu perfil com fotos do portfólio
          </li>
          <li className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-3 h-3 text-green-600" />
            </div>
            Mantenha seu WhatsApp ativo para receber clientes
          </li>
          <li className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-3 h-3 text-green-600" />
            </div>
            Responda rápido para conquistar mais clientes
          </li>
        </ul>
      </div>

      <Button 
        onClick={onClose}
        className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl text-base font-semibold group"
      >
        Ir para o Início
        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </Button>
    </div>
  );
}