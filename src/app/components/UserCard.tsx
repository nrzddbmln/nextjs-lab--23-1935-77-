interface UserCardProps {
  name: string;
  role: string;
  location?: string;
}

export default function UserCard({ name, role, location }: UserCardProps) {
  return (
    <div className="p-4 border rounded-lg shadow-md bg-white">
      <h2 className="text-xl font-bold text-gray-600">{name}</h2>
      <p className="text-gray-600">Role: {role}</p>
      <p className="text-gray-600">
        Location: {location ?? "Location not specified"}
      </p>
    </div>
  );
}