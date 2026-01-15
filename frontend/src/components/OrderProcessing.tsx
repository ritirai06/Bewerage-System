import { useState, useEffect } from 'react';
import { Beverage } from '../App';
import { CheckCircle, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface OrderProcessingProps {
  beverage: Beverage;
  onComplete: () => void;
}

export function OrderProcessing({ beverage, onComplete }: OrderProcessingProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (currentStep < beverage.preparationSteps.length) {
      const timer = setTimeout(() => {
        setCurrentStep(currentStep + 1);
      }, 2500);
      return () => clearTimeout(timer);
    } else if (!isComplete) {
      setIsComplete(true);
      setTimeout(() => {
        onComplete();
      }, 3000);
    }
  }, [currentStep, beverage.preparationSteps.length, isComplete, onComplete]);

  const progress = (currentStep / beverage.preparationSteps.length) * 100;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden border-4 border-[#8D6E63]">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#4E342E] to-[#3E2723] p-8 text-[#F5F1EB] border-b-4 border-[#2C1810]">
          <h2 className="text-3xl font-bold mb-2 tracking-tight">Preparing Your {beverage.name}</h2>
          <p className="text-[#D7CCC8] font-medium">Watch the live process of making your beverage</p>
        </div>

        {/* Progress Bar */}
        <div className="p-8 pb-4 bg-[#F5F1EB]">
          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <span className="font-bold text-[#3E2723]">Progress</span>
              <span className="font-bold text-[#6D4C41]">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-[#D7CCC8] rounded-full h-5 overflow-hidden border-3 border-[#8D6E63] shadow-lg">
              <motion.div
                className="h-full bg-gradient-to-r from-[#6D4C41] to-[#3E2723]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Current Step Animation */}
          {!isComplete ? (
            <div className="mb-8 p-6 bg-white rounded-xl border-4 border-[#8D6E63] shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-[#3E2723] text-[#F5F1EB] rounded-full flex items-center justify-center font-bold text-2xl border-3 border-[#2C1810] shadow-lg">
                    {currentStep + 1}
                  </div>
                  <Loader2 className="w-20 h-20 text-[#6D4C41] animate-spin absolute -top-2 -left-2" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#6D4C41] font-bold mb-1 uppercase tracking-wider">Current Step</p>
                  <p className="text-xl font-bold text-[#3E2723] tracking-tight">
                    {beverage.preparationSteps[currentStep]}
                  </p>
                </div>
              </div>

              {/* Animated Dots */}
              <div className="flex justify-center gap-2 mt-4">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-3 h-3 bg-[#6D4C41] rounded-full shadow-md"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </div>
          ) : (
            /* Completion Message */
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mb-8 p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-4 border-green-500 text-center shadow-2xl"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              >
                <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-4" />
              </motion.div>
              <h3 className="text-2xl font-bold text-[#3E2723] mb-2 tracking-tight">
                Your {beverage.name} is Ready!
              </h3>
              <p className="text-[#5D4037] font-semibold">Added to cart - Enjoy your freshly prepared beverage</p>
            </motion.div>
          )}

          {/* All Steps List */}
          <div className="space-y-3">
            <h3 className="font-bold text-[#3E2723] mb-4 tracking-tight">Preparation Steps</h3>
            {beverage.preparationSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-start gap-4 p-4 rounded-lg transition-all shadow-md ${
                  index < currentStep
                    ? 'bg-green-50 border-3 border-green-500'
                    : index === currentStep
                    ? 'bg-white border-3 border-[#8D6E63]'
                    : 'bg-[#F5F1EB] border-3 border-[#D7CCC8]'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0 shadow-md ${
                    index < currentStep
                      ? 'bg-green-600 text-white border-2 border-green-700'
                      : index === currentStep
                      ? 'bg-[#3E2723] text-[#F5F1EB] border-2 border-[#2C1810]'
                      : 'bg-[#D7CCC8] text-[#6D4C41] border-2 border-[#8D6E63]'
                  }`}
                >
                  {index < currentStep ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>
                <div className="flex-1 pt-1">
                  <p
                    className={`font-semibold ${ index <= currentStep ? 'text-[#3E2723]' : 'text-[#8D6E63]'
                    }`}
                  >
                    {step}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}