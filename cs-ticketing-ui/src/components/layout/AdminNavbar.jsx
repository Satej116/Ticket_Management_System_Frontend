import React from "react";
import { Navbar, Container, Nav, Button } from "react-bootstrap";
import useAuth from "../../hooks/useAuth";

export default function AdminNavbar(){
  const { logout, user } = useAuth();
  return (
    <Navbar bg="dark" variant="dark">
      <Container>
        <Navbar.Brand>CS Ticketing - Admin</Navbar.Brand>
        <Nav>
          <Nav.Link href="/admin/dashboard">Dashboard</Nav.Link>
          <Nav.Link href="/admin/tickets">Tickets</Nav.Link>
          <Nav.Link href="/admin/users">Users</Nav.Link>
        </Nav>
        <div className="text-white">
          {user?.name} <Button size="sm" variant="outline-light" onClick={() => logout()}>Logout</Button>
        </div>
      </Container>
    </Navbar>
  );
}
