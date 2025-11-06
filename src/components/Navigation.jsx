import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useNavigate } from 'react-router';

const Navigation = () => {
  const navigate = useNavigate();

  return (
    <Navbar expand="lg" bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home">Online Booking and Reminder App</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigates('/')}>Home</Nav.Link>
            <Nav.Link onClick={() => navigate('/online')}>Online</Nav.Link>
            <Nav.Link onClick={() => navigate('/member')}>Member</Nav.Link>
            <Nav.Link onClick={() => navigate('/payment')}>Payment</Nav.Link>
            <Nav.Link onClick={() => navigate('/membershiptype')}>Membership Type</Nav.Link>
            <Nav.Link onClick={() => navigate('/user')}>User</Nav.Link>
            <NavDropdown title="Services" id="collapsible-nav-dropdown">
              <NavDropdown.Item onClick={() => navigate('/services')}>
                Pet Services
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Nav>
            <Nav.Link onClick={() => navigate('/SignIn')}>Sign In</Nav.Link>
            <Nav.Link onClick={() => navigate('/SignIn')}>Log out</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
