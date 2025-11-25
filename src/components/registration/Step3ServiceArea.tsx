import  { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { MapPin, Navigation, Calendar, Tag, ArrowLeft, Check, X, AlertCircle, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const brazilianStates = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG',
  'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
];

const radiusOptions = [
  { value: '5km', label: '5 km' },
  { value: '10km', label: '10 km' },
  { value: '15km', label: '15 km' },
  { value: '20km', label: '20 km' },
  { value: 'toda_cidade', label: 'Toda a cidade' }
];

const weekDays = [
  { id: 'seg', label: 'Seg' },
  { id: 'ter', label: 'Ter' },
  { id: 'qua', label: 'Qua' },
  { id: 'qui', label: 'Qui' },
  { id: 'sex', label: 'Sex' },
  { id: 'sab', label: 'Sáb' },
  { id: 'dom', label: 'Dom' }
];

const specialTags = [
  { id: 'emergencia_24h', label: 'Emergência 24h', emoji: '🚨' },
  { id: 'aceita_pix', label: 'Aceita PIX', emoji: '💳' },
  { id: 'orcamento_gratis', label: 'Orçamento grátis', emoji: '📋' },
  { id: 'atendimento_imediato', label: 'Atendimento imediato', emoji: '⚡' }
];

interface FormData {
  state?: string;
  city?: string;
  neighborhoods?: string[];
  service_radius?: string;
  availability?: Record<string, { start: string; end: string }>;
  tags?: string[];
}

export default function Step3ServiceArea({ formData = { state: '', city: '', neighborhoods: [], service_radius: '', availability: {}, tags: [] }, updateFormData, onPrev, onSuccess }: { formData: FormData; updateFormData: (data: Partial<FormData>) => void; onPrev: () => void; onSuccess: () => void }) {
  const [errors, setErrors] = useState<{ state?: string; city?: string; submit?: string }>({});
  const [neighborhoodInput, setNeighborhoodInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addNeighborhood = () => {
    if (neighborhoodInput.trim()) {
      const current = formData.neighborhoods || [];
      if (!current.includes(neighborhoodInput.trim())) {
        updateFormData({ neighborhoods: [...current, neighborhoodInput.trim()] });
      }
      setNeighborhoodInput('');
    }
  };

  const removeNeighborhood = (neighborhood: string) => {
    updateFormData({ 
      neighborhoods: (formData.neighborhoods || []).filter(n => n !== neighborhood) 
    });
  };

  const toggleDay = (dayId: string) => {
    const current = formData.availability || {};
    if (current[dayId]) {
      const newAvailability = { ...current };
      delete newAvailability[dayId];
      updateFormData({ availability: newAvailability });
    } else {
      updateFormData({ 
        availability: { ...current, [dayId]: { start: '08:00', end: '18:00' } } 
      });
    }
  };

  const toggleTag = (tagId: string) => {
    const current = formData.tags || [];
    if (current.includes(tagId)) {
      updateFormData({ tags: current.filter(t => t !== tagId) });
    } else {
      updateFormData({ tags: [...current, tagId] });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.state) newErrors.state = 'Selecione o estado';
    if (!formData.city?.trim()) newErrors.city = 'Informe a cidade';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    
    setIsSubmitting(true);
    // try {
    //   await base44.entities.Professional.create({
    //     ...formData,
    //     plan: 'free',
    //     is_featured: false
    //   });
    //   onSuccess();
    // } catch (error) {
    //   console.error('Error creating professional:', error);
    //   setErrors({ submit: 'Erro ao salvar. Tente novamente.' });
    // } finally {
    //   setIsSubmitting(false);
    // }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Área de Atendimento</h2>
        <p className="text-gray-500 mt-1">Defina onde você trabalha</p>
      </div>

      {/* State & City */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            Estado *
          </Label>
          <Select value={formData.state} onValueChange={(value) => updateFormData({ state: value })}>
            <SelectTrigger className={`h-12 ${errors.state ? 'border-red-500' : ''}`}>
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              {brazilianStates.map((state) => (
                <SelectItem key={state} value={state}>{state}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.state && (
            <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.state}
            </p>
          )}
        </div>

        <div>
          <Label className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            Cidade *
          </Label>
          <Input
            value={formData.city}
            onChange={(e) => updateFormData({ city: e.target.value })}
            placeholder="Digite sua cidade"
            className={`h-12 ${errors.city ? 'border-red-500' : ''}`}
          />
          {errors.city && (
            <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.city}
            </p>
          )}
        </div>
      </div>

      {/* Neighborhoods */}
      <div>
        <Label className="flex items-center gap-2 mb-2">
          <Navigation className="w-4 h-4 text-gray-400" />
          Bairros que atende
        </Label>
        <div className="flex gap-2">
          <Input
            value={neighborhoodInput}
            onChange={(e) => setNeighborhoodInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addNeighborhood())}
            placeholder="Digite o bairro e pressione Enter"
            className="h-11"
          />
          <Button type="button" onClick={addNeighborhood} variant="outline" className="h-11 px-4">
            Adicionar
          </Button>
        </div>
        {formData.neighborhoods?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {formData.neighborhoods.map((neighborhood) => (
              <Badge key={neighborhood} variant="secondary" className="px-3 py-1">
                {neighborhood}
                <button onClick={() => removeNeighborhood(neighborhood)} className="ml-2">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Service Radius */}
      <div>
        <Label className="flex items-center gap-2 mb-2">
          <Navigation className="w-4 h-4 text-gray-400" />
          Raio de Atendimento
        </Label>
        <Select value={formData.service_radius} onValueChange={(value) => updateFormData({ service_radius: value })}>
          <SelectTrigger className="h-12">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {radiusOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Availability */}
      <div>
        <Label className="flex items-center gap-2 mb-3">
          <Calendar className="w-4 h-4 text-gray-400" />
          Disponibilidade
        </Label>
        <div className="flex flex-wrap gap-2">
          {weekDays.map((day) => {
            const isSelected = formData.availability?.[day.id];
            return (
              <button
                key={day.id}
                type="button"
                onClick={() => toggleDay(day.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  isSelected 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {day.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Special Tags */}
      <div>
        <Label className="flex items-center gap-2 mb-3">
          <Tag className="w-4 h-4 text-gray-400" />
          Tags Especiais
        </Label>
        <div className="grid grid-cols-2 gap-3">
          {specialTags.map((tag) => {
            const isSelected = formData.tags?.includes(tag.id);
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() => toggleTag(tag.id)}
                className={`flex items-center gap-2 p-3 rounded-xl border-2 text-left transition-all ${
                  isSelected 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-blue-200'
                }`}
              >
                <span className="text-xl">{tag.emoji}</span>
                <span className={`text-sm font-medium ${isSelected ? 'text-blue-700' : 'text-gray-700'}`}>
                  {tag.label}
                </span>
                {isSelected && <Check className="w-4 h-4 text-blue-600 ml-auto" />}
              </button>
            );
          })}
        </div>
      </div>

      {errors.submit && (
        <p className="text-red-500 text-sm text-center">{errors.submit}</p>
      )}

      {/* Buttons */}
      <div className="flex gap-4">
        <Button onClick={onPrev} variant="outline" className="flex-1 h-12 rounded-xl" disabled={isSubmitting}>
          <ArrowLeft className="mr-2 w-5 h-5" />
          Anterior
        </Button>
        <Button 
          onClick={handleSubmit} 
          className="flex-1 h-12 bg-green-600 hover:bg-green-700 rounded-xl"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 w-5 h-5 animate-spin" />
              Salvando...
            </>
          ) : (
            <>
              <Check className="mr-2 w-5 h-5" />
              Finalizar Cadastro
            </>
          )}
        </Button>
      </div>
    </div>
  );
}