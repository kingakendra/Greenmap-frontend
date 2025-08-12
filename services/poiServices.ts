import type { POI } from "@typings/poi";

// ------------- GET ALL POIS -------------

export const getAllPOIS = async ({
  accessToken,
  paginationProps: { page = 0, size, sort },
}: {
  accessToken: string;
  paginationProps: { page?: number; size?: number; sort?: string[] };
}) => {
  const params = `?page=${page}&size=${size}&sort=${sort}`;
  const res = await fetch(`/api/poi${params}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!res.ok) {
    const message = await res.text();
    const error = new Error(message || "Could not complete the request!");
    throw error;
  } else {
    const response = await res.json();
    console.log(response);
    return response;
  }
};

// ------------- GET FILTERED POIS -------------

export const getFilteredPOIS = async ({
  accessToken,
  paginationProps: { page = 0, size, sort },
  searchQuery,
}: {
  accessToken: string;
  paginationProps: { page?: number; size?: number; sort?: string[] };
  searchQuery?: string;
}) => {
  const params = `?page=${page}&size=${size}&sort=${sort}&${searchQuery}`;
  const res = await fetch(`/api/poi/filtered${params}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    const message = await res.text();
    const error = new Error(message || "Could not complete the request!");
    throw error;
  } else {
    return await res.json();
  }
};

// ------------- ADD POI -------------

export const addPOI = async ({
  poi,
  accessToken,
}: {
  poi: POI;
  accessToken: string;
}) => {
  const res = await fetch("/api/poi", {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    method: "POST",
    body: JSON.stringify(poi),
  });

  if (!res.ok) {
    const message = await res.text();
    const error = new Error(message || "Could not complete the request!");
    throw error;
  } else {
    return await res.json();
  }
};

// ------------- UPDATE POI -------------

export const updatePOI = async ({
  poi,
  id,
  accessToken,
}: {
  poi: POI;
  id?: number;
  accessToken: string;
}) => {
  const res = await fetch(`/api/poi/${id}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    method: "PUT",
    body: JSON.stringify(poi),
  });

  if (!res.ok) {
    const message = await res.text();
    const error = new Error(message || "Could not complete the request!");
    throw error;
  } else {
    return await res.json();
  }
};

// ------------- DELETE POI -------------

export const deletePOI = async ({
  id,
  accessToken,
}: {
  id: number;
  accessToken: string;
}) => {
  const res = await fetch(`/api/poi/${id}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    method: "DELETE",
  });

  if (!res.ok) {
    const message = await res.text();
    const error = new Error(message || "Could not complete the request!");
    throw error;
  } else {
    return await res.text();
  }
};
