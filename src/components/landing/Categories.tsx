
const categories = [
  { name: 'Encanador', emoji: '🔧', color: 'from-blue-400 to-blue-600' },
  { name: 'Eletricista', emoji: '⚡', color: 'from-yellow-400 to-orange-500' },
  { name: 'Diarista', emoji: '🧹', color: 'from-pink-400 to-pink-600' },
  { name: 'Pedreiro', emoji: '🏗️', color: 'from-gray-400 to-gray-600' },
  { name: 'Pintor', emoji: '🎨', color: 'from-purple-400 to-purple-600' },
  { name: 'Jardineiro', emoji: '🌱', color: 'from-green-400 to-green-600' },
  { name: 'Chaveiro', emoji: '🔑', color: 'from-amber-400 to-amber-600' },
  { name: 'Marceneiro', emoji: '🪚', color: 'from-orange-400 to-orange-600' },
  { name: 'Técnico de Ar', emoji: '❄️', color: 'from-cyan-400 to-cyan-600' },
  { name: 'Montador', emoji: '🛠️', color: 'from-indigo-400 to-indigo-600' }
];

export default function Categories() {
  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-4">
            Diversas Áreas
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Categorias Populares
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Encontre profissionais em diversas áreas ou cadastre-se na sua especialidade
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-blue-200 shadow-sm hover:shadow-xl transition-all duration-300 text-center hover:-translate-y-2">
                <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <span className="text-3xl">{category.emoji}</span>
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {category.name}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Badge */}
        <div className="text-center mt-12">
          <span className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 rounded-full text-gray-600">
            <span className="text-2xl">✨</span>
            E muito mais categorias disponíveis!
          </span>
        </div>
      </div>
    </section>
  );
}