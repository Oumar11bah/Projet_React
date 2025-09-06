import React, { useState } from "react";
import StudentCard from "./StudentCard";

// URL API
const API_URL = "https://api.parcoursupguinee.org/api/Student/GetStudentCardInfo/";

const StudentVerification: React.FC = () => {
  const [ine, setIne] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [student, setStudent] = useState<any>(null);

  // Fonction de vérification
  const handleVerify = async () => {
    if (!ine.trim()) {
      setError("🔍 Veuillez fournir un INE valide !");
      setStudent(null);
      return;
    }

    setLoading(true);
    setError("");
    setStudent(null);

    try {
      const response = await fetch(API_URL + ine);
      if (!response.ok) {
        throw new Error("Erreur serveur !");
      }
      const data = await response.json();

      if (data?.isValid) {
        setStudent(data);
      } else {
        setError("❌ Carte invalide");
      }
    } catch (err) {
      setError("❌ Erreur lors de la vérification.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="verification-container">
      <h2>Vérification de Carte Étudiant</h2>

      {/* Champ INE */}
      <input
        type="text"
        placeholder="Entrez votre INE"
        value={ine}
        onChange={(e) => setIne(e.target.value)}
      />
      <button onClick={handleVerify}>Vérifier</button>

      {/* États */}
      {loading && <p>⌛ Chargement...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Carte valide */}
      {student && (
        <>
          <p style={{ color: "green" }}>✅ Carte valide ({student.validFrom} - {student.validTo})</p>
          <StudentCard
            name={student.fullName}
            ine={student.identifiantNationalEleve}
            filiere={student.programme}
            ecole={student.institution}
            validFrom={student.startYear}
            validTo={student.endYear}
          />
        </>
      )}
    </div>
  );
};

export default StudentVerification;
