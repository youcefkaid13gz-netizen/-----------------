'use client';

import { useRouter } from 'next/navigation';
import { useUser } from '@/hooks/use-user';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Logo } from '@/components/logo';
import { useEffect } from 'react';
import { appSettings } from '@/app/settings';

export default function LoginPage() {
  const { login, user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    // If done loading and user is logged in, redirect to home
    if (!loading && user) {
      router.replace('/');
    }
  }, [user, loading, router]);

  const handleLogin = (role: 'admin' | 'distributor') => {
    login(role);
  };

  // While loading, or if user is logged in (and redirecting), show loading.
  if (loading || user) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <p>جار التحميل...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="items-center text-center">
          <Logo className="mb-4" />
          <CardTitle className="text-2xl font-bold">
            مرحباً بك في {appSettings.appName}
          </CardTitle>
          <CardDescription>
            يرجى تحديد دورك للمتابعة
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <p className="text-center text-sm text-muted-foreground">
              هذا عرض تجريبي. لا يلزم إدخال بريد إلكتروني أو كلمة مرور.
            </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button
              className="w-full"
              variant="default"
              size="lg"
              onClick={() => handleLogin('admin')}
            >
              تسجيل الدخول كمدير
            </Button>
            <Button
              className="w-full"
              variant="secondary"
              size="lg"
              onClick={() => handleLogin('distributor')}
            >
              تسجيل الدخول كموظف توزيع
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
