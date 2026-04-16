import type { AuthResponse } from "../types/auth";

const API_URL = "http://localhost:3000/auth";

export async function loginAdmin(
  email: string,
  password: string,
): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/login-admin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al iniciar sesión como admin");
  }

  return data;
}

export async function loginVoter(
  carnet: string,
  fechaNacimiento: string,
): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/login-voter`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ carnet, fechaNacimiento }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al iniciar sesión como votante");
  }

  return data;
}

export async function createVoter(
  token: string,
  voterData: {
    nombres: string;
    apellidos: string;
    carnet: string;
    fechaNacimiento: string;
  },
) {
  const response = await fetch(`${API_URL}/create-voter`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(voterData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al registrar votante");
  }

  return data;
}

export async function getVoters(token: string) {
  const response = await fetch(`${API_URL}/voters`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al obtener votantes");
  }

  return data;
}
