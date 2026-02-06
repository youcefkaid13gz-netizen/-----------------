'use client';
import Link from 'next/link';
import { PlusCircle, Search, File, MoreHorizontal } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
import { Badge } from '@/components/ui/badge';
import { useUser } from '@/hooks/use-user';

// Mock data
const beneficiaries = [
  { id: '1', name: 'محمد الأمين', familySize: 4, lastMeal: '2024-05-20' },
  { id: '2', name: 'فاطمة الزهراء', familySize: 2, lastMeal: '2024-05-20' },
  { id: '3', name: 'علي بن أبي طالب', familySize: 6, lastMeal: '2024-05-19' },
  { id: '4', name: 'خديجة بنت خويلد', familySize: 3, lastMeal: '2024-05-20' },
  { id: '5', name: 'عمر بن الخطاب', familySize: 5, lastMeal: '2024-05-18' },
];

export default function BeneficiariesPage() {
    const { user } = useUser();
  return (
    <div className="flex flex-1 flex-col gap-4">
        <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl">قائمة المستفيدين</h1>
            <div className="mr-auto flex items-center gap-2">
                <Button size="sm" variant="outline" className="h-8 gap-1">
                    <File className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    طباعة القائمة
                    </span>
                </Button>
                <Link href="/beneficiaries/new">
                    <Button size="sm" className="h-8 gap-1">
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        إضافة مستفيد
                    </span>
                    </Button>
                </Link>
            </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>المستفيدون</CardTitle>
          <CardDescription>
            إدارة قائمة المستفيدين المسجلين في النظام.
          </CardDescription>
          <div className="relative ml-auto flex-1 md:grow-0">
            <Search className="absolute right-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="البحث بالاسم..."
              className="w-full rounded-lg bg-background pr-8 md:w-[200px] lg:w-[320px]"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>الاسم الكامل</TableHead>
                <TableHead className="text-center">عدد أفراد العائلة</TableHead>
                <TableHead>آخر تاريخ استلام</TableHead>
                {user?.role === 'admin' && <TableHead><span className="sr-only">Actions</span></TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {beneficiaries.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-medium">{b.name}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant="secondary">{b.familySize}</Badge>
                  </TableCell>
                  <TableCell>{new Date(b.lastMeal).toLocaleDateString('ar-EG')}</TableCell>
                  {user?.role === 'admin' && <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>إجراءات</DropdownMenuLabel>
                        <DropdownMenuItem>تعديل</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">حذف</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
