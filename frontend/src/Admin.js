export default function Admin() {
  const addProject = async e => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        image: e.target.image.value,
        name: e.target.name.value,
        description: e.target.desc.value
      })
    });
    alert("Project Added");
  };

  const addClient = async e => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        image: e.target.image.value,
        name: e.target.name.value,
        description: e.target.desc.value,
        designation: e.target.designation.value
      })
    });
    alert("Client Added");
  };

  return (
    <div>
      <h2>Admin Panel</h2>

      <form onSubmit={addProject}>
        <h3>Add Project</h3>
        <input name="image" placeholder="Image URL" />
        <input name="name" placeholder="Project Name" />
        <input name="desc" placeholder="Description" />
        <button>Add</button>
      </form>

      <form onSubmit={addClient}>
        <h3>Add Client</h3>
        <input name="image" placeholder="Image URL" />
        <input name="name" placeholder="Client Name" />
        <input name="desc" placeholder="Description" />
        <input name="designation" placeholder="Designation" />
        <button>Add</button>
      </form>
    </div>
  );
}
