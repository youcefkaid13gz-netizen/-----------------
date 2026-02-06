'use client';

import { useState } from 'react';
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
import { QrCode, UserCheck, UserX, Soup, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type Status = 'idle' | 'scanned' | 'already_taken' | 'error';
interface BeneficiaryInfo {
  name: string;
  familySize: number;
}

export default function DistributionPage() {
  const [status, setStatus] = useState<Status>('idle');
  const [beneficiaryId, setBeneficiaryId] = useState('');
  const [beneficiaryInfo, setBeneficiaryInfo] = useState<BeneficiaryInfo | null>(null);

  const handleScan = () => {
    // Mock logic
    if (beneficiaryId === '123') { // Simulates already taken
        setStatus('already_taken');
        setBeneficiaryInfo({ name: 'مستفيد مكرر', familySize: 3 });
    } else if (beneficiaryId) { // Simulates successful scan
        setStatus('scanned');
        setBeneficiaryInfo({ name: `مستفيد رقم ${beneficiaryId}`, familySize: 4 });
    } else {
        setStatus('error');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setBeneficiaryId('');
    setBeneficiaryInfo(null);
  };

  const renderStatus = () => {
    switch (status) {
      case 'scanned':
        return (
          <Alert variant="default" className="bg-green-100 dark:bg-green-900 border-green-300 dark:border-green-700">
            <UserCheck className="h-4 w-4 text-green-600 dark:text-green-400" />
            <AlertTitle className="text-green-800 dark:text-green-200">تم التأكيد بنجاح!</AlertTitle>
            <AlertDescription className="text-green-700 dark:text-green-300">
              <p><strong>الاسم:</strong> {beneficiaryInfo?.name}</p>
              <p><strong>عدد الوجبات:</strong> {beneficiaryInfo?.familySize}</p>
              <Button onClick={handleReset} className="mt-4" size="sm">مسح مستفيد جديد</Button>
            </AlertDescription>
          </Alert>
        );
      case 'already_taken':
        return (
          <Alert variant="destructive">
            <UserX className="h-4 w-4" />
            <AlertTitle>خطأ: تم الاستلام مسبقاً</AlertTitle>
            <AlertDescription>
                هذا المستفيد (<strong>{beneficiaryInfo?.name}</strong>) قد استلم وجبته لهذا اليوم بالفعل.
                <Button onClick={handleReset} variant="outline" className="mt-4" size="sm">موافق</Button>
            </AlertDescription>
          </Alert>
        );
      case 'error':
        return (
            <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>خطأ في الإدخال</AlertTitle>
            <AlertDescription>
                الرجاء إدخال معرّف المستفيد للمتابعة.
                <Button onClick={handleReset} variant="outline" className="mt-4" size="sm">موافق</Button>
            </AlertDescription>
          </Alert>
        )
      case 'idle':
      default:
        return (
          <div className="space-y-4">
            <p className='text-center text-muted-foreground'>أدخل معرّف المستفيد في الخانة أدناه ثم اضغط على زر التأكيد.</p>
            <div className="space-y-2">
              <Label htmlFor="beneficiaryId">معرّف المستفيد</Label>
              <Input
                id="beneficiaryId"
                value={beneficiaryId}
                onChange={(e) => setBeneficiaryId(e.target.value)}
                placeholder="أدخل الرمز أو الرقم هنا..."
              />
            </div>
            <Button onClick={handleScan} className="w-full" size="lg">
              <QrCode className="ml-2 h-5 w-5" />
              تأكيد التوزيع
            </Button>
          </div>
        );
    }
  };

  return (
    <div className="flex justify-center items-start pt-8">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">توزيع الوجبات</CardTitle>
          <CardDescription>
            محاكاة لعملية مسح رمز QR للمستفيد وتأكيد التوزيع.
          </CardDescription>
        </CardHeader>
        <CardContent>
            {renderStatus()}
        </CardContent>
      </Card>
    </div>
  );
}
