const Card = ({ title, value }) => {
  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="text-gray-500">{title}</div>
      <div className="text-2xl font-bold mt-2">{value}</div>
    </div>
  )
}

export default Card
