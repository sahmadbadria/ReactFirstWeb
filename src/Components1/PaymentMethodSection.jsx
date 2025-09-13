const PaymentMethodSection = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Left Content */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="mb-6">
                <span className="inline-block bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  20% DISCOUNT FOR 1 MONTH ACCOUNT
                </span>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                  The Next Generation Payment Method.
                </h1>
                <p className="text-gray-600 text-lg mb-8">
                  Our team of experts uses a methodology to identify the credit
                  cards most likely to fit your needs. We examine annual
                  percentage rates, annual fees.
                </p>
              </div>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg transition duration-300 w-full md:w-auto">
                Get Started
              </button>
            </div>

            {/* Right Illustration */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center p-8 md:p-12">
              <div className="text-center text-white">
                <div className="w-64 h-64 mx-auto mb-6 relative">
                  {/* Credit Card Illustration */}
                  <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl shadow-lg transform rotate-3">
                    <div className="p-5 h-full flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg"></div>
                        <div className="w-16 h-8 bg-white bg-opacity-30 rounded-md"></div>
                      </div>
                      <div>
                        <div className="w-full h-10 bg-white bg-opacity-20 rounded-md mb-2"></div>
                        <div className="flex justify-between">
                          <div className="w-24 h-6 bg-white bg-opacity-20 rounded-md"></div>
                          <div className="w-16 h-6 bg-white bg-opacity-20 rounded-md"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Second Card */}
                  <div className="absolute bottom-0 right-0 w-56 h-36 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-lg transform -rotate-6">
                    <div className="p-4 h-full flex flex-col justify-between">
                      <div className="flex justify-end">
                        <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full"></div>
                      </div>
                      <div className="w-12 h-4 bg-white bg-opacity-30 rounded-md"></div>
                    </div>
                  </div>
                </div>
                <p className="text-blue-100 mt-4">
                  Secure, fast, and reliable payment solutions
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Icons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white p-6 rounded-xl shadow-md flex items-start">
            <div className="bg-blue-100 p-3 rounded-lg mr-4">
              <svg
                className="w-8 h-8 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Low APR Options</h3>
              <p className="text-gray-600">
                Find cards with competitive annual percentage rates.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md flex items-start">
            <div className="bg-green-100 p-3 rounded-lg mr-4">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                ></path>
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">No Annual Fees</h3>
              <p className="text-gray-600">
                Cards with zero annual fees to save you money.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md flex items-start">
            <div className="bg-purple-100 p-3 rounded-lg mr-4">
              <svg
                className="w-8 h-8 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                ></path>
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Fast Processing</h3>
              <p className="text-gray-600">
                Quick approval and instant digital card access.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentMethodSection;
