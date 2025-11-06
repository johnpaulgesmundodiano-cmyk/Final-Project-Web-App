import React, { useEffect, useState } from "react";
import { Button, Container } from "react-bootstrap";
import axios from "axios";
import MembershiptypeTable from "../components/MembershiptypeTable";
import MembershiptypeModal from "../components/MembershiptypeModal";

const Membershiptype = () => {
  const [types, setTypes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: "", price: "" });

  // Fetch membership types
  const fetchTypes = async () => {
    try {
      const response = await axios.get("http://localhost:3005/api/membershiptypes");
      setTypes(response.data);
    } catch (error) {
      console.error("Error fetching membership types:", error);
    }
  };

  useEffect(() => {
    fetchTypes();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`http://localhost:3005/api/membershiptypes/${formData.id}`, formData);
      } else {
        await axios.post("http://localhost:3005/api/membershiptypes", formData);
      }
      setShowModal(false);
      fetchTypes();
      setFormData({ name: "", price: "" });
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving membership type:", error);
    }
  };

  const handleEdit = (type) => {
    setFormData(type);
    setIsEditing(true);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this membership type?")) {
      try {
        await axios.delete(`http://localhost:3005/api/membershiptypes/${id}`);
        fetchTypes();
      } catch (error) {
        console.error("Error deleting membership type:", error);
      }
    }
  };

  return (
    <Container className="mt-4">
      <h3 className="mb-3">Membership Type Management</h3>
      <Button className="mb-3" onClick={() => setShowModal(true)}>
        Add Membership Type
      </Button>

      <MembershiptypeTable types={types} handleEdit={handleEdit} handleDelete={handleDelete} />

      <MembershiptypeModal
        show={showModal}
        handleClose={() => { setShowModal(false); setIsEditing(false); }}
        handleSubmit={handleSubmit}
        formData={formData}
        handleChange={handleChange}
        isEditing={isEditing}
      />
    </Container>
  );
};

export default Membershiptype;
