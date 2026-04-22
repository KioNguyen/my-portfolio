import React from "react";
type Props = {
  item: { title: string; value: string };
};
// repeated  table row code for setting General Information ip address,city,Zip Code ...etc
export default function TableRow(props: Props) {
  return (
    <tr className="border-2 border-gray-300">
      <td className="w-28 border-2 border-gray-300 py-3 pl-2 text-xs md:w-auto md:pl-4 md:text-base">
        {props.item.title}
      </td>
      <td className="text-AAsecondary pl-4 text-xs md:text-base">
        {props.item.value}
      </td>
    </tr>
  );
}
