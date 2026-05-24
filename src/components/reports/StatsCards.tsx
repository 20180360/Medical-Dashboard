import type { Card } from "../../types/user";


const StatsCards = ({ users, filtered, page }: Card) => {
  const cards = [
    {
      title: "Total Users",
      value: users,
    },
    {
      title: "Filtered Users",
      value: filtered,
    },
    {
      title: "Current Page",
      value: page,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-3xl border p-6 shadow-sm"
        >
          <p className="text-sm text-gray-500">
            {card.title}
          </p>

          <h2 className="text-4xl font-bold mt-4 text-gray-800">
            {card.value}
          </h2>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;