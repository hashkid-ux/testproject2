function HomePage() {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [testimonials, setTestimonials] = React.useState([]);

  React.useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch('/api/testimonials');
        if (!response.ok) throw new Error('Failed to fetch testimonials');
        const data = await response.json();
        setTestimonials(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  if (loading) return <div className="flex justify-center items-center h-screen bg-gradient-to-r from-pink-500 to-violet-500">Loading...</div>;
  if (error) return <div className="flex justify-center items-center h-screen bg-gradient-to-r from-pink-500 to-violet-500 text-white">Error: {error}</div>;

  return (
    <div className="bg-gradient-to-r from-pink-500 to-violet-500 min-h-screen text-white">
      <Helmet>
        <title>Discover Local Artisans - E-commerce Marketplace</title>
        <meta name="description" content="Connect with local artisans and shop unique handmade products. Experience AR previews and limited global reach." />
      </Helmet>
      <header className="relative bg-gradient-to-r from-pink-500 to-violet-500 text-white">
        <div className="absolute inset-0 bg-black opacity-25"></div>
        <div className="relative max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="block xl:inline">Discover</span>
              <span className="block text-pink-200 xl:inline"> Local Artisans</span>
            </h1>
            <p className="mt-3 max-w-md mx-auto text-base text-pink-200 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
              Shop unique handmade products directly from local artisans. Experience AR previews and enjoy limited global reach.
            </p>
            <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
              <div className="rounded-md shadow">
                <a href="#products" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-pink-700 bg-white hover:bg-pink-100 md:py-4 md:text-lg md:px-10">
                  Shop Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
      <section className="py-12 bg-gray-800 overflow-hidden md:py-20 lg:py-24">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <svg className="absolute top-0 left-full transform -translate-x-1/2 -translate-y-3/4 hidden xl:block" width="404" height="384" fill="none" viewBox="0 0 404 384" aria-hidden="true">
            <defs>
              <pattern id="85737c0e-0916-41d7-917f-596dc7edfa27" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <rect x="0" y="0" width="4" height="4" className="text-gray-800" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="404" height="384" fill="url(#85737c0e-0916-41d7-917f-596dc7edfa27)" />
          </svg>
          <svg className="absolute bottom-0 right-full transform translate-x-1/2 translate-y-1/4 hidden md:block" width="404" height="384" fill="none" viewBox="0 0 404 384" aria-hidden="true">
            <defs>
              <pattern id="85737c0e-0916-41d7-917f-596dc7edfa27" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <rect x="0" y="0" width="4" height="4" className="text-gray-800" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="404" height="384" fill="url(#85737c0e-0916-41d7-917f-596dc7edfa27)" />
          </svg>
          <div className="relative">
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Why Choose Us?</h2>
            <p className="mt-4 max-w-3xl mx-auto text-center text-xl text-gray-300">Experience the difference with our unique features and advantages.</p>
            <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:gap-x-8 lg:gap-y-16">
              <div className="pt-6">
                <div className="flow-root bg-gray-700 rounded-lg px-6 pb-8">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-pink-500 to-violet-500 rounded-md shadow-lg">
                        <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 00-9 9s-9-4.5-9-9 4.5-9 9-9 9 4.5 9 9z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13.5a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10.5V12m0 0V13.5m0-3V9.75" />
                        </svg>
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-white tracking-tight">AR Product Previews</h3>
                    <p className="mt-5 text-base text-gray-300">Experience products in augmented reality before you buy, ensuring you get exactly what you want.</p>
                  </div>
                </div>
              </div>
              <div className="pt-6">
                <div className="flow-root bg-gray-700 rounded-lg px-6 pb-8">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-pink-500 to-violet-500 rounded-md shadow-lg">
                        <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-white tracking-tight">Limited Global Reach</h3>
                    <p className="mt-5 text-base text-gray-300">Support local artisans from around the world with limited global reach, ensuring unique and exclusive products.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative bg-gray-900 py-20 px-4 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-md mx-auto px-4 text-center sm:max-w-3xl sm:px-6 lg:px-8 lg:max-w-7xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Hear from Our Happy Customers</h2>
          <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-300">Don't just take our word for it, hear what our satisfied customers have to say.</p>
          <div className="mt-12">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <blockquote key={testimonial.id} className="border-l-4 border-gray-800 bg-gray-800 rounded-lg shadow-lg p-6 relative">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <img className="h-10 w-10 rounded-full" src={testimonial.avatar} alt={`${testimonial.name}'s avatar`} />
                    </div>
                    <div className="ml-4">
                      <div className="text-base font-medium text-white">{testimonial.name}</div>
                      <p className="text-base text-gray-300">{testimonial.title}</p>
                    </div>
                  </div>
                  <p className="mt-6 text-lg text-gray-300">{testimonial.content}</p>
                  <footer className="mt-6">
                    <p className="text-base font-semibold text-pink-200 tracking-wide">"{testimonial.quote}"</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;