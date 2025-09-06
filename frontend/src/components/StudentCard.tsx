import React from "react";

type StudentCardProps = {
  name: string;
  ine: string;
  filiere: string;
  ecole: string;
  validFrom: string;
  validTo: string;
};

const StudentCard: React.FC<StudentCardProps> = ({
  name,
  ine,
  filiere,
  ecole,
  validFrom,
  validTo,
}) => {
  return (
    <div className="student-card">
      <h3>🎓 Carte Étudiant</h3>
      <p><strong>Nom :</strong> {name}</p>
      <p><strong>INE :</strong> {ine}</p>
      <p><strong>Filière :</strong> {filiere}</p>
      <p><strong>École :</strong> {ecole}</p>
      <p>
        <strong>Validité :</strong> {validFrom} → {validTo}
      </p>
    </div>
  );
};

export default StudentCard;
