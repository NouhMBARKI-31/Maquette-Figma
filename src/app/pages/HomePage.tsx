import { Link } from 'react-router';
import { Shield, Laptop, Globe, ArrowRight, Star } from 'lucide-react';

export function HomePage() {
  const categories = [
    {
      id: 'soc',
      name: 'SOC',
      title: 'Security Operations Center',
      description: 'Surveillance et détection des menaces en temps réel pour votre infrastructure',
      icon: Shield,
      color: '#00B4D8',
    },
    {
      id: 'edr',
      name: 'EDR',
      title: 'Endpoint Detection & Response',
      description: 'Protection avancée des postes de travail et détection comportementale',
      icon: Laptop,
      color: '#8B5CF6',
    },
    {
      id: 'xdr',
      name: 'XDR',
      title: 'Extended Detection & Response',
      description: 'Vision unifiée et corrélation des menaces sur l\'ensemble de votre SI',
      icon: Globe,
      color: '#10B981',
    },
  ];

  const topProducts = [
    {
      id: 1,
      name: 'Cyna SOC Premium',
      category: 'SOC',
      categoryColor: '#00B4D8',
      description: 'Solution SOC complète avec surveillance 24/7 et analyse comportementale avancée',
      price: '1 299',
    },
    {
      id: 2,
      name: 'Cyna EDR Enterprise',
      category: 'EDR',
      categoryColor: '#8B5CF6',
      description: 'Protection endpoint intelligente avec réponse automatisée aux incidents',
      price: '899',
    },
    {
      id: 3,
      name: 'Cyna XDR Suite',
      category: 'XDR',
      categoryColor: '#10B981',
      description: 'Plateforme unifiée de détection et réponse étendue multi-vecteurs',
      price: '1 799',
    },
  ];

  return (
    <div className="bg-[#0A1628]">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00B4D8]/10 via-transparent to-[#8B5CF6]/10" />
        <div className="max-w-7xl mx-auto px-6 py-24 relative">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
              Protégez votre entreprise avec les solutions Cyna
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Découvrez nos solutions SaaS de cybersécurité de nouvelle génération : SOC, EDR et XDR.
              Détection intelligente, réponse automatisée, conformité garantie.
            </p>
            <Link
              to="/catalogue"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#00B4D8] text-[#0A1628] font-semibold rounded-lg hover:bg-[#0096B8] transition-all hover:gap-3"
            >
              Découvrir nos solutions
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.id}
                to={`/catalogue?category=${category.id}`}
                className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-xl p-8 hover:border-white/20 transition-all hover:scale-[1.02]"
              >
                <div
                  className="w-16 h-16 rounded-lg flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${category.color}20`, border: `1px solid ${category.color}40` }}
                >
                  <Icon className="w-8 h-8" style={{ color: category.color }} />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-2">{category.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{category.title}</p>
                <p className="text-gray-300 leading-relaxed">{category.description}</p>
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-5 h-5 text-[#00B4D8]" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Top Products */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-center gap-3 mb-10">
          <Star className="w-6 h-6 text-[#F59E0B] fill-[#F59E0B]" />
          <h2 className="text-3xl font-bold text-white">Top Produits du moment</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topProducts.map((product) => (
            <div
              key={product.id}
              className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition-all"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-white">{product.name}</h3>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      backgroundColor: `${product.categoryColor}20`,
                      color: product.categoryColor,
                      border: `1px solid ${product.categoryColor}40`
                    }}
                  >
                    {product.category}
                  </span>
                </div>
                <p className="text-gray-400 mb-6 leading-relaxed">{product.description}</p>
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-3xl font-bold text-[#00B4D8]">{product.price}€</span>
                    <span className="text-gray-400">/mois</span>
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6">
                <Link
                  to={`/produit/${product.id}`}
                  className="block w-full py-3 bg-[#00B4D8] text-[#0A1628] font-semibold rounded-lg text-center hover:bg-[#0096B8] transition-colors"
                >
                  Ajouter au panier
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
