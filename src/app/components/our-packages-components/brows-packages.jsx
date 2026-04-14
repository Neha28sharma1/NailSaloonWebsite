export default function BrowsSection() {
  return (
    <section className="bg-[#fbf3ed] py-10 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">Brows On Repeat</h2>
        <p className="text-lg text-gray-700">
          Flawless brows, all month long. Whether freshly threaded or tinted,
          enjoy perfectly shaped brows whenever you need. Choose from unlimited
          sessions of <strong>Brow Express, Brow Tint</strong>, or{" "}
          <strong>All About Brows</strong> treatments — no price worries, just
          confidence.
        </p>
      </div>

      <div className="mt-12">
        <h3 className="text-2xl font-semibold text-center py-6">
          What’s your commitment level?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Miss Flexible – Monthly Access */}
          <div className="bg-orange-100 p-8 rounded-lg shadow text-center">
            <h4 className="text-xl font-bold mb-4">
              Miss Flexible – Monthly Access
            </h4>

            <p className="text-base text-gray-800 mb-4">
              Access at select Nush Studios: Linnégatan 12 (Stockholm),
              Medborgarplatsen 9 (Stockholm), and Västra Hamngatan 20
              (Gothenburg).
            </p>

            <strong className="block text-lg mt-2">599 SEK/month*</strong>
            <p className="italic text-gray-600 text-sm mt-2">
              *30-day cancellation policy applies.
            </p>
          </div>

          {/* Queen All Year – Annual Access */}
          <div className="bg-orange-200 p-8 rounded-lg shadow text-center">
            <h4 className="text-xl font-bold mb-4">
              Queen All Year – Annual Access
            </h4>

            <p className="text-base text-gray-800 mb-6">
              Commit for a year, save 600 SEK, and enjoy VIP exclusives from
              Nush.
            </p>

            <ul className="list-disc list-inside text-left text-sm text-gray-800 space-y-2 mb-6 max-w-md mx-auto">
              <li>
                <strong>Welcome gift:</strong> 200 SEK digital gift card to
                spend on Nush vegan beauty services.
              </li>
              <li>
                <strong>Special offers:</strong> 10% discount on all items in
                the Nush Shop.
              </li>
              <li>
                <strong>VIP access:</strong> Invitations to private Nush events.
              </li>
              <li>
                <strong>Early releases:</strong> Get access to new product drops
                before anyone else.
              </li>
            </ul>

            <p className="text-base text-gray-800 mb-4">
              Available at Nush Studios: Linnégatan 12, Medborgarplatsen 9,
              Götgatan 44 (Stockholm), and Västra Hamngatan 20 (Gothenburg).
            </p>

            <strong className="block text-lg">549 SEK/month</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
