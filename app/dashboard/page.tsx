"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Client = {
  id: number;
  name: string;
  company: string;
  phone: string;
  status: string;
};

export default function Dashboard() {
  const router = useRouter();

  const [clients, setClients] = useState<Client[]>([]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("Nowy");

  useEffect(() => {
    const logged = localStorage.getItem("logged");
    if (!logged) {
      router.push("/");
    }

    const savedClients = localStorage.getItem("clients");
    if (savedClients) {
      setClients(JSON.parse(savedClients));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("clients", JSON.stringify(clients));
  }, [clients]);

  const addClient = () => {
    if (!name || !company || !phone) {
      alert("Wypełnij wszystkie pola");
      return;
    }

    const newClient: Client = {
      id: Date.now(),
      name,
      company,
      phone,
      status,
    };

    setClients([...clients, newClient]);
    setName("");
    setCompany("");
    setPhone("");
    setStatus("Nowy");
  };

  const deleteClient = (id: number) => {
    setClients(clients.filter((client) => client.id !== id));
  };

  const logout = () => {
    localStorage.removeItem("logged");
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="flex justify-between mb-8">
        <h1 className="text-2xl font-bold">CRM Handlowca</h1>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Wyloguj
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-lg font-semibold mb-4">Dodaj klienta</h2>

        <div className="grid grid-cols-4 gap-4">
          <input
            className="p-2 border rounded-lg"
            placeholder="Imię i nazwisko"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="p-2 border rounded-lg"
            placeholder="Firma"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
          <input
            className="p-2 border rounded-lg"
            placeholder="Telefon"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <select
            className="p-2 border rounded-lg"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Nowy</option>
            <option>W trakcie</option>
            <option>Zamknięty</option>
          </select>
        </div>

        <button
          onClick={addClient}
          className="mt-4 bg-black text-white px-6 py-2 rounded-lg"
        >
          Dodaj
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4">Lista klientów</h2>

        {clients.length === 0 && <p>Brak klientów</p>}

        {clients.map((client) => (
          <div
            key={client.id}
            className="flex justify-between items-center border-b py-2"
          >
            <div>
              <strong>{client.name}</strong> | {client.company} |{" "}
              {client.phone} | {client.status}
            </div>

            <button
              onClick={() => deleteClient(client.id)}
              className="text-red-500"
            >
              Usuń
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}