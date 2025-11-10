import api from "./axios";

export function login(dto) {
  // dto = { email, password }
  return api.post("/Auth/login", dto).then(r => r.data);
}

export function register(dto) {
  // dto = { name, email, password, role }
  return api.post("/Auth/register", dto).then(r => r.data);
}
