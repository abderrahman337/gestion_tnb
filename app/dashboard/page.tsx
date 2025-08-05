'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Users, 
  CheckCircle, 
  XCircle, 
  Clock, 
  TrendingUp,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import Link from 'next/link';
import { toast } from 'sonner';

interface Demande {
  id: string;
  numeroDossier: string;
  nomDemandeur: string;
  commune: string;
  telephone: string;
  superficie: number;
  statut: 'en_cours' | 'acceptee' | 'refusee';
  dateDepot: string;
  dateCommission?: string;
}

export default function Dashboard() {
  const [demandes, setDemandes] = useState<Demande[]>([]);
  const [filteredDemandes, setFilteredDemandes] = useState<Demande[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    // Vérification de l'authentification
    const isAdmin = localStorage.getItem('tnb_admin');
    if (!isAdmin) {
      window.location.href = '/';
      return;
    }

    // Données de démonstration
    const mockDemandes: Demande[] = [
      {
        id: '1',
        numeroDossier: 'TNB-2025-001',
        nomDemandeur: 'Ahmed Benali',
        commune: 'Casablanca',
        telephone: '0661234567',
        superficie: 2.5,
        statut: 'en_cours',
        dateDepot: '2025-01-15'
      },
      {
        id: '2',
        numeroDossier: 'TNB-2025-002',
        nomDemandeur: 'Fatima Zahra',
        commune: 'Rabat',
        telephone: '0662345678',
        superficie: 1.8,
        statut: 'acceptee',
        dateDepot: '2025-01-10',
        dateCommission: '2025-01-20'
      },
      {
        id: '3',
        numeroDossier: 'TNB-2025-003',
        nomDemandeur: 'Mohammed Alami',
        commune: 'Fès',
        telephone: '0663456789',
        superficie: 3.2,
        statut: 'refusee',
        dateDepot: '2025-01-08',
        dateCommission: '2025-01-18'
      },
      {
        id: '4',
        numeroDossier: 'TNB-2025-004',
        nomDemandeur: 'Aicha Idrissi',
        commune: 'Marrakech',
        telephone: '0664567890',
        superficie: 1.2,
        statut: 'en_cours',
        dateDepot: '2025-01-20'
      }
    ];

    setDemandes(mockDemandes);
    setFilteredDemandes(mockDemandes);
  }, []);

  useEffect(() => {
    let filtered = demandes;

    if (searchTerm) {
      filtered = filtered.filter(demande =>
        demande.nomDemandeur.toLowerCase().includes(searchTerm.toLowerCase()) ||
        demande.numeroDossier.toLowerCase().includes(searchTerm.toLowerCase()) ||
        demande.commune.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(demande => demande.statut === statusFilter);
    }

    setFilteredDemandes(filtered);
  }, [searchTerm, statusFilter, demandes]);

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

  const stats = {
    total: demandes.length,
    enCours: demandes.filter(d => d.statut === 'en_cours').length,
    acceptees: demandes.filter(d => d.statut === 'acceptee').length,
    refusees: demandes.filter(d => d.statut === 'refusee').length
  };

  const handleDelete = (id: string) => {
    setDemandes(demandes.filter(d => d.id !== id));
    toast.success('Demande supprimée avec succès');
  };

  const handleLogout = () => {
    localStorage.removeItem('tnb_admin');
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Gestion TNB</h1>
                <p className="text-sm text-gray-500">Tableau de bord administrateur</p>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout} className="hover:bg-red-50 hover:text-red-600 hover:border-red-200">
              Déconnexion
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-sm bg-gradient-to-br from-blue-50 to-blue-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-600 text-sm font-medium">Total des demandes</p>
                  <p className="text-3xl font-bold text-blue-900">{stats.total}</p>
                </div>
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm bg-gradient-to-br from-yellow-50 to-yellow-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-600 text-sm font-medium">En cours</p>
                  <p className="text-3xl font-bold text-yellow-900">{stats.enCours}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm bg-gradient-to-br from-green-50 to-green-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-600 text-sm font-medium">Acceptées</p>
                  <p className="text-3xl font-bold text-green-900">{stats.acceptees}</p>
                </div>
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm bg-gradient-to-br from-red-50 to-red-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-600 text-sm font-medium">Refusées</p>
                  <p className="text-3xl font-bold text-red-900">{stats.refusees}</p>
                </div>
                <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions et filtres */}
        <Card className="mb-6 border-0 shadow-sm">
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <CardTitle className="text-xl">Demandes d'exonération</CardTitle>
                <CardDescription>Gestion et suivi des demandes TNB</CardDescription>
              </div>
              <Link href="/demandes/nouvelle">
                <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all duration-200">
                  <Plus className="w-4 h-4 mr-2" />
                  Nouvelle demande
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Rechercher par nom, numéro de dossier ou commune..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filtrer par statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="en_cours">En cours</SelectItem>
                  <SelectItem value="acceptee">Acceptées</SelectItem>
                  <SelectItem value="refusee">Refusées</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Tableau des demandes */}
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>N° Dossier</TableHead>
                    <TableHead>Demandeur</TableHead>
                    <TableHead>Commune</TableHead>
                    <TableHead>Superficie</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Date de dépôt</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDemandes.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                        Aucune demande trouvée
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredDemandes.map((demande) => (
                      <TableRow key={demande.id} className="hover:bg-gray-50">
                        <TableCell className="font-medium">{demande.numeroDossier}</TableCell>
                        <TableCell>{demande.nomDemandeur}</TableCell>
                        <TableCell>{demande.commune}</TableCell>
                        <TableCell>{demande.superficie} ha</TableCell>
                        <TableCell>{getStatusBadge(demande.statut)}</TableCell>
                        <TableCell>{new Date(demande.dateDepot).toLocaleDateString('fr-FR')}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Link href={`/demandes/${demande.id}`} className="flex items-center w-full">
                                  <Eye className="mr-2 h-4 w-4" />
                                  Voir détails
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Link href={`/demandes/${demande.id}?edit=true`} className="flex items-center w-full">
                                  <Edit className="mr-2 h-4 w-4" />
                                  Modifier
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                className="text-red-600"
                                onClick={() => handleDelete(demande.id)}
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Supprimer
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}