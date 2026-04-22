import React from "react";

type Props = {
  type: "Desktop" | "Mobile";
  location: number[];
};

const LatLongTableDesktop = (props: { location: number[] }) => {
  return (
    <table className="hidden font-mono md:block">
      <tbody className="border-2 text-xs md:text-sm">
        <tr className="border-2">
          <td className="border-2 px-8 py-1">Latitude :</td>
          <td className="text-AAsecondary px-8">{props.location[0]}</td>
        </tr>
        <tr>
          <td className="border-2 px-8 py-1">Longitude :</td>
          <td className="text-AAsecondary px-8">{props.location[1]}</td>
        </tr>
      </tbody>
    </table>
  );
};

const LatLongTableMobile = (props: { location: number[] }) => {
  return (
    <table className="block font-mono md:hidden">
      <tbody className="border-2 text-xs md:text-xl">
        <tr className="border-2">
          <td className="border-2 px-8 py-1">Latitude :</td>
          <td className="text-AAsecondary px-8">{props.location[0]}</td>
        </tr>
        <tr>
          <td className="border-2 px-8 py-1">Longitude :</td>
          <td className="text-AAsecondary px-8">{props.location[1]}</td>
        </tr>
      </tbody>
    </table>
  );
};

const LatLonTable = (props: Props) => {
  switch (props.type) {
    case "Desktop":
      return <LatLongTableDesktop location={props.location} />;
    case "Mobile":
      return <LatLongTableMobile location={props.location} />;
    default:
      return null;
  }
};

export default LatLonTable;
