
import { useEffect, useState } from "react";
import API from "../services/api";

function ExploreSkills() {
  const [skills, setSkills] = useState([]);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    skillName: "",
    description: "",
    category: "",
  });

  const fetchSkills = async () => {
    try {
      const response = await API.get("/skills");
      setSkills(response.data);
    } catch (error) {
      alert("Unable to load skills!");
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/skills", formData);
      alert("Skill added successfully!");

      setFormData({
        skillName: "",
        description: "",
        category: "",
      });

      fetchSkills();
    } catch (error) {
      alert("Unable to add skill!");
    }
  };

  const handleEdit = (skill) => {
    setEditId(skill.id);

    setFormData({
      skillName: skill.skillName,
      description: skill.description,
      category: skill.category,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/skills/${editId}`, formData);
      alert("Skill updated successfully!");

      setEditId(null);

      setFormData({
        skillName: "",
        description: "",
        category: "",
      });

      fetchSkills();
    } catch (error) {
      alert("Unable to update skill!");
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/skills/${id}`);
      alert("Skill deleted successfully!");
      fetchSkills();
    } catch (error) {
      alert("Unable to delete skill!");
    }
  };

  return (
    <div className="skills-section">

      <div className="section-heading">
        <div>
          <span className="section-label">
            LEARNING & DEVELOPMENT
          </span>

          <h2>Explore Skills</h2>

          <p>
            Add, manage and explore your learning skills.
          </p>
        </div>

        <div className="section-icon">✦</div>
      </div>

      <div className="skills-summary">
        <div className="summary-icon">✦</div>

        <div>
          <span>Total Skills</span>
          <h3>{skills.length}</h3>
        </div>
      </div>

      <div className="skill-form-card">
        <div className="form-card-heading">
          <h3>
            {editId ? "Update Skill" : "Add New Skill"}
          </h3>

          <p>Enter your skill details below</p>
        </div>

        <form
          className="skill-form"
          onSubmit={editId ? handleUpdate : handleSubmit}
        >
          <input
            type="text"
            name="skillName"
            placeholder="Skill Name"
            value={formData.skillName}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editId ? "Update Skill" : "+ Add Skill"}
          </button>
        </form>
      </div>

      <div className="available-skills">
        <div className="skills-list-heading">
          <h3>Available Skills</h3>
          <span>{skills.length} skills</span>
        </div>

        {skills.length === 0 ? (
          <div className="empty-skills">
            <div>✦</div>
            <p>No skills available yet.</p>
            <span>Add your first skill to get started.</span>
          </div>
        ) : (
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.id}>

                <div className="skill-card-top">
                  <div className="skill-icon">✦</div>

                  <span className="skill-category">
                    {skill.category}
                  </span>
                </div>

                <h4>{skill.skillName}</h4>

                <p>{skill.description}</p>

                <div className="skill-card-actions">
                  <button
                    className="edit-skill-btn"
                    onClick={() => handleEdit(skill)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-skill-btn"
                    onClick={() => handleDelete(skill.id)}
                  >
                    Delete
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default ExploreSkills;
