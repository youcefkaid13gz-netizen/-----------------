'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';
import { appSettings } from '@/app/settings';

export function BeneficiaryForm() {
  const router = useRouter();
  const [showQr, setShowQr] = useState(false);
  const [beneficiaryName, setBeneficiaryName] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    setBeneficiaryName(name);
    setShowQr(true);
  };

  const handlePrint = () => {
    window.print();
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>تسجيل مستفيد جديد</CardTitle>
        <CardDescription>
          أدخل بيانات المستفيد لتوليد رمز QR الخاص به.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!showQr ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">الاسم الكامل</Label>
              <Input id="name" name="name" placeholder="مثال: عبد الله بن محمد" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">العنوان</Label>
              <Input id="address" name="address" placeholder="مثال: حي الأمل، زنقة 12، رقم 5" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="familySize">عدد أفراد العائلة</Label>
              <Input
                id="familySize"
                name="familySize"
                type="number"
                min="1"
                placeholder="مثال: 5"
                required
              />
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" type="button" onClick={() => router.back()}>
                إلغاء
              </Button>
              <Button type="submit">حفظ وتوليد QR</Button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col items-center gap-6">
            <style>{`
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    #printable-qr, #printable-qr * {
                        visibility: visible;
                    }
                    #printable-qr {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        height: 100%;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                    }
                }
            `}</style>
            <div id="printable-qr" className="flex flex-col items-center gap-4 border p-8 rounded-lg">
                <h3 className="text-xl font-bold">{beneficiaryName}</h3>
                <Image
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(beneficiaryName)}`}
                alt={`QR Code for ${beneficiaryName}`}
                width={200}
                height={200}
                />
                <p className="text-sm text-muted-foreground">{appSettings.restaurantName}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowQr(false)}>
                العودة للتعديل
              </Button>
              <Button onClick={handlePrint}>طباعة QR Code</Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
