'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, Save, FileText, MapPin, User, Building, Calendar } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

interface FormData {
  // Informations du demandeur
  numeroDossier: string;
  nomDemandeur: string;
  cin: string;
  telephone: string;
  commune: string;
  
  // Données du terrain
  lieuTerrain: string;
  coordonneesGPS: string;
  superficie: string;
  typePropriete: string[];
  numeroPropriete: string;
  situationUrbanistique: string;
  dureeExploitation: string;
  
  // Suivi administratif
  dateDepot: string;
  verificationRokhass: string;
  observationsDUE: string;
  
  // Décision et observations
  decisionFinale: string;
  observationsComplementaires: string;
  dateCommission: string;
  dateCertificat: string;
}

export default function NouvelleDemande() {
  const [formData, setFormData] = useState<FormData>({
    numeroDossier: '',
    nomDemandeur: '',
    cin: '',
    telephone: '',
    commune: '',
    lieuTerrain: '',
    coordonneesGPS: '',
    superficie: '',
    typePropriete: [],
    numeroPropriete: '',
    situationUrbanistique: '',
    dureeExploitation: '',
    dateDepot: '',
    verificationRokhass: '',
    observationsDUE: '',
    decisionFinale: 'en_cours',
    observationsComplementaires: '',
    dateCommission: '',
    dateCertificat: ''
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Vérification de l'authentification
    const isAdmin = localStorage.getItem('tnb_admin');
    if (!isAdmin) {
      window.location.href = '/';
      return;
    }

    // Générer un numéro de dossier automatique
    const year = new Date().getFullYear();
    const randomNum = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    setFormData(prev => ({
      ...prev,
      numeroDossier: `TNB-${year}-${randomNum}`,
      dateDepot: new Date().toISOString().split('T')[0]
    }));
  }, []);

  const handleInputChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  const handleSelectChange = (field: keyof FormData) => (value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCheckboxChange = (value: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      typePropriete: checked
        ? [...prev.typePropriete, value]
        : prev.typePropriete.filter(item => item !== value)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulation de sauvegarde
    setTimeout(() => {
      toast.success('Demande créée avec succès !');
      setIsLoading(false);
      // Redirection vers le dashboard
      window.location.href = '/dashboard';
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Retour au tableau de bord
                </Button>
              </Link>
              <div className="h-6 w-px bg-gray-300" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Nouvelle demande</h1>
                <p className="text-sm text-gray-500">Fiche de demande d'exonération de la TNB</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Informations du demandeur */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Informations du demandeur
              </CardTitle>
              <CardDescription>
                Renseignez les informations personnelles du demandeur
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="numeroDossier">N° de dossier *</Label>
                  <Input
                    id="numeroDossier"
                    value={formData.numeroDossier}
                    onChange={handleInputChange('numeroDossier')}
                    className="bg-gray-50"
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nomDemandeur">Nom et prénom du demandeur *</Label>
                  <Input
                    id="nomDemandeur"
                    value={formData.nomDemandeur}
                    onChange={handleInputChange('nomDemandeur')}
                    placeholder="Ex: Ahmed Ben Ali"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cin">CIN / RC *</Label>
                  <Input
                    id="cin"
                    value={formData.cin}
                    onChange={handleInputChange('cin')}
                    placeholder="Ex: AB123456"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="telephone">Téléphone *</Label>
                  <Input
                    id="telephone"
                    type="tel"
                    value={formData.telephone}
                    onChange={handleInputChange('telephone')}
                    placeholder="Ex: 0661234567"
                    required
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="commune">Commune *</Label>
                  <Input
                    id="commune"
                    value={formData.commune}
                    onChange={handleInputChange('commune')}
                    placeholder="Ex: Casablanca"
                    required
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
              <CardDescription>
                Informations détaillées sur le terrain concerné
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="lieuTerrain">Lieu du terrain *</Label>
                  <Input
                    id="lieuTerrain"
                    value={formData.lieuTerrain}
                    onChange={handleInputChange('lieuTerrain')}
                    placeholder="Ex: Douar Oulad Ali"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="coordonneesGPS">Coordonnées GPS / Lambert</Label>
                  <Input
                    id="coordonneesGPS"
                    value={formData.coordonneesGPS}
                    onChange={handleInputChange('coordonneesGPS')}
                    placeholder="Ex: 33.5731, -7.5898"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="superficie">Superficie (en ha) *</Label>
                  <Input
                    id="superficie"
                    type="number"
                    step="0.1"
                    value={formData.superficie}
                    onChange={handleInputChange('superficie')}
                    placeholder="Ex: 2.5"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="numeroPropriete">N° de propriété (si applicable)</Label>
                  <Input
                    id="numeroPropriete"
                    value={formData.numeroPropriete}
                    onChange={handleInputChange('numeroPropriete')}
                    placeholder="Ex: TF123456"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label>Type de propriété *</Label>
                <div className="flex flex-wrap gap-6">
                  {['Titre foncier', 'Réquisition', 'Melkiya'].map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox
                        id={type}
                        checked={formData.typePropriete.includes(type)}
                        onCheckedChange={(checked) => handleCheckboxChange(type, checked as boolean)}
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
                  <Label htmlFor="situationUrbanistique">Situation urbanistique</Label>
                  <Textarea
                    id="situationUrbanistique"
                    value={formData.situationUrbanistique}
                    onChange={handleInputChange('situationUrbanistique')}
                    placeholder="Décrivez la situation urbanistique du terrain"
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dureeExploitation">Durée d'exploitation (en années)</Label>
                  <Input
                    id="dureeExploitation"
                    type="number"
                    value={formData.dureeExploitation}
                    onChange={handleInputChange('dureeExploitation')}
                    placeholder="Ex: 10"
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
              <CardDescription>
                Informations de traitement administratif
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="dateDepot">Date de dépôt du dossier *</Label>
                  <Input
                    id="dateDepot"
                    type="date"
                    value={formData.dateDepot}
                    onChange={handleInputChange('dateDepot')}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="verificationRokhass">Vérification sur Rokhass</Label>
                  <Select 
                    value={formData.verificationRokhass} 
                    onValueChange={handleSelectChange('verificationRokhass')}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner le statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en_attente">En attente</SelectItem>
                      <SelectItem value="validee">Validée</SelectItem>
                      <SelectItem value="non_validee">Non validée</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="observationsDUE">Observations de la DUE (affectation)</Label>
                <Textarea
                  id="observationsDUE"
                  value={formData.observationsDUE}
                  onChange={handleInputChange('observationsDUE')}
                  placeholder="Observations et remarques de la Direction d'Urbanisme et d'Environnement"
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
              <CardDescription>
                Décision finale et suivi des dates importantes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="decisionFinale">Décision finale</Label>
                <Select 
                  value={formData.decisionFinale} 
                  onValueChange={handleSelectChange('decisionFinale')}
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
              </div>

              <div className="space-y-2">
                <Label htmlFor="observationsComplementaires">Observations complémentaires</Label>
                <Textarea
                  id="observationsComplementaires"
                  value={formData.observationsComplementaires}
                  onChange={handleInputChange('observationsComplementaires')}
                  placeholder="Observations et commentaires supplémentaires"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="dateCommission">Date de la commission</Label>
                  <Input
                    id="dateCommission"
                    type="date"
                    value={formData.dateCommission}
                    onChange={handleInputChange('dateCommission')}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateCertificat">Date du certificat d'exonération</Label>
                  <Input
                    id="dateCertificat"
                    type="date"
                    value={formData.dateCertificat}
                    onChange={handleInputChange('dateCertificat')}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-end gap-4">
            <Link href="/dashboard">
              <Button type="button" variant="outline">
                Annuler
              </Button>
            </Link>
            <Button 
              type="submit" 
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sauvegarde...
                </div>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Enregistrer la demande
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}