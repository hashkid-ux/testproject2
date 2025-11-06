function ProductPage() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAR, setShowAR] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch('/api/product/1');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, []);

  if (loading) return <div className="flex justify-center items-center h-screen bg-gradient-to-r from-pink-500 to-violet-500">Loading...</div>;
  if (error) return <div className="flex justify-center items-center h-screen bg-gradient-to-r from-pink-500 to-violet-500 text-white">Error: {error.message}</div>;

  return (
    <div className="bg-gradient-to-r from-pink-500 to-violet-500 min-h-screen">
      <Helmet>
        <title>{product.name} - Local Artisans Marketplace</title>
        <meta name="description" content={product.description} />
      </Helmet>
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-6 relative overflow-hidden">
          <button
            onClick={() => setShowAR(!showAR)}
            className="absolute top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-full focus:outline-none hover:bg-blue-600 transition duration-300"
          >
            {showAR ? 'Hide AR' : 'AR Preview'}
          </button>
          {showAR && (
            <div className="w-full h-96 bg-black rounded-lg overflow-hidden mb-4">
              <iframe
                src={`https://arvr.io/${product.arModel}`}
                className="w-full h-full"
                title="AR Preview"
              />
            </div>
          )}
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2 mb-4 md:mb-0">
              <img src={product.image} alt={product.name} className="w-full h-auto rounded-lg shadow-md" />
            </div>
            <div className="md:w-1/2 pl-0 md:pl-8">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>
              <p className="text-gray-600 mb-4">{product.description}</p>
              <p className="text-2xl font-bold text-gray-800 mb-8">${product.price}</p>
              <button className="bg-green-500 text-white px-6 py-3 rounded-full focus:outline-none hover:bg-green-600 transition duration-300 mb-4">
                Add to Cart
              </button>
              <p className="text-gray-600">
                By <span className="font-bold text-gray-800">{product.artist}</span>, a local artisan with over 10 years of experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;