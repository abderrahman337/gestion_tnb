// Dynamic import to avoid SSR issues
let jsPDF: any;

if (typeof window !== 'undefined') {
  import('jspdf').then((module) => {
    jsPDF = module.default;
  });
}

interface Demande {
  id: string;
  numeroDossier: string;
  nomDemandeur: string;
  cin: string;
  telephone: string;
  commune: string;
  lieuTerrain: string;
  coordonneesGPS: string;
  superficie: number;
  typePropriete: string[];
  numeroPropriete: string;
  situationUrbanistique: string;
  dureeExploitation: string;
  dateDepot: string;
  verificationRokhass: string;
  observationsDUE: string;
  statut: 'en_cours' | 'acceptee' | 'refusee';
  observationsComplementaires: string;
  dateCommission?: string;
  dateCertificat?: string;
}

export const generatePDF = async (demande: Demande) => {
  // Ensure jsPDF is loaded
  if (!jsPDF) {
    const module = await import('jspdf');
    jsPDF = module.default;
  }
  
  const pdf = new jsPDF();
  
  // Configuration des polices et couleurs
  const primaryColor = [37, 99, 235]; // Bleu
  const textColor = [55, 65, 81]; // Gris foncé
  const lightGray = [156, 163, 175]; // Gris clair
  
  let yPosition = 20;
  const lineHeight = 7;
  const sectionSpacing = 15;
  
  // Fonction pour ajouter du texte avec retour à la ligne automatique
  const addText = (text: string, x: number, y: number, options: any = {}) => {
    const maxWidth = options.maxWidth || 180;
    const lines = pdf.splitTextToSize(text, maxWidth);
    pdf.text(lines, x, y);
    return y + (lines.length * lineHeight);
  };
  
  // En-tête du document
  pdf.setFontSize(20);
  pdf.setTextColor(...primaryColor);
  pdf.text('Fiche de Demande d\'Exonération de la TNB', 20, yPosition);
  
  yPosition += 15;
  pdf.setFontSize(10);
  pdf.setTextColor(...lightGray);
  pdf.text(`Généré le ${new Date().toLocaleDateString('fr-FR')}`, 20, yPosition);
  
  // Ligne de séparation
  yPosition += 10;
  pdf.setDrawColor(...lightGray);
  pdf.line(20, yPosition, 190, yPosition);
  yPosition += sectionSpacing;
  
  // Section: Informations du demandeur
  pdf.setFontSize(14);
  pdf.setTextColor(...primaryColor);
  pdf.text('Informations du demandeur', 20, yPosition);
  yPosition += 10;
  
  pdf.setFontSize(10);
  pdf.setTextColor(...textColor);
  
  const demandeInfo = [
    [`N° de dossier :`, demande.numeroDossier],
    [`Nom et prénom du demandeur :`, demande.nomDemandeur],
    [`CIN / RC :`, demande.cin],
    [`Téléphone :`, demande.telephone],
    [`Commune :`, demande.commune]
  ];
  
  demandeInfo.forEach(([label, value]) => {
    pdf.setFont('helvetica', 'bold');
    pdf.text(label, 20, yPosition);
    pdf.setFont('helvetica', 'normal');
    pdf.text(value, 80, yPosition);
    yPosition += lineHeight;
  });
  
  yPosition += sectionSpacing;
  
  // Section: Données du terrain
  pdf.setFontSize(14);
  pdf.setTextColor(...primaryColor);
  pdf.text('Données du terrain', 20, yPosition);
  yPosition += 10;
  
  pdf.setFontSize(10);
  pdf.setTextColor(...textColor);
  
  const terrainInfo = [
    [`Lieu du terrain :`, demande.lieuTerrain],
    [`Coordonnées GPS / Lambert :`, demande.coordonneesGPS],
    [`Superficie (en ha) :`, demande.superficie.toString()],
    [`Type de propriété :`, demande.typePropriete.join(', ')],
    [`N° de propriété :`, demande.numeroPropriete],
    [`Durée d'exploitation (années) :`, demande.dureeExploitation]
  ];
  
  terrainInfo.forEach(([label, value]) => {
    pdf.setFont('helvetica', 'bold');
    pdf.text(label, 20, yPosition);
    pdf.setFont('helvetica', 'normal');
    yPosition = addText(value, 80, yPosition, { maxWidth: 100 });
    yPosition += 2;
  });
  
  // Situation urbanistique (texte long)
  pdf.setFont('helvetica', 'bold');
  pdf.text('Situation urbanistique :', 20, yPosition);
  yPosition += lineHeight;
  pdf.setFont('helvetica', 'normal');
  yPosition = addText(demande.situationUrbanistique, 20, yPosition);
  
  yPosition += sectionSpacing;
  
  // Vérifier si on a besoin d'une nouvelle page
  if (yPosition > 250) {
    pdf.addPage();
    yPosition = 20;
  }
  
  // Section: Suivi administratif
  pdf.setFontSize(14);
  pdf.setTextColor(...primaryColor);
  pdf.text('Suivi administratif', 20, yPosition);
  yPosition += 10;
  
  pdf.setFontSize(10);
  pdf.setTextColor(...textColor);
  
  const adminInfo = [
    [`Date de dépôt du dossier :`, new Date(demande.dateDepot).toLocaleDateString('fr-FR')],
    [`Vérification sur Rokhass :`, demande.verificationRokhass === 'validee' ? 'Validée' : 
                                   demande.verificationRokhass === 'non_validee' ? 'Non validée' : 'En attente']
  ];
  
  adminInfo.forEach(([label, value]) => {
    pdf.setFont('helvetica', 'bold');
    pdf.text(label, 20, yPosition);
    pdf.setFont('helvetica', 'normal');
    pdf.text(value, 80, yPosition);
    yPosition += lineHeight;
  });
  
  // Observations DUE
  pdf.setFont('helvetica', 'bold');
  pdf.text('Observations de la DUE (affectation) :', 20, yPosition);
  yPosition += lineHeight;
  pdf.setFont('helvetica', 'normal');
  yPosition = addText(demande.observationsDUE, 20, yPosition);
  
  yPosition += sectionSpacing;
  
  // Section: Décision et observations
  pdf.setFontSize(14);
  pdf.setTextColor(...primaryColor);
  pdf.text('Décision et observations', 20, yPosition);
  yPosition += 10;
  
  pdf.setFontSize(10);
  pdf.setTextColor(...textColor);
  
  // Statut avec couleur
  pdf.setFont('helvetica', 'bold');
  pdf.text('Décision finale :', 20, yPosition);
  
  // Couleur selon le statut
  let statusColor = lightGray;
  let statusText = 'En cours';
  
  switch (demande.statut) {
    case 'acceptee':
      statusColor = [5, 150, 105]; // Vert
      statusText = 'Acceptée';
      break;
    case 'refusee':
      statusColor = [239, 68, 68]; // Rouge
      statusText = 'Refusée';
      break;
    case 'en_cours':
      statusColor = [245, 158, 11]; // Orange
      statusText = 'En cours';
      break;
  }
  
  pdf.setTextColor(...statusColor);
  pdf.text(statusText, 80, yPosition);
  pdf.setTextColor(...textColor);
  yPosition += lineHeight + 3;
  
  // Dates importantes
  if (demande.dateCommission) {
    pdf.setFont('helvetica', 'bold');
    pdf.text('Date de la commission :', 20, yPosition);
    pdf.setFont('helvetica', 'normal');
    pdf.text(new Date(demande.dateCommission).toLocaleDateString('fr-FR'), 80, yPosition);
    yPosition += lineHeight;
  }
  
  if (demande.dateCertificat) {
    pdf.setFont('helvetica', 'bold');
    pdf.text('Date du certificat d\'exonération :', 20, yPosition);
    pdf.setFont('helvetica', 'normal');
    pdf.text(new Date(demande.dateCertificat).toLocaleDateString('fr-FR'), 80, yPosition);
    yPosition += lineHeight;
  }
  
  // Observations complémentaires
  if (demande.observationsComplementaires) {
    yPosition += 5;
    pdf.setFont('helvetica', 'bold');
    pdf.text('Observations complémentaires :', 20, yPosition);
    yPosition += lineHeight;
    pdf.setFont('helvetica', 'normal');
    yPosition = addText(demande.observationsComplementaires, 20, yPosition);
  }
  
  // Pied de page
  const pageCount = pdf.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    pdf.setPage(i);
    pdf.setFontSize(8);
    pdf.setTextColor(...lightGray);
    pdf.text(`Page ${i} sur ${pageCount}`, 20, 285);
    pdf.text('Système de Gestion TNB - Confidentiel', 150, 285);
  }
  
  // Télécharger le PDF
  pdf.save(`Demande_TNB_${demande.numeroDossier}.pdf`);
};