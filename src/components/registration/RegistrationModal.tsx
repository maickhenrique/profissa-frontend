import { useState } from 'react';
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Check } from 'lucide-react';
import Step1PersonalData from './Step1PersonalData';
import Step2ProfessionalData from './Step2ProfessionalData';
import Step3ServiceArea from './Step3ServiceArea';
import SuccessScreen from './SuccessScreen';

const steps = ['Dados Pessoais', 'Dados Profissionais', 'Área de Atendimento'];

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RegistrationModal({ isOpen, onClose }: RegistrationModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    // Step 1
    full_name: '',
    cpf: '',
    phone: '',
    email: '',
    profile_photo: '',
    // Step 2
    categories: [],
    experience_years: '',
    bio: '',
    has_certifications: false,
    certifications: '',
    // Step 3
    state: '',
    city: '',
    neighborhoods: [],
    service_radius: '10km',
    availability: {},
    tags: []
  });

  const updateFormData = (data: Partial<typeof formData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSuccess = () => {
    setIsSuccess(true);
  };

  const handleClose = () => {
    setCurrentStep(1);
    setIsSuccess(false);
    setFormData({
      full_name: '',
      cpf: '',
      phone: '',
      email: '',
      profile_photo: '',
      categories: [],
      experience_years: '',
      bio: '',
      has_certifications: false,
      certifications: '',
      state: '',
      city: '',
      neighborhoods: [],
      service_radius: '10km',
      availability: {},
      tags: []
    });
    onClose();
  };

  if (isSuccess) {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="max-w-md p-0 overflow-hidden">
          <DialogTitle className="sr-only">Cadastro Realizado</DialogTitle>
          <SuccessScreen onClose={handleClose} />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0">
        <DialogTitle className="sr-only">Cadastro de Profissional</DialogTitle>
        {/* Progress Header */}
        <div className="sticky top-0 bg-white z-10 p-6 border-b">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold transition-all ${
                  index + 1 < currentStep 
                    ? 'bg-green-500 text-white' 
                    : index + 1 === currentStep 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-200 text-gray-500'
                }`}>
                  {index + 1 < currentStep ? <Check className="w-5 h-5" /> : index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div className={`hidden sm:block w-16 md:w-24 h-1 mx-2 rounded ${
                    index + 1 < currentStep ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between">
            {steps.map((step, index) => (
              <span key={index} className={`text-xs md:text-sm font-medium ${
                index + 1 === currentStep ? 'text-blue-600' : 'text-gray-500'
              }`}>
                {step}
              </span>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6">
          {currentStep === 1 && (
            <Step1PersonalData 
              formData={formData} 
              updateFormData={updateFormData}
              onNext={nextStep}
            />
          )}
          {currentStep === 2 && (
            <Step2ProfessionalData 
              formData={formData} 
              updateFormData={updateFormData}
              onNext={nextStep}
              onPrev={prevStep}
            />
          )}
          {currentStep === 3 && (
            <Step3ServiceArea 
              formData={formData} 
              updateFormData={updateFormData}
              onPrev={prevStep}
              onSuccess={handleSuccess}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}