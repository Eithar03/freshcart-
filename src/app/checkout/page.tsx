"use client";

import { checkoutSchema, checkoutSchemaType } from '@/schema/checkout.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { visaPayment } from '@/OrderActions/visaPayment.action';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

export default function Checkout() {
  
 
  const [isProcessing, setIsProcessing] = useState(false)

  const form = useForm<checkoutSchemaType>({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },
    resolver: zodResolver(checkoutSchema)
  })




  return <div></div>
}
