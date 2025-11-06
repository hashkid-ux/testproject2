/**
 * Custom hook for handling authentication state and actions.
 * 
 * @typedef {Object} AuthState
 * @property {boolean} isAuthenticated - Indicates if the user is authenticated.
 * @property {boolean} isLoading - Indicates if an authentication request is in progress.
 * @property {string|null} error - Error message if authentication fails.
 * @property {Object|null} user - User object containing user details.
 * 
 * @typedef {Object} AuthActions
 * @property {Function} login - Function to authenticate a user.
 * @property {Function} logout - Function to log out the user.
 * 
 * @returns {Object} An object containing the current authentication state and actions.
 * @property {AuthState} state - The current authentication state.
 * @property {AuthActions} actions - The authentication actions.
 */
function useAuth() {
    const [state, setState] = React.useState({
        isAuthenticated: false,
        isLoading: false,
        error: null,
        user: null,
    });

    const handleLogin = React.useCallback(async (credentials) => {
        setState(prevState => ({ ...prevState, isLoading: true, error: null }));
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(credentials),
            });

            if (!response.ok) {
                throw new Error('Invalid credentials');
            }

            const user = await response.json();
            setState(prevState => ({ ...prevState, isAuthenticated: true, user, isLoading: false }));
        } catch (error) {
            setState(prevState => ({ ...prevState, error: error.message, isLoading: false }));
        }
    }, []);

    const handleLogout = React.useCallback(async () => {
        setState(prevState => ({ ...prevState, isLoading: true, error: null }));
        try {
            await fetch('/api/logout', {
                method: 'POST',
            });
            setState(prevState => ({ ...prevState, isAuthenticated: false, user: null, isLoading: false }));
        } catch (error) {
            setState(prevState => ({ ...prevState, error: error.message, isLoading: false }));
        }
    }, []);

    React.useEffect(() => {
        const checkAuthentication = async () => {
            setState(prevState => ({ ...prevState, isLoading: true, error: null }));
            try {
                const response = await fetch('/api/check-auth');
                if (response.ok) {
                    const user = await response.json();
                    setState(prevState => ({ ...prevState, isAuthenticated: true, user, isLoading: false }));
                } else {
                    setState(prevState => ({ ...prevState, isAuthenticated: false, user: null, isLoading: false }));
                }
            } catch (error) {
                setState(prevState => ({ ...prevState, error: error.message, isLoading: false }));
            }
        };

        checkAuthentication();

        return () => {
            // Cleanup function if necessary
        };
    }, [handleLogin, handleLogout]);

    return {
        state,
        actions: {
            login: handleLogin,
            logout: handleLogout,
        },
    };
}