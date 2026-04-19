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

export async function createCandidate(
  token: string,
  candidateData: {
    nombre: string;
    partido: string;
    fotoUrl?: string;
  },
) {
  const response = await fetch("http://localhost:3000/candidates", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(candidateData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al registrar candidato");
  }

  return data;
}

export async function getCandidates(token: string) {
  const response = await fetch("http://localhost:3000/candidates", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al obtener candidatos");
  }

  return data;
}

export async function voteCandidate(token: string, candidateId: number) {
  const response = await fetch("http://localhost:3000/votes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ candidateId }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al emitir el voto");
  }

  return data;
}

export async function getMyVote(token: string) {
  const response = await fetch("http://localhost:3000/votes/me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al obtener voto");
  }

  return data;
}

export async function getResults(token: string) {
  const response = await fetch("http://localhost:3000/votes/results", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al obtener resultados");
  }

  return data;
}

export async function getBlockchainChain(token: string) {
  const response = await fetch("http://localhost:3000/blockchain/chain", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al obtener la cadena");
  }

  return data;
}

export async function validateBlockchain(token: string) {
  const response = await fetch("http://localhost:3000/blockchain/validate", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al validar la blockchain");
  }

  return data;
}

export async function tamperBlock(
  token: string,
  payload: {
    blockId: number;
    newData: Record<string, any>;
  },
) {
  const response = await fetch(`${API_URL}/blockchain/tamper`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al alterar bloque");
  }

  return data;
}
