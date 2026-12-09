export default function About() {
  return (
    <div className='py-20 px-4 max-w-6xl mx-auto'>
      {/* Hero Section */}
      <div className='mb-12 text-center'>
        <h1 className='text-3xl sm:text-5xl font-bold text-slate-800 mb-5'>
          About <span className='text-slate-500'>Nest</span>
          <span className='text-slate-700'>ora</span>
        </h1>

        <p className='text-slate-600 text-sm sm:text-lg max-w-3xl mx-auto leading-relaxed'>
          Your journey to finding the perfect property starts here.
          Discover a better way to buy, sell, and rent properties with Nestora.
        </p>
      </div>

      {/* Main Content */}
      <div className='grid md:grid-cols-2 gap-10 items-center mb-16'>
        <div>
          <h2 className='text-2xl font-bold text-slate-800 mb-4'>
            Who We Are
          </h2>

          <p className='text-slate-600 mb-4 leading-relaxed'>
            Nestora is a modern real estate platform designed to make
            property discovery simple and convenient. Whether you are
            searching for your dream home, looking to rent a property,
            or planning to sell, we bring everything together in one place.
          </p>

          <p className='text-slate-600 leading-relaxed'>
            Our platform helps users explore property listings, view
            detailed information, and connect directly with property
            owners to make better real estate decisions.
          </p>
        </div>

        <div className='bg-slate-100 rounded-2xl p-8 sm:p-10'>
          <h2 className='text-2xl font-bold text-slate-800 mb-4'>
            Our Mission
          </h2>

          <p className='text-slate-600 leading-relaxed'>
            Our mission is to simplify the real estate experience by
            providing an easy-to-use platform where people can discover
            properties, connect with owners, and find a place they are
            proud to call home.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className='text-center mb-10'>
        <h2 className='text-2xl sm:text-3xl font-bold text-slate-800 mb-3'>
          Why Choose Nestora?
        </h2>

        <p className='text-slate-600 max-w-2xl mx-auto'>
          Everything you need to make your property search easier.
        </p>
      </div>

      <div className='grid sm:grid-cols-3 gap-6'>
        <div className='border rounded-xl p-6 text-center hover:shadow-md transition-shadow'>
          <h3 className='font-bold text-lg text-slate-800 mb-3'>
            Easy Property Search
          </h3>
          <p className='text-slate-600 text-sm leading-relaxed'>
            Explore different properties and find options that match
            your needs and budget.
          </p>
        </div>

        <div className='border rounded-xl p-6 text-center hover:shadow-md transition-shadow'>
          <h3 className='font-bold text-lg text-slate-800 mb-3'>
            Direct Communication
          </h3>
          <p className='text-slate-600 text-sm leading-relaxed'>
            Connect directly with property owners and discuss your
            property requirements.
          </p>
        </div>

        <div className='border rounded-xl p-6 text-center hover:shadow-md transition-shadow'>
          <h3 className='font-bold text-lg text-slate-800 mb-3'>
            Simple Experience
          </h3>
          <p className='text-slate-600 text-sm leading-relaxed'>
            Enjoy a simple and convenient platform for buying, selling,
            and renting properties.
          </p>
        </div>
      </div>
    </div>
  );
}