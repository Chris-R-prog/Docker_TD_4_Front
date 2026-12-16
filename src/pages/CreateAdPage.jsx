import { useState } from "react";
import { useCreateAd } from "../services/useCreateAd";

export default function CreateAdPage() {
  const [titre, setTitre] = useState("");
  const [adresse, setAdresse] = useState("");
  const [places, setPlaces] = useState(1);
  const [date, setDate] = useState("");
  const { mutate, isPending, error, isSuccess } = useCreateAd();

  function handleSubmit(e) {
    e.preventDefault();
    mutate({ titre, adresse, places, date }, {
      onSuccess: () => {
        setTitre("");
        setAdresse("");
        setPlaces(1);
        setDate("");
      }
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-lg p-8 bg-white rounded shadow">
        <h2 className="text-2xl font-bold mb-6 text-center">Créer une annonce</h2>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Titre de l’annonce</span>
            <input type="text" className="input input-bordered" required value={titre} onChange={e => setTitre(e.target.value)} />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Adresse de la rencontre</span>
            <input type="text" className="input input-bordered w-full" required value={adresse} onChange={e => setAdresse(e.target.value)} />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Nombre total de places</span>
            <input type="number" className="input input-bordered" min="1" required value={places} onChange={e => setPlaces(e.target.value)} />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Date de la rencontre</span>
            <input type="date" className="input input-bordered" required value={date} onChange={e => setDate(e.target.value)} />
          </label>
          <button type="submit" className="btn btn-primary" disabled={isPending}>
            {isPending ? "Publication…" : "Publier l’annonce"}
          </button>
        </form>
        {isSuccess && <div className="mt-4 text-green-600 text-center">Annonce publiée !</div>}
        {error && (
          <div className="mt-4 text-red-500 text-center">
            {error?.response?.data?.message || error?.message || "Erreur lors de la création"}
          </div>
        )}
      </div>
    </div>
  );
}
