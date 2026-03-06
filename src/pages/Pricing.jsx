export default function Pricing() {

  const units = [
    { size: "5 x 5 ft", door: "3 x 7 ft", price: "$20/mo" },
    { size: "5 x 10 ft", door: "3 x 7 ft", price: "$30/mo" },
    { size: "10 x 5 ft", door: "7 x 7 ft", price: "$30/mo" },
    { size: "10 x 10 ft", door: "9 x 7 ft", price: "$50/mo" },
    { size: "10 x 11 ft", door: "9 x 9 ft", price: "$55/mo" },
    { size: "10 x 15 ft", door: "9 x 7 ft", price: "$70/mo" },
    { size: "10 x 20 ft", door: "9 x 8 ft", price: "$85/mo", note: "Most Popular – Single car garage size" },
    { size: "10 x 20 ft", door: "9 x 9 ft", price: "$90/mo" },
    { size: "11 x 20 ft", door: "9 x 9 ft", price: "$90/mo" },
    { size: "10 x 25 ft", door: "9 x 9 ft", price: "$110/mo" },
    { size: "11 x 25 ft", door: "9 x 13 ft", price: "$115/mo" },
    { size: "10 x 30 ft", door: "9 x 7 ft", price: "$150/mo" },
    { size: "11 x 30 ft", door: "9 x 13 ft", price: "$155/mo" },
    { size: "11 x 35 ft", door: "9 x 13 ft", price: "$160/mo" },
    { size: "10 x 40 ft", door: "9 x 7 ft", price: "$175/mo" },
    { size: "12 x 45 ft", door: "9 x 13 ft", price: "$200/mo" },
    { size: "Outside", door: "Car size", price: "$30/mo" },
    { size: "Outside", door: "RV size", price: "$40/mo" },
  ]

  return (

    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-4xl font-bold text-blue-700 mb-8 text-center">
        Storage Unit Pricing
      </h1>

      <div className="overflow-x-auto">

        <table className="w-full border border-gray-200 rounded-lg overflow-hidden">

          <thead className="bg-blue-700 text-white">

            <tr>
              <th className="p-4 text-left">Unit Size</th>
              <th className="p-4 text-left">Door</th>
              <th className="p-4 text-left">Price</th>
              <th className="p-4 text-left"></th>
            </tr>

          </thead>

          <tbody>

            {units.map((u, i) => (

              <tr key={i} className="border-t hover:bg-gray-50">

                <td className="p-4 font-semibold">
                  {u.size}
                </td>

                <td className="p-4">
                  {u.door}
                </td>

                <td className="p-4 font-bold text-blue-700">
                  {u.price}
                </td>

                <td className="p-4 text-sm text-gray-500">
                  {u.note || ""}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  )
}