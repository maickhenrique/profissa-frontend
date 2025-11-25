import  { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, FileText, Phone, Mail, Upload, ArrowRight, AlertCircle } from 'lucide-react';
import { base44 } from '../../api/base44';

interface FormData {
  full_name: string;
  cpf: string;
  phone: string;
  email: string;
  profile_photo?: string;
}

interface Step1PersonalDataProps {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  onNext: () => void;
}

export default function Step1PersonalData({ formData = {} as FormData, updateFormData, onNext }: Step1PersonalDataProps) {
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [uploading, setUploading] = useState(false);

  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    return numbers
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})/, '$1-$2')
      .slice(0, 14);
  };

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 10) {
      return numbers
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{4})(\d)/, '$1-$2');
    }
    return numbers
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .slice(0, 15);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file) {
      setUploading(true);
      // try {
      //   const { file_url } = await base44.integrations.Core.UploadFile({ file });
      //   updateFormData({ profile_photo: file_url });
      // } catch (error) {
      //   console.error('Error uploading file:', error);
      // } finally {
      //   setUploading(false);
      // }
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.full_name.trim()) newErrors.full_name = 'Nome é obrigatório';
    if (!formData.cpf || formData.cpf.replace(/\D/g, '').length !== 11) newErrors.cpf = 'CPF inválido';
    if (!formData.phone || formData.phone.replace(/\D/g, '').length < 10) newErrors.phone = 'Telefone inválido';
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email inválido';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Dados Pessoais</h2>
        <p className="text-gray-500 mt-1">Preencha suas informações básicas</p>
      </div>

      {/* Profile Photo */}
      <div className="flex justify-center mb-8">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
            {formData.profile_photo ? (
              <img src={formData.profile_photo} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <User className="w-10 h-10 text-blue-400" />
            )}
          </div>
          <label className="absolute -bottom-1 -right-1 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:bg-blue-700 transition-colors">
            <Upload className="w-4 h-4 text-white" />
            <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
          </label>
          {uploading && (
            <div className="absolute inset-0 bg-white/80 rounded-full flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-5">
        {/* Full Name */}
        <div>
          <Label className="flex items-center gap-2 mb-2">
            <User className="w-4 h-4 text-gray-400" />
            Nome Completo *
          </Label>
          <Input
            value={formData.full_name}
            onChange={(e) => updateFormData({ full_name: e.target.value })}
            placeholder="Digite seu nome completo"
            className={`h-12 ${errors.full_name ? 'border-red-500' : ''}`}
          />
          {errors.full_name && (
            <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.full_name}
            </p>
          )}
        </div>

        {/* CPF */}
        <div>
          <Label className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-gray-400" />
            CPF *
          </Label>
          <Input
            value={formData.cpf}
            onChange={(e) => updateFormData({ cpf: formatCPF(e.target.value) })}
            placeholder="000.000.000-00"
            maxLength={14}
            className={`h-12 ${errors.cpf ? 'border-red-500' : ''}`}
          />
          {errors.cpf && (
            <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.cpf}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <Label className="flex items-center gap-2 mb-2">
            <Phone className="w-4 h-4 text-gray-400" />
            Telefone/WhatsApp *
          </Label>
          <Input
            value={formData.phone}
            onChange={(e) => updateFormData({ phone: formatPhone(e.target.value) })}
            placeholder="(00) 00000-0000"
            maxLength={15}
            className={`h-12 ${errors.phone ? 'border-red-500' : ''}`}
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.phone}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <Label className="flex items-center gap-2 mb-2">
            <Mail className="w-4 h-4 text-gray-400" />
            Email *
          </Label>
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => updateFormData({ email: e.target.value })}
            placeholder="seu@email.com"
            className={`h-12 ${errors.email ? 'border-red-500' : ''}`}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.email}
            </p>
          )}
        </div>
      </div>

      <Button onClick={handleNext} className="w-full h-12 bg-blue-600 hover:bg-blue-700 rounded-xl text-base font-semibold group">
        Próximo
        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </Button>
    </div>
  );
}