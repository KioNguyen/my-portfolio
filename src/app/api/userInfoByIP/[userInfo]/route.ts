import { NextResponse } from "next/server";

type AddressComponent = { long_name: string };
type GeocodeResult = { address_components: AddressComponent[] };

const hasZipCode = (obj: GeocodeResult[]) => {
  for (const x of obj) {
    const elem = x.address_components;
    const last = elem[elem.length - 1]?.long_name;
    if (last && !Number.isNaN(Number(last.replaceAll(" ", "")))) {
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

const geolocation = async (ip: string) => {
  try {
    const res = await fetch(`http://ip-api.com/json/${ip}`);
    const data = (await res.json()) as {
      lat: string;
      lon: string;
      country: string;
      countryCode: string;
      region: string;
      regionName: string;
      city: string;
      timezone: string;
      isp: string;
      org: string;
      as: string;
      query: string;
    };
    return {
      zip: await getCoding(data.lat, data.lon),
      country: data.country,
      countryCode: data.countryCode,
      region: data.region,
      regionName: data.regionName,
      city: data.city,
      datetime: new Date().toLocaleString("en-US", {
        timeZone: data.timezone,
      }),
      lat: data.lat,
      lon: data.lon,
      timezone: data.timezone,
      isp: data.isp,
      org: data.org,
      as: data.as,
      query: data.query,
    };
  } catch (err) {
    console.log(err);
    return null;
  }
};

export const GET = async (
  _request: Request,
  context: { params: Promise<{ userInfo: string }> },
) => {
  const { userInfo: ip } = await context.params;
  const result = await geolocation(ip);
  return NextResponse.json(result);
};
