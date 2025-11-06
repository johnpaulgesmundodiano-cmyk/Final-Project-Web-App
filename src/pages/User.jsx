import React, { useEffect, useState } from 'react';
import Breadcrumb from "react-bootstrap/Breadcrumb";
import OnlineTable from "../components/OnlineTable"; // Your custom table component
import { Row, Col, Button, Modal, Form, Alert, Spinner } from "react-bootstrap";
import axios from "axios";

const Online = () => {
  const [onlineData, setOnlineData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    membershipType: 'basic',
    notes: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [fetchError, setFetchError] = useState(null);

  // ✅ Fetch membership data
  const fetchOnlineData = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:3005/api/online");
      setOnlineData(response.data || []);
      setFetchError(null);
    } catch (error) {
      console.error("❌ Error fetching online data:", error);
      setFetchError("Failed to load online memberships. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOnlineData();
  }, []);

  // ✅ Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  // ✅ Validate form before submission
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    return newErrors;
  };

  // ✅ Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      // Replace with your real API endpoint
      await axios.post("http://localhost:3005/api/online", formData);

      console.log('✅ Application Submitted:', formData);
      setSubmitSuccess(true);
      await fetchOnlineData(); // Refresh the table data

      // Reset form and close modal after success
      setFormData({ name: '', email: '', phone: '', address: '', membershipType: 'basic', notes: '' });
      setTimeout(() => {
        setShowForm(false);
        setSubmitSuccess(false);
      }, 1500);
    } catch (error) {
      console.error("❌ Submission failed:", error);
      alert("Submission failed. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  // ✅ Close modal and reset everything
  const handleClose = () => {
    setShowForm(false);
    setErrors({});
    setSubmitSuccess(false);
    setFormData({ name: '', email: '', phone: '', address: '', membershipType: 'basic', notes: '' });
  };

  return (
    <div className="mb-4 mx-5">
      {/* Breadcrumb */}
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Member</Breadcrumb.Item>
      </Breadcrumb>

      {/* Page Title */}
      <div className="mb-3 text-center">
        <h3>List of Online Memberships</h3>
      </div>

      {/* Add Button */}
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={() => { setShowForm(true); setSubmitSuccess(false); }}>
              Add Online Membership Application
            </Button>
          </div>
        </Col>
      </Row>

      {/* Table Section */}
      {loading ? (
        <div className="text-center my-4">
          <Spinner animation="border" variant="primary" />
          <p>Loading memberships...</p>
        </div>
      ) : fetchError ? (
        <Alert variant="danger">{fetchError}</Alert>
      ) : (
        <OnlineTable onlineData={onlineData} />
      )}

      {/* Modal Form */}
      <Modal show={showForm} onHide={handleClose} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Online Membership Application</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {submitSuccess && (
            <Alert variant="success" className="text-center">
              🎉 Application submitted successfully!
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    isInvalid={!!errors.name}
                  />
                  <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    isInvalid={!!errors.email}
                  />
                  <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    isInvalid={!!errors.phone}
                  />
                  <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Membership Type</Form.Label>
                  <Form.Select
                    name="membershipType"
                    value={formData.membershipType}
                    onChange={handleChange}
                  >
                    <option value="basic">Basic</option>
                    <option value="premium">Premium</option>
                    <option value="vip">VIP</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="address"
                value={formData.address}
                onChange={handleChange}
                isInvalid={!!errors.address}
              />
              <Form.Control.Feedback type="invalid">{errors.address}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Additional Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="notes"
                value={formData.notes}
                onChange={handleChange}
              />
            </Form.Group>

            <div className="text-end">
              <Button variant="secondary" onClick={handleClose} className="me-2">
                Cancel
              </Button>
              <Button variant="primary" type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> Submitting...
                  </>
                ) : (
                  'Submit Application'
                )}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Online;
