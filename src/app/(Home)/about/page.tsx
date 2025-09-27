export default function About() {
  return (
    <>
      <section className="relative bg-base-200 min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="w-full max-w-7xl px-4 md:px-5 lg:px-5 mx-auto">
          <div className="w-full justify-start items-center gap-12 grid lg:grid-cols-2 grid-cols-1">
            {/* Left Side - Images */}
            <div className="w-full justify-center items-start gap-6 grid sm:grid-cols-2 grid-cols-1 lg:order-first order-last">
              <div className="pt-24 lg:justify-center sm:justify-end justify-start items-start gap-2.5 flex">
                <img
                  className="rounded-xl object-cover shadow-lg"
                  src="https://images.stockcake.com/public/f/6/4/f644399f-c9ba-450d-b4d1-1232d3e69310_large/blockchain-network-visualization-stockcake.jpg"
                  alt="Blockchain network visualization"
                />
              </div>
              <img
                className="sm:ml-0 ml-auto rounded-xl object-cover h-96 shadow-lg"
                src="https://img.freepik.com/free-vector/young-working-woman-use-magnifying-glass-searching-information-folder_1150-51045.jpg?semt=ais_hybrid&w=740&q=80"
                alt="Product verification using QR code"
              />
            </div>

            {/* Right Side - Text */}
            <div className="w-full flex-col justify-center lg:items-start items-center gap-10 inline-flex">
              <div className="w-full flex-col justify-center items-start gap-8 flex">
                <div className="w-full flex-col justify-start lg:items-start items-center gap-3 flex">
                  <h2 className="text-base-content text-4xl font-bold font-manrope leading-normal lg:text-start text-center">
                    Securing Trust with Satya-Chain
                  </h2>
                  <p className="text-base-content/60 text-base font-normal leading-relaxed lg:text-start text-center">
                    Satya-Chain is a blockchain-powered product authentication
                    platform designed to eliminate counterfeit goods. We connect{" "}
                    <strong>users</strong>,<strong>companies</strong>, and{" "}
                    <strong>delivery agencies</strong> to ensure every product
                    is genuine and traceable—from production to your doorstep.
                  </p>
                </div>

                {/* Stats Section */}
                <div className="w-full lg:justify-start justify-center items-center sm:gap-10 gap-5 inline-flex">
                  <div className="flex-col justify-start items-start inline-flex">
                    <h3 className="text-base-content text-4xl font-bold font-manrope leading-normal">
                      100%+
                    </h3>
                    <h6 className="text-base-content/60 text-base font-normal leading-relaxed">
                      Blockchain Secured
                    </h6>
                  </div>
                  <div className="flex-col justify-start items-start inline-flex">
                    <h4 className="text-base-content text-4xl font-bold font-manrope leading-normal">
                      Unique
                    </h4>
                    <h6 className="text-base-content/60 text-base font-normal leading-relaxed">
                      QR Code Per Product
                    </h6>
                  </div>
                  <div className="flex-col justify-start items-start inline-flex">
                    <h4 className="text-base-content text-4xl font-bold font-manrope leading-normal">
                      Real-Time
                    </h4>
                    <h6 className="text-base-content/60 text-base font-normal leading-relaxed">
                      Verification & Tracking
                    </h6>
                  </div>
                </div>
              </div>

              <button className="btn btn-success btn-lg">
                Learn How It Works
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
