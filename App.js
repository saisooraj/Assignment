import React, { createContext, useContext, useState } from 'react';

const USERS = [
  { name: 'Sai Sooraj', email: 'sai@gmail.com', password: '123456' },
  { name: 'Jhaanvi', email: 'jhavnvi@gmail.com', password: '1234' },
  { name: 'Naveen', email: 'Naveen@gmail.com', password: '0000' }
];

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [isAuthenticated, setIsAuthenticated] = useState();
  const [authenticatedUser, setAuthenticatedUser] = useState();

  const signIn = () => {
    const user = USERS.find(
      userItem => userItem.name === name && userItem.email === email && userItem.password === password
    );

    if (user) {
      setIsAuthenticated(true);
      setAuthenticatedUser(user);
    } else {
      console.log('Invalid login');
    }
  };

  return (
    <AuthContext.Provider value={{
      name,
      email,
      password,
      isAuthenticated,
      authenticatedUser,
      setName,
      setEmail,
      setPassword,
      signIn
    }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  return useContext(AuthContext);
};

const SignInForm = () => {
  const { name, email, password, setName, setEmail, setPassword, signIn } = useAuth();

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', maxWidth: '400px', margin: '50px auto' }}>
      <h2>Sign In</h2>
      
      <div>
        <div>Name</div>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />
      </div>

      <div>
        <div>Email</div>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />
      </div>

      <div>
        <div>Password</div>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />
      </div>

      <button onClick={signIn} style={{ padding: '10px 20px', cursor: 'pointer' }}>Sign In</button>
    </div>
  );
};

const WelcomePage = () => {
  const { authenticatedUser } = useAuth();

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', maxWidth: '400px', margin: '50px auto' }}>
      <h1>Welcome {authenticatedUser?.name}</h1>
      <p>Email {authenticatedUser?.email}</p>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

const AppContent = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <WelcomePage /> : <SignInForm />;
};

export default App;
