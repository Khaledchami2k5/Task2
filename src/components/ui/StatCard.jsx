const StatCard = ({ title, value, change, isPositive }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
      <p className="text-2xl font-bold my-2">{value}</p>
      <p className={`text-sm ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
        {change} {isPositive ? '↑' : '↓'}
      </p>
    </div>
  );
};

export default StatCard;