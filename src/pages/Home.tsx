import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/farm-plan")}
      className="bg-green-600 text-white px-6 py-3 rounded-lg"
    >
      Start My Farm Plan
    </button>
  );
}
