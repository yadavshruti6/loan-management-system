export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-green-50 to-white">

      <nav className="flex justify-between items-center px-10 py-6">
        <h1 className="text-3xl font-bold text-green-700">
          CreditSea LMS
        </h1>

        <div className="space-x-4">
          <button className="px-5 py-2 rounded-xl border border-green-600 text-green-700 hover:bg-green-50 transition">
            Login
          </button>

          <button className="px-5 py-2 rounded-xl bg-green-600 text-white hover:bg-green-700 transition">
            Apply Loan
          </button>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-10 pt-24 flex flex-col items-center text-center">

        <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
          Digital Loan Management Platform
        </span>

        <h1 className="mt-8 text-6xl font-extrabold text-gray-900 leading-tight">
          Fast, Secure &
          <span className="text-green-600"> Intelligent </span>
          Loan Processing
        </h1>

        <p className="mt-8 max-w-3xl text-xl text-gray-600 leading-9">
          Manage loan applications from registration to approval,
          disbursement and repayment through a modern,
          secure and role-based management platform.
        </p>

        <div className="mt-10 flex gap-5">

          <button className="px-8 py-4 rounded-2xl bg-green-600 text-white font-semibold shadow-lg hover:scale-105 transition">
            Get Started
          </button>

          <button className="px-8 py-4 rounded-2xl border border-gray-300 bg-white hover:bg-gray-100 transition">
            Learn More
          </button>

        </div>

      </section>

      <section className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-28 pb-24 px-10">

        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-green-700">
            Instant Eligibility
          </h2>

          <p className="mt-4 text-gray-600">
            Automated business rule engine validates age,
            salary, employment and PAN before processing.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-green-700">
            End-to-End Workflow
          </h2>

          <p className="mt-4 text-gray-600">
            From application to sanction,
            disbursement and collection
            in one unified platform.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-green-700">
            Secure Access
          </h2>

          <p className="mt-4 text-gray-600">
            JWT authentication with
            role-based access control
            for every department.
          </p>
        </div>

      </section>

    </main>
  );
}
