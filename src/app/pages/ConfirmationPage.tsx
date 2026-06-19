import { Link } from 'react-router';
import { CheckCircle2, Package } from 'lucide-react';

export function ConfirmationPage() {
  const orderItems = [
    {
      id: 1,
      name: 'Cyna SOC Premium',
      quantity: 1,
      price: 1299,
    },
    {
      id: 2,
      name: 'Cyna EDR Enterprise',
      quantity: 2,
      price: 899,
    },
    {
      id: 3,
      name: 'Cyna XDR Suite',
      quantity: 1,
      price: 1799,
    },
  ];

  const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0A1628] py-12">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#10B981]/20 border-2 border-[#10B981] rounded-full mb-6">
            <CheckCircle2 className="w-12 h-12 text-[#10B981]" />
          </div>
          <h1 className="text-4xl font-bold text-[#10B981] mb-3">Commande confirmée !</h1>
          <p className="text-xl text-gray-300 mb-2">Merci pour votre confiance</p>
          <div className="inline-block bg-white/5 border border-white/10 rounded-lg px-6 py-3">
            <span className="text-gray-400">Numéro de commande : </span>
            <span className="text-[#00B4D8] font-semibold">CYN-2026-0042</span>
          </div>
          <p className="text-gray-400 mt-4">Un email de confirmation a été envoyé à votre adresse</p>
        </div>

        {/* Order Summary */}
        <div className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-xl overflow-hidden">
          <div className="bg-gradient-to-r from-white/5 to-transparent p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <Package className="w-6 h-6 text-[#00B4D8]" />
              <h2 className="text-2xl font-semibold text-white">Récapitulatif de commande</h2>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {orderItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-3 border-b border-white/10 last:border-0">
                <div>
                  <div className="text-white font-medium">{item.name}</div>
                  <div className="text-sm text-gray-400">Quantité : {item.quantity}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-[#00B4D8]">
                    {item.price * item.quantity}€
                  </div>
                  <div className="text-sm text-gray-400">
                    {item.price}€ × {item.quantity}
                  </div>
                </div>
              </div>
            ))}

            <div className="pt-4 flex items-center justify-between">
              <span className="text-xl text-white font-semibold">Total mensuel</span>
              <span className="text-3xl font-bold text-[#00B4D8]">{total}€</span>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/espace-client"
            className="inline-block px-8 py-4 bg-[#00B4D8] text-[#0A1628] font-semibold rounded-lg hover:bg-[#0096B8] transition-colors"
          >
            Accéder à mon espace client
          </Link>
        </div>

        <div className="mt-6 text-center text-gray-400 text-sm">
          <p>Vos services seront activés dans les prochaines minutes.</p>
          <p>Notre équipe support reste à votre disposition 24/7.</p>
        </div>
      </div>
    </div>
  );
}
