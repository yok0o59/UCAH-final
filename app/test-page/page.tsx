// Page de test simple pour vérifier que le routage fonctionne
export default function TestPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Page de Test - Routage OK</h1>
        <p className="text-gray-600 mb-6">Si vous voyez cette page, le routage Next.js fonctionne correctement.</p>
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          ✅ Le système de routage Next.js est opérationnel
        </div>
        <div className="mt-6">
          <a href="/" className="text-blue-600 hover:text-blue-800 underline">
            ← Retour à l'accueil
          </a>
        </div>
      </div>
    </div>
  )
}
