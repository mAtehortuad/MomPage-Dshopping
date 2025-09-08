import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { motion } from "framer-motion";
import { useState } from "react";

const schema = z.object({ 
  email: z.string().email("Por favor ingresa un email válido") 
});

type FormData = z.infer<typeof schema>;

export default function NewsletterForm(){
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting }, 
    reset 
  } = useForm<FormData>({ 
    resolver: zodResolver(schema) 
  });

  const onSubmit = async (data: FormData) => {
    try {
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIsSuccess(true);
      reset();
      
      // Mostrar éxito por 3 segundos
      setTimeout(() => setIsSuccess(false), 3000);
      
      console.log("Newsletter signup:", data.email);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  if (isSuccess) {
    return (
      <motion.div 
        className="flex items-center gap-2 text-green-600"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <span className="text-lg">✅</span>
        <span className="font-semibold">¡Cupón enviado! Revisa tu email.</span>
      </motion.div>
    );
  }

  return (
    <motion.form 
      onSubmit={handleSubmit(onSubmit)} 
      className="space-y-3"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            {...register("email")}
            type="email"
            placeholder="Tu email para el cupón"
            className={`w-full ${errors.email ? 'border-red-300 focus:ring-red-500' : ''}`}
            aria-label="Email para cupón de descuento"
            disabled={isSubmitting}
          />
          {errors.email && (
            <motion.p 
              className="text-red-600 text-xs mt-1"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ duration: 0.2 }}
            >
              {errors.email.message}
            </motion.p>
          )}
        </div>
        
        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="shrink-0 px-6"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Enviando...
            </span>
          ) : (
            "Quiero 10% OFF"
          )}
        </Button>
      </div>
    </motion.form>
  );
}
