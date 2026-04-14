"use client";

const Contact = () => {
  return (
    <section className="  bg-[#fbf3ed] relative z-10 overflow-hidden py-20 dark:bg-dark lg:py-[120px] p-6 lg:p-14">
      <div className="container">
        <div className="-mx-4 flex flex-wrap lg:justify-between">
          {/* Contact Info Column */}
          <div className="w-full px-4 lg:w-1/2 xl:w-6/12">
            <div className="mb-12 max-w-[570px] lg:mb-0">
              <h2 className="mb-6 text-[32px] font-bold uppercase text-dark dark:text-white sm:text-[40px] lg:text-[36px] xl:text-[40px]">
                GET IN TOUCH WITH US
              </h2>
              <p className="mb-9 text-base leading-relaxed text-body-color dark:text-dark-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eius tempor incididunt ut labore e dolore magna aliqua.
              </p>

              {/* Location */}
              <div className="mb-8 flex w-full max-w-[370px]">
                <div className="mr-6 flex h-[60px] w-[60px] items-center justify-center rounded bg-primary/5 text-primary">
                  📍
                </div>
                <div>
                  <h4 className="mb-1 text-xl font-bold text-dark dark:text-white">
                    Our Location
                  </h4>
                  <p className="text-base text-body-color dark:text-dark-6">
                    99 S.t Jomblo Park Pekanbaru 28292.
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="mb-8 flex w-full max-w-[370px]">
                <div className="mr-6 flex h-[60px] w-[60px] items-center justify-center rounded bg-primary/5 text-primary">
                  📞
                </div>
                <div>
                  <h4 className="mb-1 text-xl font-bold text-dark dark:text-white">
                    Phone Number
                  </h4>
                  <p className="text-base text-body-color dark:text-dark-6">
                    (+46)81 414 257 9980
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="mb-8 flex w-full max-w-[370px]">
                <div className="mr-6 flex h-[60px] w-[60px] items-center justify-center rounded bg-primary/5 text-primary">
                  ✉️
                </div>
                <div>
                  <h4 className="mb-1 text-xl font-bold text-dark dark:text-white">
                    Email Address
                  </h4>
                  <p className="text-base text-body-color dark:text-dark-6">
                    contact@yourdomain.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Column */}
          <div className="w-full px-0 lg:w-1/3 xl:w-5/12 pt-10">
            <div className="h-[400px] w-full overflow-hidden rounded-lg shadow-lg">
              <iframe
                title="Company Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086540924969!2d-122.42067988468108!3d37.77659867975995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809cbae8b3b3%3A0x9466500c3e1bb0f1!2sMarket%20St%2C%20San%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1618328593590!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
