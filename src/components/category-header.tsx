interface CategoryHeaderProps {
  name: string;
  description: string;
}

export function CategoryHeader({ name, description }: CategoryHeaderProps) {
  return (
    <div className="border-b pb-4 mb-2 flex-1">
      <h2 className="text-2xl font-bold text-gray-900">{name}</h2>
      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  );
}
