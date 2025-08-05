'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Save, 
  FileText, 
  MapPin, 
  User, 
  Building, 
  Calendar,
  Download,
  Edit,
  Eye,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';
import { toast } from 'sonner';
import { generatePDF } from '@/lib/pdf-generator';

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

export default function DetailsDemande() {
  const params = useParams();
  const router = useRouter();
  const [demande, setDemande] = useState<Demande | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<Demande | null>(null);

  useEffect(() => {
    // Vérification de l'authentification
    const isAdmin = localStorage.getItem('tnb_admin');
    if (!isAdmin) {
      router.push('/');
      return;
    }

    // Simulation de récupération des données
    const mockDemande: Demande = {
      id: params.id as string,
      numeroDossier: 'TNB-2024-001',
      nomDemandeur: 'Ahmed Benali',
      cin: 'AB123456',
      telephone: '0661234567',
      commune: 'Casablanca',
      lieuTerrain: 'Douar Oulad Ali',
      coordonneesGPS: '33.5731, -7.5898',
      superficie: 2.5,
      typePropriete: ['Titre foncier'],
      numeroPropriete: 'TF123456',
      situationUrbanistique: 'Zone agricole périurbaine',
      dureeExploitation: '10',
      dateDepot: '2024-01-15',
      verificationRokhass: 'validee',
      observationsDUE: 'Terrain conforme aux exigences urbanistiques',
      statut: 'en_cours',
      observationsComplementaires: 'Dossier complet, en attente de la commission',
      dateCommission: '2024-02-15',
      dateCertificat: ''
    };

    setDemande(mockDemande);
    setFormData(mockDemande);
  }, [params.id, router]);

  const handleInputChange = (field: keyof Demande) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (!formData) return;
    setFormData(prev => prev ? {
      ...prev,
      [field]: e.target.value
    } : null);
  };

  const handleSelectChange = (field: keyof Demande) => (value: string) => {
    if (!formData) return;
    setFormData(prev => prev ? {
      ...prev,
      [field]: value
    } : null);
  };

  const handleCheckboxChange = (value: string, checked: boolean) => {
    if (!formData) return;
    setFormData(prev => prev ? {
      ...prev,
      typePropriete: checked
        ? [...prev.typePropriete, value]
        : prev.typePropriete.filter(item => item !== value)
    } : null);
  };

  const handleSave = async () => {
    if (!formData) return;
    setIsLoading(true);

    // Simulation de sauvegarde
    setTimeout(() => {
      setDemande(formData);
      setIsEditing(false);
      setIsLoading(false);
      toast.success('Demande mise à jour avec succès !');
    }, 1000);
  };

  const handleExportPDF = async () => {
    if (!demande) return;
    
    try {
      await generatePDF(demande);
      toast.success('PDF généré avec succès !');
    } catch (error) {
      toast.error('Erreur lors de la génération du PDF');
    }
  };

  const getStatusBadge = (statut: string) => {
    switch (statut) {
      case 'en_cours':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">
          <Clock className="w-3 h-3 mr-1" />
          En cours
        </Badge>;
      case 'acceptee':
        return <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-200">
          <CheckCircle className="w-3 h-3 mr-1" />
          Acceptée
        </Badge>;
      case 'refusee':
        return <Badge variant="secondary" className="bg-red-100 text-red-800 hover:bg-red-200">
          <XCircle className="w-3 h-3 mr-1" />
          Refusée
        </Badge>;
      default:
        return null;
    }
  };

  if (!demande || !formData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Chargement des détails...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="sm" 
                className="gap-2"
                onClick={() => router.push('/dashboard')}
              >
                <ArrowLeft className="w-4 h-4" />
                Retour au tableau de bord
              </Button>
              <div className="h-6 w-px bg-gray-300" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {isEditing ? 'Modifier la demande' : 'Détails de la demande'}
                </h1>
                <p className="text-sm text-gray-500">{demande.numeroDossier}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {getStatusBadge(demande.statut)}
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportPDF}
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                Export PDF
              </Button>
              {!isEditing ? (
                <Button
                  onClick={() => setIsEditing(true)}
                  className="gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                >
                  <Edit className="w-4 h-4" />
                  Modifier
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsEditing(false);
                      setFormData(demande);
                    }}
                  >
                    Annuler
                  </Button>
                  <Button
                    onClick={handleSave}
                    disabled={isLoading}
                    className="gap-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                  >
                    {isLoading ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    Sauvegarder
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Informations du demandeur */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Informations du demandeur
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>N° de dossier</Label>
                  <Input
                    value={formData.numeroDossier}
                    className="bg-gray-50"
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <Label>Nom et prénom du demandeur</Label>
                  <Input
                    value={formData.nomDemandeur}
                    onChange={handleInputChange('nomDemandeur')}
                    readOnly={!isEditing}
                    className={!isEditing ? 'bg-gray-50' : ''}
                  />
                </div>
                <div className="space-y-2">
                  <Label>CIN / RC</Label>
                  <Input
                    value={formData.cin}
                    onChange={handleInputChange('cin')}
                    readOnly={!isEditing}
                    className={!isEditing ? 'bg-gray-50' : ''}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Téléphone</Label>
                  <Input
                    value={formData.telephone}
                    onChange={handleInputChange('telephone')}
                    readOnly={!isEditing}
                    className={!isEditing ? 'bg-gray-50' : ''}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Commune</Label>
                  <Input
                    value={formData.commune}
                    onChange={handleInputChange('commune')}
                    readOnly={!isEditing}
                    className={!isEditing ? 'bg-gray-50' : ''}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Données du terrain */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Données du terrain
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Lieu du terrain</Label>
                  <Input
                    value={formData.lieuTerrain}
                    onChange={handleInputChange('lieuTerrain')}
                    readOnly={!isEditing}
                    className={!isEditing ? 'bg-gray-50' : ''}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Coordonnées GPS / Lambert</Label>
                  <Input
                    value={formData.coordonneesGPS}
                    onChange={handleInputChange('coordonneesGPS')}
                    readOnly={!isEditing}
                    className={!isEditing ? 'bg-gray-50' : ''}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Superficie (en ha)</Label>
                  <Input
                    type="number"
                    step="0.1"
                    value={formData.superficie}
                    onChange={handleInputChange('superficie')}
                    readOnly={!isEditing}
                    className={!isEditing ? 'bg-gray-50' : ''}
                  />
                </div>
                <div className="space-y-2">
                  <Label>N° de propriété</Label>
                  <Input
                    value={formData.numeroPropriete}
                    onChange={handleInputChange('numeroPropriete')}
                    readOnly={!isEditing}
                    className={!isEditing ? 'bg-gray-50' : ''}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label>Type de propriété</Label>
                <div className="flex flex-wrap gap-6">
                  {['Titre foncier', 'Réquisition', 'Melkiya'].map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox
                        id={type}
                        checked={formData.typePropriete.includes(type)}
                        onCheckedChange={(checked) => handleCheckboxChange(type, checked as boolean)}
                        disabled={!isEditing}
                      />
                      <Label htmlFor={type} className="text-sm font-normal">
                        {type}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Situation urbanistique</Label>
                  <Textarea
                    value={formData.situationUrbanistique}
                    onChange={handleInputChange('situationUrbanistique')}
                    readOnly={!isEditing}
                    className={!isEditing ? 'bg-gray-50' : ''}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Durée d'exploitation (en années)</Label>
                  <Input
                    type="number"
                    value={formData.dureeExploitation}
                    onChange={handleInputChange('dureeExploitation')}
                    readOnly={!isEditing}
                    className={!isEditing ? 'bg-gray-50' : ''}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Suivi administratif */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="w-5 h-5" />
                Suivi administratif
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Date de dépôt du dossier</Label>
                  <Input
                    type="date"
                    value={formData.dateDepot}
                    onChange={handleInputChange('dateDepot')}
                    readOnly={!isEditing}
                    className={!isEditing ? 'bg-gray-50' : ''}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Vérification sur Rokhass</Label>
                  {isEditing ? (
                    <Select 
                      value={formData.verificationRokhass} 
                      onValueChange={handleSelectChange('verificationRokhass')}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en_attente">En attente</SelectItem>
                        <SelectItem value="validee">Validée</SelectItem>
                        <SelectItem value="non_validee">Non validée</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <Input
                      value={formData.verificationRokhass === 'validee' ? 'Validée' : 
                             formData.verificationRokhass === 'non_validee' ? 'Non validée' : 'En attente'}
                      readOnly
                      className="bg-gray-50"
                    />
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Observations de la DUE</Label>
                <Textarea
                  value={formData.observationsDUE}
                  onChange={handleInputChange('observationsDUE')}
                  readOnly={!isEditing}
                  className={!isEditing ? 'bg-gray-50' : ''}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Décision et observations */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Décision et observations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Décision finale</Label>
                {isEditing ? (
                  <Select 
                    value={formData.statut} 
                    onValueChange={handleSelectChange('statut')}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en_cours">En cours</SelectItem>
                      <SelectItem value="acceptee">Acceptée</SelectItem>
                      <SelectItem value="refusee">Refusée</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="p-3 bg-gray-50 rounded-md">
                    {getStatusBadge(formData.statut)}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label>Observations complémentaires</Label>
                <Textarea
                  value={formData.observationsComplementaires}
                  onChange={handleInputChange('observationsComplementaires')}
                  readOnly={!isEditing}
                  className={!isEditing ? 'bg-gray-50' : ''}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Date de la commission</Label>
                  <Input
                    type="date"
                    value={formData.dateCommission || ''}
                    onChange={handleInputChange('dateCommission')}
                    readOnly={!isEditing}
                    className={!isEditing ? 'bg-gray-50' : ''}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Date du certificat d'exonération</Label>
                  <Input
                    type="date"
                    value={formData.dateCertificat || ''}
                    onChange={handleInputChange('dateCertificat')}
                    readOnly={!isEditing}
                    className={!isEditing ? 'bg-gray-50' : ''}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}