import type { POI } from "@typings/poi";

export function concatSearchParams(serachParams: POI) {
  const address = serachParams.address
    ? `&address=${serachParams.address}`
    : "";
  const category = serachParams.category
    ? `&category=${serachParams.category}`
    : "";
  const subCategory = serachParams.subCategory
    ? `&subCategory=${serachParams.subCategory}`
    : "";
  const description = serachParams.description
    ? `&description=${serachParams.description}`
    : "";
  const email = serachParams.email ? `&email=${serachParams.email}` : "";
  const id = serachParams.id ? `&id=${serachParams.id}` : "";
  const latitude = serachParams.latitude
    ? `&latitude=${serachParams.latitude}`
    : "";
  const longitude = serachParams.longitude
    ? `&longitude=${serachParams.longitude}`
    : "";
  const name = serachParams.name ? `&name=${serachParams.name}` : "";
  const openingHours = serachParams.openingHours
    ? `&openingHours=${serachParams.openingHours}`
    : "";
  const phoneNumber = serachParams.phoneNumber
    ? `&phoneNumber=${serachParams.phoneNumber}`
    : "";
  const url = serachParams.url ? `&url=${serachParams.url}` : "";

  const query =
    address +
    category +
    subCategory +
    description +
    id +
    phoneNumber +
    url +
    openingHours +
    email +
    longitude +
    latitude +
    name;

  return query;
}

export function countSearchParams(serachParams: POI) {
  let num = 0;

  if (serachParams.address) num += 1;
  if (serachParams.category) num += 1;
  if (serachParams.subCategory) num += 1;
  if (serachParams.description) num += 1;
  if (serachParams.email) num += 1;
  if (serachParams.id) num += 1;
  if (serachParams.latitude) num += 1;
  if (serachParams.longitude) num += 1;
  if (serachParams.name) num += 1;
  if (serachParams.openingHours) num += 1;
  if (serachParams.phoneNumber) num += 1;
  if (serachParams.url) num += 1;
  return num;
}
