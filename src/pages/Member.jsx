import React, { useEffect, useState } from "react";
import { Button, Container } from "react-bootstrap";
import axios from "axios";
import MemberTable from "../components/MemberTable";
import MemberModal from "../components/MemberModal";

const Member = () => {
  const [members, setMembers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    membershipType: "basic",
  });

  // Fetch members
  const fetchMembers = async () => {
    try {
      const response = await axios.get("http://localhost:3005/api/members");
      setMembers(response.data);
    } catch (error) {
      console.error("Error fetching members:", error);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`http://localhost:3005/api/members/${formData.id}`, formData);
      } else {
        await axios.post("http://localhost:3005/api/members", formData);
      }
      setShowModal(false);
      fetchMembers();
      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
        membershipType: "basic",
      });
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving member:", error);
    }
  };

  const handleEdit = (member) => {
    setFormData(member);
    setIsEditing(true);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this member?")) {
      try {
        await axios.delete(`http://localhost:3005/api/members/${id}`);
        fetchMembers();
      } catch (error) {
        console.error("Error deleting member:", error);
      }
    }
  };

  return (
    <Container className="mt-4">
      <h3 className="mb-3">Member Management</h3>
      <Button className="mb-3" onClick={() => setShowModal(true)}>
        Add Member
      </Button>

      <MemberTable members={members} handleEdit={handleEdit} handleDelete={handleDelete} />

      <MemberModal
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

export default Member;
