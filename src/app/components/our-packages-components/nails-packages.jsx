export default function NailsSection() {
  return (
    <section className="bg-[#fbf3ed] py-10 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">Nails On Repeat</h2>
        <p className="text-lg text-gray-700">
          Beautiful nails, beautiful mindset. Treat yourself every month with
          unlimited manicures and gel polish services—without worrying about the
          price. Choose from:{" "}
          <strong>
            Classic Manicure, Gel Polish Manicure, Gel Polish Manicure + Removal
          </strong>
          , and <strong>Single Nail Fixes</strong>.
        </p>
      </div>

      <div className="mt-12">
        <h3 className="text-2xl font-semibold text-center py-6">
          How would you like to invest?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Miss Flexible – Monthly Access */}
          <div className="bg-orange-100 p-8 rounded-lg shadow text-center">
            <h4 className="text-xl font-bold mb-4">
              Miss Flexible – Monthly Access
            </h4>

            <div className="space-y-6 text-base text-gray-800">
              <div className="text-center">
                <strong>Base</strong>
                <br />
                Available at Nush Studios: Fridhemsgatan 22 (Stockholm),
                Vasagatan 15 (Stockholm), and Centralgatan 8 (Gothenburg).
                <br />
                <strong className="block mt-2">1099 SEK/month*</strong>
              </div>

              <div className="text-center">
                <strong>Plus</strong>
                <br />
                Available at Nush Studios: Fridhemsgatan 22, Vasagatan 15,
                Sturegatan 1 (Stockholm), and Centralgatan 8 (Gothenburg).
                <br />
                <strong className="block mt-2">1149 SEK/month*</strong>
              </div>

              <p className="italic text-gray-600 text-sm">
                *Cancel anytime with 30 days' notice.
              </p>
            </div>
          </div>

          {/* Queen All Year – Annual Access */}
          <div className="bg-orange-200 p-8 rounded-lg shadow text-center">
            <h4 className="text-xl font-bold mb-4">
              Queen All Year – Annual Access
            </h4>

            <p className="text-base text-gray-800 mb-6">
              Join for a year, save 1200 SEK, and unlock exclusive VIP benefits.
            </p>

            <ul className="list-disc list-inside text-left text-sm text-gray-800 space-y-2 mb-6 max-w-md mx-auto">
              <li>
                <strong>Welcome gift:</strong> Digital gift card worth 300 SEK
                to use on Nush beauty services.
              </li>
              <li>
                <strong>Special prices:</strong> 10% off all products at the
                Nush Shop.
              </li>
              <li>
                <strong>VIP invitations:</strong> Access to exclusive Nush
                events.
              </li>
              <li>
                <strong>Early access:</strong> Be first in line for new product
                drops and services.
              </li>
            </ul>

            <div className="space-y-6 text-base text-gray-800">
              <div className="text-center">
                <strong>Base</strong>
                <br />
                Available at Nush Studios: Fridhemsgatan 22 (Stockholm),
                Vasagatan 15 (Stockholm), and Centralgatan 8 (Gothenburg).
                <br />
                <strong className="block mt-2">999 SEK/month</strong>
              </div>

              <div className="text-center">
                <strong>Plus</strong>
                <br />
                Available at Nush Studios: Fridhemsgatan 22, Vasagatan 15,
                Sturegatan 1 (Stockholm), and Centralgatan 8 (Gothenburg).
                <br />
                <strong className="block mt-2">1049 SEK/month</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
