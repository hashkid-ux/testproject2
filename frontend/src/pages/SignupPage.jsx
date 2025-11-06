function SignupPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('artisan');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Simulate an API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      alert('Signup successful!');
    } catch (err) {
      setError('Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-300 to-purple-400 flex items-center justify-center">
      <div className="bg-white bg-opacity-20 backdrop-blur-lg p-8 rounded-lg w-full max-w-md space-y-4">
        <h2 className="text-2xl font-bold text-center text-white">Join Our Artisan Community</h2>
        <div className="flex justify-center space-x-4">
          <button
            className={`px-4 py-2 rounded-full transition-transform transform ${
              userType === 'artisan'
                ? 'bg-white text-pink-500 scale-110'
                : 'bg-transparent text-white hover:bg-white hover:text-pink-500'
            }`}
            onClick={() => setUserType('artisan')}
          >
            Artisan
          </button>
          <button
            className={`px-4 py-2 rounded-full transition-transform transform ${
              userType === 'customer'
                ? 'bg-white text-pink-500 scale-110'
                : 'bg-transparent text-white hover:bg-white hover:text-pink-500'
            }`}
            onClick={() => setUserType('customer')}
          >
            Customer
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-2 rounded-lg bg-white bg-opacity-10 backdrop-blur-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 rounded-lg bg-white bg-opacity-10 backdrop-blur-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 rounded-lg bg-white bg-opacity-10 backdrop-blur-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          {error && <p className="text-red-500 text-center">{error}</p>}
          <button
            type="submit"
            className="w-full p-2 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold transition-transform transform hover:scale-105 focus:outline-none"
            disabled={loading}
          >
            {loading ? 'Signing up...' : 'Sign Up'}
          </button>
        </form>
        <div className="text-center text-white">
          <p>Join thousands of local artisans and customers already on our platform.</p>
          <p>Trust us to connect you with the best in handmade quality.</p>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;