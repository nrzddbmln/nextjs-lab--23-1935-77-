import Hello from "./components/Hello";
import UserCard from "./components/UserCard";

export default function Home() {
  return (
    <main>
      <Hello />
      <UserCard name="Alice Johnson" role="Frontend Developer" location="USA" />
      <UserCard name="Mark Lee" role="Backend Developer" />
    </main>
  );
}