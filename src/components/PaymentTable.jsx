import React from "react";
import { Table, Button } from "react-bootstrap";

const PaymentTable = ({ payments, handleEdit, handleDelete }) => {
  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>#</th>
          <th>Member Name</th>
          <th>Email</th>
          <th>Membership Type</th>
          <th>Amount</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {payments.length === 0 ? (
          <tr>
            <td colSpan="7" className="text-center">
              No payments found.
            </td>
          </tr>
        ) : (
          payments.map((payment, index) => (
            <tr key={payment.id || index}>
              <td>{index + 1}</td>
              <td>{payment.name}</td>
              <td>{payment.email}</td>
              <td>{payment.membershipType}</td>
              <td>${payment.amount}</td>
              <td>{payment.status}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => handleEdit(payment)}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(payment.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </Table>
  );
};

export default PaymentTable;
