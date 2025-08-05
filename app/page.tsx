'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff, User, Lock } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import Image from 'next/image';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulation de connexion
    setTimeout(() => {
      if (formData.email === 'admin@tnb.ma' && formData.password === 'admin123') {
        localStorage.setItem('tnb_admin', 'true');
        toast.success('Connexion réussie !');
        window.location.href = '/dashboard';
      } else {
        toast.error('Email ou mot de passe incorrect');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%23ffffff%22%20fill-opacity=%220.1%22%3E%3Ccircle%20cx=%2230%22%20cy=%2230%22%20r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] -z-10" />
      
      <Card className="w-full max-w-lg shadow-2xl border-0 bg-white/95 backdrop-blur-sm rounded-3xl">
        <CardHeader className="text-center space-y-6 pb-8 pt-8">
          {/* Header avec logos */}
          <div className="flex items-center justify-between px-4">
            <div className="flex items-center gap-3">
              {/* Logo Province de Berrechid */}
              {/* <div className="w-16 h-16 bg-gradient-to-br from-red-600 via-green-600 to-blue-600 rounded-lg flex items-center justify-center shadow-lg relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/80 via-green-500/80 to-blue-500/80"></div>
                <div className="relative text-white font-bold text-xs text-center leading-tight">
                  <div className="text-yellow-300">★</div>
                  <div>BR</div>
                </div>
              </div> */}
                      <Image
                      src="/TNB-logo.png"
                      alt="Logo TNB"
                      width={40}
                      height={40}
                      className="w-10 h-10"
                    />
                      <div className="text-left">
                <h3 className="text-lg font-bold text-slate-800">Province</h3>
                <h3 className="text-lg font-bold text-slate-800">de Berrechid</h3>
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-slate-800">ber</span>
              <span className="text-2xl font-bold text-green-600">TNB</span>
            </div>
          </div>
          
          <div>
            <CardTitle className="text-2xl font-bold text-slate-800 mb-4">
              CONNEXION À VOTRE COMPTE
            </CardTitle>
            <CardDescription className="text-slate-600 text-base leading-relaxed px-4">
              Bienvenue sur la plateforme berTNB.<br />
              Veuillez vous connecter pour accéder à la gestion<br />
              des demandes d'exonération de la taxe sur les<br />
              terrains non bâtis.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="px-8 pb-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <div className="relative">
                <User className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Nom d'utilisateur / Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="h-14 pl-12 pr-4 border-slate-300 rounded-xl bg-slate-50/50 focus:border-blue-500 focus:ring-blue-500/20 text-slate-700 placeholder:text-slate-400"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="relative">
                <Lock className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Mot de passe"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="h-14 pl-12 pr-12 border-slate-300 rounded-xl bg-slate-50/50 focus:border-blue-500 focus:ring-blue-500/20 text-slate-700 placeholder:text-slate-400"
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-3 top-3 h-8 w-8 p-0 hover:bg-slate-100 rounded-lg"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-slate-500" />
                  ) : (
                    <Eye className="h-4 w-4 text-slate-500" />
                  )}
                </Button>
              </div>
            </div>

            {/* Options supplémentaires */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  className="border-slate-300"
                />
                <Label htmlFor="remember" className="text-sm text-slate-600">
                  Rester connecté
                </Label>
              </div>
              <Button
                type="button"
                variant="link"
                className="text-sm text-slate-600 hover:text-blue-600 p-0 h-auto"
              >
                Mot de passe oublié ?
              </Button>
            </div>

            <Button
              type="submit"
              className="w-full h-14 bg-blue-700 hover:bg-blue-800 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl text-base"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <Lock className="w-4 h-4" />
                  CONNEXION...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  CONNEXION
                </div>
              )}
            </Button>
          </form>

          {/* Séparateur */}
          <div className="my-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
            </div>
          </div>

          {/* Section nouveau compte */}
          <div className="text-center space-y-3">
            <p className="text-slate-700 font-medium">Nouveau sur berTNB ?</p>
            <Button
              type="button"
              variant="link"
              className="text-blue-600 hover:text-blue-700 font-medium p-0 h-auto text-base"
            >
              Créer un compte
            </Button>
          </div>

          {/* Informations de démonstration */}
          <div className="mt-8 pt-6 border-t border-slate-200">
            <div className="text-center">
              <p className="text-xs text-slate-500 mb-2">Compte de démonstration :</p>
              <div className="bg-slate-50 rounded-lg p-3 text-xs space-y-1">
                <p><span className="font-medium">Email:</span> admin@tnb.ma</p>
                <p><span className="font-medium">Mot de passe:</span> admin123</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}