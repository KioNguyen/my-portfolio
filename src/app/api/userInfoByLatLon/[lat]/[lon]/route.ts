import { NextResponse } from "next/server";

type AddressComponent = { long_name: string };
type GeocodeResult = { address_components: AddressComponent[] };

const hasZipCode = (obj: GeocodeResult[]) => {
  for (const x of obj) {
    const elem = x.address_components;
    const last = elem[elem.length - 1]?.long_name;
    if (last && !Number.isNaN(Number(last))) {
      return last;
    }
  }
  return "00000";
};

const getCoding = async (lat: string, lon: string) => {
  const key = process.env.NEXT_PUBLIC_KEY_GOOGLE_API;
  if (!key) {
    return "00000";
  }
  try {
    const res = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lon}&key=${key}`,
    );
    const data = (await res.json()) as { results?: GeocodeResult[] };
    const result = data.results;
    if (!result) {
      return "00000";
    }
    return hasZipCode(result);
  } catch (err) {
    console.error("When fetching data from google api : \n", err);
    return "00000";
  }
};

export const GET = async (
  _request: Request,
  context: { params: Promise<{ lat: string; lon: string }> },
) => {
  const { lat, lon } = await context.params;
  const zip = await getCoding(lat, lon);
  return NextResponse.json(zip);
};
