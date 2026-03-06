import heroImage from "../assets/images/building.jpg"

export default function Home() {
  return (
    <div>

      {/* HERO */}

      <section
        className="relative bg-cover bg-center h-[520px] flex items-center justify-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative text-center text-white max-w-3xl px-6">

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Secure Storage in Belgrade, Montana
          </h1>

          <p className="text-lg mb-8 text-gray-200">
            Clean, safe, and convenient storage units with easy access.
          </p>

          <div className="flex justify-center gap-4">

            <a
              href="/pricing"
              className="bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition"
            >
              View Pricing
            </a>

            <a
              href="/pay"
              className="bg-blue-700 px-6 py-3 rounded-xl font-semibold shadow-md hover:bg-blue-800 hover:shadow-lg transition"
            >
              Pay Bill
            </a>

          </div>

        </div>

      </section>


      {/* CREDIBILITY */}

      <section className="py-16 bg-white">

        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-3 gap-8 text-center">

            <div className="p-8 bg-white border border-gray-500 rounded-xl shadow-md hover:shadow-lg transition">

              <div className="text-3xl mb-4">🔒</div>

              <h3 className="text-xl font-semibold mb-2">
                Secure Facility
              </h3>

              <p className="text-gray-600">
                Well maintained storage units designed to protect your belongings.
              </p>

            </div>


            <div className="p-8 bg-white border border-gray-500 rounded-xl shadow-md hover:shadow-lg transition">

              <div className="text-3xl mb-4">🚪</div>

              <h3 className="text-xl font-semibold mb-2">
                Easy Access
              </h3>

              <p className="text-gray-600">
                Convenient access to your storage unit whenever you need it.
              </p>

            </div>


            <div className="p-8 bg-white border border-gray-500 rounded-xl shadow-md hover:shadow-lg transition">

              <div className="text-3xl mb-4">📍</div>

              <h3 className="text-xl font-semibold mb-2">
                Belgrade Location
              </h3>

              <p className="text-gray-600">
                Located right in Belgrade with quick access from surrounding areas.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* UNIT TYPES */}

      <section className="bg-gray-50 py-16">

        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center mb-12">
            Available Storage Units
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-white p-8 rounded-xl border border-gray-500 shadow-md hover:shadow-lg transition text-center">

              <h3 className="font-semibold text-lg mb-2">
                Small Units
              </h3>

              <p className="text-gray-600 mb-4">
                Perfect for boxes or small furniture.
              </p>

              <p className="font-semibold text-blue-700">
                $75 / month
              </p>

            </div>


            <div className="bg-white p-8 rounded-xl border border-gray-500 shadow-md hover:shadow-lg transition text-center">

              <h3 className="font-semibold text-lg mb-2">
                Medium Units
              </h3>

              <p className="text-gray-600 mb-4">
                Great for apartment storage.
              </p>

              <p className="font-semibold text-blue-700">
                $110 / month
              </p>

            </div>


            <div className="bg-white p-8 rounded-xl border border-gray-500 shadow-md hover:shadow-lg transition text-center">

              <h3 className="font-semibold text-lg mb-2">
                Large Units
              </h3>

              <p className="text-gray-600 mb-4">
                Ideal for household items.
              </p>

              <p className="font-semibold text-blue-700">
                $150 / month
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* CALL TO ACTION */}

      <section className="bg-blue-700 text-white py-16">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-3xl font-bold mb-6">
            Need Storage Today?
          </h2>

          <p className="mb-8 text-blue-100">
            Contact us to check availability or reserve your storage unit.
          </p>

          <a
            href="/pricing"
            className="bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition"
          >
            See Unit Pricing
          </a>

        </div>

      </section>


      {/* LOCATION */}

      <section className="bg-gray-100 py-16">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center mb-10">
            Our Location
          </h2>

          <div className="rounded-xl overflow-hidden border border-gray-500 shadow-md">

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5973.295338123931!2d-111.19542128646408!3d45.75772897095975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5345481ea987ab1f%3A0x2e8138decbb12e60!2sCars%20%26%20Toys%20Self%20Storage!5e1!3m2!1sen!2sus!4v1772814134486!5m2!1sen!2sus"
              className="w-full h-[450px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>

          </div>

        </div>

      </section>


      {/* CONTACT */}

      <section className="py-16 bg-white">

        <div className="max-w-4xl mx-auto text-center px-8 py-10 border border-gray-500 rounded-xl shadow-md">

          <h2 className="text-3xl font-bold mb-6">
            Contact CTS Storage
          </h2>

          <p className="text-gray-600 mb-8">
            Call or email us to check availability or reserve your storage unit.
          </p>

          <div className="space-y-4 text-lg">

            <p>📍 Belgrade, Montana</p>

            <p>📞 (406) 924-6286</p>

            <p>✉ ctsstorage@gmail.com</p>

          </div>

          <div className="mt-8">

            <a
              href="/pricing"
              className="bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:bg-blue-800 hover:shadow-lg transition"
            >
              View Storage Pricing
            </a>

          </div>

        </div>

      </section>

    </div>
  )
}