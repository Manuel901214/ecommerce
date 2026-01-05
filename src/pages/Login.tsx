import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import useUserStore from '../stores/useUserStore';
import { toast } from '../hooks/use-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const navigate = useNavigate();
  const login = useUserStore((state) => state.login);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isRegister) {
      // Mock registration
      login({ id: 1, name, email });
      toast({
        title: 'Cuenta creada',
        description: 'Tu cuenta ha sido creada exitosamente',
      });
    } else {
      // Mock login
      login({ id: 1, name: 'Usuario', email });
      toast({
        title: 'Bienvenido',
        description: 'Has iniciado sesión correctamente',
      });
    }

    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-lg border border-gray-200 shadow-lg p-8">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-2">
                <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="18" fill="#FFF"/>
                  <path d="M15 18 L18 15 L21 18 M25 18 L28 15 L31 18" stroke="#FF6B35" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M15 25 Q20 30 25 25" stroke="#FF6B35" strokeWidth="2" strokeLinecap="round" fill="none"/>
                  <circle cx="18" cy="20" r="1.5" fill="#FF6B35"/>
                  <circle cx="28" cy="20" r="1.5" fill="#FF6B35"/>
                </svg>
              </div>
              <span className="text-2xl font-bold text-gray-900">KEMIK</span>
            </div>
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
            {isRegister ? 'Crear cuenta' : 'Iniciar sesión'}
          </h2>
          <p className="text-center text-gray-600 mb-6">
            {isRegister
              ? 'Completa el formulario para crear tu cuenta'
              : 'Ingresa tus credenciales para continuar'}
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <Label htmlFor="name">Nombre completo</Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Tu nombre"
                  className="mt-1"
                />
              </div>
            )}

            <div>
              <Label htmlFor="email">Correo electrónico</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="tu@email.com"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="mt-1"
              />
            </div>

            {!isRegister && (
              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-sm text-gray-600">Recordarme</span>
                </label>
                <Link to="/forgot-password" className="text-sm text-orange-600 hover:text-orange-700">
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white text-lg py-6"
            >
              {isRegister ? 'Crear cuenta' : 'Iniciar sesión'}
            </Button>
          </form>

          <Separator className="my-6" />

          {/* Toggle */}
          <div className="text-center">
            <p className="text-gray-600">
              {isRegister ? '¿Ya tienes una cuenta?' : '¿No tienes una cuenta?'}
              {' '}
              <button
                onClick={() => setIsRegister(!isRegister)}
                className="text-orange-600 hover:text-orange-700 font-medium"
              >
                {isRegister ? 'Inicia sesión' : 'Regístrate'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;