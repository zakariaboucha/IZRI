import Navbar from "../../components/Navbar";


export default function Home() {
  return (
    <div className="bg-gray-50">

  

      {/* HERO SECTION */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6">
        <div className="text-center max-w-3xl">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Votre vision, notre priorité 👓
          </h1>
          <p className="text-lg opacity-90 mb-8">
            Découvrez nos lunettes modernes, verres médicaux et services professionnels.
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-200 transition">
            Prendre Rendez-vous
          </button>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Nos Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-4 text-blue-600">
              Examen de vue
            </h3>
            <p className="text-gray-600">
              Test professionnel pour vérifier votre vision avec précision.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-4 text-blue-600">
              Lunettes modernes
            </h3>
            <p className="text-gray-600">
              Large collection de montures tendances et élégantes.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-4 text-blue-600">
              Lentilles de contact
            </h3>
            <p className="text-gray-600">
              Solutions confortables adaptées à votre style de vie.
            </p>
          </div>
        </div>
      </section>

      {/* PRODUITS */}
      <section className="py-20 bg-white px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Produits populaires
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[1,2,3].map((item) => (
            <div key={item} className="bg-gray-100 rounded-2xl p-6 text-center hover:shadow-xl transition">
              <div className="h-40 bg-gray-300 rounded-xl mb-4"></div>
              <h3 className="font-semibold text-lg mb-2">Monture Premium</h3>
              <p className="text-blue-600 font-bold">1200 MAD</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600 text-white text-center px-6">
        <h2 className="text-3xl font-bold mb-6">
          Besoin d'un examen de vue ?
        </h2>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-200 transition">
          Réserver maintenant
        </button>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 py-8 text-center">
        <p>© 2026 Optique. Tous droits réservés.</p>
      </footer>

    </div>
  );
}
