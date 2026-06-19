import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { Shield, Check, Star } from 'lucide-react';

export function ProductDetailPage() {
  const { id } = useParams();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual'>('monthly');

  const product = {
    id: 1,
    name: 'Cyna SOC Premium',
    category: 'SOC',
    categoryColor: '#00B4D8',
    description: 'Solution SOC complète avec surveillance 24/7, détection des menaces en temps réel et analyse comportementale avancée. Notre plateforme utilise l\'intelligence artificielle pour identifier les anomalies et répondre automatiquement aux incidents de sécurité.',
    features: [
      'Surveillance continue 24/7 par nos analystes SOC',
      'Détection des menaces basée sur l\'IA et le machine learning',
      'Réponse automatisée aux incidents (SOAR)',
      'Rapports de conformité (ISO 27001, RGPD, NIS2)',
    ],
    priceMonthly: '1 299',
    priceAnnual: '1 079',
    badge: 'Populaire',
  };

  const similarProducts = [
    {
      id: 4,
      name: 'Cyna SOC Essentials',
      category: 'SOC',
      categoryColor: '#00B4D8',
      price: '699',
    },
    {
      id: 2,
      name: 'Cyna EDR Enterprise',
      category: 'EDR',
      categoryColor: '#8B5CF6',
      price: '899',
    },
    {
      id: 3,
      name: 'Cyna XDR Suite',
      category: 'XDR',
      categoryColor: '#10B981',
      price: '1 799',
    },
  ];

  const currentPrice = selectedPlan === 'monthly' ? product.priceMonthly : product.priceAnnual;

  return (
    <div className="min-h-screen bg-[#0A1628] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Left - Product Visual */}
          <div className="relative bg-gradient-to-br from-[#00B4D8]/20 via-[#00B4D8]/5 to-transparent border border-white/10 rounded-xl p-12 flex items-center justify-center min-h-[500px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,180,216,0.1),transparent_50%)]" />
            <div className="relative">
              <div className="w-48 h-48 bg-gradient-to-br from-[#00B4D8] to-[#0096B8] rounded-3xl flex items-center justify-center shadow-2xl shadow-[#00B4D8]/30">
                <Shield className="w-24 h-24 text-white" />
              </div>
              <div className="mt-6 text-center">
                <span
                  className="inline-block px-4 py-2 rounded-full text-sm font-semibold"
                  style={{
                    backgroundColor: `${product.categoryColor}20`,
                    color: product.categoryColor,
                    border: `1px solid ${product.categoryColor}40`
                  }}
                >
                  {product.category}
                </span>
              </div>
            </div>
          </div>

          {/* Right - Product Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-4xl font-bold text-white">{product.name}</h1>
              <span className="px-3 py-1 bg-[#8B5CF6]/20 text-[#8B5CF6] border border-[#8B5CF6]/40 rounded-full text-sm font-semibold flex items-center gap-1">
                <Star className="w-4 h-4 fill-[#8B5CF6]" />
                {product.badge}
              </span>
            </div>

            <p className="text-gray-300 leading-relaxed mb-8 text-lg">
              {product.description}
            </p>

            <div className="space-y-3 mb-8">
              {product.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 bg-[#10B981]/20 border border-[#10B981]/40 rounded flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-[#10B981]" />
                  </div>
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            {/* Plan Selector */}
            <div className="mb-6">
              <label className="block text-white font-semibold mb-3">Choisir un plan</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setSelectedPlan('monthly')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedPlan === 'monthly'
                      ? 'border-[#00B4D8] bg-[#00B4D8]/10'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="text-white font-semibold">Mensuel</div>
                  <div className="text-sm text-gray-400">Facturation mensuelle</div>
                </button>
                <button
                  onClick={() => setSelectedPlan('annual')}
                  className={`p-4 rounded-lg border-2 transition-all relative ${
                    selectedPlan === 'annual'
                      ? 'border-[#00B4D8] bg-[#00B4D8]/10'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="absolute -top-2 -right-2 bg-[#10B981] text-white text-xs font-bold px-2 py-1 rounded-full">
                    -17%
                  </div>
                  <div className="text-white font-semibold">Annuel</div>
                  <div className="text-sm text-gray-400">Économisez 17%</div>
                </button>
              </div>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold text-[#00B4D8]">{currentPrice}€</span>
                <span className="text-xl text-gray-400">/mois</span>
              </div>
              {selectedPlan === 'annual' && (
                <p className="text-sm text-gray-400 mt-2">
                  Soit {(parseFloat(product.priceAnnual) * 12).toFixed(0)}€ facturés annuellement
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Link
                to="/panier"
                className="flex-1 py-4 bg-[#00B4D8] text-[#0A1628] font-semibold rounded-lg text-center hover:bg-[#0096B8] transition-colors"
              >
                Ajouter au panier
              </Link>
              <button className="flex-1 py-4 bg-transparent border-2 border-[#00B4D8] text-[#00B4D8] font-semibold rounded-lg hover:bg-[#00B4D8]/10 transition-colors">
                Essai gratuit 14 jours
              </button>
            </div>
          </div>
        </div>

        {/* Similar Products */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Services similaires</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similarProducts.map((similar) => (
              <Link
                key={similar.id}
                to={`/produit/${similar.id}`}
                className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-white">{similar.name}</h3>
                  <span
                    className="px-2 py-1 rounded text-xs font-semibold"
                    style={{
                      backgroundColor: `${similar.categoryColor}20`,
                      color: similar.categoryColor,
                    }}
                  >
                    {similar.category}
                  </span>
                </div>
                <div className="text-2xl font-bold text-[#00B4D8]">
                  {similar.price}€<span className="text-sm text-gray-400">/mois</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
