import { useEffect, useState } from "react";

export default function Landing() {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/projects")
      .then(res => res.json())
      .then(setProjects);

    fetch("http://localhost:5000/api/clients")
      .then(res => res.json())
      .then(setClients);
  }, []);

  const submitContact = async e => {
    e.preventDefault();
    const form = e.target;
    await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: form.name.value,
        email: form.email.value,
        mobile: form.mobile.value,
        city: form.city.value
      })
    });
    alert("Submitted");
    form.reset();
  };

  const subscribe = async e => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: e.target.email.value })
    });
    alert("Subscribed");
    e.target.reset();
  };

  return (
    <div>
      <h2>Our Projects</h2>
      {projects.map(p => (
        <div key={p._id}>
          <img src={p.image} width="150" />
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <button>Read More</button>
        </div>
      ))}

      <h2>Happy Clients</h2>
      {clients.map(c => (
        <div key={c._id}>
          <img src={c.image} width="100" />
          <p>{c.description}</p>
          <h4>{c.name}</h4>
          <span>{c.designation}</span>
        </div>
      ))}

      <h2>Contact Form</h2>
      <form onSubmit={submitContact}>
        <input name="name" placeholder="Full Name" />
        <input name="email" placeholder="Email" />
        <input name="mobile" placeholder="Mobile" />
        <input name="city" placeholder="City" />
        <button>Submit</button>
      </form>

      <h2>Newsletter</h2>
      <form onSubmit={subscribe}>
        <input name="email" placeholder="Email" />
        <button>Subscribe</button>
      </form>
    </div>
  );
}
