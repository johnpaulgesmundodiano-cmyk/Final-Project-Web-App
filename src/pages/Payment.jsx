import React, { useEffect, useState } from "react";
import { Button, Container } from "react-bootstrap";
import axios from "axios";
import PaymentTable from "../components/PaymentTable";
import PaymentModal from "../components/PaymentModal";

const Payment = () => {
  const [payments, setPayments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    membershipType: "basic",
    amount: "",
    status: "pending",
  });

  // Fetch payments
  const fetchPayments = async () => {
    try {
      const response = await axios.get("http://localhost:3005/api/payments");
      setPayments(response.data);
    } catch (error) {
      console.error("Error fetching payments:", error);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`http://localhost:3005/api/payments/${formData.id}`, formData);
      } else {
        await axios.post("http://localhost:3005/api/payments", formData);
      }
      setShowModal(false);
      fetchPayments();
      setFormData({
        name: "",
        email: "",
        membershipType: "basic",
        amount: "",
        status: "pending",
      });
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving payment:", error);
    }
  };

  const handleEdit = (payment) => {
    setFormData(payment);
    setIsEditing(true);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this payment?")) {
      try {
        await axios.delete(`http://localhost:3005/api/payments/${id}`);
        fetchPayments();
      } catch (error) {
        console.error("Error deleting payment:", error);
      }
    }
  };

  return (
    <Container className="mt-4">
      <h3 className="mb-3">Payment Management</h3>
      <Button className="mb-3" onClick={() => setShowModal(true)}>
        Add Payment
      </Button>

      <PaymentTable
        payments={payments}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />

      <PaymentModal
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

export default Payment;
