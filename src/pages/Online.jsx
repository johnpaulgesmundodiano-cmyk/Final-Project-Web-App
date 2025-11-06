import React, { useEffect, useState } from "react";
import { Button, Row, Col, Breadcrumb, Container } from "react-bootstrap";
import axios from "axios";
import OnlineTable from "../components/OnlineTable";
import OnlineModal from "../components/OnlineModal";

const Online = () => {
  const [onlineData, setOnlineData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    membershipType: "basic",
    notes: "",
  });

  const fetchOnlineData = async () => {
    try {
      const response = await axios.get("http://localhost:3005/api/online");
      setOnlineData(response.data);
    } catch (error) {
      console.error("Error fetching online memberships:", error);
    }
  };

  useEffect(() => {
    fetchOnlineData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`http://localhost:3005/api/online/${formData.id}`, formData);
      } else {
        await axios.post("http://localhost:3005/api/online", formData);
      }
      setShowModal(false);
      setIsEditing(false);
      fetchOnlineData();
      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
        membershipType: "basic",
        notes: "",
      });
    } catch (error) {
      console.error("Error saving membership:", error);
    }
  };

  const handleEdit = (member) => {
    setFormData(member);
    setIsEditing(true);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this membership?")) {
      try {
        await axios.delete(`http://localhost:3005/api/online/${id}`);
        fetchOnlineData();
      } catch (error) {
        console.error("Error deleting membership:", error);
      }
    }
  };

  return (
    <Container className="mt-4">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Online Memberships</Breadcrumb.Item>
      </Breadcrumb>

      <Row className="mb-3">
        <Col>
          <h3>Online Membership Management</h3>
        </Col>
        <Col md="auto">
          <Button onClick={() => setShowModal(true)}>Add Online Membership</Button>
        </Col>
      </Row>

      <OnlineTable
        onlineData={onlineData}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />

      <OnlineModal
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

export default Online;
