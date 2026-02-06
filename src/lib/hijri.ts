export function getHijriDate(date: Date = new Date()): string {
  try {
    const formatter = new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    return formatter.format(date);
  } catch (error) {
    console.error("Could not format Hijri date:", error);
    return "التاريخ الهجري غير متاح";
  }
}
