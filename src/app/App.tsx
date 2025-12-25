import { BookingForm } from "./components/BookingForm";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-green-50">
      {/* Header */}
      <header className="bg-emerald-700 text-white py-6 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
              <span className="text-2xl">🍋</span>
            </div>
            <div>
              <h1 className="text-3xl">Little Lemon</h1>
              <p className="text-emerald-100 text-sm">Mediterranean Restaurant</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative h-64 overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1657593088889-5105c637f2a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBkaW5pbmd8ZW58MXx8fHwxNzY2NTY3NDY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Little Lemon Restaurant Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
          <div className="container mx-auto px-4 pb-8">
            <h2 className="text-white text-4xl mb-2">Book Your Table</h2>
            <p className="text-white/90">Experience authentic Mediterranean cuisine in a warm, inviting atmosphere</p>
          </div>
        </div>
      </div>

      {/* Booking Form Section */}
      <main className="container mx-auto px-4 py-12">
        <BookingForm />
      </main>

      {/* Footer */}
      <footer className="bg-emerald-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-4">
            <p className="mb-2">📍 123 Mediterranean Ave, Chicago, IL 60601</p>
            <p className="mb-2">📞 (312) 555-LEMON</p>
            <p>✉️ hello@littlelemon.com</p>
          </div>
          <div className="pt-4 border-t border-emerald-700">
            <p className="text-emerald-200 text-sm">
              Open Daily: 11:00 AM - 10:00 PM
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
