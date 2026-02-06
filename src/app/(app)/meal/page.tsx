'use client';
import { useUser } from "@/hooks/use-user";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Lock } from "lucide-react";

// Mock data
const lastMeals = [
    { date: "2024-05-20", name: "طاجين باللحم والبرقوق" },
    { date: "2024-05-19", name: "دجاج محمر بالزيتون" },
    { date: "2024-05-18", name: "حريرة وتمر" },
    { date: "2024-05-17", name: "سفة مدفونة بالدجاج" },
    { date: "2024-05-16", name: "سمك مقلي وسلطة" },
    { date: "2024-05-15", name: "عدس على الطريقة المغربية" },
];

export default function MealPage() {
    const { user } = useUser();

    if (user?.role !== 'admin') {
        return (
            <div className="flex items-center justify-center h-full">
                <Alert variant="destructive" className="max-w-md">
                    <Lock className="h-4 w-4"/>
                    <AlertTitle>وصول مقيد</AlertTitle>
                    <AlertDescription>
                        هذه الصفحة متاحة للمدراء فقط. ليس لديك الصلاحية لعرضها.
                    </AlertDescription>
                </Alert>
            </div>
        )
    }

    return (
        <div className="grid gap-6 md:grid-cols-5">
            <div className="md:col-span-3">
                <Card>
                    <CardHeader>
                        <CardTitle>تحديد وجبة اليوم</CardTitle>
                        <CardDescription>
                            أدخل اسم الوجبة ومكوناتها التي سيتم تقديمها اليوم.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="mealName">اسم الوجبة</Label>
                                <Input id="mealName" placeholder="مثال: كسكس بالخضار" />
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="space-y-2">
                                        <Label htmlFor={`ingredient-${i + 1}`}>مكون {i + 1}</Label>
                                        <Input id={`ingredient-${i + 1}`} placeholder="اختياري" />
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-end pt-2">
                                <Button type="submit">حفظ وجبة اليوم</Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
            <div className="md:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>سجل الوجبات</CardTitle>
                        <CardDescription>آخر 6 وجبات تم تقديمها.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            {lastMeals.map(meal => (
                                <li key={meal.date} className="flex justify-between items-center text-sm p-2 rounded-md bg-muted/50">
                                    <span className="font-medium text-foreground">{meal.name}</span>
                                    <span className="text-muted-foreground">{new Date(meal.date).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' })}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
