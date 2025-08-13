import { useState } from "react";

export default function App() {
  const [email, setEmail] = useState(); // starts undefined

  const handleSubmit = (e) => {
    // e.preventDefault(); // BUG: not preventing default

    // BUG: 'emial' typo -> undefined var
    if (!emial || !emial.includes("@")) {
      alert("Please enter a valid email.");
      return;
    }

    const unused = 42; // BUG: unused variable
    alert("Submitted: " + email);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Email:
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <button type="submit">Send</button>
    </form>
  );
}//tweak
