import { useState } from 'react';

export default function Landing() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
    // Custom logic preserved by AST parser
  };

  return (
    <div>
      <h1>Welcome to Our Product</h1>
      <p>This is a sample landing page that will be enhanced visually.</p>
      
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
        <button type="submit">Subscribe</button>
      </form>

      {isSubscribed && (
        <div>
          <p>Thank you for subscribing!</p>
        </div>
      )}
    </div>
  );
}