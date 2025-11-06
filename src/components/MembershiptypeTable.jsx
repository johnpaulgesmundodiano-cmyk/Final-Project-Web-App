import React from "react";
import { Table, Button } from "react-bootstrap";

const MembershiptypeTable = ({ types, handleEdit, handleDelete }) => {
  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>#</th>
          <th>Type Name</th>
          <th>Price</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {types.length === 0 ? (
          <tr>
            <td colSpan="4" className="text-center">
              No membership types found.
            </td>
          </tr>
        ) : (
          types.map((type, index) => (
            <tr key={type.id || index}>
              <td>{index + 1}</td>
              <td>{type.name}</td>
              <td>${type.price}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => handleEdit(type)}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(type.id)}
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

export default MembershiptypeTable;
