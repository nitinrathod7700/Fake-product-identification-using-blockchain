import {
  IconChevronRight,
  IconLeaf,
  IconShieldCheck,
  IconHeadphones,
  IconBolt,
} from "@tabler/icons-react";
import Header from "../../components/Header";

export default function Features() {
  return (
    <>
      <Header />
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <div className="mb-10 lg:mb-16 flex flex-col lg:flex-row lg:justify-between items-center gap-6">
            <div className="text-center lg:text-left lg:w-2/4">
              <h2 className="text-4xl font-bold text-base-content leading-[3.25rem]">
                Empowering Farmers with AI-Driven Farming Solutions
              </h2>
            </div>
            <div className="text-center lg:text-left lg:w-2/4">
              <p className="text-lg font-normal text-base-content/50 mb-5">
                Join thousands of farmers using Krishi Sathi to protect their
                crops and boost yields with cutting-edge AI technology.
              </p>
              <a href="/login" className="btn btn-success btn-outline">
                Get Started <IconChevronRight size={24} />
              </a>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="flex flex-wrap lg:flex-nowrap gap-8 justify-center">
            {/* AI Detection */}
            <div className="group bg-base-300 rounded-2xl p-6 transition-all duration-500 w-full md:w-2/5 xl:w-1/4 hover:bg-primary">
              <div className="bg-base-100 rounded-full flex justify-center items-center mb-5 w-14 h-14">
                <IconLeaf size={30} />
              </div>
              <h4 className="text-xl font-semibold mb-3 group-hover:text-primary-content">
                Smart Local Language Chatbot for Farmers
              </h4>
              <p className="text-sm text-base-content/50 leading-5 group-hover:text-primary-content">
                Interact with our AI chatbot in your local language to get
                instant answers to farming questions.
              </p>
            </div>

            {/* Secure Data */}
            <div className="group bg-base-300 rounded-2xl p-6 transition-all duration-500 w-full md:w-2/5 xl:w-1/4 hover:bg-primary">
              <div className="bg-base-100 rounded-full flex justify-center items-center mb-5 w-14 h-14">
                <IconShieldCheck size={30} />
              </div>
              <h4 className="text-xl font-semibold mb-3 group-hover:text-primary-content">
                Secure Farmer Data
              </h4>
              <p className="text-sm text-base-content/50 leading-5 group-hover:text-primary-content">
                All farm and disease detection data is safely stored and
                encrypted.
              </p>
            </div>

            {/* Support */}
            <div className="group bg-base-300 rounded-2xl p-6 transition-all duration-500 w-full md:w-2/5 xl:w-1/4 hover:bg-primary">
              <div className="bg-base-100 rounded-full flex justify-center items-center mb-5 w-14 h-14">
                <IconHeadphones size={30} />
              </div>
              <h4 className="text-xl font-semibold mb-3 group-hover:text-primary-content">
                24/7 Expert Support
              </h4>
              <p className="text-sm text-base-content/50 leading-5 group-hover:text-primary-content">
                Get help from agriculture experts any time you need assistance.
              </p>
            </div>

            {/* Fast Results */}
            <div className="group bg-base-300 rounded-2xl p-6 transition-all duration-500 w-full md:w-2/5 xl:w-1/4 hover:bg-primary">
              <div className="bg-base-100 rounded-full flex justify-center items-center mb-5 w-14 h-14">
                <IconBolt size={30} />
              </div>
              <h4 className="text-xl font-semibold mb-3 group-hover:text-primary-content">
                Instant Results
              </h4>
              <p className="text-sm text-base-content/50 leading-5 group-hover:text-primary-content">
                Get detection results in seconds, so you can act quickly to save
                crops.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
