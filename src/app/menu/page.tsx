import { getCategories } from "@/lib/actions";
import { Utensils, Info } from "lucide-react";
import Image from "next/image";

export default async function MenuPage() {
  const allCategories = await getCategories();

  return (
    <div className="min-h-screen bg-orange-50 pb-20">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 p-2 rounded-lg text-white">
              <Utensils size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">TastyBites</h1>
          </div>
          <div className="text-sm text-gray-500 font-medium">
            Table #1
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-8 border border-orange-100">
          <h2 className="text-xl font-semibold mb-2">Welcome! 👋</h2>
          <p className="text-gray-600">
            Browse our menu and call a waiter when you're ready to order.
          </p>
        </div>

        {/* Categories & Items */}
        <div className="space-y-12">
          {allCategories.map((category) => (
            <section key={category.id}>
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2 border-b-2 border-orange-200 pb-2">
                {category.name}
                <span className="text-sm font-normal text-gray-400 ml-2">
                  ({category.menuItems.filter(i => i.isAvailable).length} available)
                </span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.menuItems.length === 0 ? (
                  <p className="text-gray-400 italic">No items in this category yet.</p>
                ) : (
                  category.menuItems.map((item) => (
                    <div 
                      key={item.id} 
                      className={`bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 transition-all ${!item.isAvailable ? 'opacity-60 grayscale' : 'hover:shadow-md'}`}
                    >
                      <div className="flex h-full">
                        {item.imageUrl && (
                          <div className="relative w-32 h-full flex-shrink-0">
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="p-4 flex-grow flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start gap-2">
                              <h4 className="font-bold text-gray-800">{item.name}</h4>
                              <span className="font-bold text-orange-600">${item.price}</span>
                            </div>
                            {item.description && (
                              <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                                {item.description}
                              </p>
                            )}
                          </div>
                          {!item.isAvailable && (
                            <div className="mt-2 text-xs font-semibold text-red-500 bg-red-50 px-2 py-1 rounded w-fit">
                              Out of stock for today
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          ))}
        </div>
      </main>

      {/* Footer Info */}
      <footer className="mt-12 py-8 text-center text-gray-400 text-sm">
        <p>© 2024 TastyBites Restaurant. All prices include taxes.</p>
        <p className="mt-2 flex items-center justify-center gap-1">
          <Info size={14} />
          Scan the QR code on your table for the latest menu
        </p>
      </footer>
    </div>
  );
}
