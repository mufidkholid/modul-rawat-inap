import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function LoadingState({ message }: { message: string }) {
  return (
    <Card className="p-4 text-center space-y-3">
      <p className="text-gray-600">{message}</p>
      <div className="flex justify-center space-x-2">
        <Skeleton className="h-6 w-20" />
        <Skeleton className="h-6 w-20" />
        <Skeleton className="h-6 w-20" />
      </div>
    </Card>
  );  
}
