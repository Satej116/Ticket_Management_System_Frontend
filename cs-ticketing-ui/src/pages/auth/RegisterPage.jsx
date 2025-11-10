import React, { useState } from "react";
import { Form, Button, Container, Alert } from "react-bootstrap";
import { register } from "../../api/authApi";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      // role 1 = Customer on backend
      await register({ name, email, password, role: 1 });
      navigate("/login");
    } catch (error) {
      setErr(error?.response?.data || "Register failed");
    }
  };

  return (
    <Container style={{ maxWidth: 480, marginTop: 40 }}>
      <h3>Register (Customer)</h3>
      {err && <Alert variant="danger">{err}</Alert>}
      <Form onSubmit={submit}>
        <Form.Group className="mb-2">
          <Form.Label>Name</Form.Label>
          <Form.Control value={name} onChange={(e)=>setName(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Email</Form.Label>
          <Form.Control value={email} onChange={(e)=>setEmail(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </Form.Group>
        <Button type="submit">Register</Button>
      </Form>
    </Container>
  );
}
