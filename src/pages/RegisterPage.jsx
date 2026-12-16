import { useState } from "react";
import { useRegister } from "../services/useRegister";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [niveau, setNiveau] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adresse, setAdresse] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const { mutate, isPending, error } = useRegister();

  function handleSubmit(e) {
    e.preventDefault();
    mutate({ nom, prenom, niveau, email, password, adresse }, {
      onSuccess: () => {
        setSuccess(true);
        setTimeout(() => navigate("/login"), 1200);
      },
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-8 bg-white rounded shadow">
        <h2 className="text-2xl font-bold mb-6 text-center">Inscription</h2>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Nom</span>
            <input type="text" autoComplete="family-name" className="input input-bordered" required value={nom} onChange={e => setNom(e.target.value)} />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Prénom</span>
            <input type="text" autoComplete="given-name" className="input input-bordered" required value={prenom} onChange={e => setPrenom(e.target.value)} />
          </label>
          <div className="flex flex-col gap-1">
            <label htmlFor="register-niveau" className="text-sm font-medium">Niveau de ping-pong</label>
            <select id="register-niveau" className="input input-bordered" required value={niveau} onChange={e => setNiveau(e.target.value)}>
              <option value="">Choisir un niveau</option>
              <option value="Débutant">Débutant</option>
              <option value="Intermédiaire">Intermédiaire</option>
              <option value="Avancé">Avancé</option>
            </select>
          </div>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Adresse e-mail</span>
            <input type="email" autoComplete="email" className="input input-bordered" required value={email} onChange={e => setEmail(e.target.value)} />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Mot de passe</span>
            <input type="password" autoComplete="new-password" className="input input-bordered" required value={password} onChange={e => setPassword(e.target.value)} />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Adresse</span>
            <input type="text" autoComplete="street-address" className="input input-bordered" required value={adresse} onChange={e => setAdresse(e.target.value)} />
          </label>
          <button type="submit" className="btn btn-primary" disabled={isPending || success}>S'inscrire</button>
        </form>
        {success && <div className="mt-4 text-green-600 text-center">Inscription réussie ! Redirection...</div>}
        {error && (
          <div className="mt-4 text-red-500 text-center">
            {error?.response?.data?.message || error?.message || "Erreur d'inscription"}
          </div>
        )}
      </div>
    </div>
  );
}
