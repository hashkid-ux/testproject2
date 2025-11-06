function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      // Simulate login API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      // Redirect or set logged in state
    } catch (err) {
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-b from-blue-600 to-purple-600 min-h-screen flex items-center justify-center">
      <Helmet>
        <title>Login | Local Artisans Marketplace</title>
        <meta name="description" content="Login to your Local Artisans Marketplace account and discover unique products from local artisans." />
      </Helmet>
      <div className="bg-white/30 p-8 rounded-3xl backdrop-blur-lg w-full max-w-md space-y-4 shadow-lg">
        <h2 className="text-3xl font-bold text-center text-white">Login</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-white">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              required
            />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300 ease-in-out"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <div className="flex items-center justify-between">
          <div className="text-sm">
            <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500 transition duration-300 ease-in-out">Forgot your password?</a>
          </div>
        </div>
        <div className="mt-6 relative">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3">
          <div>
            <a
              href="#"
              className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300 ease-in-out"
            >
              <span className="sr-only">Sign in with Facebook</span>
              <svg className="w-5 h-5" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M20 10c0-5.523-4.477-10-10-10S0 4.477 0 10c0 4.991 3.657 9.128 8.438 9.878v-6.96H4.05v-1.83h4.388V5.348c0-1.147.835-2.082 2.005-2.082 1.094 0 1.636.724 1.636 1.703v1.91h-1.094c-.551 0-.799.422-.799.925v1.17h2.56l-.39 2.81h-2.17v6.96c1.504.13 3.06.246 4.685.246 5.523 0 10-4.477 10-10z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
          <div>
            <a
              href="#"
              className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300 ease-in-out"
            >
              <span className="sr-only">Sign in with Twitter</span>
              <svg className="w-5 h-5" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.358-.012-.535A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 012.8 7.797a4.109 4.109 0 001.855 3.834A8.23 8.23 0 012 15.447a12.19 12.19 0 006.208 1.88c.83.16 1.684.252 2.533.252z" />
              </svg>
            </a>
          </div>
          <div>
            <a
              href="#"
              className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300 ease-in-out"
            >
              <span className="sr-only">Sign in with GitHub</span>
              <svg className="w-5 h-5" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12 2.251c.832 0 1.516.67 1.516 1.501 0 .832-.684 1.502-1.516 1.502-.832 0-1.516-.67-1.516-1.502 0-.831.684-1.501 1.516-1.501zM10 11.25V13h2v-1.75a.25.25 0 00-.25-.25h-1.5a.25.25 0 00-.25.25V13h-2v-1.75c0-.138.112-.25.25-.25h1.5a.25.25 0 00.25-.25V8.75a2 2 0 114 0v2.5h1.75a.25.25 0 00.25-.25v-4a.25.25 0 00-.25-.25H12v4.75a.25.25 0 00.25.25h1.75zM7 6.25a2.75 2.75 0 100-5.5 2.75 2.75 0 000 5.5z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
        <div className="mt-6 text-center">
          <p className="text-sm text-white">Don't have an account? <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500 transition duration-300 ease-in-out">Sign up</a></p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;