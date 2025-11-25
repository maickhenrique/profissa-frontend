
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Star, TrendingUp } from 'lucide-react';

const stats = [
    { icon: Users, value: '5.000+', label: 'Profissionais' },
    { icon: Star, value: '4.9', label: 'Avaliação média' },
    { icon: TrendingUp, value: '150%', label: 'Aumento de renda' }
];

interface CTASectionProps {
    onOpenModal: () => void;
}

export default function CTASection({ onOpenModal }: CTASectionProps) {
    return (
        <section className="relative py-20 md:py-32 overflow-hidden">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800">
                <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-500/30 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    {/* Stats */}
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-12">
                        {stats.map((stat, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                                    <stat.icon className="w-6 h-6 text-white" />
                                </div>
                                <div className="text-left">
                                    <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
                                    <div className="text-white/70 text-sm">{stat.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Content */}
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 max-w-3xl mx-auto">
                        Pronto para Crescer Seu Negócio?
                    </h2>
                    <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                        Junte-se a milhares de profissionais que já estão ganhando mais com o Chama o Profissa
                    </p>

                    {/* CTA Button */}
                    <Button
                        size="lg"
                        onClick={onOpenModal}
                        className="w-[320px] h-14 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-lg px-6 rounded-full shadow-xl shadow-orange-500/30 group"
                    >
                        <span className="flex items-center justify-center gap-2">
                            Cadastrar Agora - É Grátis
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Button>

                    <p className="mt-6 text-white/60 text-sm">
                        Sem cartão de crédito • Comece em minutos
                    </p>
                </div>
            </div>
        </section>
    );
}