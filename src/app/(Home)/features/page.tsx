import {
  IconCheck,
  IconShieldLock,
  IconSearch,
  IconChevronRight,
  IconQrcode,
  IconLink,
} from "@tabler/icons-react";

export default function Features() {
  return (
    <>
      <section className="py-24 max-h-[calc(100vh-64px)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <div className="mb-10 lg:mb-16 flex flex-col lg:flex-row lg:justify-between items-center gap-6">
            <div className="text-center lg:text-left lg:w-2/4">
              <h2 className="text-4xl font-bold text-base-content leading-[3.25rem]">
                Say Goodbye to Fake Products with Satyachain
              </h2>
            </div>
            <div className="text-center lg:text-left lg:w-2/4">
              <p className="text-lg font-normal text-base-content/50 mb-5">
                Join the Satyachain revolution to authenticate your products
                using blockchain technology and dedicated QR codes. No more
                counterfeit worries.
              </p>
              <a href="/login" className="btn btn-primary btn-outline">
                Get Started <IconChevronRight size={24} />
              </a>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="flex flex-wrap lg:flex-nowrap gap-8 justify-center">
            {/* QR Code Authentication */}
            <div className="group bg-base-300 rounded-2xl p-6 transition-all duration-500 w-full md:w-2/5 xl:w-1/4 hover:bg-primary">
              <div className="bg-base-100 rounded-full flex justify-center items-center mb-5 w-14 h-14">
                <IconQrcode size={30} />
              </div>
              <h4 className="text-xl font-semibold mb-3 group-hover:text-primary-content">
                Product Authentication via QR Code
              </h4>
              <p className="text-sm text-base-content/50 leading-5 group-hover:text-primary-content">
                Scan a unique QR code on every product to instantly verify its
                authenticity through our blockchain system.
              </p>
            </div>

            {/* Blockchain Security */}
            <div className="group bg-base-300 rounded-2xl p-6 transition-all duration-500 w-full md:w-2/5 xl:w-1/4 hover:bg-primary">
              <div className="bg-base-100 rounded-full flex justify-center items-center mb-5 w-14 h-14">
                <IconLink size={30} />
              </div>
              <h4 className="text-xl font-semibold mb-3 group-hover:text-primary-content">
                Powered by Blockchain for Maximum Security
              </h4>
              <p className="text-sm text-base-content/50 leading-5 group-hover:text-primary-content">
                Every product’s authenticity is logged on the blockchain,
                ensuring an immutable and transparent record.
              </p>
            </div>

            {/* Instant Verification */}
            <div className="group bg-base-300 rounded-2xl p-6 transition-all duration-500 w-full md:w-2/5 xl:w-1/4 hover:bg-primary">
              <div className="bg-base-100 rounded-full flex justify-center items-center mb-5 w-14 h-14">
                <IconCheck size={30} />
              </div>
              <h4 className="text-xl font-semibold mb-3 group-hover:text-primary-content">
                Instant Verification on Your Phone
              </h4>
              <p className="text-sm text-base-content/50 leading-5 group-hover:text-primary-content">
                No need for any special equipment—just your phone. Scan the QR
                code, and within seconds, verify the product’s authenticity.
              </p>
            </div>

            {/* Secure Transactions */}
            <div className="group bg-base-300 rounded-2xl p-6 transition-all duration-500 w-full md:w-2/5 xl:w-1/4 hover:bg-primary">
              <div className="bg-base-100 rounded-full flex justify-center items-center mb-5 w-14 h-14">
                <IconShieldLock size={30} />
              </div>
              <h4 className="text-xl font-semibold mb-3 group-hover:text-primary-content">
                Secure Product Data Storage
              </h4>
              <p className="text-sm text-base-content/50 leading-5 group-hover:text-primary-content">
                Blockchain guarantees that product information is safely stored
                and tamper-proof, ensuring data integrity.
              </p>
            </div>

            {/* Easy Tracking */}
            <div className="group bg-base-300 rounded-2xl p-6 transition-all duration-500 w-full md:w-2/5 xl:w-1/4 hover:bg-primary">
              <div className="bg-base-100 rounded-full flex justify-center items-center mb-5 w-14 h-14">
                <IconSearch size={30} />
              </div>
              <h4 className="text-xl font-semibold mb-3 group-hover:text-primary-content">
                Track Products from Manufacturer to Consumer
              </h4>
              <p className="text-sm text-base-content/50 leading-5 group-hover:text-primary-content">
                With blockchain, you can trace the entire product journey,
                ensuring its path is transparent and verifiable.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
