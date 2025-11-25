import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Briefcase, Clock, FileText, Award, ArrowRight, ArrowLeft, AlertCircle, Sparkles, X } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

interface Errors {
  categories?: string;
  experience_years?: string;
}

const categories = [
  { id: 'encanador', label: 'Encanador', emoji: '🔧' },
  { id: 'eletricista', label: 'Eletricista', emoji: '⚡' },
  { id: 'diarista', label: 'Diarista', emoji: '🧹' },
  { id: 'pedreiro', label: 'Pedreiro', emoji: '🏗️' },
  { id: 'pintor', label: 'Pintor', emoji: '🎨' },
  { id: 'jardineiro', label: 'Jardineiro', emoji: '🌱' },
  { id: 'chaveiro', label: 'Chaveiro', emoji: '🔑' },
  { id: 'marceneiro', label: 'Marceneiro', emoji: '🪚' },
  { id: 'tecnico_ar', label: 'Técnico de Ar', emoji: '❄️' },
  { id: 'montador', label: 'Montador', emoji: '🛠️' }
];

const experienceOptions = [
  { value: '0-1', label: '0-1 ano' },
  { value: '1-3', label: '1-3 anos' },
  { value: '3-5', label: '3-5 anos' },
  { value: '10+', label: '10+ anos' }
];


export default function Step2ProfessionalData({ formData, updateFormData, onNext, onPrev }) {
  const [errors, setErrors] = useState<Errors>({});
  const maxCategories = 2;

  const toggleCategory = (categoryId: string) => {
    const current: string[] = formData.categories || [];
    if (current.includes(categoryId)) {
      updateFormData({ categories: current.filter(c => c !== categoryId) });
    } else if (current.length < maxCategories) {
      updateFormData({ categories: [...current, categoryId] });
    }
  };

  const validate = () => {
    const newErrors: Errors = {};
    if (!formData.categories || formData.categories.length === 0) {
      newErrors.categories = 'Selecione pelo menos uma categoria';
    }
    if (!formData.experience_years) {
      newErrors.experience_years = 'Selecione seu tempo de experiência';
    }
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
        <h2 className="text-2xl font-bold text-gray-900">Dados Profissionais</h2>
        <p className="text-gray-500 mt-1">Conte-nos sobre sua experiência</p>
      </div>

      {/* Categories */}
      <div>
        <Label className="flex items-center gap-2 mb-3">
          <Briefcase className="w-4 h-4 text-gray-400" />
          Selecione suas categorias * 
          <span className="text-xs text-gray-400">(máx. {maxCategories})</span>
        </Label>
        
        {/* Upgrade Banner */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-3 mb-4 border border-blue-100">
          <div className="flex items-center gap-2 text-sm">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-blue-700">
              Faça upgrade para <span className="font-semibold">Premium</span> e adicione até 5 categorias!
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {categories.map((category) => {
            const isSelected = formData.categories?.includes(category.id);
            const isDisabled = !isSelected && formData.categories?.length >= maxCategories;
            
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => !isDisabled && toggleCategory(category.id)}
                disabled={isDisabled}
                className={`p-3 rounded-xl border-2 text-left transition-all ${
                  isSelected 
                    ? 'border-blue-500 bg-blue-50' 
                    : isDisabled
                      ? 'border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed'
                      : 'border-gray-200 hover:border-blue-200 hover:bg-gray-50'
                }`}
              >
                <span className="text-2xl mb-1 block">{category.emoji}</span>
                <span className={`text-sm font-medium ${isSelected ? 'text-blue-700' : 'text-gray-700'}`}>
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>
        {errors.categories && (
          <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> {errors.categories}
          </p>
        )}

        {/* Selected Categories */}
        {formData.categories?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {formData.categories.map(catId => {
              const cat = categories.find(c => c.id === catId);
              return (
                <Badge key={catId} variant="secondary" className="bg-blue-100 text-blue-700 px-3 py-1">
                  {cat?.emoji} {cat?.label}
                  <button onClick={() => toggleCategory(catId)} className="ml-2">
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              );
            })}
          </div>
        )}
      </div>

      {/* Experience */}
      <div>
        <Label className="flex items-center gap-2 mb-2">
          <Clock className="w-4 h-4 text-gray-400" />
          Anos de Experiência *
        </Label>
        <Select value={formData.experience_years} onValueChange={(value) => updateFormData({ experience_years: value })}>
          <SelectTrigger className={`h-12 ${errors.experience_years ? 'border-red-500' : ''}`}>
            <SelectValue placeholder="Selecione" />
          </SelectTrigger>
          <SelectContent>
            {experienceOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.experience_years && (
          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> {errors.experience_years}
          </p>
        )}
      </div>

      {/* Bio */}
      <div>
        <Label className="flex items-center gap-2 mb-2">
          <FileText className="w-4 h-4 text-gray-400" />
          Sobre você
          <span className="text-xs text-gray-400 ml-auto">{formData.bio?.length || 0}/500</span>
        </Label>
        <Textarea
          value={formData.bio}
          onChange={(e) => updateFormData({ bio: e.target.value.slice(0, 500) })}
          placeholder="Conte um pouco sobre sua experiência, especialidades e diferenciais..."
          className="min-h-[100px] resize-none"
        />
      </div>

      {/* Certifications */}
      <div className="bg-gray-50 rounded-xl p-4">
        <div className="flex items-center gap-3 mb-3">
          <Checkbox
            id="certifications"
            checked={formData.has_certifications}
            onCheckedChange={(checked) => updateFormData({ has_certifications: checked })}
          />
          <Label htmlFor="certifications" className="flex items-center gap-2 cursor-pointer">
            <Award className="w-4 h-4 text-gray-400" />
            Possuo certificações
          </Label>
        </div>
        {formData.has_certifications && (
          <Input
            value={formData.certifications}
            onChange={(e) => updateFormData({ certifications: e.target.value })}
            placeholder="Liste suas certificações (ex: NR-10, NR-35...)"
            className="h-11"
          />
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <Button onClick={onPrev} variant="outline" className="flex-1 h-12 rounded-xl">
          <ArrowLeft className="mr-2 w-5 h-5" />
          Anterior
        </Button>
        <Button onClick={handleNext} className="flex-1 h-12 bg-blue-600 hover:bg-blue-700 rounded-xl group">
          Próximo
          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
}