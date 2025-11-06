import React from "react";
import { Table, Button } from "react-bootstrap";

const OnlineTable = ({ onlineData, handleEdit, handleDelete }) => {
  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>#</th>
          <th>Full Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Membership Type</th>
          <th>Address</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {onlineData.length === 0 ? (
          <tr>
            <td colSpan="7" className="text-center">
              No online memberships found.
            </td>
          </tr>
        ) : (
          onlineData.map((member, index) => (
            <tr key={member.id || index}>
              <td>{index + 1}</td>
              <td>{member.name}</td>
              <td>{member.email}</td>
              <td>{member.phone}</td>
              <td>{member.membershipType}</td>
              <td>{member.address}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => handleEdit(member)}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(member.id)}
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

export default OnlineTable;
